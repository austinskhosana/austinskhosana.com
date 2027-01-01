// Plays a game that Claude wrote, inside a page that is sealed off (see createCabinet in maker.js): it can
// draw and listen for keys, but it can't reach the internet, the studio, or anything a child has saved.
import * as kitParts from './kit.js';
import { hasModel } from './models.js';
import { picture } from './stickers.js';

const { THREE, Vector3, Group, Mesh, clamp, lerp, ease, random, solid, lumpy, land, sea, skin, paperFigure, standee, turn, cutouts, makeKart, makeDragon, makeStar, gold, createStage, faceCamera, GROW } = kitParts;
const canvas = document.getElementById('game');
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const tell = (type, more = {}) => parent.postMessage({type, ...more},'*');

let stage = null, make = null, drawing = null;
let game = null, playing = false, testing = false, over = null, held = false;
let faces = [], movers = [], followers = null, hero = null, setting = null, planted = [], hud = {}, sent = '';
let frame = 0, last = 0, loops = 0, clock = 0;

/* ---------- What the player is doing ---------- */

const keys = new Set();
const input = {x:0, y:0, press:false, hold:false, tap:false, pointer:{x:0, y:0, down:false}, aim:new Vector3()};
const names = {ArrowLeft:'left', KeyA:'left', ArrowRight:'right', KeyD:'right', ArrowUp:'up', KeyW:'up', ArrowDown:'down', KeyS:'down'};
let finger = null, button = false;
const ray = new THREE.Raycaster(), floor = new THREE.Plane(new Vector3(0,1,0),0), spot = new THREE.Vector2();

function readInput() {
  const {pointer} = input;
  input.x = keys.has('right')-keys.has('left');
  input.y = keys.has('up')-keys.has('down');
  if (finger && !input.x && !input.y) {
    const x = finger.x-finger.fromX, y = finger.fromY-finger.y, far = Math.hypot(x,y);
    if (far > 9) { const pull = Math.min(1,far/60)/far; input.x = x*pull; input.y = y*pull; }
  }
  input.hold = keys.has('space') || button || Boolean(finger);
  pointer.down = Boolean(finger);
  ray.setFromCamera(spot.set(pointer.x,pointer.y),stage.camera);
  ray.ray.intersectPlane(floor,input.aim);
}
function letGo() {
  keys.clear();
  finger = null;
  button = false;
  input.press = input.tap = false;
}
function point({clientX, clientY}) {
  const {left, top, width, height} = canvas.getBoundingClientRect();
  input.pointer.x = (clientX-left)/width*2-1;
  input.pointer.y = 1-(clientY-top)/height*2;
  if (finger) { finger.x = clientX; finger.y = clientY; }
}
canvas.addEventListener('pointerdown', event => {
  if (event.button) return;
  event.preventDefault();
  window.focus();
  canvas.focus({preventScroll:true});
  wake();
  if (!event.isPrimary) { input.press = true; return; }
  canvas.setPointerCapture(event.pointerId);
  finger = {fromX:event.clientX, fromY:event.clientY, x:event.clientX, y:event.clientY, at:performance.now()};
  point(event);
  input.tap = true;
});
canvas.addEventListener('pointermove', event => { if (event.isPrimary) point(event); });
canvas.addEventListener('pointerup', event => {
  if (!event.isPrimary) return;
  if (finger && performance.now()-finger.at < 220) input.press = true;
  finger = null;
});
canvas.addEventListener('pointercancel', () => { finger = null; });
addEventListener('keydown', event => {
  const name = event.code === 'Space' ? 'space' : names[event.code];
  if (!name || event.metaKey || event.ctrlKey) return;
  event.preventDefault();
  if (name === 'space' && !event.repeat) input.press = true;
  keys.add(name);
});
addEventListener('keyup', ({code}) => keys.delete(code === 'Space' ? 'space' : names[code]));
// The game waits while a child is talking to Kale.
addEventListener('blur', () => {
  letGo();
  if (playing && !held) { held = true; tell('held'); }
});
addEventListener('focus',wake);
function wake() {
  if (!held) return;
  held = false;
  last = performance.now();
  tell('woke');
}

/* ---------- The kit a game is made from ---------- */

const put = item => { stage.world.add(item); return item; };
const shape = (geometry, colour = '#ffffff', {glow = 0, double = false, shadow = true} = {}) => {
  const item = new Mesh(geometry,solid(colour,{glow, double}));
  item.castShadow = item.receiveShadow = shadow;
  return put(item);
};
// The outside is the game's to move; the inside turns to face you.
function standing(figure, still) {
  const holder = new Group();
  holder.add(figure);
  if (!still) faces.push(figure);
  return put(holder);
}
function sign(words, {size = 1.5, colour = '#201b14', back = '#ffffff'} = {}) {
  const board = document.createElement('canvas'), ink = board.getContext('2d'), font = '700 96px "Vend Sans",system-ui,sans-serif';
  ink.font = font;
  board.width = Math.ceil(ink.measureText(words).width)+90;
  board.height = 150;
  ink.font = font;
  ink.fillStyle = back;
  ink.beginPath();
  ink.roundRect(4,4,board.width-8,142,44);
  ink.fill();
  ink.fillStyle = colour;
  ink.textAlign = 'center';
  ink.textBaseline = 'middle';
  ink.fillText(words,board.width/2,80);
  return standing(paperFigure(board,size));
}
function finish(won, title) {
  if (over || !playing && !testing) return;
  over = {won, title:String(title).slice(0,60)};
}
function newKit() {
  const seeded = random(7);
  return {
    THREE, Vector3, Group, Mesh, clamp, lerp, ease, lumpy, input,
    random:seeded, between:(low, high) => low+(high-low)*seeded(), pick:list => list[Math.floor(seeded()*list.length)],
    world:stage.world, camera:stage.camera,
    get time() { return clock; },
    // Where it happens
    place(world, more = {}) { setting = {world:kitWorlds.has(world) ? world : 'meadow', paint:{...more.paint}, night:Boolean(more.night), rain:Boolean(more.rain)}; },
    ground({size = 240, colour = null, height = null, y = 0} = {}) {
      if (height) {
        const hills = land(size,Math.min(110,Math.round(size/3)),height,{peak:1e4, rocky:1e4});
        if (colour) hills.material = solid(colour);
        hills.receiveShadow = true;
        return colour ? put(hills) : (stage.addRaised(hills), hills);
      }
      const flat = new Mesh(new THREE.PlaneGeometry(size,size,40,40).rotateX(-Math.PI/2),colour ? solid(colour) : skin('grass',{mode:GROW}));
      flat.position.y = y;
      flat.receiveShadow = true;
      if (colour) return put(flat);
      stage.addRaised(flat);
      return flat;
    },
    water(y = 0) { const water = sea(y); stage.addRaised(water); return water; },
    grow(spots) { planted.push(...spots.slice(0,400).map(({x, y = 0, z, size = 1}) => ({x, y, z, size, fixed:true}))); },
    // Shapes
    shape,
    box:(w, h, d, colour, more) => shape(new THREE.BoxGeometry(w,h,d),colour,more),
    ball:(r, colour, more) => shape(new THREE.IcosahedronGeometry(r,2),colour,more),
    tube:(top, bottom, h, colour, more) => shape(new THREE.CylinderGeometry(top,bottom,h,14),colour,more),
    cone:(r, h, colour, more) => shape(new THREE.ConeGeometry(r,h,10),colour,more),
    ring:(r, thick, colour, more) => shape(new THREE.TorusGeometry(r,thick,8,28),colour,more),
    star(r = .75) { const star = new Mesh(makeStar(r),gold()); star.castShadow = true; return put(star); },
    group:(...items) => { const all = new Group(); if (items.length) all.add(...items); return put(all); },
    kart(colour = '#e5612b') { const made = makeKart(colour); put(made.kart); return made; },
    dragon(colour) { const made = makeDragon(colour); put(made.dragon); return made; },
    // Characters
    hero(height = 2, {still = false} = {}) { hero = standing(paperFigure(drawing,height),still); return hero; },
    model(emoji, height = 2, {still = false} = {}) {
      if (!hasModel(emoji)) return standing(paperFigure(picture(emoji),height),still);
      const holder = standing(standee(emoji,height),true);
      if (!still) movers.push({holder, figure:holder.children[0], was:null, way:0});
      return holder;
    },
    crowd(emoji, count) { const crowd = cutouts(emoji,Math.min(600,count)); put(crowd.many); return crowd; },
    sign,
    // Telling the player things
    hud(next) { Object.assign(hud,next); },
    shout(words) { if (!testing) tell('shout',{words:String(words).slice(0,14)}); },
    sound(name, note = 0) { if (!testing) tell('sound',{name:String(name), note:Number(note) || 0}); },
    burst(at, colours = ['#ffc824','#ff5d93','#4fd0c0'], more) { stage.burst(at,[colours].flat(),more); },
    win:(title = 'You did it!') => finish(true,title),
    lose:(title = 'So close!') => finish(false,title),
    // The camera
    look(from, at) { followers = null; stage.camera.position.set(...from); stage.camera.lookAt(...at); },
    follow(item, {back = 10, up = 6, ahead = 4, rise = 1, behind = false, speed = 5} = {}) { followers = {item, back, up, ahead, rise, behind, speed, first:followers?.item !== item}; },
  };
}
// A model looks where it is going, or at you until it has moved.
const now = new Vector3();
function lookAhead(mover, dt) {
  const {holder, figure} = mover;
  if (!holder.parent || !holder.visible) { mover.was = null; return; }
  now.copy(holder.position);
  mover.was ??= now.clone();
  const x = now.x-mover.was.x, z = now.z-mover.was.z, far = Math.hypot(x,z);
  if (!mover.moved) mover.way = Math.atan2(stage.camera.position.x-now.x,stage.camera.position.z-now.z);
  // A jump that long is the game putting it somewhere new.
  if (far > .4*dt && far < 2) { mover.way += turn(mover.way,Math.atan2(x,z))*ease(10,dt); mover.moved = true; }
  mover.was.copy(now);
  figure.rotation.y = mover.way-holder.rotation.y;
}
const kitWorlds = new Set(['meadow','space','candy','snow','volcano','sea']);

const seat = new Vector3(), gaze = new Vector3(), way = new Vector3(), eyes = new Vector3();
function moveCamera(dt) {
  if (!followers) return;
  const {item, back, up, ahead, rise, behind, speed, first} = followers;
  item.updateWorldMatrix(true,false);
  item.getWorldPosition(gaze);
  // Things travel towards -z unless the camera is told to stay behind them.
  if (behind) item.getWorldDirection(way).setY(0).normalize(); else way.set(0,0,-1);
  seat.copy(gaze).addScaledVector(way,-back);
  seat.y += up;
  gaze.addScaledVector(way,ahead);
  gaze.y += rise;
  const {camera} = stage;
  if (first) { camera.position.copy(seat); eyes.copy(gaze); followers.first = false; }
  else { camera.position.lerp(seat,ease(speed,dt)); eyes.lerp(gaze,ease(speed*1.4,dt)); }
  camera.lookAt(eyes);
}

/* ---------- Reading the code ---------- */

// Counts every trip round a loop, so one that never ends stops with an error instead of freezing Kale.
function matching(code, open) {
  let depth = 0;
  for (let i=open; i<code.length && i<open+600; i++) {
    if (code[i] === '(') depth++;
    if (code[i] === ')' && !--depth) return i;
  }
  return -1;
}
function guard(code) {
  let out = '', at = 0;
  for (const {0:word, 1:kind, index} of code.matchAll(/\b(while|for)\s*\(/g)) {
    const open = index+word.length-1, close = matching(code,open);
    if (close < 0 || index < at) continue;
    const head = code.slice(open+1,close);
    let next = null;
    if (kind === 'while') next = '$count() && ('+head+')';
    else {
      const parts = [''];
      let depth = 0;
      for (const letter of head) {
        if ('([{'.includes(letter)) depth++;
        if (')]}'.includes(letter)) depth--;
        if (letter === ';' && !depth) parts.push(''); else parts[parts.length-1] += letter;
      }
      if (parts.length === 3) next = parts[0]+'; $count() && ('+(parts[1].trim() || 'true')+');'+parts[2];
    }
    if (next === null) continue;
    out += code.slice(at,open+1)+next;
    at = close;
  }
  return out+code.slice(at);
}
globalThis.$count = () => {
  if (++loops > 3e6) throw new Error('A loop never ends. Every loop has to finish within one frame.');
  return true;
};

let source = '';
async function read(code) {
  const url = source = URL.createObjectURL(new Blob([guard(code)],{type:'text/javascript'}));
  try {
    const made = await import(url);
    if (typeof made.default !== 'function') throw new Error('The code has to export default a function that takes the kit.');
    return made.default;
  } finally { URL.revokeObjectURL(url); }
}

/* ---------- Setting it up and playing it ---------- */

function setUp() {
  stage.clear();
  faces = [];
  movers = [];
  planted = [];
  hud = {};
  sent = '';
  over = hero = followers = null;
  setting = {world:'meadow', paint:{}, night:false, rain:false};
  clock = loops = 0;
  letGo();
  stage.resize();
  stage.camera.position.set(0,8,14);
  stage.camera.lookAt(0,1,0);
  const built = make(newKit());
  game = typeof built === 'function' ? {step:built} : built;
  if (typeof game?.step !== 'function') throw new Error('The game has to return {step(dt) {…}}.');
  stage.furnish(planted);
  stage.setLook(setting,hero?.position ?? new Vector3(),true);
  moveCamera(0);
}
function step(dt) {
  loops = 0;
  clock += dt;
  readInput();
  game.step(dt);
  input.press = input.tap = false;
  moveCamera(dt);
}
function draw(dt) {
  for (const face of faces) if (face.parent?.parent) faceCamera(face,stage.camera);
  for (const mover of movers) lookAhead(mover,dt);
  const {camera} = stage;
  stage.update(dt,camera.position.clone().lerp(hero?.position ?? camera.position,.8));
  stage.render();
}
// Plays a few seconds in secret, so a child never meets a game that breaks straight away.
function rehearse() {
  testing = true;
  try {
    setUp();
    stage.camera.updateMatrixWorld();
    if (hero) {
      hero.updateWorldMatrix(true,false);
      const seen = hero.getWorldPosition(new Vector3()).add(new Vector3(0,.5,0)).project(stage.camera);
      if (Math.abs(seen.x) > 1.1 || Math.abs(seen.y) > 1.1 || seen.z > 1) throw new Error('The hero is not on the screen when the game starts. Check the camera.');
    }
    const luck = random(11), began = performance.now();
    const all = ['left','right','up','down','space'];
    for (let i=0; i<300 && !over; i++) {
      if (i%24 === 0) { keys.clear(); keys.add(all[Math.floor(luck()*5)]); keys.add(all[Math.floor(luck()*5)]); }
      if (i%31 === 0) { input.press = input.tap = true; input.pointer.x = luck()*1.6-.8; input.pointer.y = luck()*1.6-.8; }
      step(1/60);
      if (hero && !Number.isFinite(hero.position.x+hero.position.y+hero.position.z)) throw new Error('The hero’s position became NaN after '+i+' steps.');
      if (performance.now()-began > 5000) throw new Error('The game is far too slow. Do less work in each step.');
    }
    if (over && clock < 1.5) throw new Error('The game ended by itself after '+clock.toFixed(1)+' seconds. Give the player time to play.');
  } finally { testing = false; }
}
function showHud() {
  const next = JSON.stringify(hud);
  if (next !== sent) { sent = next; tell('hud',JSON.parse(next)); }
}
function broke(error) {
  playing = false;
  cancelAnimationFrame(frame);
  frame = 0;
  // The line number helps Claude mend it.
  const line = source && error?.stack?.split(source+':')[1]?.match(/^\d+/)?.[0];
  tell('broken',{error:String(error?.message ?? error).slice(0,400)+(line ? ' (line '+line+')' : '')});
}
function tick(now) {
  frame = requestAnimationFrame(tick);
  const ms = now-last, dt = Math.min(1/24,ms/1000 || 0);
  last = now;
  // Paused, but still drawn, in case the window changes size.
  if (held) return draw(0);
  try {
    if (playing) {
      const steps = Math.ceil(dt/.02);
      for (let i=0; i<steps && !over; i++) step(dt/steps);
      showHud();
      if (over) { playing = false; tell('finish',over); }
    } else {
      loops = 0;
      if (!calm.matches) game.idle?.(dt);
      moveCamera(dt);
    }
    draw(dt);
    stage.watchSpeed(ms);
  } catch (error) { broke(error); }
}
function run() {
  cancelAnimationFrame(frame);
  last = performance.now();
  frame = requestAnimationFrame(tick);
}
addEventListener('error', ({error, message}) => broke(error ?? message));
addEventListener('unhandledrejection', ({reason}) => broke(reason));

const does = {
  async load({code, hero:page}) {
    cancelAnimationFrame(frame);
    playing = held = false;
    try {
      stage ??= createStage(canvas);
      const image = new Image();
      image.src = page;
      await image.decode();
      drawing = document.createElement('canvas');
      drawing.width = image.width;
      drawing.height = image.height;
      drawing.getContext('2d').drawImage(image,0,0);
      // So the signs are painted in Kale's font.
      await document.fonts.load('700 96px "Vend Sans"').catch(() => {});
      make = await read(code);
      rehearse();
      setUp();
      if (calm.matches) stage.finish();
      run();
      tell('ready');
    } catch (error) { broke(error); }
  },
  start() {
    try {
      // Every go is a fresh start.
      setUp();
      stage.finish();
      playing = true;
      held = false;
      canvas.focus({preventScroll:true});
      run();
    } catch (error) { broke(error); }
  },
  halt() { cancelAnimationFrame(frame); frame = 0; letGo(); },
  resume() { if (game && !frame) run(); },
  press() { input.press = button = true; },
  release() { button = false; },
  photo() {
    stage.finish();
    draw(0);
    const small = document.createElement('canvas');
    small.width = 480;
    small.height = 400;
    const scale = Math.max(480/canvas.width,400/canvas.height), w = canvas.width*scale, h = canvas.height*scale;
    small.getContext('2d').drawImage(canvas,(480-w)/2,(400-h)/2,w,h);
    tell('photo',{picture:small.toDataURL('image/jpeg',.82)});
  },
};
addEventListener('message', ({source, data}) => { if (source === parent && Object.hasOwn(does,data?.type)) does[data.type](data); });
tell('here');
