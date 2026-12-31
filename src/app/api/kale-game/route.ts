import { createHash, timingSafeEqual } from "node:crypto";
import Anthropic from "@anthropic-ai/sdk";
import { KALE_GAME_PROMPT } from "@/lib/kale-game-prompt";

// Writing a whole game takes a few minutes at most.
export const maxDuration = 300;

const MODEL = "claude-opus-5-6";
const MAX_IDEA_LENGTH = 300;
const MAX_CODE_LENGTH = 60_000;
// Covers thinking and the game. It also caps what one request can cost, at about $0.65.
const MAX_TOKENS = 32_000;
const HOUR = 3_600_000;
const MAX_REQUESTS_PER_HOUR = 30;

let client: Anthropic | undefined;
let recent: number[] = [];

const digest = (value: string) => createHash("sha256").update(value).digest();

// Only the private link opens this route. The $10 limit itself is set in the Claude Console.
function isInvited(request: Request) {
  const invite = process.env.KALE_INVITE;
  if (!invite) return process.env.NODE_ENV === "development";
  return timingSafeEqual(digest(request.headers.get("x-kale-invite") ?? ""), digest(invite));
}

function isSameSite(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    return new URL(origin).host === request.headers.get("host");
  } catch {
    return false;
  }
}

export async function GET(request: Request) {
  return Response.json(
    { ready: Boolean(process.env.ANTHROPIC_API_KEY) && isInvited(request) },
    { headers: { "cache-control": "no-store" } },
  );
}

type Ask = {
  say?: unknown;
  error?: unknown;
  game?: { code?: unknown; title?: unknown; how?: unknown };
};

const text = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

function question({ say, error, game }: Ask) {
  const idea = text(say, MAX_IDEA_LENGTH);
  if (!game) return idea && `A child wants this game:\n<idea>${idea}</idea>`;

  const code = text(game.code, MAX_CODE_LENGTH + 1);
  if (!code || code.length > MAX_CODE_LENGTH) return "";
  const current = `<title>${text(game.title, 40)}</title>\n<how>${text(game.how, 100)}</how>\n<code>\n${code}\n</code>`;
  const broken = text(error, 500);
  if (broken) return `This game broke when it ran:\n${current}\n\nThe error was: ${broken}\nFix it.`;
  return idea && `Here is the child's game:\n${current}\n\nThey want this change:\n<idea>${idea}</idea>`;
}

// "resting" means the budget, key or credit needs attention, so trying again won't help.
function problem(error: unknown) {
  if (!(error instanceof Anthropic.APIError)) return "failed";
  const { status, message } = error;
  const details = (error.error as { error?: { details?: { error_code?: string } } } | undefined)?.error?.details;
  if (details?.error_code === "enforced_spend_limit_reached") return "resting";
  if (status === 401 || status === 403 || /usage limits|credit balance/i.test(message)) return "resting";
  return status === 429 || (status ?? 0) >= 500 ? "busy" : "failed";
}

export async function POST(request: Request) {
  if (!isSameSite(request)) return new Response("Forbidden", { status: 403 });
  if (!isInvited(request)) return new Response("No invite", { status: 401 });
  if (!process.env.ANTHROPIC_API_KEY) return new Response("Not set up", { status: 503 });

  let ask: Ask;
  try {
    ask = await request.json();
  } catch {
    return new Response("Invalid request", { status: 400 });
  }
  const content = ask && typeof ask === "object" ? question(ask) : "";
  if (!content) return new Response("Invalid request", { status: 400 });

  recent = recent.filter((time) => Date.now() - time < HOUR);
  if (recent.length >= MAX_REQUESTS_PER_HOUR) return new Response("Slow down", { status: 429 });
  recent.push(Date.now());

  client ??= new Anthropic({ maxRetries: 1 });
  const claude = client;
  // Stops paying for a game as soon as the child leaves it.
  const stop = new AbortController();
  request.signal.addEventListener("abort", () => stop.abort());

  const encoder = new TextEncoder();
  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      const send = (news: object) => {
        if (!stop.signal.aborted) controller.enqueue(encoder.encode(`${JSON.stringify(news)}\n`));
      };
      try {
        const stream = claude.beta.messages.stream(
          {
            model: MODEL,
            max_tokens: MAX_TOKENS,
            output_config: { effort: ask.game ? "low" : "medium" },
            system: [{ type: "text", text: KALE_GAME_PROMPT, cache_control: { type: "ephemeral" } }],
            messages: [{ role: "user", content }],
            betas: ["server-side-fallback-2026-07-01"],
            fallbacks: "default",
          },
          { signal: stop.signal },
        );
        for await (const event of stream) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") send({ text: event.delta.text });
          // Keeps the connection open while Claude thinks.
          else if (event.type === "content_block_delta") send({ thinking: true });
        }
        const { stop_reason, usage } = await stream.finalMessage();
        console.info("kale-game", stop_reason, usage.input_tokens, usage.cache_read_input_tokens, usage.output_tokens);
        send(stop_reason === "end_turn" ? { done: true } : { error: stop_reason === "refusal" ? "declined" : "unfinished" });
      } catch (error) {
        if (!stop.signal.aborted) {
          console.error("kale-game", error instanceof Error ? error.message : error);
          send({ error: problem(error) });
        }
      }
      try {
        controller.close();
      } catch {}
    },
    cancel() {
      stop.abort();
    },
  });

  return new Response(body, {
    headers: { "content-type": "application/x-ndjson; charset=utf-8", "cache-control": "no-store" },
  });
}
