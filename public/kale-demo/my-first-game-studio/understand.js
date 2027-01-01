// Turns what a child says into a game. It knows a lot of words, but it isn't an AI model: everything runs on the page.
import { a, animals, characters, colours, hints, kinds, nouns, others, places, plural, single, target } from './words.js';

const list = text => text.split('|');
const has = (text, word) => list(text).includes(word);
const upper = text => text.charAt(0).toUpperCase()+text.slice(1);
const both = items => items.length < 3 ? items.join(' and ') : items.slice(0,-1).join(', ')+' and '+items.at(-1);

/* ---------- Tidying the sentence ---------- */

const phrases = [...new Set([
  ...places.flatMap(([names]) => list(names)), ...nouns.keys(), ...Object.keys(colours),
  ...Object.values(kinds).flatMap(list), ...Object.values(hints).flatMap(list), ...list(others),
])].filter(phrase => phrase.includes('-')).sort((x, y) => y.length-x.length)
  .map(phrase => [new RegExp('\\b'+phrase.split('-').join('[ -]')+'(?=s?\\b)','g'),phrase]);
function tidy(text) {
  let line = ' '+text.toLowerCase().replace(/[’']/g,'').replace(/[.!?;:]+/g,' , ').replace(/,/g,' , ').replace(/[^a-z0-9, -]/g,' ')+' ';
  line = line
    .replace(/\b(replace|swap) (.+?) (with|for) /g,' without $2 , add ')
    .replace(/\binstead of\b/g,' , without ')
    .replace(/\b(?:change|turn|make|swap) (?:all )?(?:the |my )?(stars?|coins?) (?:into |to |in to )?(?:an? )?(?=[a-z])/g,' collect ')
    .replace(/\btake (?!me\b|us\b|it\b|away\b|out\b|off\b)([a-z ]+?) (away|out|off)\b/g,' without $1 , ')
    .replace(/\b(take away|take out|take off|get rid of|dont want|do not want|dont like|no more|there are no|delete|remove|lose|turn off|stop)\b/g,' without ')
    .replace(/\bi am\b/g,'im').replace(/\bi wanna\b/g,'i want to').replace(/\bgonna\b/g,'going to');
  for (const [pattern, phrase] of phrases) line = line.replace(pattern,phrase);
  return line.trim().split(/\s+/).filter(Boolean);
}

/* ---------- What the words do ---------- */

const NO = 'no|without|not';
const ENDNO = ',|but|add|make|then|with|put|instead|give|turn';
const COLLECT = 'collect|collecting|collects|eat|eating|eats|catch|catching|catches|grab|grabbing|find|finding|finds|gather|gathering|get|getting|hunt|hunting|pick|picking|deliver|delivering';
const CROWD = 'against|versus|vs|chased|fight|fighting|fights|squash|squashing|squish|stomp|avoid|avoiding|dodge|dodging|escape|escaping|escapes|beat|beating|battle|battling|zap|zapping|shoot|shooting|pop|popping|blast|blasting|from|enemy|enemies|baddies|baddie|over|bash|defeat|attack|attacked';
const RIDE = 'ride|riding|rides|drive|driving|drives|fly|flying|flies|on|sit|sitting|pilot';
const HERO = 'im|as|be|play-as|star|starring|about|hero|become|into';
const THING = 'add|with|put|full|lots|loads|more|have|having|has|everywhere|some|where|need|want|of|give';
const BREAK = 'in|through|while|but|then|inside|across|around|to|at|past|under';
const DOES = 'who|that|which|jumps|jumping|drives|driving|flies|flying|races|racing|runs|running|rides|riding|swims|swimming|climbs|climbing|collecting|collects|escaping|trying|looking|exploring|finding|saving|eating|hunting';
const VEHICLES = 'plane|aeroplane|airplane|jet|helicopter|rocket|spaceship|ufo|train|bus|lorry|truck|tractor|motorbike|motorcycle|bike|bicycle|scooter|skateboard|boat|ship|submarine|canoe|ambulance|fire-engine|police-car|taxi|digger|broom|broomstick|sled|sledge|surfboard|carpet';
const FEATURES = {racer:['rockets','dinosaurs','jumps'], hopper:['jetpack','mushrooms','slimes'], dragon:['fire','babies']};
const featureSays = {
  rockets:'Rockets on! Hold Boost to fire them.', dinosaurs:'Five dinosaurs just joined the race. Run!', jumps:'Giant jumps are on the track. Hold on!',
  jetpack:'Jetpack on! Jump, then hold Fly.', mushrooms:'Boing! Land on a mushroom and see how high you go.', slimes:'Slimes are here. Jump on their heads.',
  fire:'Hold Fire to pop the balloons.', babies:'Three babies hatched, and they’re following you.',
};
const materials = {chocolate:'#7a4a2e', gold:'#ffc21f', ice:'#a9e1f7', lava:'#ff5a14', candy:'#ff7fbd', sweets:'#ff7fbd', cheese:'#ffd24a', grass:'#6fbf52', sand:'#f0cf86', rainbow:'rainbow', rainbows:'rainbow', snow:'#ffffff', jelly:'#ff5d7a', bananas:'#ffe04a', water:'#43b2de', wood:'#a9713f', metal:'#b4bcc6', diamonds:'#a5ecff', slime:'#8fd13f', marshmallow:'#ffe3ee', marshmallows:'#ffe3ee', milk:'#fffdf5', pizza:'#f0a03c'};
// The world each material belongs in, for a new game that doesn't say where it is.
const homes = {candy:'candy', sweets:'candy', chocolate:'candy', jelly:'candy', marshmallow:'candy', marshmallows:'candy', ice:'snow', snow:'snow', lava:'volcano'};
const featureGone = {rockets:'The rockets are gone.', dinosaurs:'The dinosaurs went home.', jumps:'The jumps are gone.', jetpack:'No more jetpack.', mushrooms:'The mushrooms are gone.', slimes:'The slimes are gone.', fire:'No more fire.', babies:'The babies flew home.'};
const partNames = {sky:'The sky is', ground:'The ground is', road:'The road is', trees:'The trees are', water:'The water is', rock:'The mountains are', all:'Everything is'};
const kindNames = {racer:'racing', hopper:'jumping', dragon:'flying'};

export const plain = (kind, world, extra = {}) => ({kind, world, on:[], things:[], crowd:[], collect:[], ride:null, hero:null, paint:{}, night:false, rain:false, float:false, speed:1, size:1, level:0, seed:0, land:'', place:[], drawn:false, ...extra});

function kindOf(words) {
  const score = {racer:0, hopper:0, dragon:0};
  let first = true;
  words.forEach((word, i) => {
    if (has(NO,words[i-1] ?? '') || nouns.has(word) && words.slice(Math.max(0,i-2),i).some(other => has(COLLECT,other))) return;
    for (const kind in kinds) {
      if (has(kinds[kind],word)) { score[kind] += first ? 3.5 : 3; first = false; }
      else if (has(hints[kind],word)) score[kind] += word === 'dragon' ? 2 : 1;
    }
  });
  const [best, most] = Object.entries(score).sort((x, y) => y[1]-x[1])[0];
  return most ? best : null;
}

// Returns the new game and what Kale says, or a command such as undo.
export function understand(text, now = null) {
  let line = text.trim();
  const says = [];
  let title = null;
  const named = line.match(/\b(?:call|name)\s+(?:it|this|the game|my game)\s+(.+?)[.!]*$/i);
  if (named) {
    title = upper(named[1].trim()).slice(0,32);
    line = line.slice(0,named.index);
    says.push('It’s called '+title+' now.');
  }
  const words = tidy(line), joined = words.join(' ');
  if (now && /^(please )?(undo|go back|change it back|put it back|undo (that|it))( please)?$/.test(joined)) return {command:'undo'};
  if (now && /^(please )?(save|save (it|this|my game|the game)|im (done|finished)|its (done|finished)|finished|done)( please)?$/.test(joined)) return {command:'save'};
  if (now && /^(play|start|go|lets play|play (it|the game|my game)|play again)$/.test(joined)) return {command:'play'};

  /* Which kind of game? Once there is one, only a clear request changes it. */
  let kind = now?.kind ?? kindOf(words) ?? 'hopper', switched = false;
  if (now) {
    const ask = joined.match(/\b(?:turn|change|make) (?:it|this|the game|my game)(?: into| to| in to)?(?: an?)?((?: [a-z-]+){0,3})$/) ?? joined.match(/\b(?:turn|change|make) (?:it|this|the game|my game)(?: into| to)? an? ([a-z -]*?(?:game|race|platformer))\b/) ?? joined.match(/\b(?:an?|do) ([a-z -]*?(?:game|race|platformer)) instead\b/) ?? joined.match(/\bi want to ((?:race|drive|fly|swim|climb)\b.*)$/) ?? joined.match(/^([a-z]+(?:ing)?)(?: game)? instead$/);
    const wish = ask && /\b(game|race|racing|platformer|flying|jumping|driving|climbing|drive|fly|swim|climb|platform)\b/.test(ask[1]) ? kindOf(ask[1].trim().split(' ')) : null;
    if (wish && wish !== kind && !(kind === 'hopper' && /^fly\b/.test(ask[1]))) { kind = wish; switched = true; }
  }
  const said = pattern => pattern.test(joined);
  const game = now ? structuredClone(now) : plain(kind,'');
  if (switched) Object.assign(game,{kind, on:[], ride:null});
  if (switched) says.push('It’s a '+kindNames[kind]+' game now.');
  if (!now) game.seed = [...joined].reduce((sum, letter) => (sum*31+letter.charCodeAt(0))%997,7)+1;

  const used = new Set();
  const no = [];
  let off = false;
  words.forEach((word, i) => {
    if (has(NO,word) && !(word === 'not' && words[i+1] === 'too')) off = true;
    else if (has(ENDNO,word) || (word === 'and' && ['a','an','add','make'].includes(words[i+1]))) off = false;
    no[i] = off;
  });
  const next = (i, test, reach) => { for (let j=i+1; j<=i+reach && j<words.length; j++) if (test(words[j])) return j; return -1; };
  const back = (i, test, reach) => { for (let j=i-1; j>=i-reach && j>=0; j--) if (test(words[j])) return j; return -1; };
  const turnOn = (feature, on = true) => {
    if (!FEATURES[kind].includes(feature)) return false;
    if (game.on.includes(feature) === on) return true;
    game.on = on ? [...game.on,feature] : game.on.filter(name => name !== feature);
    says.push(on ? featureSays[feature] : featureGone[feature]);
    return true;
  };

  /* "Make the road out of chocolate", "normal colours", "make the dragon a shark" */
  const made = joined.match(/\b([a-z]+) (?:out of|made of|made from|into|from) ([a-z-]+)\b/);
  if (made && target(made[1]) && !['all','ride'].includes(target(made[1])) && materials[made[2]] && !(target(made[1]) === 'water' && made[2] === 'lava') && !(made[1].startsWith('mountain') && /sweet|candy/.test(made[2]))) {
    const part = target(made[1]);
    game.paint = {...game.paint,[part]:materials[made[2]]};
    says.push(partNames[part]+' made of '+made[2].replaceAll('-',' ')+' now.');
    words.forEach((word, i) => { if (word === made[1] || word === made[2]) used.add(i); });
  }
  if (now && said(/\b(normal|old|usual) (colours?|colors?)\b/)) { game.paint = {}; says.push('The colors are back to normal.'); }
  const swapped = joined.match(/\b(?:make|turn|change) (?:the |my )?(dragon|kart|car|slimes?|balloons?|rivals|racers|baddies|monsters) (?:into |to |in to |be )?(?:an? |some )?([a-z-]+)$/);
  let swap = null;
  if (swapped && single(swapped[2])) {
    swap = [['dragon','kart','car'].includes(swapped[1]) ? 'ride' : 'crowd',single(swapped[2])];
    words.forEach((word, i) => used.add(i));
  }
  const resize = joined.match(/\b(trees?|mountains?|road|track|islands?|hills?|water|sky)\b.*\b(bigger|taller|smaller|wider|longer|shorter|higher)\b/);
  if (now && resize) return {game, title, changed:false, heard:true, says:['I can’t change the size of the '+resize[1]+' yet. I can change the color, or add things around it.']};
  if (now && kind === 'racer' && said(/\bwithout (the |any |all )*(rivals?|racers?|others?|other racers|karts?)\b/)) return {game, title, changed:false, heard:true, says:['A race needs someone to beat. Tell me who, and I’ll swap them in.']};

  /* Colours: "a pink sky", "make the sky pink", "make everything purple" */
  words.forEach((word, i) => {
    if (!colours[word] || used.has(i)) return;
    let j = next(i,other => target(other),1);
    if (j < 0) j = next(i,other => target(other),2);
    if (j >= 0 && words.slice(i+1,j).some(other => colours[other] || single(other) || other === ',')) j = -1;
    if (j < 0 && i+1 < words.length && single(words[i+1])) { used.add(i); return; }
    if (j < 0) j = back(i,other => target(other) && !used.has(words.indexOf(other)),4);
    if (word === 'rainbow' && j < 0) return;
    if (j < 0 && !now) return;
    const part = j < 0 ? 'all' : target(words[j]);
    used.add(i);
    if (j >= 0) used.add(j);
    if (no[i]) { delete game.paint[part]; return; }
    game.paint = {...game.paint,[part]:colours[word]};
    const thing = part === 'ride' ? 'Your '+(kind === 'dragon' ? 'dragon' : 'kart')+' is' : partNames[part];
    says.push(thing+' '+word.replace('-',' ')+' now.');
  });

  /* Places */
  let place = null;
  words.forEach((word, i) => {
    if (used.has(i)) return;
    const found = places.find(([names]) => has(names,word));
    if (!found) return;
    // "Collect sweets" is about sweets, not a land made of them.
    if (['sweets','candy','volcano','ice'].includes(word) && back(i,other => has(COLLECT,other),2) >= 0) return;
    if (word === 'fall' || word === 'magic' && words[i+1] === 'carpet') return;
    if (['snow','ice'].includes(word) && no[i] || no[i]) { used.add(i); if (game.world === found[1].world) { game.world = 'meadow'; says.push('Okay, back to green hills.'); } return; }
    used.add(i);
    // A place with more character wins over plain hills.
    if (place && (place.world !== 'meadow' || place.name) && found[1].world === 'meadow') {
      if (found[1].things) game.things = [...new Set([...game.things,...found[1].things])];
      return;
    }
    place = found[1];
  });
  if (place) {
    const {world, things = [], paint = {}, night = false, float, say} = place;
    const asked = Object.fromEntries(Object.entries(game.paint).filter(([part]) => says.some(line => line.startsWith(partNames[part] ?? '~')) || part === 'ride'));
    const change = game.world !== world || things.length || Object.keys(paint).length || Object.keys(game.paint).length || game.night !== night;
    Object.assign(game,{world, night, paint:{...paint,...asked}, float:float ?? (now ? game.float : false)});
    if (now?.place) game.things = game.things.filter(thing => !now.place.includes(thing));
    game.place = things;
    game.land = place.name;
    game.things = [...new Set([...things,...game.things])];
    if (change) says.push(say);
  }

  /* Powers and moods */
  const without = pattern => { const found = joined.match(pattern); return found ? no[joined.slice(0,found.index).split(' ').filter(Boolean).length] : false; };
  const mark = pattern => words.forEach((word, i) => { if (pattern.test(word)) used.add(i); });
  if (kind === 'racer') {
    if (said(/\b(rockets?|boost|boosters?|turbo|nitro)\b/) && !/\b(ride|riding|fly|flying|drive|driving|in|on) (a |the )?(space )?rocket\b/.test(joined) && !/collect\w* (the )?rockets?/.test(joined)) { turnOn('rockets',!without(/\b(rockets?|boost|boosters?|turbo|nitro)\b/)); mark(/^rockets?$/); }
    if (said(/\b(jumps|ramps?|stunts?|loops?)\b/)) turnOn('jumps',!without(/\b(jumps|ramps?|stunts?|loops?)\b/));
  }
  if (kind === 'hopper') {
    if (said(/\b(jetpacks?|jet packs?|fly|flying|rocket boots|rocket pack)\b/)) turnOn('jetpack',!without(/\b(jetpacks?|jet packs?|fly|flying)\b/));
    if (said(/\b(mushrooms?|trampolines?|bouncy|bouncier|springs?)\b/) && !/collect\w* (the )?mushrooms?/.test(joined)) { turnOn('mushrooms',!without(/\b(mushrooms?|trampolines?|bouncy)\b/)); mark(/^mushrooms?$/); }
    if (said(/\b(slimes?|monsters?|enem(y|ies)|baddies?|bad guys)\b/)) { turnOn('slimes',!without(/\b(slimes?|monsters?|enem(y|ies)|baddies?|bad guys)\b/)); mark(/^slimes?$/); }
  }
  if (kind === 'dragon') {
    if (said(/\b(breathes?|breathing|fire|fireballs?|flames?|lasers?|shoot|shooting|zap|blast)\b/)) { turnOn('fire',!without(/\b(breathes?|breathing|fire|fireballs?|flames?|lasers?)\b/)); mark(/^fire$/); }
    if (said(/\b(bab(y|ies)|friends?)\b/)) { turnOn('babies',!without(/\b(bab(y|ies)|friends?)\b/)); mark(/^bab(y|ies)$/); if (said(/baby dragons?/)) mark(/^dragons?$/); }
  }
  if (now && said(/\bsuperpowers?|powers?\b/) && !says.length) turnOn(FEATURES[kind].find(feature => !game.on.includes(feature)) ?? FEATURES[kind][0]);
  if (said(/\b(higher|jump high|really high|low gravity|floaty|no gravity|moon jump|float|floating)\b/) && kind !== 'dragon' && !said(/floating islands?/) && !said(/float it/)) {
    if (kind === 'racer') turnOn('jumps');
    if (!game.float) says.push('Jumps are higher and floatier.');
    game.float = true;
  }
  if (game.float && said(/\b(normal|less|more|stop|without) (gravity|jumps?|jumping|floating|floaty)\b/)) { game.float = false; says.push('Back to normal jumps.'); }
  if (said(/\b(night|nighttime|night time|midnight|dark|starry)\b/) && !place?.night) {
    const night = !without(/\b(night|nighttime|midnight|dark|starry)\b/);
    if (game.night !== night) says.push(night ? 'It’s nighttime. Look at the stars.' : 'The sun is up.');
    game.night = night;
  }
  if (said(/\b(day|daytime|day time|sunny|sunshine|morning)\b/) && !said(/birthday/) && game.night) { game.night = false; says.push('The sun is up.'); }
  if (said(/\b(sunset|sunrise|evening)\b/)) { game.night = false; game.paint = {...game.paint, sky:'#ff8a5c'}; says.push('What a sunset!'); mark(/^sun$/); }
  if (said(/\b(rain|raining|rainy|storm|stormy|thunder)\b/)) {
    const rain = !without(/\b(rain|raining|rainy|storm|stormy|thunder)\b/);
    if (game.rain !== rain) says.push(rain ? 'Splish splash, it’s raining.' : 'The rain stopped.');
    game.rain = rain;
  }
  const nudge = (key, amount, low, high, up, downwards) => {
    const value = Math.min(high,Math.max(low,+(game[key]+amount).toFixed(2)));
    if (value !== game[key]) says.push(amount > 0 ? up : downwards);
    game[key] = value;
  };
  if (said(/\b(slower|slow|slow down|slowly|too fast)\b/)) nudge('speed',-.25,.5,1.75,'','A bit slower now.');
  else if (said(/\b(faster|fast|fastest|speedy|quick|quicker|speed up|too slow|speed)\b/)) nudge('speed',said(/\b(super|really|very|fastest)\b/) ? .5 : .25,.5,1.75,'Hold on, it’s faster now.','');
  if (said(/\b(easier|easy|too hard|too difficult)\b/) && !said(/too easy/)) nudge('level',-1,-1,1,'','I made it easier.');
  else if (said(/\b(harder|hard|difficult|too easy|tricky|trickier)\b/)) nudge('level',1,-1,1,'It’s trickier now. Good luck!','');
  const big = 'giant|huge|big|bigger|massive|enormous|gigantic|larger', small = 'tiny|small|smaller|little|mini|teeny';
  const me = '(?:me|im|hero|to be|character|player|myself)';
  const sized = joined.match(new RegExp('\\b'+me+'(?: is| a| an| really| super| very| much| as)* ('+big+'|'+small+')\\b')) ?? joined.match(new RegExp('\\b('+big+'|'+small+') (?:hero|me|character|player)\\b'));
  if (sized && has(big,sized[1])) nudge('size',.5,.6,2,'You’re giant!','');
  else if (sized) nudge('size',-.4,.6,2,'','You’re tiny!');

  /* Everything with a picture */
  const added = {things:[], crowd:swap?.[0] === 'crowd' ? [swap[1]] : [], collect:[]}, removed = [];
  let role = null, ride = swap?.[0] === 'ride' ? swap[1] : null, hero = null;
  words.forEach((word, i) => {
    if (word === ',' || word === 'and') return;
    if (used.has(i)) { role = null; return; }
    const noun = single(word), many = noun && word !== noun || word === 'fish' || word === 'sheep';
    const before = words[i-1], after = words[i+1];
    if (!noun || (word === 'hero' || word === 'star' && !['a','the'].includes(before))) {
      if (has(CROWD,word) && !(word === 'over' && kind !== 'hopper') && !(word === 'from' && !/escape|run|away|hide|hiding/.test(joined))) role = 'crowd';
      else if (has(COLLECT,word)) role = 'collect';
      else if (has(RIDE,word)) role = 'ride';
      else if (has(HERO,word) && !(word === 'into' && !/turn me|make me|change me/.test(joined)) && !(word === 'as' && words[i-2] === 'as')) role = 'hero';
      else if (has(THING,word)) role = has('of|some|want',word) && role ? role : 'thing';
      else if (has(BREAK,word)) role = null;
      return;
    }
    if (noun === 'dragon' && kind === 'dragon' && role !== 'crowd' && role !== 'collect' && !many) {
      if (game.ride === 'self') { game.ride = null; says.push('You’re riding a dragon.'); }
      return;
    }
    if (['castle','island'].includes(noun) && kind === 'hopper' && !now) return;
    if (no[i]) { removed.push(noun); return; }
    let as = role;
    if (after === 'racing' && !many && !now && !hero && ['a','an','the','my'].includes(before)) as = 'hero';
    else if (after === 'race' || after === 'racing') as = kind === 'racer' && noun !== 'space' ? 'crowd' : as;
    if (after === 'to' && has(CROWD,words[i+2] ?? '')) as = 'crowd';
    else if (has('that|who|which',after ?? '') && /^(chas|attack|want|try|eat|fight|hunt)/.test(words[i+2] ?? '')) as = 'crowd';
    else if (has('chasing|chase|chases|attacks|attacking|attack',after ?? '') || (has('are|is',after ?? '') && /^(chas|attack|hunt)/.test(words[i+2] ?? ''))) as = 'crowd';
    else if (!many && !as && !now && has(DOES,after ?? '')) as = 'hero';
    if (as === 'thing' && !many && !now && !hero && has(DOES,after ?? '') && ['a','an'].includes(before)) as = 'hero';
    if (!now && !as && !many && !hero && characters.has(noun)) as = 'hero';
    if (!now && kind === 'racer' && many && (!as || as === 'thing') && (characters.has(noun) || animals.has(noun))) as = 'crowd';
    if ((!as || as === 'thing') && has(VEHICLES,noun) && !many && kind !== 'hopper' && !ride) as = 'ride';
    if (as === 'ride' && many) as = 'thing';
    if (as === 'hero' && many) as = 'thing';
    if (as === 'ride') { ride = noun; role = null; }
    else if (as === 'hero') { hero = noun; role = null; }
    else added[as === 'crowd' || as === 'collect' ? as : 'things'].push(noun);
  });

  for (const noun of removed) {
    const held = ['things','crowd','collect'].find(key => game[key].includes(noun));
    if (held) {
      game[held] = game[held].filter(name => name !== noun);
      if (held === 'crowd' && !game.crowd.length && kind === 'hopper') game.on = game.on.filter(name => name !== 'slimes');
      says.push('Bye bye, '+plural(noun)+'.');
    } else if (game.ride === noun) { game.ride = null; says.push('No more '+noun+'.'); }
    else if (/dino|trex|t-rex/.test(noun)) turnOn('dinosaurs',false);
    else if (noun === 'balloon') turnOn('fire',false);
  }
  const dino = noun => ['dinosaur','dino','t-rex','trex'].includes(noun);
  if (kind === 'racer') for (const key of ['crowd','things']) if (added[key].some(dino)) {
    added[key] = added[key].filter(noun => !dino(noun));
    turnOn('dinosaurs');
    game.crowd = [];
  }
  if (added.crowd.length) {
    const crowd = [...new Set(added.crowd)].slice(0,3), names = both(crowd.map(plural));
    game.crowd = crowd.filter(noun => !(noun === 'slime' || noun === 'monster' && kind === 'hopper' || noun === 'balloon' && kind === 'dragon'));
    const needs = {hopper:'slimes', dragon:'fire'}[kind];
    if (needs) { game.on = [...new Set([...game.on,needs])]; }
    else game.on = game.on.filter(name => name !== 'dinosaurs');
    for (const line of [featureSays.slimes,featureSays.fire]) if (says.includes(line)) says.splice(says.indexOf(line),1);
    says.push({racer:'You’re racing '+names+' now.', hopper:'Watch out for the '+names+'. Jump on them to squash them.', dragon:'Hold Fire to zap the '+names+'.'}[kind]);
  }
  if (added.collect.length) {
    const collect = [...new Set(added.collect)].slice(0,3);
    game.collect = collect.filter(noun => noun !== 'star');
    says.push('Collect all the '+both(collect.map(plural))+'.');
  }
  if (added.things.length) {
    const fresh = [...new Set(added.things)].filter(noun => !game.things.includes(noun));
    game.things = [...fresh,...game.things].slice(0,6);
    if (fresh.length) says.push(upper(both(fresh.slice(0,3).map(plural)))+(same(fresh) ? ' is' : ' are')+' popping up everywhere.');
  }
  if (ride) {
    const own = {racer:['kart','car'], dragon:['dragon'], hopper:[]}[kind].includes(ride);
    if (game.ride !== (own ? null : ride)) says.push('You’re riding '+a(ride)+'.');
    game.ride = own ? null : ride;
  }
  if (hero) {
    game.hero = hero;
    game.drawn = false;
    if (now) says.push('You’re '+a(hero)+' now.');
  }

  /* Filling the gaps in a brand new game */
  if (!now) {
    // Superheroes and birds don't need a dragon to fly.
    if (kind === 'dragon' && hero && !ride && !words.includes('dragon')) game.ride = 'self';
    // "Islands made of candy" is candy land, already in its own colors. A cheese track runs through green hills.
    if (!game.world && made && Object.keys(game.paint).length) {
      game.world = homes[made[2]] ?? 'meadow';
      if (['candy','sweets','snow'].includes(made[2])) delete game.paint[target(made[1])];
    }
    if (!game.world) game.world = said(/\b(swim|swims|swimming|submarine|mermaid)\b/) ? 'sea' : ['meadow','candy','space','snow','volcano','sea'][kind === 'hopper' ? game.seed%6 : game.seed%3*2%6];
    const cant = words.find(word => has(others,word));
    const opener = (cant ? 'I can’t make '+cant.replaceAll('-',' ')+' games yet, so I turned it into ' : 'Here’s ')+describe(game)+'.';
    const how = says.filter(line => /Hold|Jump|Boing|squash|Fly|zap/.test(line)).slice(0,1);
    return {game, title:title ?? makeTitle(game), says:[opener,...how], heard:Boolean(kindOf(words) || says.length || hero || ride)};
  }
  const changed = JSON.stringify(game) !== JSON.stringify(now);
  // Nothing new to say: either it's done already, or Kale didn't follow.
  const heard = says.length > 0 || used.size > 0 || words.some(word => single(word) || target(word)) && !said(/\b(can|could|make|how|why|what)\b/) || Object.values(FEATURES).flat().some(feature => joined.includes(feature.slice(0,-1)));
  return {game, title, heard, changed:changed || Boolean(title), says:says.length ? says : [heard ? 'It’s like that already. What else shall we change?' : 'I don’t know how to do that yet. Try a place, a color, an animal, or something to collect.']};
}
const same = nouns => nouns.length === 1 && plural(nouns[0]) === nouns[0] && !['fish','sheep','deer','squid','reindeer','buffalo','oranges','jellyfish'].includes(nouns[0]);

const worldNames = {meadow:'green hills', space:'space', candy:'a land of candy', snow:'the snow', volcano:'a land of lava', sea:'the sea'};
export function describe({kind, world, crowd, collect, ride, on, night, things, land}) {
  const at = {Beach:'at the beach', Jungle:'in the jungle', Desert:'in the desert', City:'in the city', Farm:'on a farm', Spooky:'in a spooky land', Magic:'in fairyland', Kingdom:'in a kingdom', Autumn:'in autumn', Garden:'in a garden', Party:'at a party', Dinosaur:'in dinosaur times', Carnival:'at a carnival', Funfair:'at a carnival', Safari:'on safari', Christmas:'at Christmas', Moon:'on the moon'}[land];
  const where = at ? ' '+at : world === 'sea' ? ' under the sea' : world === 'space' ? ' in space' : world === 'meadow' ? '' : ' in '+worldNames[world];
  const base = kind === 'racer' ? 'a race' : kind === 'hopper' ? 'a jumping game' : world === 'sea' ? 'a swimming game' : 'a flying game';
  const rivals = crowd.length ? (kind === 'racer' ? ' against ' : ' with ')+both(crowd.map(plural)) : on.includes('dinosaurs') ? ' against dinosaurs' : '';
  const extras = [ride && ride !== 'self' && a(ride)+' to ride', collect.length && both(collect.map(plural))+' to collect', !rivals && !collect.length && things.length && both(things.slice(0,3).map(plural))].filter(Boolean);
  return base+rivals+where+(night ? ' at night' : '')+(extras.length ? ', with '+both(extras) : '');
}
export function makeTitle({kind, world, crowd, ride, hero, things, collect, on, place = [], land}) {
  const who = crowd[0] ?? (ride === 'self' ? null : ride) ?? hero ?? (on.includes('dinosaurs') ? 'dinosaur' : null) ?? collect[0] ?? things.find(noun => !place.includes(noun)) ?? '';
  const where = land || ({space:'Space', candy:'Candy', snow:'Snowy', volcano:'Lava', sea:'Ocean'}[world] ?? '');
  const what = {racer:'Race', hopper:'Jump', dragon:world === 'sea' ? 'Swim' : who ? 'Flight' : 'Dragon Flight'}[kind];
  const words = [where,who.split('-').map(upper).join(' '),what].filter((word, i, all) => word && word.toLowerCase() !== all[i+1]?.toLowerCase());
  return words.join(' ').split(' ').length < 2 ? {racer:'Super Race', hopper:'Super Jump', dragon:'Super Flight'}[kind] : words.join(' ');
}
