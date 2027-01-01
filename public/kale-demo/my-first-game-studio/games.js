import { racer } from './racer.js';
import { hopper } from './hopper.js';
import { dragon } from './dragon.js';

// The walkthrough's script: each game, and the prompts that change it.
const worlds = {
  meadow:'Green hills are back.',
  space:'Blast off! We’re in space now.',
  candy:'Everything is candy. Please don’t lick the screen.',
  snow:'Brrr! It’s snowing.',
  volcano:'Careful, that’s hot lava.',
  sea:'Glub glub. We’re under the sea.',
};
const to = (say, world, reply = worlds[world]) => ({say, world, reply});
const add = (say, set, reply) => ({say, set, reply});

export const games = {
  racer:{
    label:'Racing', make:racer, laying:'Laying the race track…',
    more:['Race against sharks','Collect bananas instead of stars','Make it nighttime','Let me ride a unicorn','Add skyscrapers','Make me giant','Make the sky pink','Go faster'], idea:'A kart race through the hills', world:'meadow', colour:'#e4efd2',
    building:['Shaping the hills…','Laying the race track…','Waking up the other racers…'],
    how:'Steer with your finger, a mouse or the arrow keys',
    prompts:[
      to('Put it in space on a rainbow road','space','Blast off! Your road is a rainbow now.'),
      add('Race against dinosaurs','dinosaurs','Five dinosaurs just joined the race. Run!'),
      add('Put rockets on my kart','rockets','Rockets on! Hold Boost to fire them.'),
      to('Make everything out of candy','candy'),
      add('Add giant jumps','jumps','Giant jumps are on the track. Hold on!'),
      to('Race past a volcano','volcano'), to('Make it snow','snow'), to('Race under the sea','sea'), to('Take me back to the hills','meadow'),
    ],
  },
  hopper:{
    label:'Jumping', make:hopper, laying:'Floating the islands…',
    more:['Collect pizza instead of stars','Let me squash ghosts','Make it nighttime','Add a castle and unicorns','Make the islands purple','Make me tiny','Make it harder'], idea:'Jump across islands made of candy', world:'candy', colour:'#fbdde8',
    building:['Stirring the chocolate…','Floating the islands…','Hiding the stars…'],
    how:'Hold where you want to run, or use the arrow keys and space',
    prompts:[
      add('Give me a jetpack','jetpack','Jetpack on! Jump, then hold Fly.'),
      to('Turn it into a green jungle by the sea','meadow','Trees are growing, and there’s the sea.'),
      add('Add big bouncy mushrooms','mushrooms','Boing! Land on one and see how high you go.'),
      add('Fill it with slimes to squash','slimes','Slimes are here. Jump on their heads.'),
      to('Float it in space','space'),
      to('Cover it in snow','snow'), to('Make a volcano land','volcano'), to('Put it under the sea','sea'), to('Turn it back into candy','candy'),
    ],
  },
  dragon:{
    label:'Flying', make:dragon, laying:'Raising the mountains…',
    more:['Collect doughnuts','Let me ride a bee','Zap aliens','Make it nighttime','Add hot air balloons','Make the sky pink','Go faster'], idea:'Fly a dragon through the mountains', world:'meadow', colour:'#d8eaf4',
    building:['Raising the mountains…','Filling the river…','Hatching your dragon…'],
    how:'Point where you want to fly, or use the arrow keys',
    prompts:[
      to('Turn the river into lava','volcano','Careful, that river is hot lava now.'),
      add('Let my dragon breathe fire','fire','Hold Fire to pop the balloons.'),
      add('Give it three baby dragons','babies','Three babies hatched, and they’re following you.'),
      to('Fly through space','space'),
      to('Make the mountains out of candy','candy'), to('Make it snow','snow'), to('Fly under the sea','sea'), to('Take me back to the mountains','meadow','The green mountains are back.'),
    ],
  },
};

export const growing = {
  meadow:'Growing the grass and trees…', space:'Switching off the gravity…', candy:'Stirring the chocolate…',
  snow:'Waiting for the snow to settle…', volcano:'Warming up the lava…', sea:'Filling it with water…',
};
