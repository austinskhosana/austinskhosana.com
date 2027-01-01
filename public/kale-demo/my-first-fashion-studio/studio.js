import { jacket, width, height } from './sample.js';

import { holdPen, newMark, paintMark } from '../drawing.js';
import { stepBack } from './techpack.js';

const byId = id => document.getElementById(id);
const canvas = byId('sketch');
const ctx = canvas.getContext('2d');
const redo = byId('redo');
const undo = byId('undo');
const finish = byId('finish');
const tools = byId('tools');
const back = byId('back');
const reveal = byId('reveal');
const retry = byId('retry');
const outfit = byId('outfit');
const makePack = byId('make-pack');
const studio = document.querySelector('.studio');
const guide = jacket(false);
const sample = jacket(true);
// Only an untouched sample can reveal the bundled photo.
const history = [];
const future = [];
let active = null;
let frame = 0;
let view;
function sync() {
  const custom = history.length !== 0;
  back.disabled = true;
  undo.disabled = !custom;
  redo.disabled = !future.length;
  reveal.hidden = custom;
  retry.hidden = !custom;
  byId('note').hidden = !custom;
  byId('empty').hidden = false;
  byId('result').hidden = makePack.hidden = outfit.hidden = true;
  byId('error').hidden = true;
}

function paintPage() {
  frame = 0;
  ctx.resetTransform();
  ctx.clearRect(0,0,canvas.width,canvas.height);
  const {scale, x, y, ratio} = view;
  ctx.setTransform(scale*ratio,0,0,scale*ratio,x*ratio,y*ratio);
  ctx.imageSmoothingQuality = 'high';
  ctx.lineJoin = ctx.lineCap = 'round';
  ctx.save();
  ctx.drawImage(sample,0,0);
  let erased = false;
  for (const mark of history) {
    paintMark(ctx,mark);
    if (mark.tool === 'eraser') erased = true;
  }
  if (erased) {
    ctx.globalCompositeOperation = 'destination-over';
    ctx.globalAlpha = 1;
    ctx.drawImage(guide,0,0);
  }
  ctx.restore();
}
function redraw() {
  if (!frame) frame = requestAnimationFrame(paintPage);
}
function fit() {
  const bounds = canvas.getBoundingClientRect();
  const ratio = Math.min(window.devicePixelRatio || 1,3);
  const scale = Math.min(bounds.width/width, bounds.height/height);
  view = {ratio, scale, x:(bounds.width-width*scale)/2, y:(bounds.height-height*scale)/2};
  canvas.width = Math.round(bounds.width*ratio);
  canvas.height = Math.round(bounds.height*ratio);
  paintPage();
}
new ResizeObserver(fit).observe(canvas);
fit();

function addPoints(event) {
  const rect = canvas.getBoundingClientRect();
  const events = event.getCoalescedEvents?.();
  const points = active.mark.points;
  for(const e of events?.length ? events : [event]) {
    const x = (e.clientX-rect.left-view.x)/view.scale;
    const y = (e.clientY-rect.top-view.y)/view.scale;
    const last = points.at(-1);
    if (!last || Math.hypot(x-last.x, y-last.y) > .8) points.push({x,y});
  }
  redraw();
}
holdPen(canvas);
canvas.addEventListener('pointerdown', e => {
  if (active || e.button !== 0 || !e.isPrimary) return;
  e.preventDefault();
  canvas.setPointerCapture(e.pointerId);
  const mark = newMark(view.scale);
  future.length = 0;
  active = {id:e.pointerId, mark};
  history.push(mark);
  addPoints(e);
  sync();
});
canvas.addEventListener('pointermove', e => {
  if (active?.id === e.pointerId) addPoints(e);
});
function endStroke(e) {
  if (!active || (e && active.id !== e.pointerId)) return;
  if (e?.type === 'pointerup') addPoints(e);
  const {id} = active;
  active = null;
  if (canvas.hasPointerCapture(id)) canvas.releasePointerCapture(id);
}
for (const type of ['pointerup','pointercancel','lostpointercapture']) canvas.addEventListener(type,endStroke);
function change(action) {
  endStroke();
  action();
  sync();
  redraw();
}
undo.addEventListener('click', () => change(() => future.push(history.pop())));
redo.addEventListener('click', () => change(() => history.push(future.pop())));
finish.addEventListener('click', () => {
  endStroke();
  tools.hidden = !tools.hidden;
  canvas.inert = tools.hidden;
  finish.textContent = tools.hidden ? 'Edit' : 'Done';
  finish.setAttribute('aria-expanded', String(!tools.hidden));
  retry.hidden = tools.hidden || !history.length;
});
retry.addEventListener('click', () => {
  change(() => { history.length = future.length = 0; });
  reveal.focus({preventScroll:true});
});
document.addEventListener('keydown', e => {
  if (tools.hidden || studio.dataset.view !== 'draw') return;
  if ((e.metaKey || e.ctrlKey) && ['z','y'].includes(e.key.toLowerCase())) {
    e.preventDefault();
    if (e.shiftKey || e.key.toLowerCase() === 'y') redo.click();
    else undo.click();
  }
});
back.addEventListener('click', () => {
  if (stepBack()) return;
  sync();
  reveal.focus({preventScroll:true});
});
reveal.addEventListener('click', async () => {
  if (history.length) return;
  try {
    await outfit.decode();
  } catch {
    if (!history.length) byId('error').hidden = false;
    return;
  }
  if (history.length) return;
  reveal.hidden = byId('empty').hidden = byId('error').hidden = true;
  byId('result').hidden = makePack.hidden = outfit.hidden = false;
  back.disabled = false;
  if (matchMedia('(max-width: 539px)').matches) byId('preview').scrollIntoView({block:'nearest'});
});
sync();
