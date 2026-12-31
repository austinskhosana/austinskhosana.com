import { pattern, stitches } from './sample.js';
import { sizes, limits, partNames, resolve, doubtful, hear } from './measurements.js';
import { draft, cutLine, seamLine, bounds } from './draft.js';
import { booklet, shopping } from './booklet.js';
import { listener } from '../listen.js';

const byId = id => document.getElementById(id);
const studio = document.querySelector('.studio');
const back = byId('back');
const tell = {size:null, known:{}}; // Only what the child has told Kale.

/* ---------- Moving between the pages ---------- */

const headings = {size:'size-title', pack:'pack-title'};

function show(view) {
  ear.stop();
  studio.dataset.view = view;
  back.disabled = false;
  window.scrollTo(0,0);
  if (view === 'draw') byId('make-pack').focus({preventScroll:true});
  else byId(headings[view]).focus({preventScroll:true});
}

// Returns false when the studio itself should handle the back button.
export function stepBack() {
  const {view} = studio.dataset;
  if (view === 'draw') return false;
  show(view === 'pack' ? 'size' : 'draw');
  return true;
}

byId('make-pack').addEventListener('click', () => show('size'));

/* ---------- Your size ---------- */

const places = {
  chest: {name:'Chest', tip:'Wrap the tape all the way around you, just under your arms.'},
  arm: {name:'Arm', tip:'Go from the top of your shoulder down to your wrist.'},
  body: {name:'Body', tip:'Go from the top of your shoulder down to your hip.'},
};
const where = byId('where');
const whereTip = byId('where-tip');
const guess = byId('guess');
const build = byId('build-pack');

const sizeButtons = sizes.map(size => {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = size.label;
  button.setAttribute('aria-label','Size ' + size.label.replace('–',' to '));
  button.addEventListener('click', () => {
    tell.size = size;
    tell.known = {};
    updateSize();
  });
  byId('sizes').append(button);
  return button;
});

function point(part) {
  if (part) where.dataset.part = part;
  else delete where.dataset.part;
  whereTip.textContent = part ? places[part].tip : 'Tap a measurement to see where it goes.';
}

function setPart(part, value) {
  if (value) tell.known[part] = Math.min(limits[part][1],Math.max(limits[part][0],Math.round(value)));
  else delete tell.known[part];
  updateSize();
}

const rows = Object.fromEntries(partNames.map(part => {
  const {name} = places[part];
  const row = document.createElement('div');
  row.className = 'measure';
  row.innerHTML = '<label for="measure-' + part + '">' + name + '</label>'
    + '<button type="button" aria-label="' + name + ', smaller">−</button>'
    + '<span class="amount"><input id="measure-' + part + '" type="number" inputmode="numeric" placeholder="?"'
    + ' min="' + limits[part][0] + '" max="' + limits[part][1] + '"><span>cm</span></span>'
    + '<button type="button" aria-label="' + name + ', bigger">+</button>';
  const input = row.querySelector('input');
  const [less, more] = row.querySelectorAll('button');
  // The first tap starts from a middle size, so the child never counts up from zero.
  const step = amount => setPart(part, (input.valueAsNumber || sizes[2][part]-amount) + amount);
  less.addEventListener('click', () => step(-1));
  more.addEventListener('click', () => step(1));
  input.addEventListener('change', () => setPart(part,input.valueAsNumber));
  row.addEventListener('focusin', () => point(part));
  row.addEventListener('pointerdown', () => point(part));
  byId('measures').append(row);
  return [part, {row, input}];
}));

function updateSize() {
  const fit = resolve(tell);
  sizeButtons.forEach((button,i) => button.setAttribute('aria-pressed',String(fit?.size === sizes[i])));
  for (const part of partNames) {
    rows[part].input.value = fit ? fit[part] : '';
    rows[part].row.toggleAttribute('data-guess', Boolean(fit) && !tell.known[part]);
  }
  const guessing = fit && partNames.some(part => !tell.known[part]);
  const odd = fit && doubtful(fit);
  guess.toggleAttribute('data-check',Boolean(odd));
  guess.textContent = !fit ? 'Fill in one and Kale will guess the rest.'
    : odd ? 'These don’t fit together. Can you measure your ' + places[odd].name.toLowerCase() + ' again?'
    : guessing ? 'Grey numbers are Kale’s guess for size ' + fit.size.label + '.'
    : 'All measured by you.';
  build.disabled = !fit || Boolean(odd);
}

build.addEventListener('click', () => {
  drawPack();
  show('pack');
});

/* ---------- Telling Kale out loud ---------- */

const voice = byId('voice');
const mic = byId('voice-mic');
const listening = byId('voice-listening');
const heard = byId('voice-heard');
const voiceLabel = byId('voice-label');

function setListening(on) {
  voice.toggleAttribute('data-listening',on);
  listening.hidden = !on;
  mic.setAttribute('aria-label', on ? 'Stop listening' : 'Tell Kale your size');
  if (on) heard.textContent = 'Listening…';
}

function reply(speech) {
  const {size, known, unsure} = hear(speech);
  const parts = Object.keys(known);
  if (!size && !parts.length) {
    voiceLabel.textContent = unsure.length
      ? 'Check your ' + places[unsure[0]].name.toLowerCase() + ' with the tape and try again.'
      : 'I didn’t hear a size. Try “I wear size 7”.';
    return;
  }
  if (size) {
    tell.size = size;
    tell.known = {};
  }
  Object.assign(tell.known,known);
  updateSize();
  if (parts.length) point(parts.at(-1));
  const facts = parts.map(part => places[part].name.toLowerCase() + ' ' + known[part] + ' cm');
  if (size) facts.unshift('size ' + size.label);
  voiceLabel.textContent = 'Got it: ' + facts.join(', ') + '.';
}

const ear = listener({
  onChange: setListening,
  onWords: speech => { heard.textContent = speech; },
  onDone: reply,
  onProblem: problem => {
    voiceLabel.textContent = {
      missing:'I can’t listen in this browser. Tap your size instead.',
      blocked:'I can’t use the microphone. Tap your size instead.',
      quiet:'I didn’t hear anything. Tap the microphone to try again.',
    }[problem];
  },
});
mic.addEventListener('click', ear.toggle);

/* ---------- The tech pack ---------- */

const svgNS = 'http://www.w3.org/2000/svg';
function draw(tag, attributes, parent) {
  const node = document.createElementNS(svgNS,tag);
  for (const [name,value] of Object.entries(attributes)) node.setAttribute(name,value);
  parent.append(node);
  return node;
}

const colours = {
  yellow:'#f6b90f', teal:'#07918c', pink:'#ea5a76', purple:'#6a2f98', lemon:'#f8e06c', orange:'#ef481c',
};
const pieces = {
  left:'teal', right:'pink', body:'yellow', neck:'yellow', collar1:'yellow', collar2:'yellow',
  cuff1:'teal', cuff2:'pink', placket:'yellow', hem:'yellow', pocket:'purple', star:'lemon', buttons:'orange',
};
const lines = {
  A: {d:'M374 500H1138', at:[476,500]},
  B: {d:'M590 128V970', at:[590,740]},
  C: {d:'M1146 172Q1290 325 1424 530Q1500 650 1522 704L1572 778', at:[1392,480]},
  D: {d:'M396 -38H1109', at:[752,-38]},
  E: {d:'M318 1034H1192', at:[755,1034]},
};

const flat = byId('flat');
const flatParts = Object.entries(pieces).map(([id,colour]) => {
  const node = draw('path',{d:pattern[id], class:'piece', style:'--fill:' + colours[colour]},flat);
  if (stitches[id]) draw('path',{d:stitches[id], class:'stitch'},flat);
  return {id, colour, node};
});
const flatLines = Object.entries(lines).map(([letter,{d,at}]) => {
  const node = draw('g',{class:'dimension'},flat);
  draw('path',{d, 'marker-start':'url(#arrow)', 'marker-end':'url(#arrow)'},node);
  draw('circle',{cx:at[0], cy:at[1], r:43},node);
  draw('text',{x:at[0], y:at[1]},node).textContent = letter;
  return {letter, node};
});

/* The real pattern pieces, laid out like a cutting table. */
const table = byId('pieces');
let tablePieces = [];
function layPieces(plan) {
  const gap = 4;
  const placed = [];
  let x = 0, y = 0, tall = 0, across = 0;
  plan.pieces.forEach((piece,i) => {
    if (i === 3) { x = 0; y = tall+gap; }
    const box = bounds(cutLine(piece));
    placed.push({piece, dx:x-box.x, dy:y-box.y});
    x += box.width+gap;
    across = Math.max(across,x-gap);
    tall = Math.max(tall,y+box.height);
  });
  table.replaceChildren();
  table.setAttribute('viewBox',[-1,-1,across+2,tall+2].join(' '));
  tablePieces = placed.map(({piece, dx, dy}) => {
    const node = draw('g',{class:'cloth', transform:'translate(' + dx + ' ' + dy + ')', style:'--fill:' + colours[piece.colour]},table);
    const shape = points => points.map(p => p.x.toFixed(2) + ',' + p.y.toFixed(2)).join(' ');
    draw('polygon',{points:shape(cutLine(piece)), class:'cloth-cut'},node);
    draw('polygon',{points:shape(seamLine(piece)), class:'cloth-seam'},node);
    if (piece.id !== 'star') draw('text',{x:piece.label.x, y:piece.label.y},node).textContent = piece.name;
    return {id:piece.id, node};
  });
}

const list = byId('pack-list');
const tip = byId('pack-tip');
const tabs = [...document.querySelectorAll('[data-tab]')];
let pack;
let tab = 'sizes';

const whole = value => Math.round(value) + ' cm';
const half = value => Math.round(value*2)/2 + ' cm';
let fit;

function drawPack() {
  fit = resolve(tell);
  const plan = draft(fit);
  const jacket = plan.finished;
  const need = shopping(plan);
  const sheet = ({across, down}) => across + ' × ' + down + ' cm';
  layPieces(plan);
  const changes = partNames.map(part => [part, fit[part]-fit.size[part]]).filter(([,by]) => by);
  const words = {chest:['wider','narrower'], arm:['longer','shorter'], body:['longer','shorter']};
  byId('pack-fit').textContent = 'Size ' + fit.size.label + (changes.length ? ', made for you' : '');

  const change = part => {
    const by = changes.find(([name]) => name === part)?.[1];
    return by ? ' That’s ' + Math.abs(by) + ' cm ' + words[part][by > 0 ? 0 : 1] + ' than usual for your size.' : '';
  };
  pack = {
    sizes: {
      tip: 'The jacket is a bit bigger than you, so there’s room to move.',
      rows: [
        {letter:'A', name:'Chest, laid flat', value:half(jacket.chest),
          tip:'Your chest is ' + fit.chest + ' cm around. The jacket is ' + jacket.around + ' cm around.' + change('chest')},
        {letter:'B', name:'Shoulder to hem', value:half(jacket.body),
          tip:'The jacket ends 2 cm below your hip.' + change('body')},
        {letter:'C', name:'Sleeve', value:half(jacket.sleeve),
          tip:'Your arm is ' + fit.arm + ' cm, so the sleeve just covers your wrist.' + change('arm')},
        {letter:'D', name:'Shoulder to shoulder', value:half(jacket.shoulders),
          tip:'This keeps the sleeves sitting on your shoulders.'},
        {letter:'E', name:'Bottom edge', value:half(jacket.hem),
          tip:'It’s wider than the chest, so you can sit and run.'},
      ],
    },
    fabric: {
      tip: 'Tap a colour to see where it goes.',
      rows: [
        {colour:'yellow', name:'Yellow cotton', value:need.yellow + ' cm', tip:'This makes the body, collar and button strip. Buy fabric 140 cm wide.'},
        {colour:'teal', name:'Teal cotton', value:sheet(need.sleeve), tip:'This makes one sleeve and its cuff.'},
        {colour:'pink', name:'Pink cotton', value:sheet(need.sleeve), tip:'This makes the other sleeve and its cuff.'},
        {colour:'purple', name:'Purple cotton', value:sheet(need.pocket),
          tip:'The pocket is ' + half(jacket.pocket[0]) + ' wide and ' + half(jacket.pocket[1]) + ' tall.'},
        {colour:'lemon', name:'Pale yellow felt', value:sheet(need.star), tip:'One star, sewn onto the pocket.'},
        {colour:'orange', name:'Orange buttons', value:'4', tip:'They are 2 cm across. Sew them ' + whole(jacket.buttonGap) + ' apart.'},
      ],
    },
    pieces: {
      tip: 'These are the shapes to cut out. The space outside the dashed line is for sewing.',
      rows: [
        {piece:'front', colour:'yellow', name:'Front', value:'Cut 2', tip:'One for each side. Flip the pattern over to cut the second one.'},
        {piece:'back', colour:'yellow', name:'Back', value:'Cut 1', tip:'It’s half a back. Cut it on folded fabric and it opens out whole.'},
        {piece:'sleeve', colour:'pink', name:'Sleeve', value:'Cut 2', tip:'One pink and one teal. The curvy top fits into the armhole.'},
        {piece:'collar', colour:'yellow', name:'Collar', value:'Cut 2', tip:'Two layers make the collar strong.'},
        {piece:'pocket', colour:'purple', name:'Pocket', value:'Cut 1', tip:'The extra at the top folds down to make a neat edge.'},
        {piece:'star', colour:'lemon', name:'Star', value:'Cut 1', tip:'Felt doesn’t fray, so the star needs no extra edge.'},
      ],
    },
    sewing: {
      tip: 'Tap a step to see the jacket come together. The saved pattern has every detail.',
      rows: [
        {name:'Sew the star onto the pocket', parts:['star','pocket'], tip:'It’s easier to do this while the pocket is still flat.'},
        {name:'Sew the pocket onto the front', parts:['body'], tip:'Leave the top open so you can put things in.'},
        {name:'Join the shoulders', parts:['neck'], tip:'This joins the front pieces to the back.'},
        {name:'Add the collar', parts:['collar1','collar2'], tip:'The collar goes on around the neck.'},
        {name:'Add the sleeves and close the sides', parts:['left','right'], tip:'One long line of sewing closes the sleeve and the side.'},
        {name:'Fold the cuffs and bottom edge', parts:['cuff1','cuff2','hem'], tip:'Folding hides the rough edges.'},
        {name:'Add the buttons', parts:['placket','buttons'], tip:'Sew them ' + whole(jacket.buttonGap) + ' apart, across from the buttonholes.'},
      ],
    },
  };
  openTab('sizes');
}

function openTab(name) {
  tab = name;
  for (const button of tabs) button.setAttribute('aria-pressed',String(button.dataset.tab === name));
  list.dataset.tab = flat.dataset.tab = name;
  flat.toggleAttribute('hidden',name === 'pieces');
  table.toggleAttribute('hidden',name !== 'pieces');
  list.replaceChildren(...pack[name].rows.map((row,i) => {
    const item = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    const mark = document.createElement('span');
    mark.className = row.colour ? 'mark swatch-mark' : 'mark';
    if (row.colour) mark.style.background = colours[row.colour];
    else mark.textContent = row.letter ?? i+1;
    const label = document.createElement('span');
    label.className = 'row-name';
    label.textContent = row.name;
    button.append(mark,label);
    if (row.value) {
      const value = document.createElement('span');
      value.className = 'row-value';
      value.textContent = row.value;
      button.append(value);
    }
    button.addEventListener('click', () => select(button.getAttribute('aria-pressed') === 'true' ? -1 : i));
    item.append(button);
    return item;
  }));
  select(-1);
}

function select(index) {
  const {rows, tip:start} = pack[tab];
  const row = rows[index];
  [...list.children].forEach((item,i) => item.firstChild.setAttribute('aria-pressed',String(i === index)));
  tip.textContent = row?.tip ?? start;
  // Each sewing step keeps the pieces already sewn, so the jacket builds up.
  const sewn = tab === 'sewing' ? rows.slice(0,index+1).flatMap(step => step.parts) : [];
  for (const {id, colour, node} of flatParts) {
    node.classList.toggle('filled', tab === 'fabric' ? !row || row.colour === colour : sewn.includes(id));
  }
  for (const {id, node} of tablePieces) node.classList.toggle('quiet', Boolean(row?.piece) && row.piece !== id);
  for (const {letter, node} of flatLines) {
    node.classList.toggle('quiet', Boolean(row) && row.letter !== letter);
  }
}

for (const button of tabs) button.addEventListener('click', () => openTab(button.dataset.tab));

const save = byId('save-pattern');
save.addEventListener('click', () => {
  const {bytes, pages} = booklet(fit);
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([bytes],{type:'application/pdf'}));
  link.download = 'jacket-pattern-size-' + fit.size.label.replace('–','-') + '.pdf';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href),60000);
  tip.textContent = 'Saved! It’s ' + pages + ' pages. Ask a grown-up to print it at 100% and help you sew it.';
});

point();
updateSize();
