// The words Kale knows. Anything with a picture can be raced, ridden, collected, squashed or put in the world.
const pictures = `
cat 🐈|kitten 🐈|dog 🐕|puppy 🐕|horse 🐎|pony 🐎|unicorn 🦄|cow 🐄|pig 🐖|sheep 🐑|lamb 🐑|goat 🐐|chicken 🐓|hen 🐓|chick 🐥|duck 🦆|goose 🪿|swan 🦢|turkey 🦃|rabbit 🐇|bunny 🐇|mouse 🐁|rat 🐀|hamster 🐹|hedgehog 🦔|squirrel 🐿️|fox 🦊|wolf 🐺|bear 🐻|panda 🐼|koala 🐨|lion 🦁|tiger 🐅|leopard 🐆|cheetah 🐆|elephant 🐘|rhino 🦏|hippo 🦛|giraffe 🦒|zebra 🦓|camel 🐪|llama 🦙|kangaroo 🦘|monkey 🐒|gorilla 🦍|sloth 🦥|otter 🦦|skunk 🦨|badger 🦡|deer 🦌|reindeer 🦌|buffalo 🐃|crocodile 🐊|alligator 🐊|snake 🐍|lizard 🦎|turtle 🐢|tortoise 🐢|frog 🐸|dinosaur 🦖|t-rex 🦖|trex 🦖|dino 🦖|triceratops 🦕|dragon 🐉
fish 🐠|shark 🦈|whale 🐋|dolphin 🐬|octopus 🐙|squid 🦑|crab 🦀|lobster 🦞|jellyfish 🪼|seal 🦭|penguin 🐧|bird 🐦|parrot 🦜|owl 🦉|eagle 🦅|flamingo 🦩|peacock 🦚|bat 🦇|bee 🐝|butterfly 🦋|ladybird 🐞|ladybug 🐞|bug 🐛|worm 🪱|caterpillar 🐛|snail 🐌|spider 🕷️|ant 🐜|scorpion 🦂|mosquito 🦟
ghost 👻|alien 👽|robot 🤖|monster 👾|zombie 🧟|vampire 🧛|witch 🧙|wizard 🧙|fairy 🧚|mermaid 🧜‍♀️|genie 🧞|elf 🧝|ogre 👹|goblin 👺|troll 🧌|ninja 🥷|pirate 🏴‍☠️|princess 👸|prince 🤴|king 🤴|queen 👸|superhero 🦸|hero 🦸|villain 🦹|knight 🤺|skeleton 💀|clown 🤡|astronaut 🧑‍🚀|snowman ⛄|santa 🎅|teacher 🧑‍🏫|farmer 🧑‍🌾|doctor 🧑‍⚕️|chef 🧑‍🍳|baby 👶|poo 💩|poop 💩|angel 👼|dancer 💃|footballer ⛹️
pizza 🍕|burger 🍔|hot-dog 🌭|chip 🍟|taco 🌮|sandwich 🥪|sushi 🍣|noodle 🍜|egg 🥚|cheese 🧀|bread 🍞|pancake 🥞|waffle 🧇|popcorn 🍿|cookie 🍪|biscuit 🍪|cake 🎂|cupcake 🧁|doughnut 🍩|donut 🍩|ice-cream 🍦|lollipop 🍭|sweet 🍬|candy 🍬|chocolate 🍫|apple 🍎|banana 🍌|oranges 🍊|lemon 🍋|strawberry 🍓|cherry 🍒|grape 🍇|watermelon 🍉|melon 🍈|pineapple 🍍|mango 🥭|peach 🍑|pear 🍐|kiwi 🥝|coconut 🥥|avocado 🥑|carrot 🥕|broccoli 🥦|corn 🌽|potato 🥔|tomato 🍅|onion 🧅|pepper 🌶️|kale 🥬|pumpkin 🎃|honey 🍯|juice 🧃|milk 🥛
plane ✈️|aeroplane ✈️|airplane ✈️|jet ✈️|helicopter 🚁|rocket 🚀|spaceship 🛸|ufo 🛸|train 🚂|bus 🚌|lorry 🚚|truck 🚚|tractor 🚜|motorbike 🏍️|motorcycle 🏍️|bike 🚲|bicycle 🚲|scooter 🛴|skateboard 🛹|boat ⛵|ship 🚢|submarine 🤿|canoe 🛶|ambulance 🚑|fire-engine 🚒|police-car 🚓|taxi 🚕|digger 🚜|hot-air-balloon 🎈|broom 🧹|broomstick 🧹|sled 🛷|sledge 🛷|surfboard 🏄|carpet 🧞
football ⚽|soccer-ball ⚽|basketball 🏀|tennis-ball 🎾|rugby-ball 🏉|ball ⚽|balloon 🎈|kite 🪁|teddy 🧸|teddy-bear 🧸|toy 🧸|doll 🪆|yo-yo 🪀|guitar 🎸|drum 🥁|piano 🎹|trumpet 🎺|book 📚|pencil ✏️|crayon 🖍️|paint 🎨|present 🎁|gift 🎁|crown 👑|ring 💍|diamond 💎|gem 💎|jewel 💎|crystal 💎|coin 🪙|money 💰|treasure 💰|gold-bar 🪙|key 🔑|medal 🏅|trophy 🏆|heart ❤️|bubble 🫧|star ⭐|lightning ⚡|bomb 💣|sword 🗡️|shield 🛡️|magnet 🧲|sock 🧦|shoe 👟|hat 🎩|umbrella ☂️|clock ⏰|phone 📱|computer 💻|camera 📷|lamp 💡|candle 🕯️|bed 🛏️|chair 🪑|toilet 🚽|nappy 🧷
tree 🌳|palm-tree 🌴|cactus 🌵|flower 🌸|rose 🌹|sunflower 🌻|tulip 🌷|leaf 🍃|mushroom 🍄|rainbow 🌈|cloud ☁️|sun 🌞|planet 🪐|comet ☄️|snowflake ❄️|house 🏠|castle 🏰|tent ⛺|school 🏫|skyscraper 🏢|building 🏢|tower 🗼|statue 🗽|bridge 🌉|lighthouse 🏮|windmill 🎡|ferris-wheel 🎡|rollercoaster 🎢|firework 🎆|fountain ⛲|pyramid 🛕|shell 🐚|bone 🦴|egg-cup 🥚|scarecrow 🧑‍🌾|fire 🔥|slime 🟢`;
export const nouns = new Map(pictures.split(/[|\n]/).filter(Boolean).map(entry => entry.trim().split(' ')));

const section = i => new Set(pictures.split('\n').filter(Boolean)[i].split('|').map(entry => entry.trim().split(' ')[0]));
export const animals = new Set([...section(0),...section(1)]);
export const characters = section(2);

const odd = {mice:'mouse', wolves:'wolf', geese:'goose', leaves:'leaf', knives:'knife', people:'person', octopi:'octopus', cacti:'cactus', lorries:'lorry', oranges:'oranges', elves:'elf', chips:'chip', fries:'chip', babies:'baby', stuff:'stuff', ladybugs:'ladybird', hippos:'hippo', veg:'broccoli', veggies:'broccoli', vegetable:'broccoli', vegetables:'broccoli', fruit:'strawberry', fruits:'strawberry', animals:'lion', animal:'lion', jewels:'gem', footie:'football'};
export function single(word) {
  if (odd[word]) return odd[word];
  if (nouns.has(word)) return word;
  for (const [end, swap] of [['ies','y'],['oes','o'],['es',''],['s','']]) {
    const root = word.endsWith(end) ? word.slice(0,-end.length)+swap : '';
    if (nouns.has(root)) return root;
  }
  return null;
}
const same = ['fish','sheep','deer','sushi','broccoli','popcorn','money','treasure','corn','cheese','bread','honey','milk','juice','kale','chocolate','fire','lightning','squid','jellyfish','reindeer','buffalo','oranges','slime','poo','poop','gold-bar'];
const many = {mouse:'mice', wolf:'wolves', goose:'geese', leaf:'leaves', elf:'elves', trex:'T-rexes', 't-rex':'T-rexes', chip:'chips', cactus:'cacti'};
export const plural = noun => many[noun] ?? (same.includes(noun) ? noun : (/(s|x|ch|sh)$/.test(noun) ? noun+'es' : /[^aeiou]y$/.test(noun) ? noun.slice(0,-1)+'ies' : /(potat|tomat|mang|her)o$/.test(noun) ? noun+'es' : noun+'s')).replaceAll('-',' ');
export const a = noun => same.includes(noun) && !['fish','sheep','deer','squid','jellyfish','reindeer','buffalo'].includes(noun) ? noun : (/^(a|e|i|o|un(?!i)|umb|ug)/.test(noun) ? 'an ' : 'a ')+noun.replaceAll('-',' ');

export const colours = {
  red:'#e8402f', orange:'#ff8a24', yellow:'#ffd02e', green:'#4fb84f', blue:'#3a86f0', purple:'#8d55e6', violet:'#8d55e6', pink:'#ff7fbd', brown:'#8d5c3a', black:'#2b2833', white:'#fafafa', grey:'#9aa0a8', gray:'#9aa0a8', gold:'#ffc21f', golden:'#ffc21f', silver:'#c9d1da', turquoise:'#2cc7bd', teal:'#1fa39a', lilac:'#c4a2f5', lime:'#a6e02e', navy:'#22357e', peach:'#ffb48f',
  'light-blue':'#8fd0ff', 'dark-blue':'#24418f', 'light-green':'#a5e08a', 'dark-green':'#22693c', 'dark-red':'#97202a', 'hot-pink':'#ff3f9e', 'light-pink':'#ffbfdd', 'dark-purple':'#4a2a86', rainbow:'rainbow',
};
// Parts of the game that can be painted.
const targets = {sky:'sky', grass:'ground', ground:'ground', floor:'ground', hill:'ground', land:'ground', island:'ground', sand:'ground', road:'road', track:'road', tree:'trees', plant:'trees', water:'water', river:'water', sea:'water', ocean:'water', lake:'water', lava:'water', mountain:'rock', rock:'rock', kart:'ride', car:'ride', dragon:'ride', everything:'all', world:'all', all:'all', it:'all', game:'all', place:'all'};
export const target = word => targets[word] ?? targets[word.replace(/s$/,'')] ?? null;

// Places are one of the six worlds, sometimes with their own colours and things.
const land = (world, extra = {}) => ({world, ...extra});
export const places = [
  ['space|outer-space|galaxy|universe|stars-and-planets|milky-way|mars|jupiter|saturn', land('space',{say:'Blast off! We’re in space.', name:'Space'})],
  ['moon', land('space',{float:true, say:'We’re on the moon, so jumps are floaty.', name:'Moon'})],
  ['under-the-sea|under-the-ocean|under-water|underwater|under-the-water|in-the-sea|in-the-ocean|deep-sea|seabed|sea|ocean|coral-reef|atlantis', land('sea',{say:'Glub glub. We’re under the sea.', name:'Ocean'})],
  ['volcano|lava|hot-lava|volcanoes', land('volcano',{say:'Careful, that’s hot lava.', name:'Lava'})],
  ['snow|snowy|snowing|ice|icy|winter|arctic|antarctica|north-pole|south-pole|frozen|freezing', land('snow',{say:'Brrr! It’s snowing.', name:'Snowy'})],
  ['christmas|xmas', land('snow',{things:['santa','present','reindeer'], say:'It’s Christmas! Santa’s here.', name:'Christmas'})],
  ['sweets|candy|candyland|candy-land|sweetie|sweeties|sweet-land|chocolate-land|dessert|sugar', land('candy',{say:'Everything is sweets. Please don’t lick the screen.', name:'Sweetie'})],
  ['desert|egypt|sahara|sandy', land('meadow',{paint:{ground:'#f0cf86', trees:'#7fa650', rock:'#d9a066', sky:'#5cb8ea'}, things:['cactus','camel'], say:'It’s a hot, sandy desert.', name:'Desert'})],
  ['beach|seaside|tropical|tropical-island|holiday', land('meadow',{paint:{ground:'#ffe1a0', water:'#2cc7d6'}, things:['palm-tree','crab'], say:'We’re at the beach. Mind the crabs.', name:'Beach'})],
  ['jungle|rainforest|safari', land('meadow',{paint:{ground:'#4f9d49', trees:'#1f7a45'}, things:['palm-tree','monkey'], say:'It’s a jungle out there.', name:'Jungle'})],
  ['africa|savanna|savannah|zoo', land('meadow',{paint:{ground:'#d9c25f', trees:'#6f9a3f'}, things:['giraffe','elephant','lion'], say:'Look, giraffes and elephants!', name:'Safari'})],
  ['city|town|street|streets|new-york|london|johannesburg', land('meadow',{paint:{ground:'#a9b3b8', trees:'#4d9a60'}, things:['skyscraper','taxi','house'], say:'Welcome to the big city.', name:'City'})],
  ['farm|farmyard', land('meadow',{things:['cow','pig','tractor'], say:'Moo! We’re on a farm.', name:'Farm'})],
  ['haunted|haunted-house|spooky|scary|halloween|graveyard|creepy', land('meadow',{night:true, paint:{ground:'#5a4b7a', trees:'#7b3f8f'}, things:['ghost','pumpkin','bat'], say:'Ooooh, it’s spooky.', name:'Spooky'})],
  ['fairyland|fairy-land|magic|magical|enchanted|fairytale|fairy-tale', land('meadow',{paint:{sky:'#ff9ed2', ground:'#9fdc9a', trees:'#c48bf0'}, things:['unicorn','fairy','rainbow'], say:'It’s magic here now.', name:'Magic'})],
  ['kingdom|medieval', land('meadow',{things:['castle','knight'], say:'Welcome to the kingdom.', name:'Kingdom'})],
  ['autumn|fall', land('meadow',{paint:{ground:'#d9a441', trees:'#e0632a'}, things:['pumpkin'], say:'The leaves have turned orange.', name:'Autumn'})],
  ['spring|garden|japan', land('meadow',{paint:{trees:'#ff9cc8'}, things:['flower','butterfly'], say:'Flowers are growing everywhere.', name:'Garden'})],
  ['party|birthday|birthday-party|disco', land('candy',{things:['balloon','cake','present'], say:'It’s a party!', name:'Party'})],
  ['prehistoric|jurassic|dinosaur-land|dinosaur-world', land('volcano',{things:['dinosaur','triceratops','egg'], say:'We’ve gone back to dinosaur times.', name:'Dinosaur'})],
  ['funfair|theme-park|carnival|circus', land('candy',{things:['ferris-wheel','rollercoaster','clown'], say:'Roll up! It’s a funfair.', name:'Funfair'})],
  ['hills|hill|green-hills|meadow|field|fields|forest|woods|countryside|mountain|mountains|park|nature|grass|earth|by-the-sea|green-jungle', land('meadow',{say:'Green hills, trees and blue sky.', name:''})],
];

// The three kinds of game Kale can build, and the words that ask for them.
export const kinds = {
  racer:'race|races|racing|racer|racers|drive|driving|drives|driver|kart|karts|go-kart|car|cars|lap|laps|speedway|motorbike|motorcycle|bike|bikes|skateboard|tractor|bus|grand-prix|formula-one',
  hopper:'jump|jumps|jumping|jumper|hop|hopping|climb|climbing|platform|platforms|platformer|parkour|bounce|bouncing|island|islands|leap|leaping|leaps|climbs|obstacle-course',
  dragon:'fly|flies|flying|flight|glide|gliding|soar|soaring|swim|swims|swimming|swimmer|diving|plane|aeroplane|airplane|helicopter|spaceship|jet',
};
export const hints = {
  racer:'ride|riding|slide|slides|sliding|road|track|fast|speed|wheels|train|skating|skiing|sledging|sled|scooter|rocket-car',
  hopper:'chase|chases|chased|chasing|rides|run|running|runs|escape|escaping|explore|exploring|adventure|castle|maze|treasure|mario|walk|walking|find|squash|ninja|tower|collect|collecting|eat|eats',
  dragon:'dragon|dragons|sky|wings|superhero|rocket|space-shooter|shoot|shooting|blast|zap|bird|butterfly|bee|whale|dolphin|shark|fish|mermaid|submarine',
};
// Games Kale can't build. It says so, and makes the nearest thing.
export const others = 'football|soccer|basketball|tennis|golf|rugby|cricket|netball|hockey|puzzle|jigsaw|chess|cooking|baking|fishing|shop|shopping|quiz|maths|math|spelling|hide-and-seek|card-game|board-game|dress-up|sword-fighting|boxing|wrestling|building|minecraft|roblox|fortnite|tetris|pong|snake-game|bowling|farming|drawing|dancing|singing|dance';
