// Every world is a set of colours for the same named parts, so any game can move to any world.
// road: 1 rainbow, 2 stripes, 3 tarmac with kerbs. glow: parts that give off light.
export const themes = {
  meadow: {
    sky:['#3f9fe8','#dff4fb'], fog:['#cdeaf5',110,400], sun:['#fff0cf',2.9], hemi:['#d5eeff','#7d9a5a',1.55],
    grass:'#7cc75c', rock:'#a3907e', peak:'#f6f8f8', soil:'#9c6b49', road:'#555a68', kerb:'#e8503a', leaf:'#3c9a56', leaf2:'#95cc4c', trunk:'#8a5a3c', water:'#43b2de',
    style:3, props:['pine','round','pine','rock','flower'], clouds:1,
  },
  space: {
    sky:['#080720','#46277d'], fog:['#2a1a5e',150,560], sun:['#d9d2ff',2.3], hemi:['#cfc6ff','#8064d8',2.5],
    grass:'#7e69d0', rock:'#7a66c4', peak:'#c3b4ff', soil:'#4c3c8c', road:'#ffffff', kerb:'#ffffff', leaf:'#54e6dc', leaf2:'#ff78d6', trunk:'#6b5bb8', water:'#1a1244',
    style:1, glow:['road','leaf','leaf2'], props:['crystal','asteroid','crystal2','asteroid'], stars:1, planets:1, floating:true,
  },
  candy: {
    sky:['#ff94c6','#fff0f6'], fog:['#ffdceb',110,400], sun:['#fff3e4',2.7], hemi:['#ffe9f4','#ff9cc4',1.7],
    grass:'#ff9ec7', rock:'#8d5438', peak:'#fff8f0', soil:'#8d5438', road:'#6d3f2c', kerb:'#ff5d93', leaf:'#ff4f86', leaf2:'#4fd0c0', trunk:'#fff6ee', water:'#fff0dc',
    style:3, props:['lollipop','gumdrop','lollipop','cane','gumdrop2'], clouds:1,
  },
  snow: {
    sky:['#6fa9df','#f0f8fd'], fog:['#e3f0f8',80,330], sun:['#fff6e6',2.5], hemi:['#e8f5ff','#a9c4dc',1.6],
    grass:'#f4f9fc', rock:'#93a9bf', peak:'#ffffff', soil:'#8399b1', road:'#79b4da', kerb:'#e8503a', leaf:'#2f7d6a', leaf2:'#e6f3fb', trunk:'#7a5844', water:'#8fd6f2',
    style:3, props:['snowpine','snowpine','rock','snowman','snowpine'], clouds:1, air:['#ffffff',-9,.5],
  },
  volcano: {
    sky:['#3a1f52','#ff8a4a'], fog:['#b9553f',95,400], sun:['#ffd8b0',3.1], hemi:['#f6d0d4','#c27078',3.1],
    grass:'#7d5a66', rock:'#614854', peak:'#ff7a35', soil:'#33262c', road:'#4b4450', kerb:'#ff7b2e', leaf:'#ff6a2a', leaf2:'#ffb43d', trunk:'#4d3944', water:'#ff5a14',
    style:3, glow:['water','leaf','peak'], props:['spike','ember','spike','rock'], air:['#ffae4d',7,.34],
  },
  sea: {
    sky:['#0a5a9f','#5fd0e0'], fog:['#3aa6cf',30,250], sun:['#ffffff',2.7], hemi:['#d6f2ff','#e8cfa8',1.8],
    grass:'#ffe3ae', rock:'#5d8fa6', peak:'#f8ecc4', soil:'#dba873', road:'#3f78a8', kerb:'#ff6a58', leaf:'#ff6f61', leaf2:'#a866e0', trunk:'#ef9f43', water:'#1b86b8',
    style:3, props:['coral','kelp','coral2','rock','kelp'], air:['#e4fbff',5,.42],
  },
};
// The same world in the colours, light and weather a child asked for.
const mix = (a, b, t) => '#'+[1,3,5].map(i => Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
export function lookOf({world, paint = {}, night, rain}) {
  const look = structuredClone(themes[world]), rainbow = value => value === 'rainbow';
  const unglow = (...names) => { look.glow = look.glow?.filter(name => !names.includes(name)); };
  const all = paint.all, part = name => paint[name] ?? all;
  const sky = part('sky'), ground = part('ground'), road = part('road'), trees = part('trees'), water = part('water'), rock = part('rock');
  if (ground) look.grass = rainbow(ground) ? '#ffb0dc' : mix(ground,'#ffffff',paint.ground ? 0 : .18);
  if (ground) look.soil = mix(look.grass,'#3a2430',.42);
  if (rock) { look.rock = rainbow(rock) ? '#a58bf0' : mix(rock,'#2a2433',.22); look.peak = mix(look.rock,'#ffffff',.7); unglow('peak'); }
  if (trees) { look.leaf = rainbow(trees) ? '#ff6fb5' : trees; look.leaf2 = rainbow(trees) ? '#46d3c4' : mix(trees,'#ffffff',.3); }
  if (water) { look.water = rainbow(water) ? '#8f8bff' : mix(water,'#ffffff',paint.water ? 0 : .1); unglow('water'); if (water === '#ff5a14') look.glow = [...look.glow ?? [],'water']; }
  if (road) {
    look.style = rainbow(road) ? 1 : 3;
    look.road = rainbow(road) ? '#ffffff' : mix(road,'#2a2433',paint.road ? 0 : .3);
    unglow('road');
    if (!rainbow(road)) look.kerb = mix(road,'#ffffff',.55);
  }
  if (sky) {
    const top = rainbow(sky) ? '#ff8ad0' : sky, low = rainbow(sky) ? '#ffeeb0' : mix(sky,'#ffffff',.68);
    look.sky = [top,low];
    look.fog[0] = mix(low,top,.15);
    look.hemi[0] = mix(top,'#ffffff',.7);
    if (world === 'space') look.stars = 0;
  }
  if (night && world !== 'space') {
    look.sky = [mix(look.sky[0],'#060a26',.86),mix(look.sky[1],'#1f2a66',.78)];
    look.fog[0] = mix(look.fog[0],'#1d2658',.82);
    look.sun = ['#b7c6ff',1.7];
    look.hemi = ['#a9b8ff',mix(look.hemi[1],'#3f4a94',.6),1.75];
    look.stars = 1;
    look.clouds = 0;
  }
  if (rain) {
    if (!night && world !== 'space') { look.sky = look.sky.map(tone => mix(tone,'#7d8ea3',.5)); look.fog[0] = mix(look.fog[0],'#93a3b5',.5); look.sun[1] *= .72; }
    look.air = ['#cfe6ff',-46,.34];
  }
  return look;
}
export const parts = ['grass','rock','peak','soil','road','kerb','leaf','leaf2','trunk','water'];
