const tray = document.querySelector('.tray');
const palette = document.querySelector('#palette');
const wheel = document.querySelector('#wheel');
const picker = document.querySelector('#picker');
const spectrum = document.querySelector('#spectrum');
const hue = document.querySelector('#hue');
const saturation = document.querySelector('#saturation');
const brightness = document.querySelector('#brightness');
const pens = document.querySelectorAll('[data-tool]');
const paints = [
  ['Blue','#55a2de'], ['Orange','#e75619'], ['Sunflower','#fbc246'],
  ['Green','#819e42'], ['Grape','#793cab'], ['Pink','#f44d76']
];
let paint = paints[0][1];
let tool = 'pen';
let lastPen = tool;

function selectTool(name) {
  tool = name;
  if (name !== 'eraser') lastPen = name;
  for (const pen of pens) pen.setAttribute('aria-pressed',String(pen.dataset.tool === tool));
}
for (const pen of pens) pen.addEventListener('click', () => selectTool(pen.dataset.tool));

function choose(colour, source) {
  paint = colour;
  tray.style.setProperty('--paint', paint);
  if (tool === 'eraser') selectTool(lastPen);
  for (const option of palette.children) option.setAttribute('aria-pressed',String(option === source));
}
for (const [name, colour] of paints) {
  const swatch = document.createElement('button');
  swatch.className = 'swatch';
  swatch.title = name;
  swatch.setAttribute('aria-label',name);
  swatch.style.setProperty('--paint',colour);
  swatch.addEventListener('click', () => choose(colour,swatch));
  palette.insertBefore(swatch,wheel);
}
choose(paint, palette.firstElementChild);

// The disc uses angle for hue and distance from the white centre for saturation.
function updateWheel() {
  const h = hue.valueAsNumber, s = saturation.valueAsNumber / 100, v = brightness.valueAsNumber / 100;
  const angle = h * Math.PI/180;
  const dot = spectrum.firstElementChild;
  dot.style.left = (50 + 50*s*Math.cos(angle)) + '%';
  dot.style.top = (50 + 50*s*Math.sin(angle)) + '%';
  const light = v*(1-s/2);
  const chroma = light === 0 || light === 1 ? 0 : (v-light)/Math.min(light,1-light);
  const colour = 'hsl(' + h + ' ' + 100*chroma + '% ' + 100*light + '%)';
  dot.style.background = colour;
  choose(colour,wheel);
}
function pick(event) {
  const rect = spectrum.getBoundingClientRect();
  const dx = event.clientX - rect.left - rect.width/2;
  const dy = event.clientY - rect.top - rect.height/2;
  hue.value = (Math.atan2(dy,dx)*180/Math.PI+360)%360;
  saturation.value = Math.min(100,200*Math.hypot(dx,dy)/rect.width);
  updateWheel();
}
spectrum.addEventListener('pointerdown', event => {
  if (!event.isPrimary || event.button !== 0) return;
  spectrum.setPointerCapture(event.pointerId);
  pick(event);
});
spectrum.addEventListener('pointermove', event => {
  if (spectrum.hasPointerCapture(event.pointerId)) pick(event);
});
picker.addEventListener('input',updateWheel);
function closePicker() {
  picker.hidden = true;
  wheel.setAttribute('aria-expanded','false');
}
wheel.addEventListener('click', () => {
  if (!picker.hidden) return closePicker();
  picker.hidden = false;
  wheel.setAttribute('aria-expanded','true');
  updateWheel();
});
document.querySelector('#done').addEventListener('click', () => {
  closePicker();
  wheel.focus({preventScroll:true});
});
document.addEventListener('pointerdown', event => {
  if (!picker.hidden && !picker.contains(event.target) && !wheel.contains(event.target)) closePicker();
});
document.addEventListener('keydown', event => {
  if (!picker.hidden && event.key === 'Escape') {
    closePicker();
    wheel.focus({preventScroll:true});
  }
});
tray.addEventListener('focusout', event => {
  if (event.relatedTarget && !tray.contains(event.relatedTarget)) closePicker();
});

// The Kale pen follows the pointer, nib first, and lies down when it leaves the page.
export function holdPen(page) {
  const pen = document.querySelector('#pen');
  const rest = () => {
    delete pen.dataset.busy;
    pen.style.translate = '';
  };
  for (const type of ['pointerdown','pointermove']) page.addEventListener(type, event => {
    if (!event.isPrimary) return;
    const rect = page.getBoundingClientRect();
    pen.dataset.busy = '';
    pen.style.translate = (event.clientX-rect.left) + 'px ' + (event.clientY-rect.top) + 'px';
  });
  page.addEventListener('pointerleave',rest);
  for (const type of ['pointerup','pointercancel']) page.addEventListener(type, event => {
    if (event.pointerType !== 'mouse') rest();
  });
}

// Store tool parameters on each stroke so edits and replay never recolour old marks.
const widths = {pencil:[13,2.5],marker:[72,13],pen:[21,4],eraser:[100,22]};
export function newMark(scale) {
  const [units, minimum] = widths[tool];
  return {points:[], tool, colour:paint, size:Math.max(units, minimum/scale)};
}

// Pencil catches on the paper, so its color is full of tiny gaps. They stay put when the page is redrawn.
const GRAIN = 160;
const grains = new Map();
function grain(ctx, colour) {
  if (!grains.has(colour)) {
    const tile = document.createElement('canvas');
    tile.width = tile.height = GRAIN;
    const tc = tile.getContext('2d');
    const paper = tc.createImageData(GRAIN,GRAIN);
    let seed = 7;
    for (let i=3; i<paper.data.length; i+=4) {
      seed = (seed*16807)%2147483647;
      const rough = seed/2147483647;
      paper.data[i] = rough < .3 ? 70+rough*250 : 185+rough*70;
    }
    tc.putImageData(paper,0,0);
    tc.globalCompositeOperation = 'source-in';
    tc.fillStyle = colour;
    tc.fillRect(0,0,GRAIN,GRAIN);
    // The wheel can make endless colors, so only the latest few are kept.
    if (grains.size > 40) grains.delete(grains.keys().next().value);
    grains.set(colour,tile);
  }
  const pattern = ctx.createPattern(grains.get(colour),'repeat');
  pattern.setTransform(new DOMMatrix().scale(1.7));
  return pattern;
}

export function paintMark(ctx, {points, colour, size, tool}) {
  ctx.globalCompositeOperation = tool === 'eraser' ? 'destination-out' : 'source-over';
  ctx.globalAlpha = tool === 'marker' ? .44 : 1;
  ctx.lineCap = tool === 'marker' ? 'square' : 'round';
  const start = points[0];
  ctx.strokeStyle = ctx.fillStyle = tool === 'pencil' ? grain(ctx,colour) : colour;
  ctx.lineWidth = size;
  ctx.beginPath();
  if (points.length === 1) {
    if (tool === 'marker') ctx.rect(start.x-size/2,start.y-size/2,size,size);
    else ctx.arc(start.x, start.y, size/2, 0, Math.PI*2);
    ctx.fill();
    return;
  }
  ctx.moveTo(start.x, start.y);
  for (let i = 1; i < points.length - 1; i++) {
    const p = points[i], q = points[i+1];
    ctx.quadraticCurveTo(p.x, p.y, (p.x+q.x)/2, (p.y+q.y)/2);
  }
  ctx.lineTo(points.at(-1).x,points.at(-1).y);
  ctx.stroke();
}
