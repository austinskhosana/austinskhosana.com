// Asks Claude to write a game, and looks after the sealed page that plays it.
const API = '/api/kale-game';
const KEY = 'kale-invite';

/* ---------- The invite ---------- */

// The private link ends in #invite=…, so only people who were sent it can spend the budget.
function readInvite() {
  let hash = '';
  try { hash = window.top.location.hash; } catch { hash = location.hash; }
  const given = new URLSearchParams(hash.slice(1)).get('invite');
  try {
    if (given) localStorage.setItem(KEY,given);
    return given ?? localStorage.getItem(KEY) ?? '';
  } catch { return given ?? ''; }
}
const invite = readInvite();
const headers = {'content-type':'application/json', 'x-kale-invite':invite};
export const ai = {ready:false};
export const checked = fetch(API,{headers, cache:'no-store'})
  .then(answer => answer.ok ? answer.json() : {ready:false})
  .then(({ready}) => { ai.ready = Boolean(ready); }, () => {});

/* ---------- Asking ---------- */

const tag = (text, name) => new RegExp('<'+name+'>([\\s\\S]*?)</'+name+'>').exec(text)?.[1].trim() ?? '';
// Notes in the code tell the child what is being made right now.
const notes = text => [...text.matchAll(/^\s*\/\/ KALE: (.+)$/gm)].map(([, note]) => note.trim().slice(0,60));

export class Unmade extends Error {
  constructor(code) { super(code); this.code = code; }
}
// Puts Claude's changes into the game it already has.
function patch(code, text) {
  let next = code;
  for (const [, find, swap] of text.matchAll(/<edit>\s*<find>\n?([\s\S]*?)\n?<\/find>\s*<put>\n?([\s\S]*?)\n?<\/put>\s*<\/edit>/g)) {
    const at = next.indexOf(find);
    if (!find || at < 0 || next.indexOf(find,at+1) >= 0) throw new Unmade('mismatch');
    next = next.slice(0,at)+swap+next.slice(at+find.length);
  }
  return next;
}
function result(text, before) {
  const whole = tag(text,'code').replace(/^```\w*\n|\n```$/g,'');
  const code = whole || (before && text.includes('<edit>') ? patch(before.code,text) : '');
  if (!code) throw new Unmade('unfinished');
  const ideas = tag(text,'ideas').split('\n').map(idea => idea.replace(/^[-*\d.\s]+/,'').trim()).filter(Boolean).slice(0,5);
  return {
    code, title:tag(text,'title').slice(0,32) || before?.title || 'My new game', how:tag(text,'how').slice(0,90) || before?.how || '',
    says:tag(text,'say').slice(0,160) || 'Here’s your game.', ideas:ideas.length ? ideas : before?.ideas ?? [],
  };
}
// request: {say} for a new game, {say, game} to change one, {game, error} to mend one.
export async function askClaude(request, {signal, onNews = () => {}} = {}) {
  const {game, ...rest} = request;
  const answer = await fetch(API,{
    method:'POST', headers, signal,
    body:JSON.stringify({...rest, ...game && {game:{code:game.code, title:game.title, how:game.how}}}),
  }).catch(error => { throw signal?.aborted ? error : new Unmade('offline'); });
  if (!answer.ok) throw new Unmade(answer.status === 401 || answer.status === 503 ? 'resting' : answer.status === 429 ? 'busy' : 'failed');
  const reader = answer.body.pipeThrough(new TextDecoderStream()).getReader();
  let text = '', half = '', done = false;
  for (;;) {
    const {value, done:end} = await reader.read();
    if (end) break;
    const lines = (half+value).split('\n');
    half = lines.pop();
    for (const line of lines) {
      if (!line) continue;
      const news = JSON.parse(line);
      if (news.error) throw new Unmade(news.error);
      if (news.done) done = true;
      if (news.text) text += news.text;
    }
    onNews({title:tag(text,'title'), hero:tag(text,'hero'), note:notes(text).at(-1) ?? ''});
  }
  if (!done) throw new Unmade('unfinished');
  return result(text,game);
}

/* ---------- The sealed page ---------- */

// In the order they need each other.
const FILES = ['vendor/three.core.min.js','vendor/three.module.min.js','my-first-game-studio/words.js',...['sculpt','creatures','things','scenery','models','stickers'].map(name => 'my-first-game-studio/'+name+'.js'),'my-first-game-studio/themes.js','my-first-game-studio/kit.js','my-first-game-studio/cabinet.js'];
let files = null;
const readFiles = () => files ??= Promise.all(FILES.map(async path => {
  const answer = await fetch('/kale-demo/'+path);
  if (!answer.ok) throw new Error('Missing '+path);
  return [path.split('/').pop(),await answer.text()];
})).catch(error => { files = null; throw error; });

const readFont = () => fetch('/kale-demo/assets/fonts/vend-sans.woff2').then(answer => answer.ok ? answer.arrayBuffer() : null).catch(() => null);

// Nothing may load over the network in here, so the page is handed its code and builds itself.
const PAGE = `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' blob:; style-src 'unsafe-inline'; img-src data: blob:">
<title>A game made with Kale</title>
<style>
  html, body { height: 100%; margin: 0; overflow: hidden; background: #cfe6ef; }
  canvas { display: block; width: 100%; height: 100%; outline: none; cursor: pointer; touch-action: none; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; }
</style>
<canvas id="game" tabindex="0" role="img" aria-label="Your game"></canvas>
<script>
  addEventListener('message', function begin({source, data}) {
    if (source !== parent || data?.type !== 'files') return;
    removeEventListener('message',begin);
    // For the signs. A game still runs without it.
    if (data.font) document.fonts.add(new FontFace('Vend Sans',data.font,{weight:'400 700'}));
    const made = {};
    for (const [name, text] of data.files) {
      const linked = text.replace(/((?:from|import)\\s*)(["'])[^"']*?([\\w.-]+\\.js)\\2/g,(all, start, quote, file) => made[file] ? start+quote+made[file]+quote : all);
      made[name] = URL.createObjectURL(new Blob([linked],{type:'text/javascript'}));
    }
    import(made['cabinet.js']);
  });
  parent.postMessage({type:'open'},'*');
<\/script>`;

export function createCabinet(host, hear) {
  let frame = null, waiting = null, photo = null, awake = null;
  const post = (type, more) => frame?.contentWindow?.postMessage({type, ...more},'*');
  function open() {
    if (frame) return awake;
    frame = document.createElement('iframe');
    frame.id = 'cabinet';
    frame.title = 'Your game';
    // Scripts only: no reading this page, its storage or its address.
    frame.setAttribute('sandbox','allow-scripts');
    frame.srcdoc = PAGE;
    awake = new Promise(done => { frame.woke = done; });
    host.prepend(frame);
    return awake;
  }
  function close() {
    frame?.remove();
    frame = null;
    waiting?.({error:'The game was closed.'});
    waiting = null;
    api.playing = false;
  }
  addEventListener('message', ({source, data}) => {
    if (!frame || source !== frame.contentWindow || typeof data?.type !== 'string') return;
    if (data.type === 'open') { const mine = frame; Promise.all([readFiles(),readFont()]).then(([files, font]) => mine.contentWindow?.postMessage({type:'files', files, font},'*'),close); return; }
    if (data.type === 'here') return frame.woke();
    if (data.type === 'photo') return photo?.(String(data.picture));
    if (data.type === 'ready' || data.type === 'broken') {
      api.playing = false;
      if (waiting) { waiting(data.type === 'ready' ? {} : {error:String(data.error)}); waiting = null; return; }
    }
    if (data.type === 'finish') api.playing = false;
    hear(data.type,data);
  });
  const api = {
    playing:false,
    // Answers {} when the game is ready, or {error} when it won't run.
    async load(code, hero) {
      waiting?.({error:'Another game was opened.'});
      const mine = new Promise(done => { waiting = done; });
      // A page that never answers is thrown away.
      const late = setTimeout(close,20000);
      open().then(() => post('load',{code, hero}));
      const answer = await mine;
      clearTimeout(late);
      return answer;
    },
    start() { api.playing = true; frame.focus(); post('start'); },
    focus() { frame?.focus(); },
    halt() { post('halt'); },
    resume() { post('resume'); },
    press() { post('press'); },
    release() { post('release'); },
    photo() { return new Promise(done => { photo = done; post('photo'); setTimeout(done,4000,''); }); },
    close,
  };
  return api;
}
