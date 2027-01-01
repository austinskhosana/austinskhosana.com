// The picture beside each suggestion, so a child can choose one without reading it.
import { hasModel, portrait } from './models.js';
import { colours, single } from './words.js';

// Ideas that aren't about a thing, or where the first thing named isn't the point.
const scenes = [
  [/lava|volcano/,'fire'], [/snow/,'snowflake'], [/under the sea/,'fish'], [/jungle/,'palm-tree'], [/space/,'planet'],
  [/sweets|candy/,'lollipop'], [/night/,'star'], [/jetpack/,'rocket'], [/baby dragon/,'egg'], [/hills|mountains/,'tree'], [/jump/,'kangaroo'], [/faster/,'lightning'], [/harder/,'trophy'],
];
const basics = [[/race/,'taxi'], [/fly/,'dragon']];
const match = (list, said) => list.find(([pattern]) => pattern.test(said))?.[1];

// A splash of the colour, for "Make the sky pink".
function splash(colour, size) {
  const canvas = document.createElement('canvas'), ctx = canvas.getContext('2d');
  canvas.width = canvas.height = size;
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.arc(size/2,size/2,size*.4,0,Math.PI*2);
  ctx.fill();
  return canvas;
}
function fit(picture, size, scale = 1) {
  const canvas = document.createElement('canvas'), {width, height} = picture;
  canvas.width = canvas.height = size;
  const grow = size/Math.max(width,height)*scale, w = width*grow, h = height*grow;
  canvas.getContext('2d').drawImage(picture,(size-w)/2,size-h,w,h);
  return canvas;
}
// me: a picture of the child's own hero, for "Make me giant".
export function pictureOf(line, me, size = 88) {
  const said = line.toLowerCase(), names = said.match(/[a-z-]+/g) ?? [];
  if (me && /\bme\b.*\b(giant|huge|big|bigger)\b/.test(said)) return fit(me,size);
  if (me && /\bme\b.*\b(tiny|small|smaller|little)\b/.test(said)) return fit(me,size,.5);
  // "Hot air balloons" and "ice cream" are one thing, so longer names are tried first.
  // "Turn the ball into a watermelon" is about the watermelon.
  const named = names.slice(names.indexOf('into')+1);
  const thing = named.flatMap((_, i) => [3,2,1].map(count => named.slice(i,i+count).join('-'))).map(single).find(name => name && hasModel(name));
  const colour = names.map(name => colours[name]).find(value => value?.startsWith('#'));
  const model = match(scenes,said) ?? (colour && !/\b(ride|race|add|give)\b/.test(said) ? null : thing ?? match(basics,said));
  if (model) return fit(portrait(model,size),size);
  return colour ? splash(colour,size) : null;
}
