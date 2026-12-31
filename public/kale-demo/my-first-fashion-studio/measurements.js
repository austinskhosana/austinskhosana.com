import { draft } from './draft.js';

// Sample body measurements in centimetres. A pattern cutter would replace these with a tested size chart.
export const sizes = [
  {label:'3–4', chest:56, arm:36, body:36},
  {label:'5–6', chest:60, arm:41, body:40},
  {label:'7–8', chest:64, arm:46, body:44},
  {label:'9–10', chest:70, arm:51, body:48},
  {label:'11–12', chest:76, arm:56, body:52},
];
export const limits = {chest:[48,90], arm:[28,68], body:[28,64]};
export const partNames = Object.keys(limits);

const closest = (part, value) => sizes.reduce((best, size) =>
  Math.abs(size[part]-value) < Math.abs(best[part]-value) ? size : best);

// A child can give a size, some measurements or both. Anything missing comes from the size.
export function resolve({size, known}) {
  const measured = partNames.find(part => known[part]);
  const match = known.chest ? closest('chest',known.chest)
    : size ?? (measured && closest(measured,known[measured]));
  if (!match) return null;
  return {size:match, chest:known.chest ?? match.chest, arm:known.arm ?? match.arm, body:known.body ?? match.body};
}

// Catches a slip of the tape before it becomes a jacket that can't be sewn.
export function doubtful({size, ...fit}) {
  const {checks} = draft(fit);
  if (checks.underarm < 14) return 'body';
  if (checks.sleeveSeam < 15) return 'arm';
  return ['arm','body'].find(part => fit[part] < .75*size[part] || fit[part] > 1.3*size[part]) ?? null;
}

const units = ['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve',
  'thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
const tens = {twenty:20, thirty:30, forty:40, fifty:50, sixty:60, seventy:70, eighty:80, ninety:90};
const spoken = {chest:/\bchest\b/, arm:/\b(?:arms?|sleeves?)\b/, body:/\b(?:body|hips?|length)\b/};

function digits(speech) {
  const out = [];
  let ten = null;
  for (const word of speech.toLowerCase().replace(/[-–—]/g,' ').replace(/’/g,"'").split(/\s+/)) {
    const [, bare, end] = word.match(/^(.*?)([.,!?]*)$/);
    const unit = units.indexOf(bare);
    if (ten !== null && unit > 0 && unit < 10) {
      out[out.length-1] = ten + unit + end;
      ten = null;
      continue;
    }
    ten = tens[bare] ?? null;
    out.push(ten !== null ? ten + end : unit >= 0 ? unit + end : word);
  }
  return out.join(' ');
}

// Turns "I'm a size eight and my arms are fifty" into {size, known:{arm:50}, unsure:[]}.
export function hear(speech) {
  const text = digits(speech);
  const known = {}, unsure = [];
  const mentions = partNames
    .map(part => ({part, at:text.search(spoken[part])}))
    .filter(({at}) => at >= 0)
    .sort((a,b) => a.at-b.at);

  let rest = text;
  const sized = text.match(/\b(?:sizes?|aged?|wear|i'm|i am)\s+(?:an?\s+)?(?:sizes?\s+|aged?\s+)?(\d+)(?:\s*(?:to|or)?\s*\d+\b)?(?!\s*(?:cm|cent|inch))/);
  let years = sized ? Number(sized[1]) : NaN;
  if (years >= 3 && years <= 12) rest = text.replace(sized[0], ' '.repeat(sized[0].length));
  else if (!mentions.length) years = Number(text.match(/\d+/)?.[0]);

  const numbers = [...rest.matchAll(/\d+(?:\.\d+)?/g)].map(match => ({at:match.index, value:Number(match[0])}));
  const numberFirst = mentions.length && numbers.length && numbers[0].at < mentions[0].at;
  mentions.forEach(({part, at}, i) => {
    const number = numberFirst
      ? numbers.findLast(n => n.at < at && n.at > (mentions[i-1]?.at ?? -1))
      : numbers.find(n => n.at > at && n.at < (mentions[i+1]?.at ?? Infinity));
    if (!number) return;
    const value = Math.round(/\binch(?:es)?\b/.test(text) ? number.value*2.54 : number.value);
    if (value >= limits[part][0] && value <= limits[part][1]) known[part] = value;
    else unsure.push(part);
  });
  const size = years >= 3 && years <= 12 ? sizes[Math.ceil(years/2)-2] : null;
  return {size, known, unsure};
}
