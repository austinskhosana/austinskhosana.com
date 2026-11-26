import { CopyEmailButton } from "@/components/CopyEmailButton";
import { ProjectCard } from "@/components/ProjectCard";
import { MemojiAvatar } from "@/components/MemojiAvatar";
import { projects } from "@/lib/data";

// The memoji video avatar in the hero is hidden for now. The component lives
// in src/components/MemojiAvatar.tsx — flip this to true to bring it back.
const SHOW_HERO_AVATAR = false;

export default function Home() {
  return (
    <div className="mx-auto flex max-w-[1400px] flex-col gap-24 px-6 pt-20 pb-32">
      <section className="mx-auto flex max-w-[820px] flex-col items-center gap-8 text-center">
        {SHOW_HERO_AVATAR && <MemojiAvatar />}

        <div className="flex flex-col items-center gap-6">
          <div className="flex flex-col items-center gap-4">
            <h1 className="text-balance font-display text-2xl leading-snug font-semibold tracking-tight">
              Hi, I&apos;m Austin Skhosana
              <br />
              Where design meets&nbsp;development
            </h1>
            <p className="max-w-[720px] font-mono text-base leading-snug font-normal text-muted">
              I design complex B2B products and the systems behind them:
              <br />
              understanding real workflows, testing assumptions, and partnering
              <br />
              with engineers to turn complexity into clear, useful software.
            </p>
          </div>

          <div className="flex flex-col items-center gap-14">
            <CopyEmailButton />
          </div>
        </div>
      </section>

      <section className="mx-auto flex w-full max-w-[1057px] flex-col gap-[100px]">
        {projects
          .filter(
            (project) => !project.hiddenFromHome && !project.hiddenFromPortfolio,
          )
          .map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
      </section>
    </div>
  );
}
