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
  ['Blue','#509ee0'], ['Orange','#ed5523'], ['Sunflower','#ffbe37'],
  ['Green','#809e3c'], ['Grape','#793cab'], ['Pink','#f44d76']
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

// Store tool parameters on each stroke so edits and replay never recolour old marks.
const widths = {pencil:[10,2],marker:[72,13],pen:[21,4],eraser:[100,22]};
export function newMark(scale) {
  const [units, minimum] = widths[tool];
  return {points:[], tool, colour:paint, size:Math.max(units, minimum/scale)};
}

export function paintMark(ctx, {points, colour, size, tool}) {
  ctx.globalCompositeOperation = tool === 'eraser' ? 'destination-out' : 'source-over';
  ctx.globalAlpha = tool === 'marker' ? .44 : tool === 'pencil' ? .8 : 1;
  ctx.lineCap = tool === 'marker' ? 'square' : 'round';
  const start = points[0];
  ctx.strokeStyle = ctx.fillStyle = colour;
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
  if (tool === 'pencil') {
    ctx.globalAlpha = .35;
    ctx.lineWidth = size*.46;
    ctx.setLineDash([size*.2,size*.65]);
    ctx.stroke();
    ctx.setLineDash([]);
  }
}
