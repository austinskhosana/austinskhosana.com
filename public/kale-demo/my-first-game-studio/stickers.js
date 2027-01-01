// Pictures of anything Kale knows the word for, with a white edge like a sticker.
import { hasModel, portrait } from './models.js';
import { nouns } from './words.js';

const FONT = '"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
const made = new Map();
// The unicorn picture is only a head, so this one is a white horse with a golden horn.
function horn(ink, size) {
  ink.globalCompositeOperation = 'source-atop';
  ink.fillStyle = '#fff4fbb8';
  ink.fillRect(0,0,size,size);
  ink.globalCompositeOperation = 'source-over';
  // The nose is the picture's left edge; the brow is a little above and behind it.
  const {data} = ink.getImageData(0,0,size,size);
  const top = x => { for (let y=0; y<size; y++) if (data[(y*size+Math.round(x))*4+3] > 90) return y; return size; };
  let left = 0;
  while (left < size && top(left) === size) left++;
  const x = left+size*.1, y = top(x)+size*.025;
  ink.fillStyle = '#ffc21f';
  ink.beginPath();
  ink.moveTo(x-size*.028,y);
  ink.lineTo(x-size*.1,y-size*.19);
  ink.lineTo(x+size*.036,y-size*.012);
  ink.fill();
}
function draw(noun, size, edge) {
  const canvas = document.createElement('canvas'), plain = document.createElement('canvas');
  canvas.width = canvas.height = plain.width = plain.height = size;
  // A word Kale knows, or any emoji.
  const face = noun === 'unicorn' ? '🐎' : nouns.get(noun) ?? noun;
  const ink = plain.getContext('2d');
  ink.font = Math.round(size*.76)+'px '+FONT;
  ink.textAlign = 'center';
  const {actualBoundingBoxAscent:up, actualBoundingBoxDescent:down, actualBoundingBoxLeft:left, actualBoundingBoxRight:right} = ink.measureText(face);
  // Stands on the bottom edge, in the middle.
  ink.fillText(face,size/2+(left-right)/2,size-edge-Math.max(0,(size-2*edge-up-down)*.1)-down);
  if (noun === 'unicorn') horn(ink,size);
  const ctx = canvas.getContext('2d');
  if (edge) {
    for (let i=0; i<24; i++) ctx.drawImage(plain,edge*.9*Math.cos(i*Math.PI/12),edge*.9*Math.sin(i*Math.PI/12));
    ctx.globalCompositeOperation = 'source-in';
    ctx.fillStyle = '#fff';
    ctx.fillRect(0,0,size,size);
    ctx.globalCompositeOperation = 'source-over';
  }
  ctx.drawImage(plain,0,0);
  return canvas;
}
export function picture(noun) {
  if (!made.has(noun)) made.set(noun,draw(noun,256,9));
  return made.get(noun);
}
// A page-sized picture to draw on top of: the same 3D model that will be in the game.
export function pagePicture(noun, page) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = page;
  canvas.getContext('2d').drawImage(hasModel(noun) ? portrait(noun,640) : draw(noun,640,0),(page-640)/2,(page-640)/2);
  return canvas;
}

const list = text => new Set(text.split('|'));
const giant = list('skyscraper|tower');
const huge = list('building|castle|ferris-wheel|rollercoaster|pyramid|statue|windmill|lighthouse|rainbow|bridge');
const large = list('tree|palm-tree|house|tent|school|dinosaur|triceratops|elephant|giraffe|whale|rocket|train|ship|fountain|firework|dragon|snowman|planet|cloud|sun|cactus|ufo|spaceship|plane|bus|truck');
const airborne = list('cloud|sun|rainbow|planet|comet|star|balloon|hot-air-balloon|kite|bird|parrot|owl|eagle|bat|bee|butterfly|ghost|fairy|angel|plane|aeroplane|airplane|jet|helicopter|rocket|spaceship|ufo|firework|bubble|lightning|snowflake|superhero|heart|ladybird|ladybug');
export const scaleOf = noun => giant.has(noun) ? 4 : huge.has(noun) ? 2.3 : large.has(noun) ? 1.55 : 1;
export const floats = noun => airborne.has(noun);
