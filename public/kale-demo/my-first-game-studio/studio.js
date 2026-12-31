import { newMark, paintMark } from '../drawing.js';
import { starterHero } from './art.js';
import { listener } from '../listen.js';
import { games, growing } from './games.js';
import { createStage } from './kit.js';
import { ai, askClaude, checked, createCabinet } from './maker.js';
import { putGames, savedGames } from './shelf.js';
import { play as sound, setSound } from './sound.js';
import { hasModel, portrait } from './models.js';
import { pagePicture } from './stickers.js';
import { makeTitle, plain, understand } from './understand.js';
import { pictureOf } from './pictures.js';
import { plural } from './words.js';

const byId = id => document.getElementById(id);
const studio = document.querySelector('.studio');
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const wait = ms => new Promise(done => setTimeout(done,ms));
const leaf = starterHero();
let hero = null;

// Crops a drawing to its ink. Hand-drawn pictures get a white edge, like a sticker, so they show up at night.
const EDGE = 11*.86;
function trim(source, sticker = false) {
  const {width, height} = source;
  const ink = source.getContext('2d').getImageData(0,0,width,height).data;
  let left = width, top = height, right = -1, bottom = -1;
  for (let y=0; y<height; y+=2) for (let x=0; x<width; x+=2) if (ink[(y*width+x)*4+3] > 20) {
    left = Math.min(left,x); right = Math.max(right,x);
    top = Math.min(top,y); bottom = Math.max(bottom,y);
  }
  if (right < 0) return null;
  const w = right-left+2, h = bottom-top+2;
  const scale = Math.min(2,380/Math.max(w,h)), edge = sticker ? 11 : 0;
  const canvas = document.createElement('canvas');
  canvas.width = w*scale+edge*2;
  canvas.height = h*scale+edge*2;
  const ctx = canvas.getContext('2d');
  const stamp = (x, y) => ctx.drawImage(source,left,top,w,h,edge+x,edge+y,w*scale,h*scale);
  if (sticker) {
    for (let i=0; i<24; i++) stamp(EDGE*Math.cos(i*Math.PI/12),EDGE*Math.sin(i*Math.PI/12));
    ctx.globalCompositeOperation = 'source-in';
    ctx.fillStyle = '#fff';
    ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.globalCompositeOperation = 'source-over';
  }
  stamp(0,0);
  return canvas;
}
/* ---------- Talking to Kale ---------- */

// The game being made. title is only set once a child has named it.
let state = null, title = null, opener = '', building = null;
let past = [];
let opened = null, kept = '', deleted = null;
// Goes up whenever the view changes, so an unfinished sentence or build stops.
let turn = 0;
let busy = false;
const words = byId('words');
// A game Claude wrote, rather than one of Kale's three.
const isMade = () => state?.kind === 'made';
const nameOf = () => title ?? (isMade() ? state.title || 'Your new game' : makeTitle(state));
const recipe = () => JSON.stringify([state,title,drawing]);
// Every finished drawing has its own number.
let drawings = 0, drawing = 0;
// Everything Undo needs to put back.
const asItWas = () => ({state, title, hero, heroPage, drawing, page:copyPage()});

function show(view) {
  turn++;
  // A new game carries on being made while the child draws. Anything else stops here.
  if (job && (view === 'idea' || view === 'saved' || state?.code)) stopMaking();
  busy = false;
  ear.stop();
  halt();
  studio.dataset.view = view;
  // Like Kale's other apps, the first screen has the button but nowhere further back to go.
  byId('back').disabled = view === 'idea';
  byId('title').textContent = view === 'play' ? nameOf() : view === 'saved' ? 'My games' : 'My First Game Studio';
  const playing = view === 'play';
  // The same box starts a game and changes it.
  if (view === 'idea' || playing) {
    (playing ? studio : byId('idea-talk')).append(byId('talk'));
    words.value = '';
    // While a game is on, things to change sit above it.
    if (playing) document.querySelector('.playing').before(byId('suggestions')); else byId('talk').append(byId('suggestions'));
    words.placeholder = playing ? 'Tell Kale what to change' : innerWidth < 760 ? 'A penguin racing sharks through space' : 'A penguin racing sharks through space, collecting pizza';
    byId('words-label').textContent = playing ? 'Tell Kale what to change' : 'Tell Kale about your game';
    byId('send').setAttribute('aria-label',playing ? 'Change it' : 'Make it');
  }
  reply(view === 'idea' ? invitation() : '');
  offer();
  if (view === 'idea') {
    byId('my-games').hidden = !savedGames().length;
    // Only saved games are kept.
    state = editing = null;
  }
  if (view === 'draw') { fitPad(); syncPad(); }
  if (view === 'saved') fillShelf();
  byId({idea:'idea-title', draw:'draw-title', play:'play-title', saved:'saved-title'}[view]).focus({preventScroll:true});
  window.scrollTo(0,0);
}
function reply(said) { byId('reply').textContent = said; }
const invitation = () => ai.ready ? 'Tap the microphone and say your game. An AI makes it, so leave out real names and addresses.' : 'Tap the microphone and say your game, or type it.';
checked.then(() => { if (studio.dataset.view === 'idea' && !busy) reply(invitation()); });

// A tapped idea is typed out, as if a child is saying it.
let typing = 0;
async function speak(said) {
  const mine = ++typing, here = turn;
  const stopped = () => mine !== typing || here !== turn;
  ear.stop();
  busy = true;
  listening(true);
  for (const word of said.split(' ')) {
    await wait(calm.matches ? 0 : 50+word.length*15);
    if (stopped()) return false;
    hears(words.value+(words.value ? ' ' : '')+word);
  }
  await wait(calm.matches ? 0 : 360);
  if (stopped()) return false;
  listening(false);
  busy = false;
  return true;
}
function hush() {
  if (!busy) return;
  typing++;
  busy = false;
  words.value = '';
  listening(false);
}
// While Kale listens, the words appear where "Listening…" was.
function hears(line) {
  words.value = line;
  byId('heard').textContent = line || 'Listening…';
}
function listening(on) {
  byId('listening').hidden = !on;
  if (on) hears('');
  byId('composer').toggleAttribute('data-listening',on);
  byId('mic').setAttribute('aria-pressed',on);
}
const ear = listener({
  onChange(on) {
    listening(on);
    if (on) reply(studio.dataset.view === 'play' ? 'I’m listening. What shall we change?' : 'I’m listening. Tell me about your game.');
  },
  onWords: hears,
  onDone: send,
  onProblem(problem) {
    reply({
      missing:'I can’t listen in this browser. Type it instead.',
      blocked:'I can’t hear you. Turn on the microphone, or type it instead.',
      quiet:'I didn’t hear anything. Tap the microphone and try again.',
    }[problem]);
    if (problem !== 'quiet') words.focus({preventScroll:true});
  },
});
byId('mic').addEventListener('click', () => { if (!busy) ear.toggle(); });
byId('composer').addEventListener('submit', event => { 
  event.preventDefault();
  const pressed = document.activeElement === byId('send');
  ear.stop();
  send(words.value);
  // The button goes once the box is empty, so the keyboard carries on from the microphone.
  if (pressed && studio.dataset.view === 'play' && !byId('send').offsetWidth && document.activeElement !== canvas) byId('mic').focus({preventScroll:true});
});
// The whole white bar is the text field, not just the line of words.
byId('composer').addEventListener('mousedown', event => {
  if (event.target.closest('button,textarea')) return;
  event.preventDefault();
  words.focus({preventScroll:true});
});
words.addEventListener('keydown', event => {
  if (event.key !== 'Enter' || event.shiftKey || event.isComposing) return;
  event.preventDefault();
  byId('composer').requestSubmit();
});
function send(line) {
  if (job && studio.dataset.view === 'play') return stopMaking('Okay, I stopped.');
  if (busy) return;
  if (!line.trim()) {
    reply(studio.dataset.view === 'play' ? 'What shall we change?' : 'Tell me about your game first.');
    return words.focus({preventScroll:true});
  }
  if (studio.dataset.view === 'play') ask({say:line});
  else imagine(line);
}

/* ---------- Starting a game ---------- */

function chips(list, tap) {
  byId('suggestions').replaceChildren(...list.map(item => {
    const button = document.createElement('button');
    button.type = 'button';
    const picture = pictureOf(item.say,byId('edit-face').firstElementChild);
    if (picture) button.append(picture);
    button.append(item.say);
    button.addEventListener('click', () => tap(item));
    return button;
  }));
}
function begin(next, name, said, lines) {
  state = next;
  title = name;
  opener = said;
  building = lines;
  editing = null;
  past = [];
  opened = null;
  kept = '';
}
// Any game, from scratch.
function imagine(line) {
  if (ai.ready) dream(line); else sketch(line);
}
// Without Claude: the closest of Kale's three games, from the words it knows.
function sketch(line) {
  const idea = understand(line);
  if (!idea.heard) {
    reply('I’m not sure what that is yet. What do you do in your game?');
    return chips([{say:'Race', add:'a race'},{say:'Jump', add:'a jumping game'},{say:'Fly', add:'a flying game'}],({add}) => imagine(line+', '+add));
  }
  const {game:next, says} = idea;
  const cast = next.crowd[0] ?? next.collect[0] ?? next.things[0];
  begin(next,idea.title === makeTitle(next) ? null : idea.title,says[0],[
    growing[next.world], games[next.kind].laying,
    cast ? (next.crowd[0] ? 'Inviting the ' : next.collect[0] ? 'Hiding the ' : 'Adding ')+plural(cast)+'…' : 'Hiding the stars…',
  ]);
  if (next.hero) setPage(next.hero);
  else if (page.noun) setPage(null);
  show('draw');
}
for (const [id, {idea, colour}] of Object.entries(games)) {
  const button = document.createElement('button');
  const label = document.createElement('span');
  button.type = 'button';
  button.style.background = colour;
  label.textContent = idea;
  button.innerHTML = '<img src="/kale-demo/my-first-game-studio/'+id+'.webp" width="720" height="600" alt="">';
  button.append(label);
  button.addEventListener('click', async () => {
    if (busy || !await speak(idea)) return;
    begin(plain(id,games[id].world),null,'',games[id].building);
    if (page.noun) setPage(null);
    show('draw');
  });
  byId('starters').append(button);
}

/* ---------- Games Claude writes ---------- */

// The request Claude is working on, if there is one.
let job = null, heroPage = '';
const EXCUSES = {
  busy:'Lots of games are being made right now. Try again in a minute.',
  offline:'I can’t reach the internet. Check it, then try again.',
  resting:'My game maker is resting. Try one of the games below instead.',
  declined:'Let’s make a different game. What else would you like to play?',
};
const excuse = error => EXCUSES[error.code] ?? 'That one didn’t work. Try saying it another way.';

function working(on) {
  byId('composer').toggleAttribute('data-working',on);
  byId('send').setAttribute('aria-label',on ? 'Stop' : studio.dataset.view === 'play' ? 'Change it' : 'Make it');
  words.readOnly = on;
  byId('mic').disabled = on;
  offer();
}
function stopMaking(said) {
  if (!job) return;
  job.stop.abort();
  job = null;
  working(false);
  if (!said) return;
  if (!state.code) { const {idea} = state; state = null; show('idea'); words.value = idea; }
  else if (!cabinet.playing) byId('card').hidden = false;
  reply(said);
}
// Claude starts straight away, while the child draws who they'll play as.
function dream(line) {
  stopMaking();
  begin({kind:'made', idea:line, code:'', title:''},null,'I’m making your game now.',[]);
  const {hero:who} = understand(line).game ?? {};
  if (who) setPage(who); else if (page.noun) setPage(null);
  const mine = job = {stop:new AbortController(), note:'Thinking about your game…'};
  mine.done = make({say:line},mine).then(made => { if (job === mine) keepMade(made); });
  mine.done.catch(() => {});
  words.value = '';
  show('draw');
}
async function make(request, mine) {
  const options = {signal:mine.stop.signal, onNews(news) {
    if (job !== mine) return;
    if (news.note) mine.note = news.note+'…';
    if (news.title && !request.game) { state.title = news.title; if (studio.dataset.view === 'play') byId('title').textContent = nameOf(); }
    if (news.hero && !mine.hero) {
      mine.hero = news.hero;
      // Only swaps the starting picture if nobody has drawn on it.
      if (studio.dataset.view === 'draw' && !request.game && !page.noun && !page.marks.length && /\p{Extended_Pictographic}/u.test(news.hero)) { setPage(news.hero); fitPad(); syncPad(); }
    }
    if (studio.dataset.view === 'play') reply(mine.note);
  }};
  try { return await askClaude(request,options); }
  catch (error) {
    // An edit that doesn't fit gets one more try, written out in full.
    if (error.code !== 'mismatch') throw error;
    return askClaude({...request, say:request.say+' (write the whole code again, not edits)'},options);
  }
}
// Shows the game on the stage, waiting for Claude if it's still being written.
async function open(said) {
  const mine = turn;
  game = null;
  byId('card').hidden = byId('hud').hidden = byId('action').hidden = true;
  byId('title').textContent = nameOf();
  if (!state.code) {
    if (!job) return show('idea');
    const making = job;
    working(true);
    reply(making.note);
    try {
      await making.done;
    } catch (error) {
      if (mine === turn && job === making) giveUp(error);
      return;
    }
    if (mine !== turn || !state?.code) return;
  }
  byId('title').textContent = nameOf();
  const {error} = await cabinet.load(state.code,heroPage);
  if (mine !== turn) return;
  if (error) return mend(error);
  ready(said ?? (opened && !past.length ? 'Welcome back. Play it, or tell me what to change.' : state.says));
}
function keepMade({title:called, ...made}) {
  state = {...state, ...made, title:called};
  job = null;
}
function ready(said) {
  working(false);
  byId('title').textContent = nameOf();
  card('','Play',state.how);
  reply(said);
  sound('magic');
}
async function giveUp(error) {
  job = null;
  const {idea} = state;
  if (error.code === 'resting') ai.ready = false;
  // Out of budget: Kale still makes the closest game it knows.
  if (error.code === 'resting' && understand(idea).heard) {
    const drawn = hero;
    sketch(idea);
    building = ['My game maker is resting, so here’s the closest game I know…'];
    if (drawn) {
      state = {...state, drawn:true};
      await build();
      if (studio.dataset.view === 'play' && !isMade() && !busy) reply('My game maker is resting, so this is the closest game I know.');
    }
    return;
  }
  state = null;
  show('idea');
  words.value = idea ?? '';
  reply(excuse(error));
}
// If a game breaks, Claude gets two goes at mending it.
let mends = 0;
async function mend(error) {
  const mine = turn;
  if (!ai.ready || mends > 1) {
    mends = 0;
    working(false);
    if (past.length) { return putBack(past.pop(),'That change broke the game, so I put it back. Try saying it another way.'); }
    return giveUp({});
  }
  mends++;
  const making = job = {stop:new AbortController(), note:'Fixing a wobbly bit…'};
  working(true);
  reply(making.note);
  try {
    const made = await make({game:state, error},making);
    if (job !== making) return;
    keepMade({...made, title:state.title});
    if (mine === turn) await open();
    mends = 0;
  } catch (problem) {
    if (job !== making) return;
    job = null;
    mends = 9;
    if (problem.code === 'resting') ai.ready = false;
    if (mine === turn) mend(error);
  }
}
// Changes the game that's there. The old one stays on the stage until the new one is ready.
async function remake(line) {
  if (!ai.ready) return reply('My game maker is resting, so I can’t change this one. You can still play it.');
  if (job) return;
  const mine = turn, before = asItWas(), making = job = {stop:new AbortController(), note:'Okay, let me change that…'};
  words.value = '';
  working(true);
  reply(making.note);
  try {
    const made = await make({say:line, game:state},making);
    if (job !== making) return;
    past.push(before);
    keepMade(made);
    if (mine === turn) await open();
  } catch (error) {
    if (job !== making) return;
    job = null;
    if (error.code === 'resting') ai.ready = false;
    if (mine !== turn) return;
    working(false);
    words.value = line;
    reply(error.code === 'resting' ? 'My game maker is resting now, so I can’t change this one. You can still play it.' : excuse(error));
  }
}
// What the sealed page tells us while a game is on.
const cabinet = createCabinet(document.querySelector('.playing'),(type, data) => {
  if (studio.dataset.view !== 'play' || !isMade()) return;
  if (type === 'sound') sound(data.name,data.note);
  if (type === 'shout') shout(data.words);
  if (type === 'held' && !job && !byId('keep').open) reply('I’ve paused it. Tap the game to carry on.');
  if (type === 'woke') reply('');
  if (type === 'broken') { byId('hud').hidden = byId('action').hidden = true; mend(data.error); }
  if (type === 'finish') hear('finish',{won:Boolean(data.won), title:String(data.title)});
  if (type === 'hud') {
    const {main = '', note = '', count, icon = '', button} = data;
    write('place',String(main).slice(0,18));
    write('note',String(note).slice(0,24));
    write('count',String(count ?? '').slice(0,8));
    byId('place').hidden = !main;
    byId('count').parentElement.hidden = count === undefined;
    showPrize(icon);
    byId('star').toggleAttribute('hidden',Boolean(icon));
    byId('action').hidden = !button || !cabinet.playing;
    write('action-name',String(button ?? '').slice(0,8));
    byId('action').style.setProperty('--level',1);
  }
});

/* ---------- Changing it ---------- */

function offer() {
  byId('undo-change').disabled = !past.length;
  showFace();
  if (studio.dataset.view !== 'play') return chips([]);
  offerSave();
  if (isMade()) return chips(job ? [] : (state.ideas ?? []).map(say => ({say})),async ({say}) => { if (!busy && await speak(say)) ask({say}); });
  const {prompts, more} = games[state.kind];
  const all = prompts.flatMap((prompt, i) => [prompt,...more[i] ? [{say:more[i]}] : []]);
  // Worlds already seen go to the back of the queue.
  const seen = new Set([state.world,...past.map(({state:was}) => was.world)]);
  const next = all.filter(({say, set}) => !state.on.includes(set) && !(state.ride && say.includes('dragon')) && understand(say,state).changed).sort((a, b) => seen.has(a.world)-seen.has(b.world));
  chips(next.slice(0,5), async prompt => { if (!busy && await speak(prompt.say)) ask(prompt); });
}
function offerSave() {
  const now = recipe() === kept;
  byId('save').disabled = now || (isMade() && (Boolean(job) || !state.code));
  byId('save').textContent = now ? 'Saved' : 'Save';
}
function ask({say, reply:scripted}) {
  const answer = understand(say,isMade() ? plain('hopper','meadow') : state);
  if (answer.command === 'save') { words.value = ''; return keep(); }
  if (answer.command === 'play') { words.value = ''; return start(); }
  if (answer.command === 'undo') { words.value = ''; return undo(); }
  if (isMade()) return remake(say);
  // Words Kale doesn't know stay in the box, ready to fix.
  if (answer.heard) words.value = '';
  if (answer.changed) {
    past.push(asItWas());
    change(answer.game,answer.title ?? title);
  }
  reply(scripted && answer.changed ? scripted : answer.says.slice(0,2).join(' '));
  if (game?.playing && !paused && answer.heard) canvas.focus({preventScroll:true});
}
function undo() {
  if (busy || job) return;
  if (!past.length) return reply('There’s nothing to undo.');
  putBack(past.pop(),'Okay, I changed it back.');
}
function putBack(was, said) {
  ({hero, heroPage, drawing} = was);
  Object.assign(page,was.page);
  change(was.state,was.title,said);
}
function change(next, name, said) {
  const before = state;
  state = next;
  title = name;
  byId('title').textContent = nameOf();
  if (isMade()) { offer(); return open(said); }
  if (before.kind !== next.kind) construct();
  else {
    for (const set of new Set([...before.on,...next.on])) if (before.on.includes(set) !== next.on.includes(set)) game.set(set,next.on.includes(set));
    dress();
    stage.setLook(state,game.centre());
    if (before.things.join() !== next.things.join()) stage.setThings(state.things);
  }
  if (calm.matches) stage.finish();
  awake = performance.now()+1600;
  sound('magic');
  offer();
  if (said) reply(said);
}
// The little picture beside the score is the same model as in the game.
let prizeNow = null;
function showPrize(icon) {
  byId('prize').hidden = !icon;
  if (icon === prizeNow) return;
  prizeNow = icon;
  const photo = icon && hasModel(icon) ? portrait(icon,88) : null;
  if (!photo) { byId('prize').textContent = String(icon ?? '').slice(0,8); return; }
  const own = document.createElement('canvas');
  own.width = own.height = photo.width;
  own.getContext('2d').drawImage(photo,0,0);
  byId('prize').replaceChildren(own);
}
// Who's who in the game, and what the score counts.
function dress() {
  const {collect} = state;
  game.wear({...state, hero:state.drawn ? null : state.hero},hero,collect.map(plural).join(' and '));
  showPrize(collect[0]);
  byId('star').toggleAttribute('hidden',Boolean(collect.length));
}
byId('undo-change').addEventListener('click',undo);

/* ---------- Saving ---------- */

function cover() {
  // Lets a change finish spreading first, so the picture is the game as it is now.
  stage.finish();
  stage.update(0,game.centre());
  stage.render();
  const small = document.createElement('canvas');
  small.width = 480;
  small.height = 400;
  const scale = Math.max(480/canvas.width,400/canvas.height), w = canvas.width*scale, h = canvas.height*scale;
  small.getContext('2d').drawImage(canvas,(480-w)/2,(400-h)/2,w,h);
  return small.toDataURL('image/jpeg',.82);
}
// How many old games to delete to fit this one in, and where to go if it isn't saved.
let squeeze = 0;
async function keep(leaving = false) {
  if (busy || job || !(isMade() ? state.code : game)) return;
  const mine = turn;
  ear.stop();
  byId('cover').src = isMade() ? await cabinet.photo() : cover();
  if (mine !== turn || byId('keep').open) return;
  halt();
  squeeze = 0;
  byId('keep-title').textContent = leaving ? 'Save it first?' : 'Save your game';
  byId('keep-why').hidden = byId('lose-it').hidden = !leaving;
  byId('keep-why').textContent = opened ? 'If you don’t, your new changes will be lost.' : 'If you don’t, it will be gone for good.';
  byId('keep-it').textContent = 'Save game';
  byId('game-name').value = nameOf();
  byId('keep-note').textContent = '';
  byId('keep').showModal();
  byId('game-name').select();
}
byId('save').addEventListener('click', () => keep());
byId('lose-it').addEventListener('click', () => {
  show(opened ? 'saved' : 'idea');
  byId('keep').close();
});
byId('keep-going').addEventListener('click', () => byId('keep').close());
byId('keep').addEventListener('close', () => {
  if (studio.dataset.view !== 'play') return;
  resume();
  if (isMade() && cabinet.playing) reply('I’ve paused it. Tap the game to carry on.');
});
byId('keep-form').addEventListener('submit', event => {
  event.preventDefault();
  const called = byId('game-name').value.trim();
  if (!called) { byId('keep-note').textContent = 'Give your game a name first.'; return; }
  if (called !== nameOf()) title = called;
  const id = opened ?? crypto.randomUUID?.() ?? String(Date.now());
  const entry = {id, name:called, title, state, hero:hero.toDataURL('image/png'), cover:byId('cover').src};
  // The newest game is first, so the oldest go first when there's no room.
  const others = savedGames().filter(other => other.id !== id);
  if (!putGames([entry,...others.slice(0,others.length-squeeze)])) {
    if (squeeze === others.length) { byId('keep-note').textContent = 'I can’t save games in this browser right now.'; return; }
    squeeze++;
    byId('keep-note').textContent = 'There’s no room left. Shall I delete '+others.slice(-squeeze).map(({name}) => name).join(' and ')+' to fit it in?';
    byId('keep-it').textContent = 'Delete and save';
    return;
  }
  opened = id;
  kept = recipe();
  sound('magic');
  show('saved');
  byId('keep').close();
  byId('shelf-note').textContent = called+' is saved. Tap it to play.';
});
function fillShelf() {
  const list = savedGames();
  deleted = null;
  byId('put-back').hidden = true;
  byId('shelf-note').textContent = list.length ? '' : 'You haven’t saved any games yet.';
  byId('shelf').replaceChildren(...list.map(entry => {
    const item = document.createElement('li'), open = document.createElement('button'), bin = document.createElement('button');
    const image = new Image(480,400), label = document.createElement('span');
    image.src = entry.cover;
    image.alt = '';
    label.textContent = entry.name;
    open.type = bin.type = 'button';
    open.className = 'open';
    open.append(image,label);
    open.addEventListener('click', () => reopen(entry));
    bin.className = 'bin';
    bin.setAttribute('aria-label','Delete '+entry.name);
    bin.title = 'Delete';
    bin.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9.500 7V4.500h5V7m-8 0 .800 12.500h9.400L17.500 7M10 11v5m4-5v5"/></svg>';
    bin.addEventListener('click', () => {
      const all = savedGames();
      putGames(all.filter(({id}) => id !== entry.id));
      fillShelf();
      deleted = all;
      byId('shelf-note').textContent = entry.name+' is deleted.';
      byId('put-back').hidden = false;
      byId('put-back').focus();
    });
    item.append(open,bin);
    return item;
  }));
}
byId('put-back').addEventListener('click', () => {
  putGames(deleted);
  fillShelf();
  byId('shelf-note').textContent = 'It’s back.';
});
async function reopen(entry) {
  const mine = turn, image = new Image();
  image.src = entry.hero;
  try { await image.decode(); } catch { byId('shelf-note').textContent = 'That game won’t open.'; return; }
  if (mine !== turn) return;
  const own = document.createElement('canvas');
  own.width = image.width;
  own.height = image.height;
  own.getContext('2d').drawImage(image,0,0);
  hero = own;
  begin(entry.state,entry.title,'',[]);
  heroPage = entry.hero;
  drawing = ++drawings;
  opened = entry.id;
  kept = recipe();
  build();
}
byId('my-games').addEventListener('click', () => show('saved'));
byId('new-game').addEventListener('click', () => show('idea'));

/* ---------- The drawing pad ---------- */

const pad = byId('pad');
const pen = byId('pen');
const PAGE = 900;
const page = {base:leaf, noun:null, own:false, made:null, marks:[], undone:[]};
const copyPage = () => ({...page, marks:[...page.marks], undone:[...page.undone]});
// Starts the page with Kale Leaf, or with the hero a child asked for.
function setPage(noun) {
  Object.assign(page,{noun, base:noun ? pagePicture(noun,PAGE) : leaf, own:false, made:null, marks:[], undone:[]});
}
// Puts a saved game's hero back on the page, without the white edge it was given.
function setOwnPage(picture) {
  const ink = document.createElement('canvas'), base = document.createElement('canvas');
  ink.width = picture.width;
  ink.height = picture.height;
  const ctx = ink.getContext('2d');
  ctx.drawImage(picture,0,0);
  ctx.globalCompositeOperation = 'destination-in';
  for (let i=0; i<24; i++) ctx.drawImage(picture,EDGE*Math.cos(i*Math.PI/12),EDGE*Math.sin(i*Math.PI/12));
  base.width = base.height = PAGE;
  const scale = 620/Math.max(ink.width,ink.height), w = ink.width*scale, h = ink.height*scale;
  base.getContext('2d').drawImage(ink,(PAGE-w)/2,(PAGE-h)/2,w,h);
  Object.assign(page,{noun:null, base, own:true, made:picture, marks:[], undone:[]});
}
let stroke = null;
let view = {scale:1, x:0, y:0};
let queued = 0;

function drawMarks(ctx) {
  ctx.lineJoin = 'round';
  ctx.save();
  if (page.base) ctx.drawImage(page.base,0,0);
  for (const mark of page.marks) {
    if (mark.clear) {
      ctx.save();
      ctx.resetTransform();
      ctx.clearRect(0,0,ctx.canvas.width,ctx.canvas.height);
      ctx.restore();
      if (mark.base) {
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = 'source-over';
        ctx.drawImage(mark.base,0,0);
      }
    } else paintMark(ctx,mark);
  }
  ctx.restore();
}
function paintPad() {
  queued = 0;
  const ctx = pad.getContext('2d');
  ctx.resetTransform();
  ctx.clearRect(0,0,pad.width,pad.height);
  const {scale, x, y, ratio} = view;
  ctx.setTransform(scale*ratio,0,0,scale*ratio,x*ratio,y*ratio);
  drawMarks(ctx);
}
function redrawPad() { queued ||= requestAnimationFrame(paintPad); }
function fitPad() {
  const {clientWidth, clientHeight} = pad;
  if (!clientWidth || !clientHeight) return;
  const ratio = Math.min(devicePixelRatio || 1,2);
  pad.width = Math.round(clientWidth*ratio);
  pad.height = Math.round(clientHeight*ratio);
  const scale = Math.min(clientWidth,clientHeight)/PAGE;
  view = {scale, ratio, x:(clientWidth-PAGE*scale)/2, y:(clientHeight-PAGE*scale)/2};
  paintPad();
}
new ResizeObserver(fitPad).observe(pad);

const blank = () => {
  const last = page.marks.findLastIndex(mark => mark.clear);
  const base = last < 0 ? page.base : page.marks[last].base;
  return !base && last === page.marks.length-1;
};
function syncPad() {
  const empty = blank(), who = page.noun?.replaceAll('-',' ');
  const own = page.marks.some(mark => mark.clear && !mark.base);
  byId('draw-title').textContent = (editing ? 'Change your ' : 'Draw your ')+(who ?? 'hero');
  byId('use-hero').textContent = editing ? 'Back to my game' : 'Play my game';
  byId('draw-tip').textContent = (page.marks.length || editing || !opener ? '' : opener+' ')+(empty ? 'What does your '+(who ?? 'hero')+' look like? This is who you’ll play as.'
    : editing ? 'Draw on it, or start again. Your game will wait for you.'
    : own ? 'Looking good! This is who you’ll play as.'
    : (who ? 'Here’s your '+who : 'This is Kale Leaf')+'. Colour it in, or start again and draw your own.');
  byId('leaf').textContent = page.own ? 'Bring my hero back' : who ? 'Use Kale’s '+who : 'Use Kale Leaf';
  byId('use-hero').disabled = empty;
  byId('leaf').hidden = !empty;
  byId('clear').hidden = empty;
  byId('undo').disabled = !page.marks.length;
  byId('redo').disabled = !page.undone.length;
}

function addPoints(event) {
  const rect = pad.getBoundingClientRect();
  const events = event.getCoalescedEvents?.();
  for (const {clientX, clientY} of events?.length ? events : [event]) {
    const x = (clientX-rect.left-view.x)/view.scale, y = (clientY-rect.top-view.y)/view.scale;
    const last = stroke.mark.points.at(-1);
    if (!last || Math.hypot(x-last.x,y-last.y) > .8) stroke.mark.points.push({x,y});
  }
  redrawPad();
}
// The Kale pen follows the pointer, nib first, and lies down when you leave the page.
function movePen({clientX, clientY}) {
  const rect = pad.getBoundingClientRect();
  pen.dataset.busy = '';
  pen.style.translate = (clientX-rect.left) + 'px ' + (clientY-rect.top) + 'px';
}
function restPen() {
  delete pen.dataset.busy;
  pen.style.translate = '';
}
pad.addEventListener('pointerdown', event => {
  if (stroke || event.button !== 0 || !event.isPrimary) return;
  event.preventDefault();
  pad.setPointerCapture(event.pointerId);
  stroke = {id:event.pointerId, mark:newMark(view.scale)};
  page.undone.length = 0;
  page.marks.push(stroke.mark);
  addPoints(event);
  movePen(event);
  syncPad();
});
pad.addEventListener('pointermove', event => {
  if (event.isPrimary) movePen(event);
  if (stroke?.id === event.pointerId) addPoints(event);
});
pad.addEventListener('pointerleave', () => { if (!stroke) restPen(); });
for (const type of ['pointerup','pointercancel','lostpointercapture']) pad.addEventListener(type, event => {
  if (stroke?.id !== event.pointerId) return;
  stroke = null;
  if (event.pointerType !== 'mouse') restPen();
});
function edit(action) {
  stroke = null;
  action();
  syncPad();
  redrawPad();
}
byId('undo').addEventListener('click', () => edit(() => page.undone.push(page.marks.pop())));
byId('redo').addEventListener('click', () => edit(() => page.marks.push(page.undone.pop())));
byId('clear').addEventListener('click', () => edit(() => { page.undone.length = 0; page.marks.push({clear:true}); }));
byId('leaf').addEventListener('click', () => edit(() => { page.undone.length = 0; page.marks.push({clear:true, base:page.base}); }));

// Makes the hero from the page. Answers false if there is nothing on it.
function takeHero() {
  // Twice as wide as the page, so nothing drawn at the edges is lost.
  const canvas = document.createElement('canvas');
  canvas.width = PAGE*2;
  canvas.height = PAGE;
  const ctx = canvas.getContext('2d',{willReadFrequently:true});
  ctx.translate(PAGE/2,0);
  drawMarks(ctx);
  const made = trim(canvas,true);
  if (!made) return false;
  hero = page.made = made;
  drawing = ++drawings;
  heroPage = hero.toDataURL('image/png');
  // A penguin nobody has drawn on is the 3D penguin. Draw on it and it's your own.
  state = {...state, drawn:!page.noun || page.marks.length > 0};
  return true;
}
byId('use-hero').addEventListener('click', () => {
  if (editing) return finishHero();
  if (takeHero()) return build();
  byId('draw-tip').textContent = 'The page is empty. Draw something first.';
});

/* ---------- Changing the hero in a game that's already made ---------- */

// How things were when the child left the game to draw, or null.
let editing = null;
// The hero as it looks in the game: a drawing, or one of Kale's 3D models.
function showFace() {
  const button = byId('edit-hero'), modelled = state && !isMade() && state.hero && !state.drawn;
  const from = !state ? null : modelled ? portrait(state.hero,112) : hero;
  button.hidden = !from || (isMade() && !state.code);
  button.disabled = Boolean(job);
  if (!from || button.face === from) return;
  button.face = from;
  const own = document.createElement('canvas'), scale = 112/Math.max(from.width,from.height);
  own.width = from.width*scale;
  own.height = from.height*scale;
  own.getContext('2d').drawImage(from,0,0,own.width,own.height);
  byId('edit-face').replaceChildren(own);
}
byId('edit-hero').addEventListener('click', () => {
  if (busy || job) return;
  const modelled = !isMade() && state.hero && !state.drawn;
  if (modelled) { if (page.noun !== state.hero || page.marks.length) setPage(state.hero); }
  else if (page.made !== hero) setOwnPage(hero);
  editing = asItWas();
  building = [];
  show('draw');
});
// Back to the game, exactly where it was left, with the new hero in it.
function finishHero() {
  const was = editing, before = was.page.marks;
  const changed = page.marks.length !== before.length || page.marks.some((mark, i) => mark !== before[i]);
  editing = null;
  // A page with nothing on it keeps the old hero.
  const swapped = changed && takeHero();
  if (changed && !swapped) Object.assign(page,was.page);
  if (swapped) past.push(was);
  show('play');
  if (isMade()) {
    if (swapped) return open('Here’s your new hero.');
    cabinet.resume();
    if (cabinet.playing) reply('I’ve paused it. Tap the game to carry on.');
    return;
  }
  stage.resize();
  if (swapped) { dress(); sound('magic'); }
  awake = performance.now()+1600;
  if (game.playing) { paused = true; card('','Carry on'); }
  byId('card').hidden = false;
  run();
  reply(swapped ? 'Here’s your new hero.'+(paused ? ' Tap Carry on when you’re ready.' : '') : paused ? 'Your game waited for you.' : 'What shall we change?');
  byId('play').focus({preventScroll:true});
}

/* ---------- Building and playing ---------- */

const canvas = byId('game');
// paused: the world is drawn, but the game waits for the child to carry on.
let paused = false;
let stage = null, game = null, frame = 0, last = 0, awake = 0, countIn = 0;
const input = {x:null, y:null, hold:false, press:false, keys:null, point:null};
const held = new Set();
let pointer = null, down = 0, steer = 0, climb = 0;

// Puts the game on the stage. The first wave builds the world around the hero.
function construct() {
  byId('card').hidden = byId('hud').hidden = byId('action').hidden = true;
  stage.resize();
  stage.clear();
  letGo();
  paused = false;
  game = games[state.kind].make(stage,hero,hear);
  dress();
  for (const set of state.on) game.set(set,true);
  stage.setLook(state,game.centre(),true);
  stage.setThings(state.things);
  game.frame();
  card('','Play',games[state.kind].how);
}
async function build() {
  show('play');
  const mine = turn;
  studio.toggleAttribute('data-made',isMade());
  if (isMade()) return open();
  cabinet.close();
  byId('place').hidden = byId('count').parentElement.hidden = false;
  try {
    stage ??= createStage(canvas);
  } catch {
    reply('This browser can’t show 3D games. Try another one.');
    return;
  }
  construct();
  byId('card').hidden = true;
  sound('magic');
  if (calm.matches) stage.finish();
  awake = performance.now()+6000;
  run();
  for (const line of calm.matches ? [] : building) {
    reply(line);
    await wait(950);
    if (mine !== turn) return;
  }
  building = [];
  if (!busy) reply(opened ? 'Welcome back. Play it, or tell me what to change.' : 'Here’s your game. Play it, then tell me what to change.');
  if (!game.playing) byId('card').hidden = false;
}
function card(heading, action, how = '') {
  byId('card').hidden = false;
  byId('card-title').textContent = heading;
  byId('card-title').hidden = !heading;
  byId('play').textContent = action;
  byId('how').textContent = how;
  byId('how').hidden = !how;
}
function shout(said) {
  const sign = byId('count-in');
  sign.textContent = said;
  sign.style.setProperty('--letters',Math.max(3,String(said).length));
  sign.classList.remove('show');
  void sign.offsetWidth;
  sign.classList.add('show');
  clearTimeout(countIn);
  countIn = setTimeout(() => { sign.textContent = ''; },700);
}
// What the games tell us: a coin, a bump, the finish line.
function hear(event, detail) {
  sound(event,detail);
  if (event === 'count' || event === 'go') {
    shout(event === 'go' ? 'Go!' : detail);
  }
  if (event === 'finish') {
    const mine = turn;
    setTimeout(() => {
      if (mine !== turn || (isMade() ? cabinet : game).playing) return;
      card(detail.title,'Play again');
      if (!busy && !job) reply(detail.won ? 'You made that! Change something, or save it.' : 'So close! Want to change something and try again?');
      byId('play').focus({preventScroll:true});
    },900);
  }
}
function start() {
  if (paused && !isMade()) {
    paused = false;
    byId('card').hidden = true;
    if (!busy) reply('');
    return canvas.focus({preventScroll:true});
  }
  if (isMade() ? cabinet.playing || !state.code : game.playing) return isMade() ? cabinet.focus() : canvas.focus();
  byId('card').hidden = true;
  byId('hud').hidden = false;
  if (!busy) reply('');
  if (isMade()) return cabinet.start();
  steer = climb = 0;
  pointer = null;
  game.start();
  canvas.focus({preventScroll:true});
}
byId('play').addEventListener('click',start);

function write(id, words) { if (byId(id).textContent !== words) byId(id).textContent = words; }
function paintHud() {
  const {main, note, count} = game.hud();
  write('place',main);
  write('note',note);
  write('count',String(count));
  const {action} = game;
  byId('action').hidden = !action || !game.playing;
  if (action) {
    write('action-name',action.name);
    byId('action').style.setProperty('--level',action.level.toFixed(2));
  }
}
function readInput(dt) {
  const across = held.has('ArrowRight')-held.has('ArrowLeft'), up = held.has('ArrowUp')-held.has('ArrowDown');
  input.keys = across || up ? {x:across, y:up} : null;
  input.point = state.kind === 'hopper' && pointer?.held ? pointer : null;
  if (state.kind === 'hopper') return;
  if (pointer) {
    input.x = Math.max(-1,Math.min(1,pointer.x*(state.kind === 'racer' ? 1.8 : 1.3)));
    input.y = Math.max(-1,Math.min(1,pointer.y*1.4));
  } else if (state.kind === 'racer') input.x = across || null;
  else if (across || up) {
    // The keys push the dragon, which then holds its place.
    input.x = steer = Math.max(-1,Math.min(1,steer+across*dt*2.6));
    input.y = climb = Math.max(-1,Math.min(1,climb+up*dt*2.6));
  } else { input.x = input.y = null; }
}
function tick(now) {
  frame = requestAnimationFrame(tick);
  const ms = now-last, dt = Math.min(1/24,ms/1000 || 0);
  last = now;
  if (calm.matches && (paused || !game.playing) && now > awake) return;
  readInput(dt);
  stage.update(dt,game.centre());
  // Faster games take more steps, so nothing jumps through anything.
  const span = dt*(game.playing ? stage.slow*state.speed : 1), steps = Math.ceil(span/.034);
  if (!paused) for (let i=0; i<steps; i++) { game.step(span/steps,input); input.press = false; }
  stage.render();
  stage.watchSpeed(ms);
  paintHud();
}
function run() {
  cancelAnimationFrame(frame);
  last = performance.now();
  frame = requestAnimationFrame(tick);
}
function halt() {
  if (isMade()) cabinet.halt();
  cancelAnimationFrame(frame);
  frame = 0;
  letGo();
}
function letGo() {
  held.clear();
  pointer = null;
  input.hold = input.press = false;
  delete byId('action').dataset.held;
}
const resume = () => {
  if (studio.dataset.view === 'play' && isMade() && !document.hidden && !byId('keep').open) return cabinet.resume();
  if (studio.dataset.view === 'play' && !isMade() && game && !frame && !document.hidden && !byId('keep').open) run();
};
document.addEventListener('visibilitychange', () => document.hidden ? halt() : resume());
// Clicking elsewhere in the presentation holds the game until you come back.
window.addEventListener('blur', () => { if (!isMade() && game?.playing) halt(); });
window.addEventListener('focus',resume);
canvas.addEventListener('pointerdown',resume);

function press() { input.press = input.hold = true; }
const aimAt = ({clientX, clientY}, more = {}) => {
  const rect = canvas.getBoundingClientRect();
  pointer = {...pointer, ...more, x:(clientX-rect.left)/rect.width*2-1, y:1-(clientY-rect.top)/rect.height*2};
};
canvas.addEventListener('pointerdown', event => {
  if (!game?.playing || event.button) return;
  if (paused) return start();
  event.preventDefault();
  canvas.focus({preventScroll:true});
  // A second finger jumps while the first one runs.
  if (!event.isPrimary) return press();
  canvas.setPointerCapture(event.pointerId);
  down = performance.now();
  aimAt(event,{held:true});
  if (state.kind !== 'hopper') press();
});
canvas.addEventListener('pointermove', event => {
  if (event.isPrimary && game?.playing && (event.pointerType === 'mouse' || pointer)) aimAt(event);
});
for (const type of ['pointerup','pointercancel']) canvas.addEventListener(type, event => {
  if (state.kind === 'hopper' && type === 'pointerup' && event.isPrimary && performance.now()-down < 180) input.press = true;
  input.hold = false;
  if (event.pointerType === 'mouse' && pointer) pointer.held = false;
  else if (event.isPrimary) pointer = null;
});
canvas.addEventListener('pointerleave', event => { if (event.pointerType === 'mouse' && !pointer?.held) pointer = null; });
byId('action').addEventListener('pointerdown', event => {
  event.preventDefault();
  byId('action').setPointerCapture(event.pointerId);
  byId('action').dataset.held = '';
  if (isMade()) cabinet.press(); else press();
});
for (const type of ['pointerup','pointercancel']) byId('action').addEventListener(type, () => {
  delete byId('action').dataset.held;
  input.hold = false;
  if (isMade()) cabinet.release();
});
document.addEventListener('keydown', event => {
  if (studio.dataset.view !== 'play' || isMade() || !game?.playing || event.target.closest?.('textarea,dialog')) return;
  if (event.code.startsWith('Arrow')) {
    event.preventDefault();
    held.add(event.code);
    pointer = null;
  }
  if (event.code === 'Space' && (event.target === byId('action') || !event.target.closest?.('button'))) {
    event.preventDefault();
    if (!event.repeat) press();
  }
});
document.addEventListener('keyup', ({code}) => {
  held.delete(code);
  if (code === 'Space') input.hold = false;
});
byId('sound').addEventListener('click', ({currentTarget}) => {
  const on = currentTarget.getAttribute('aria-pressed') !== 'true';
  currentTarget.setAttribute('aria-pressed',on);
  setSound(on);
  if (isMade()) { if (cabinet.playing) cabinet.focus(); }
  else if (game?.playing && !paused) canvas.focus({preventScroll:true});
});

function goBack() {
  if (editing) return finishHero();
  if (studio.dataset.view !== 'play') return show('idea');
  // Still being made for the first time: carry on drawing while you wait.
  if (isMade() && !state.code) return show('draw');
  if (recipe() === kept) return show('saved');
  // This browser couldn't draw the game, so there's nothing to save.
  if (!isMade() && !stage) return show('idea');
  // Nothing should change the game while the question is up.
  stopMaking('Okay, I stopped.');
  ear.stop();
  hush();
  keep(true);
}
byId('back').addEventListener('click',goBack);
show('idea');
