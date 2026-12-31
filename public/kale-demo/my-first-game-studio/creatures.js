// Animals, birds, fish, bugs and people. Everyone faces +z.
import { around, ball, bend, bone, box, cone, dome, eyes, gem, hoop, pair, pick, pill, put, round, slab, spun, starShape, tube } from './sculpt.js';

const INK = '#241f22', CREAM = '#fff3df', PINK = '#ff9db0';

// Anything on four legs.
function beast({c, under = c, leg = .5, w = .36, fat = .36, l = .62, neck = .22, lean = .3, head = .3, snout = .17, long = 1.15, muzzle = under, nose = INK, ears = 'point', ear = c, inner = PINK, tail = 'thin', tip = c, limb = .1, foot = c, mane, horns, spots, stripes, more}) {
  const y = leg+fat*.82;
  ball(c,1,[0,y,0],[w,fat,l]);
  if (under !== c) ball(under,1,[0,y-fat*.13,.02],[w*.93,fat*.92,l*.93]);
  for (const z of [l*.56,-l*.58]) pair(x => {
    tube(c,limb*1.15,limb,leg+fat*.4,[x*w*.58,(leg+fat*.4)/2,z]);
    tube(foot,limb*1.18,limb*1.25,.1,[x*w*.58,.05,z+.02]);
  });
  const from = [0,y+fat*.3,l*.62], hx = 0, hy = y+fat*.42+neck, hz = l*.68+lean;
  bone(c,from,[hx,hy,hz-.02],fat*.62,head*.6);
  ball(c,head,[hx,hy+head*.2,hz],[1,.96,1]);
  const front = hz+head*.62;
  ball(muzzle,snout,[0,hy,front],[1.05,.85,long]);
  if (nose) ball(nose,snout*.36,[0,hy+snout*.38,front+snout*long*.86],[1.3,.8,.8]);
  eyes(head*.52,hy+head*.42,hz+head*.72,head*.17);
  pair(x => {
    const at = [x*head*.6,hy+head*1.08,hz-head*.05];
    if (ears === 'point') { cone(ear,head*.36,head*.75,at,[0,Math.PI/4,-x*.2],4); cone(inner,head*.2,head*.46,[at[0],at[1]-.01,at[2]+head*.12],[0,Math.PI/4,-x*.2],4); }
    if (ears === 'round') { ball(ear,head*.34,[x*head*.72,hy+head*.98,hz-.02],[1,1,.6]); ball(inner,head*.2,[x*head*.72,hy+head*.98,hz+head*.14],[1,1,.5]); }
    if (ears === 'big') { ball(ear,head*.58,[x*head*.95,hy+head*.95,hz-.03],[1,1,.35]); ball(inner,head*.42,[x*head*.95,hy+head*.95,hz+head*.12],[1,1,.3]); }
    if (ears === 'flop') ball(ear,head*.42,[x*head*.95,hy+head*.2,hz],[.42,1.25,.75],[0,0,x*.18]);
    if (ears === 'side') ball(ear,head*.3,[x*head*1.12,hy+head*.55,hz-.03],[1.35,.55,.6],[0,0,x*.25]);
    if (ears === 'long') { ball(ear,head*.32,[x*head*.42,hy+head*1.75,hz-.03],[.85,2.5,.55],[0,0,-x*.14]); ball(inner,head*.2,[x*head*.42,hy+head*1.75,hz+head*.12],[.8,2.6,.4],[0,0,-x*.14]); }
  });
  const back = [0,y+fat*.3,-l*.92];
  if (tail === 'thin') bend(tip,[back,[0,y+fat*.1,-l*1.25],[0,y-fat*.5,-l*1.35]],.045,.035);
  if (tail === 'tuft') { bend(c,[back,[0,y,-l*1.25],[0,y-fat*.8,-l*1.3]],.035,.03); ball(tip,.09,[0,y-fat*.95,-l*1.3],[1,1.5,1]); }
  if (tail === 'up') bend(tip,[back,[0,y+fat*.6,-l*1.3],[.06,y+fat*1.9,-l*1.35]],.065,.05);
  if (tail === 'bushy') { bend(c,[back,[0,y+.02,-l*1.3],[0,y+fat*.35,-l*1.75]],.09,.17); ball(tip,.17,[0,y+fat*.5,-l*1.95],[.95,1,1.35],[-.4]); }
  if (tail === 'bob') ball(tip,.12,[0,y+fat*.25,-l*1.02]);
  if (tail === 'hair') bend(tip,[back,[0,y+fat*.35,-l*1.2],[0,y-fat*.6,-l*1.35]],.1,.05);
  if (mane) for (let i=0; i<7; i++) {
    const t = i/6;
    ball(mane,.1,[0,from[1]+(hy+head*1.1-from[1])*t+.04,from[2]-.16+(hz-head*.6-from[2]+.16)*t],[.55,1.15,1.2]);
  }
  if (horns === 'curve') pair(x => bend(CREAM,[[x*head*.5,hy+head,hz],[x*head*1.25,hy+head*1.15,hz],[x*head*1.45,hy+head*1.7,hz+.03]],head*.17,.02));
  if (horns === 'back') pair(x => bend('#c9b08e',[[x*head*.35,hy+head,hz],[x*head*.5,hy+head*1.8,hz-.1],[x*head*.6,hy+head*1.7,hz-.38]],head*.17,.02));
  if (horns === 'antler') pair(x => {
    const wood = '#8a6238';
    bend(wood,[[x*head*.35,hy+head,hz-.02],[x*head*1.1,hy+head*1.9,hz-.1],[x*head*1.1,hy+head*2.9,hz]],.045,.025);
    bone(wood,[x*head*.95,hy+head*1.7,hz-.08],[x*head*1.75,hy+head*2.35,hz],.03,.018);
    bone(wood,[x*head*.7,hy+head*1.4,hz-.05],[x*head*.75,hy+head*2,hz+.2],.03,.018);
  });
  if (stripes) for (let i=-2; i<=2; i++) {
    const z = i*l*.3, k = Math.sqrt(1-(z/l)**2)*1.005;
    hoop(stripes,1,.055,[0,y,z],[0,0,-.5],4.15,[w*k,fat*k,.6]);
  }
  if (spots) for (let i=0; i<22; i++) {
    const a = i*2.4, z = (i/21*1.6-.8), k = Math.sqrt(1-z*z), up = Math.sin(a)*.8+.2;
    const x = Math.cos(a), n = Math.hypot(x,up);
    ball(spots,.075,[x/n*w*k,y+up/n*fat*k,z*l],[1,1,1]);
  }
  more?.({y, hx, hy, hz, w, l, fat, head, front, leg});
}

// Anything with wings and a beak.
function bird({c, belly = c, beak = '#ffae2b', bill = .16, wide = .07, wing = c, tail = c, legs = '#f39a26', leg = .22, neck = 0, head = .24, headC = c, fat = .34, fly = false, crest, stand = false, more}) {
  const y = leg+(stand ? .46 : .3), hy = y+(stand ? .5 : .32)+neck, hz = stand ? .04 : .24+neck*.15;
  round(c,1,[0,y,0],stand ? 4 : 2,stand ? [fat,.5,fat*.9] : [fat,.32,.44]);
  round(belly,1,[0,y-.02,stand ? .075 : .06],stand ? 4 : 2,stand ? [fat*.82,.44,fat*.84] : [fat*.86,.29,.42]);
  if (neck) bend(c,[[0,y+.1,.28],[0,y+neck*.6,.42],[0,hy,hz]],.12,.09);
  ball(headC,head,[0,hy,hz]);
  put.call(null,...beakShape(beak,wide,bill,[0,hy-.02,hz+head*.85]));
  eyes(head*.52,hy+head*.22,hz+head*.74,head*.18);
  pair(x => {
    if (fly) slab(wing,[[0,.16],[.42,.24],[.92,.05],[.72,-.1],[.5,-.09],[.3,-.2],[0,-.2]].map(([a,b]) => [a*x,b]),.05,[x*fat*.6,y+.12,-.02],[Math.PI/2,0,x*.22],.012);
    else ball(wing,1,[x*fat*.94,y-(stand ? .02 : 0),-.03],stand ? [.07,.36,.19] : [.08,.2,.32],[stand ? 0 : .15,0,x*(stand ? .16 : .1)]);
    if (leg > .05) { bone(legs,[x*fat*.4,y-.2,0],[x*fat*.4,.03,.02],.028); }
    if (legs) ball(legs,.09,[x*fat*.42,.03,.07],[1,.35,1.5]);
  });
  if (tail) slab(tail,[[-.07,0],[.07,0],[.15,.34],[0,.4],[-.15,.34]],.05,[0,y-(stand ? .34 : -.02),stand ? -.26 : -.36],[stand ? -2.2 : -1.25,0,0],.01);
  if (crest) for (const a of [-.35,0,.35]) cone(crest,.05,.2,[Math.sin(a)*.1,hy+head*1.1,hz-.02+a*-.1],[a*1.2,0,0],5);
  more?.({y, hy, hz, head, fat});
}
function beakShape(c, wide, long, at) {
  return [new THREE.ConeGeometry(wide,long,7).rotateX(Math.PI/2),c,[at[0],at[1],at[2]+long*.32]];
}
import * as THREE from '../vendor/three.module.min.js';

// Anything that swims with a tail.
function swimmer({c, belly = '#ffffff', fin = c, w = .27, h = .34, l = .78, flat = false, snout = 0, teeth = false, back = .3, more}) {
  const y = .5;
  ball(c,1,[0,y,0],[w,h,l]);
  ball(belly,1,[0,y-h*.16,.03],[w*.95,h*.9,l*.94]);
  if (snout) ball(c,snout,[0,y-.03,l*1.02],[.8,.55,1.5]);
  const fluke = [[0,-.06],[.36,-.32],[.26,0],[.36,.32],[0,.06]];
  slab(fin,fluke.map(([a,b]) => [-a,b]),.05,[0,y,-l*.92],flat ? [Math.PI/2,Math.PI/2*0,Math.PI/2] : [0,-Math.PI/2,0],.012);
  if (back) slab(fin,[[-.22,0],[.16,0],[-.16,back]],.05,[0,y+h*.88,.02],[0,-Math.PI/2,0],.012);
  pair(x => slab(fin,[[0,.12],[x*.34,-.14],[x*.08,-.16],[0,-.1]],.04,[x*w*.8,y-h*.35,l*.22],[Math.PI/2.4,0,-x*.25],.01));
  eyes(w*.78,y+h*.18,l*.66,.05);
  if (teeth) {
    slab('#7a2430',[[-.13,0],[.13,0],[.08,-.08],[-.08,-.08]],.05,[0,y-h*.36,l*.8],[-.5,0,0]);
    for (let i=-2; i<=2; i++) cone('#ffffff',.024,.06,[i*.05,y-h*.36,l*.84],[Math.PI,0,0],4);
  }
  more?.({y, w, h, l});
}

// A little person, about three heads tall.
const SKIN = () => pick('#c98d63','#8a5a3c','#f1c6a0');
function person({skin = SKIN(), top = '#3a86f0', legs = '#2f3b63', shoes = '#3a2f33', hair = pick('#33241d','#1f1a1c','#8a4f24'), long = false, robe = false, arms = top, hands = skin, up = false, cape, hat, face, more}) {
  if (robe) tube(top,.17,.36,.78,[0,.39,0]);
  else {
    pair(x => { tube(legs,.1,.095,.42,[x*.12,.25,0]); ball(shoes,.115,[x*.12,.07,.04],[1,.65,1.4]); });
    tube(top,.17,.25,.46,[0,.62,0]);
  }
  pair(x => {
    const hand = up ? [x*.46,1.12,.05] : [x*.37,.5,.13];
    bone(arms,[x*.17,.79,0],hand,.075,.07);
    ball(hands,.085,hand);
  });
  ball(skin,.3,[0,1.1,0],[1,.97,.95]);
  if (hair) {
    dome(hair,.325,[0,1.12,-.03],[1,1.02,1],[-.35,0,0],1.7);
    if (long) ball(hair,.3,[0,.93,-.15],[1.02,1.25,.6]);
  }
  eyes(.11,1.1,.265,.042);
  if (face !== false) hoop('#8a3d3a',.075,.014,[0,1.03,.272],[0,0,Math.PI],Math.PI);
  if (cape) slab(cape,[[-.16,.36],[.16,.36],[.36,-.42],[-.36,-.42]],.04,[0,.5,-.24],[.2,0,0],.01);
  hat?.();
  more?.();
}
const crown = (c = '#ffc21f', y = 1.4) => { tube(c,.21,.19,.09,[0,y,0]); around(6,a => cone(c,.055,.15,[Math.sin(a)*.18,y+.1,Math.cos(a)*.18],undefined,5)); };
const wings = (c, y, z, big = 1) => pair(x => { ball(c,.3*big,[x*.34*big,y+.12*big,z],[1,.62,.14],[0,x*.35,x*.6]); ball(c,.2*big,[x*.28*big,y-.14*big,z],[1,.6,.14],[0,x*.35,-x*.5]); });

// Anything small with six or eight legs.
function bug({c, belly = c, head = INK, l = .42, w = .34, h = .28, legs = 3, legC = INK, y = .34, feelers = true, more}) {
  ball(c,1,[0,y,0],[w,h,l]);
  if (belly !== c) ball(belly,1,[0,y-.05,0],[w*.95,h*.85,l*.95]);
  ball(head,.2,[0,y+.02,l*1.02]);
  eyes(.1,y+.08,l*1.02+.15,.045,true);
  for (let i=0; i<legs; i++) pair(x => {
    const z = (i-(legs-1)/2)*l*.62;
    bone(legC,[x*w*.6,y-.05,z],[x*(w+.2),y+.02,z*1.35],.026);
    bone(legC,[x*(w+.2),y+.02,z*1.35],[x*(w+.3),0,z*1.55],.026,.018);
  });
  if (feelers) pair(x => { bend(INK,[[x*.08,y+.18,l*1.05],[x*.14,y+.36,l*1.15],[x*.22,y+.4,l*1.4]],.018); ball(INK,.04,[x*.22,y+.4,l*1.4]); });
  more?.({y, w, h, l});
}
function ape({c, face = '#f0c79c', belly = face, tail = true, big = 1, eye = .05, more}) {
  ball(c,1,[0,.5,0],[.3*big,.36,.26*big]);
  ball(belly,1,[0,.48,.07],[.22*big,.28,.22*big]);
  pair(x => {
    bend(c,[[x*.24*big,.7,0],[x*.44*big,.45,.06],[x*.4*big,.14,.2]],.085*big,.075*big);
    ball(face,.085*big,[x*.4*big,.1,.22]);
    bend(c,[[x*.15,.3,0],[x*.27,.22,.2],[x*.2,.07,.16]],.1*big,.08);
    ball(face,.09,[x*.2,.05,.22],[1,.6,1.5]);
    ball(c,.12,[x*.29,1.02,-.02],[1,1,.6]); ball(face,.08,[x*.29,1.02,.04],[1,1,.6]);
  });
  ball(c,.28,[0,1.02,0]);
  pair(x => ball(face,.135,[x*.09,1.08,.18],[1,1.1,.7]));
  ball(face,.17,[0,.94,.2],[1.15,.8,.75]);
  eyes(.09,1.09,.27,eye);
  ball(INK,.03,[0,.99,.33],[1.6,.8,1]);
  hoop('#8a3d3a',.07,.012,[0,.92,.325],[0,0,Math.PI],Math.PI);
  if (tail) bend(c,[[0,.3,-.2],[0,.25,-.5],[.06,.65,-.62],[.02,.82,-.45]],.045,.035);
  more?.();
}
const ghostly = (c, face) => {
  spun(c,[[0,1.15],[.2,1.1],[.35,.93],[.4,.68],[.41,.3],[.45,.12]]);
  around(7,a => ball(c,.16,[Math.sin(a)*.31,.13,Math.cos(a)*.31],[1,.9,1]));
  tube(c,.4,.42,.2,[0,.22,0]);
  pair(x => ball(c,.12,[x*.45,.6,.1],[1.3,.8,.8],[0,0,x*.5]));
  face();
};
const reptile = ({c, belly, l = 1, spikes = c, jaw = .42, low = .24}) => {
  ball(c,1,[0,low+.05,0],[.24,.17,.56*l]);
  ball(belly,1,[0,low,.02],[.22,.15,.54*l]);
  bend(c,[[0,low+.03,-.4*l],[.08,low-.02,-.85*l],[-.05,low-.08,-1.3*l]],.15,.03);
  ball(c,.17,[0,low+.12,.58*l],[1,.8,1]);
  box(c,[.24,.08,jaw],[0,low+.09,.66*l+jaw/2]); box(belly,[.21,.06,jaw*.96],[0,low,.64*l+jaw/2],[.12,0,0]);
  for (let i=0; i<4; i++) pair(x => cone('#ffffff',.018,.05,[x*.1,low+.045,.72*l+i*jaw*.22],[Math.PI,0,0],4));
  pair(x => { ball(c,.07,[x*.1,low+.24,.6*l]); ball('#ffe45c',.05,[x*.115,low+.26,.64*l]); ball(INK,.028,[x*.12,low+.265,.685*l]); });
  for (const z of [.32,-.32]) pair(x => { bone(c,[x*.17,low,z*l],[x*.37,low*.55,z*l+.04],.07,.06); bone(c,[x*.37,low*.55,z*l+.04],[x*.38,.03,z*l+.1],.055,.05); ball(c,.07,[x*.39,.03,z*l+.15],[1,.5,1.5]); });
  for (let i=0; i<9; i++) cone(spikes,.045,.1,[0,low+.2-Math.max(0,i-4)*.045,.34*l-i*.14*l],undefined,4);
};

export const creatures = {
  cat:() => { const [c, s] = pick(['#f0963e','#c8661c'],['#8d94a3','#666d7c'],['#33303a','#33303a']); beast({c, under:CREAM, muzzle:CREAM, stripes:s, leg:.34, fat:.27, w:.27, l:.48, neck:.16, lean:.18, head:.29, snout:.11, long:.9, nose:'#ff7d92', ear:c, tail:'up', limb:.07}); },
  dog:() => { const c = pick('#d39a5b','#f2ede4','#6d4a33'); beast({c, under:CREAM, ears:'flop', ear:pick('#7d4e2b','#a9693a','#4a3122'), tail:'up', leg:.38, fat:.29, w:.29, l:.5, neck:.18, lean:.2, head:.29, snout:.15, limb:.08, more:({hy, front}) => { ball('#ff7d92',.06,[0,hy-.13,front+.09],[.8,.4,1.2]); hoop('#e5442f',.2,.035,[0,hy-.17,front-.27],[1.15,0,0]); }}); },
  horse:() => beast({c:pick('#a4683c','#6b4330','#e2c49a'), muzzle:pick('#7a4a2c','#4c3024','#cda677'), nose:null, leg:.78, w:.3, fat:.33, l:.66, neck:.52, lean:.3, head:.23, snout:.18, long:1.35, ears:'point', mane:pick('#3b2418','#1f1a1c','#ffffff'), tail:'hair', tip:pick('#3b2418','#1f1a1c','#ffffff'), foot:'#3a2c28', limb:.085}),
  unicorn:() => beast({c:'#ffffff', muzzle:'#ffe3f0', nose:null, leg:.78, w:.3, fat:.33, l:.66, neck:.52, lean:.3, head:.23, snout:.18, long:1.35, mane:'#ff7fc4', tail:'hair', tip:'#a77bff', foot:'#ffc21f', limb:.085, more:({hy, hz, head}) => { cone('#ffc21f',.075,.62,[0,hy+head*1.95,hz+.18],[.42,0,0],7); [['#7fd8ff',.03],['#a77bff',.2]].forEach(([c, d]) => ball(c,.11,[.05,hy-.02-d,hz-.26-d*.7],[.7,1.3,1])); }}),
  cow:() => beast({c:'#ffffff', muzzle:'#ffb3bd', nose:null, snout:.2, long:.8, leg:.42, w:.4, fat:.4, l:.68, neck:.12, lean:.28, head:.27, ears:'side', horns:'curve', tail:'tuft', tip:'#33303a', foot:'#4b3b38', more:({y, w, l, hy, front}) => { [[1,.12,.1,.2],[1,.05,-.4,.17],[-1,.16,-.12,.23],[-1,-.02,.36,.14],[.25,.34,-.3,.2]].forEach(([x, dy, z, r]) => ball('#33303a',r,[x*w*.8,y+dy,z*l],[.6,1,1])); ball('#ffb3bd',.15,[0,y-.36,-.22],[1,.6,1]); pair(x => ball('#c96577',.03,[x*.07,hy+.02,front+.15])); }}),
  buffalo:() => beast({c:'#4e4348', muzzle:'#6d6066', snout:.19, long:.85, leg:.42, w:.42, fat:.44, l:.7, neck:.08, lean:.3, head:.28, ears:'side', horns:'curve', tail:'tuft', tip:INK, foot:INK}),
  pig:() => beast({c:'#ffaab9', snout:.14, long:.9, muzzle:'#ff8ba0', nose:null, leg:.24, w:.4, fat:.38, l:.58, neck:.03, lean:.24, head:.31, ear:'#ff8ba0', tail:null, foot:'#a8596b', limb:.1, more:({y, l, hy, front}) => { pair(x => ball('#a8455c',.028,[x*.05,hy+.01,front+.125])); bend('#ff8ba0',[[0,y+.1,-l*.96],[.09,y+.18,-l*1.08],[-.04,y+.24,-l*1.14],[.05,y+.3,-l*1.22]],.032,.02); }}),
  sheep:() => { beast({c:'#4b4347', leg:.4, w:.3, fat:.3, l:.5, neck:.14, lean:.3, head:.22, snout:.13, ears:'side', tail:null, limb:.07, inner:'#4b4347'}); for (let i=0; i<26; i++) { const t = (i+.5)/26, a = i*2.4, z = 1-2*t, k = Math.sqrt(1-z*z); ball('#fffaf0',.19,[Math.cos(a)*k*.31,.68+Math.sin(a)*k*.27,z*.46]); } ball('#fffaf0',.16,[0,1.1,.68]); ball('#fffaf0',.12,[0,.8,-.6]); },
  goat:() => beast({c:'#eee6da', under:'#d8cbb8', leg:.45, w:.28, fat:.3, l:.52, neck:.26, lean:.24, head:.23, snout:.13, ears:'side', horns:'back', tail:'bob', foot:'#54453f', limb:.07, more:({hy, front}) => cone('#fffaf0',.07,.24,[0,hy-.2,front],[Math.PI,0,0],6)}),
  rabbit:() => beast({c:pick('#f3ede6','#b98d6a','#a7a4ad'), under:'#ffffff', leg:.2, w:.27, fat:.31, l:.4, neck:.12, lean:.16, head:.27, snout:.1, long:.8, nose:'#ff7d92', ears:'long', tail:'bob', tip:'#ffffff', limb:.09, more:({hy, front}) => box('#ffffff',[.07,.07,.02],[0,hy-.1,front+.06])}),
  mouse:() => beast({c:'#b5b6c2', under:'#eceaf0', leg:.14, w:.27, fat:.27, l:.4, neck:.04, lean:.18, head:.26, snout:.13, long:1.2, nose:'#ff7d92', ears:'big', tail:'up', tip:'#ff9db0', limb:.06}),
  rat:() => beast({c:'#7a7480', under:'#a9a2ab', leg:.14, w:.24, fat:.25, l:.5, neck:.03, lean:.2, head:.22, snout:.13, long:1.6, nose:'#ff7d92', ears:'round', tail:'up', tip:'#e59aa5', limb:.06}),
  hamster:() => beast({c:'#eda953', under:'#fffaf0', leg:.08, w:.38, fat:.38, l:.42, neck:0, lean:.1, head:.34, snout:.17, long:.6, muzzle:'#fffaf0', nose:'#ff7d92', ears:'round', tail:null, limb:.07}),
  hedgehog:() => { beast({c:'#e8c79d', leg:.1, w:.3, fat:.27, l:.4, neck:0, lean:.14, head:.24, snout:.11, long:1.6, ears:'round', tail:null, limb:.06}); for (let i=0; i<70; i++) { const t = (i+.5)/70, a = i*2.4, y = 1-t*.95, k = Math.sqrt(1-y*y), x = Math.cos(a)*k, z = Math.sin(a)*k; if (z > .66) continue; cone(i%3 ? '#6b4a35' : '#8b6549',.06,.24,[x*.36,.3+y*.34,-.06+z*.45],[Math.atan2(Math.hypot(z,0)*Math.sign(z),y),0,-x*1.2],4); } },
  squirrel:() => beast({c:'#c56a35', under:CREAM, leg:.2, w:.23, fat:.27, l:.36, neck:.16, lean:.12, head:.24, snout:.1, tail:null, limb:.06, more:({y, l}) => { bend('#c56a35',[[0,y,-l*.8],[0,y+.05,-l*1.6],[0,y+.55,-l*1.75],[0,y+.85,-l*1.35]],.12,.2); ball('#dd8a50',.2,[0,y+.88,-l*1.25]); }}),
  fox:() => beast({c:'#ee7a2c', under:'#fffaf0', leg:.42, w:.25, fat:.27, l:.5, neck:.16, lean:.22, head:.26, snout:.12, long:1.8, tail:'bushy', tip:'#fffaf0', foot:'#4b3230', limb:.07}),
  wolf:() => beast({c:'#7d8797', under:'#dfe4ea', leg:.5, w:.28, fat:.31, l:.56, neck:.18, lean:.24, head:.27, snout:.14, long:1.7, tail:'bushy', tip:'#565f6e', limb:.08}),
  bear:() => beast({c:'#8a5a3a', muzzle:'#d3a677', leg:.36, w:.42, fat:.42, l:.6, neck:.08, lean:.24, head:.34, snout:.17, long:.9, ears:'round', inner:'#d3a677', tail:'bob', limb:.13}),
  panda:() => beast({c:'#ffffff', muzzle:'#ffffff', leg:.32, w:.42, fat:.42, l:.56, neck:.08, lean:.22, head:.35, snout:.15, long:.8, ears:'round', ear:INK, inner:INK, tail:'bob', foot:INK, limb:.13, more:({y, w, l, hy, hz, head}) => { pair(x => { ball(INK,.115,[x*head*.52,hy+head*.4,hz+head*.6],[.9,1.15,.55],[0,0,x*.4]); ball('#ffffff',.03,[x*head*.54,hy+head*.46,hz+head*.86]); for (const z of [l*.56,-l*.58]) tube(INK,.155,.15,.4,[x*w*.58,.2,z]); }); hoop(INK,1,.2,[0,y,l*.42],undefined,6.28,[w*.86,.36,.9]); }}),
  koala:() => { ape({c:'#9aa3b2', face:'#9aa3b2', belly:'#eef1f5', tail:false, big:1.1}); pair(x => { ball('#9aa3b2',.22,[x*.33,1.16,-.02],[1,1,.55]); ball('#ffd6df',.14,[x*.33,1.16,.08],[1,1,.4]); }); ball(INK,.09,[0,1.01,.33],[.8,1.25,.7]); },
  lion:() => { beast({c:'#eeb14a', under:'#ffe1a6', muzzle:'#fff0cf', leg:.44, w:.32, fat:.34, l:.6, neck:.2, lean:.22, head:.29, snout:.15, ears:'round', tail:'tuft', tip:'#9c4f1d', limb:.1, more:({hy, hz, head}) => { around(13,a => ball('#a9561f',.17,[Math.sin(a)*head*1.12,hy+head*.2+Math.cos(a)*head*1.12,hz-.08],[1,1,.8])); around(9,a => ball('#8a4317',.18,[Math.sin(a)*head*.85,hy+head*.05+Math.cos(a)*head*.9,hz-.25],[1,1,1])); }}); },
  tiger:() => beast({c:'#f58a2b', under:'#fffaf0', stripes:INK, leg:.42, w:.32, fat:.34, l:.64, neck:.14, lean:.24, head:.3, snout:.15, ears:'round', inner:'#ffffff', tail:'up', tip:INK, limb:.1, more:({hy, hz, head}) => pair(x => { box(INK,[.14,.035,.03],[x*head*.82,hy+head*.1,hz+head*.52],[0,x*.9,0]); box(INK,[.03,.12,.03],[x*.05,hy+head*1.08,hz+head*.45],[-.7,0,0]); })}),
  leopard:() => beast({c:'#f3bd55', under:'#fff3da', spots:'#5a3a22', leg:.46, w:.27, fat:.3, l:.6, neck:.16, lean:.22, head:.26, snout:.13, ears:'round', tail:'up', tip:'#5a3a22', limb:.08}),
  elephant:() => beast({c:'#9aa7b8', leg:.46, w:.48, fat:.5, l:.68, neck:.16, lean:.28, head:.38, snout:.1, nose:null, ears:null, tail:'tuft', tip:'#5d6878', foot:'#d7dee6', limb:.16, more:({hy, hz, head}) => { bend('#9aa7b8',[[0,hy+.05,hz+head*.8],[0,hy-.22,hz+head*1.45],[0,hy-.56,hz+head*1.5],[0,hy-.62,hz+head*2.05]],.13,.07); pair(x => { ball('#8794a6',.4,[x*(head+.2),hy+.1,hz-.08],[.9,1.1,.16],[0,-x*.5,0]); ball('#f2b9c0',.28,[x*(head+.21),hy+.08,hz-.02],[.9,1.1,.16],[0,-x*.5,0]); bend('#fffaf0',[[x*.17,hy-.1,hz+head*.75],[x*.2,hy-.26,hz+head*1.15],[x*.19,hy-.2,hz+head*1.5]],.05,.015); }); }}),
  rhino:() => beast({c:'#8f939f', leg:.36, w:.44, fat:.44, l:.72, neck:.02, lean:.32, head:.3, snout:.22, long:1.25, nose:null, ears:'point', tail:'tuft', tip:'#5a5d68', limb:.14, more:({hy, front}) => { cone('#f3ead8',.09,.42,[0,hy+.3,front+.14],[.3,0,0]); cone('#f3ead8',.07,.2,[0,hy+.27,front-.08],[.15,0,0]); }}),
  hippo:() => beast({c:'#9b8aa8', under:'#c9b2c4', muzzle:'#a897b4', leg:.24, w:.46, fat:.44, l:.7, neck:-.02, lean:.3, head:.31, snout:.27, long:1.05, nose:null, ears:'round', tail:'bob', limb:.14, more:({hy, front}) => pair(x => { ball('#5d4d6b',.035,[x*.11,hy+.17,front+.2]); box('#ffffff',[.06,.08,.05],[x*.12,hy-.16,front+.22]); })}),
  giraffe:() => beast({c:'#f5c35b', muzzle:'#ffe3ad', spots:'#a9622d', leg:.95, w:.27, fat:.3, l:.52, neck:1.15, lean:.24, head:.2, snout:.13, long:1.4, ears:'side', mane:'#a9622d', tail:'tuft', tip:'#a9622d', foot:'#5b3a28', limb:.075, more:({y, l, hy, hz, head}) => { pair(x => { bone('#a9622d',[x*.07,hy+head,hz],[x*.08,hy+head*2.1,hz-.02],.022); ball('#a9622d',.04,[x*.08,hy+head*2.1,hz-.02]); }); for (let i=0; i<9; i++) ball('#a9622d',.065,[(i%2 ? 1 : -1)*(.13-i*.004),y+.32+i*.11,l*.74+i*.022]); }}),
  zebra:() => beast({c:'#ffffff', muzzle:'#4b4347', nose:null, stripes:INK, leg:.66, w:.3, fat:.33, l:.62, neck:.42, lean:.28, head:.23, snout:.17, long:1.3, mane:INK, tail:'tuft', tip:INK, foot:INK, limb:.08, more:({y, l, hy, hz}) => { for (let i=0; i<3; i++) hoop(INK,.16-.012*i,.025,[0,y+.32+i*.14,l*.76+i*.08],[1.1,0,0]); pair(x => box(INK,[.03,.2,.03],[x*.18,hy+.02,hz+.08],[.4,0,0])); }}),
  camel:() => beast({c:'#dfaa68', leg:.78, w:.32, fat:.34, l:.62, neck:.5, lean:.4, head:.21, snout:.16, long:1.3, ears:'round', tail:'tuft', tip:'#9a6a38', foot:'#9a6a38', limb:.08, more:({y}) => { ball('#d09a56',.26,[0,y+.32,-.24],[.85,1.15,.85]); ball('#d09a56',.24,[0,y+.32,.2],[.85,1.1,.85]); }}),
  llama:() => { beast({c:'#fff4e2', muzzle:'#e4cba6', leg:.55, w:.33, fat:.36, l:.52, neck:.62, lean:.12, head:.22, snout:.13, ears:'point', tail:'bob', foot:'#b89a74', limb:.09}); for (let i=0; i<5; i++) ball('#fff4e2',.2-.01*i,[0,1.02+i*.14,.42+i*.025]); box('#ff5d93',[.7,.04,.42],[0,1.21,-.06]); box('#2cc7bd',[.68,.05,.12],[0,1.23,-.06]); ball('#fff4e2',.13,[0,1.98,.5]); },
  kangaroo:() => { const c = '#c98652'; ball(c,1,[0,.56,-.04],[.27,.38,.28]); ball(CREAM,1,[0,.53,.06],[.2,.31,.23]); bone(c,[0,.8,0],[0,1.08,.12],.17,.12); ball(c,.2,[0,1.18,.16]); ball('#e5b283',.12,[0,1.12,.34],[1,.85,1.3]); ball(INK,.04,[0,1.16,.48]); eyes(.11,1.23,.31,.035); pair(x => { ball(c,.1,[x*.12,1.45,.1],[.7,1.9,.5],[0,0,-x*.25]); ball(c,.2,[x*.2,.36,.02],[.8,1.2,1.2]); bone(c,[x*.2,.24,-.02],[x*.2,.07,.02],.08); ball(c,.1,[x*.2,.05,.18],[.8,.5,2.4]); bend(c,[[x*.2,.78,.06],[x*.28,.62,.24],[x*.18,.58,.36]],.055,.045); }); bend(c,[[0,.35,-.2],[0,.12,-.6],[0,.05,-1]],.13,.05); hoop('#a9693a',.13,.025,[0,.55,.255],[.1,0,Math.PI],Math.PI); ball(c,.09,[0,.62,.27]); },
  monkey:() => ape({c:'#8c5632'}),
  gorilla:() => ape({c:'#3c3a45', face:'#6b6672', belly:'#57535f', tail:false, big:1.45}),
  sloth:() => { ape({c:'#a98f73', face:'#f0dfc4', belly:'#c3aa8c', tail:false, eye:.035}); pair(x => ball('#6d5239',.075,[x*.12,1.07,.235],[1.4,.75,.6],[0,0,-x*.45])); },
  otter:() => beast({c:'#7d5539', under:'#d9b78f', leg:.14, w:.23, fat:.24, l:.6, neck:.06, lean:.2, head:.24, snout:.14, ears:'round', tail:'bushy', tip:'#7d5539', limb:.07}),
  skunk:() => beast({c:INK, leg:.24, w:.26, fat:.27, l:.46, neck:.06, lean:.18, head:.22, snout:.11, nose:'#ff7d92', ears:'round', tail:null, limb:.07, more:({y, l, hy, hz}) => { ball('#ffffff',1,[0,y+.1,-.02],[.1,.2,.46]); box('#ffffff',[.06,.03,.2],[0,hy+.24,hz+.04],[.4,0,0]); bend('#ffffff',[[0,y+.1,-l],[0,y+.2,-l*1.5],[0,y+.7,-l*1.5],[0,y+.85,-l*1.1]],.1,.18); pair(x => bend(INK,[[x*.07,y+.1,-l],[x*.1,y+.2,-l*1.52],[x*.1,y+.65,-l*1.55]],.07,.11)); }}),
  badger:() => beast({c:'#6f717c', under:INK, muzzle:'#ffffff', leg:.18, w:.33, fat:.28, l:.54, neck:.02, lean:.2, head:.25, snout:.13, long:1.7, ears:'round', ear:INK, inner:'#ffffff', tail:'bob', foot:INK, limb:.09, more:({hy, hz, head}) => { ball('#ffffff',1,[0,hy+.08,hz+.05],[.09,head*.95,head*1.02]); pair(x => ball(INK,.09,[x*head*.55,hy+.09,hz+head*.55],[.75,.9,1.1])); }}),
  deer:() => beast({c:'#b9743c', under:'#f4e2c8', spots:'#f8e8cf', leg:.68, w:.25, fat:.28, l:.52, neck:.38, lean:.22, head:.22, snout:.12, long:1.5, ears:'side', horns:'antler', tail:'bob', tip:'#ffffff', foot:'#4b3230', limb:.06}),
  reindeer:() => beast({c:'#8d5f3f', under:'#e9d7c0', leg:.62, w:.29, fat:.31, l:.54, neck:.34, lean:.24, head:.24, snout:.14, long:1.4, nose:'#ff3b30', ears:'side', horns:'antler', tail:'bob', tip:'#ffffff', foot:'#3a2c28', limb:.07, more:({hy, hz}) => hoop('#e5442f',.2,.05,[0,hy-.24,hz-.12],[1.2,0,0])}),
  crocodile:() => reptile({c:'#4f9b4a', belly:'#c9dd8e', spikes:'#36763a', jaw:.52}),
  lizard:() => reptile({c:'#5cc46a', belly:'#eaf59a', spikes:'#ff9a3d', jaw:.2, l:.8, low:.2}),
  snake:() => { const [c, s] = pick(['#57b84c','#ffd02e'],['#e8503a','#2b2833'],['#8d55e6','#ff9ecf']); const at = i => [Math.sin(i*.55)*.32,.13,.75-i*.12]; for (let i=0; i<17; i++) ball(i%3 === 1 ? s : c,.15-Math.max(0,i-9)*.013,at(i)); bend(c,[at(0),[0,.35,.85],[0,.62,.8]],.14,.12); ball(c,.2,[0,.72,.9],[1,.75,1.25]); eyes(.11,.8,1.02,.045,true); bone('#ff4d5e',[0,.68,1.12],[0,.67,1.34],.014); pair(x => bone('#ff4d5e',[0,.67,1.34],[x*.05,.68,1.42],.011)); },
  turtle:() => { const c = '#8fcf62'; dome('#3f8f52',.5,[0,.2,0],[.95,.8,1.05]); tube('#c98b4d',.5,.46,.1,[0,.2,0],undefined,14); around(6,a => ball('#66b567',.13,[Math.sin(a)*.32,.45,Math.cos(a)*.35],[1,.5,1],[Math.cos(a)*.7,0,-Math.sin(a)*.7])); ball('#66b567',.16,[0,.585,0],[1,.4,1]); bone(c,[0,.22,.4],[0,.36,.62],.12,.1); ball(c,.19,[0,.42,.7]); eyes(.1,.47,.85,.04); hoop('#3f6b34',.07,.012,[0,.38,.885],[0,0,Math.PI],Math.PI); for (const z of [.34,-.34]) pair(x => ball(c,.14,[x*.42,.1,z],[1.1,.7,1])); cone(c,.07,.2,[0,.15,-.6],[-1.9,0,0]); },
  frog:() => { const c = '#6cc644'; ball(c,1,[0,.3,0],[.38,.29,.4]); ball('#e6f5a8',1,[0,.25,.06],[.33,.24,.37]); pair(x => { ball(c,.14,[x*.19,.58,.18]); ball('#ffffff',.1,[x*.2,.61,.24]); ball(INK,.055,[x*.205,.62,.325]); ball(c,.18,[x*.37,.2,-.14],[.7,1,1.5]); ball(c,.11,[x*.42,.05,.1],[1.1,.45,1.7]); bone(c,[x*.24,.24,.26],[x*.27,.05,.38],.06,.05); ball(c,.08,[x*.28,.04,.44],[1.3,.45,1.3]); }); hoop('#2f6b2a',.2,.016,[0,.38,.345],[-.15,0,Math.PI],Math.PI); },
  dinosaur:() => { const c = pick('#58b85a','#8d5bd6','#ff8a3d'), b = '#f1f7b5'; ball(c,1,[0,.72,-.02],[.32,.36,.42]); ball(b,1,[0,.68,.07],[.26,.31,.38]); bone(c,[0,.88,.12],[0,1.16,.3],.21,.16); ball(c,.25,[0,1.3,.34],[1,.85,1]); box(c,[.34,.16,.36],[0,1.28,.62]); box(b,[.29,.07,.36],[0,1.13,.58],[.14,0,0]); for (let i=0; i<4; i++) pair(x => cone('#ffffff',.022,.06,[x*.14,1.18,.5+i*.08],[Math.PI,0,0],4)); eyes(.15,1.42,.5,.05,true); pair(x => { ball(c,.2,[x*.24,.52,-.06],[.75,1.15,1]); bone(c,[x*.24,.42,-.04],[x*.24,.1,-.08],.1,.08); ball(c,.12,[x*.24,.06,.05],[1,.5,1.6]); bend(c,[[x*.24,.86,.3],[x*.27,.74,.46],[x*.22,.8,.55]],.05,.035); }); bend(c,[[0,.68,-.3],[0,.5,-.75],[0,.55,-1.15]],.24,.04); [[1.52,.2],[1.32,.04],[1.1,-.16],[.98,-.38],[.8,-.62],[.66,-.86]].forEach(([y, z], i) => cone('#ffd24a',.08-i*.006,.19,[0,y,z],[-.35-i*.12,0,0],4)); },
  triceratops:() => beast({c:'#6fa8dc', under:'#e8f1d5', leg:.34, w:.4, fat:.4, l:.66, neck:.04, lean:.34, head:.28, snout:.17, long:1.3, muzzle:'#6fa8dc', nose:null, ears:null, tail:null, foot:'#e8f1d5', limb:.13, more:({y, l, hy, hz, head, front}) => { slab('#4f86bb',circleFan(.5),.07,[0,hy+.26,hz-.14],[-.35,0,0],.02); around(9,a => cone('#ffd9a0',.06,.15,[Math.sin(a)*.52,hy+.3+Math.cos(a)*.5,hz-.2-Math.cos(a)*.17],[0,0,-a],4),0); pair(x => cone('#fffaf0',.055,.46,[x*.15,hy+head+.16,hz+.24],[.7,0,0])); cone('#fffaf0',.05,.2,[0,hy+.24,front+.1],[.4,0,0]); bend('#6fa8dc',[[0,y,-l*.8],[0,y-.1,-l*1.35],[0,y-.15,-l*1.8]],.24,.04); }}),
  dragon:() => { const c = pick('#e0492f','#4fb84f','#8d55e6'), b = '#ffc862'; ball(c,1,[0,.62,0],[.3,.34,.44]); ball(b,1,[0,.57,.08],[.24,.3,.4]); bend(c,[[0,.8,.28],[0,1.05,.42],[0,1.25,.44]],.17,.13); ball(c,.22,[0,1.32,.48]); box(c,[.24,.15,.3],[0,1.28,.72]); box(b,[.2,.05,.27],[0,1.17,.69]); eyes(.13,1.42,.63,.045,true); pair(x => { cone(b,.045,.26,[x*.12,1.58,.36],[-.6,0,-x*.2]); ball(INK,.02,[x*.06,1.35,.87]); slab(b,[[0,0],[x*.3,.36],[x*.92,.42],[x*.76,.12],[x*.52,.06],[x*.34,-.12]],.03,[x*.2,.78,-.08],[-.3,0,0],.01); bone(c,[x*.2,.78,-.08],[x*1.1,1.2,-.2],.045,.025); for (const z of [.24,-.24]) { bone(c,[x*.2,.45,z],[x*.23,.08,z+.04],.1,.08); ball(c,.1,[x*.23,.05,z+.09],[1,.5,1.4]); } }); bend(c,[[0,.55,-.32],[0,.4,-.8],[0,.5,-1.2]],.2,.04); cone(b,.12,.24,[0,.55,-1.28],[-1.2,0,0],4); for (let i=0; i<6; i++) cone(b,.055,.15,[0,.98-.07*Math.max(0,i-1),.2-i*.2],[-.2*i,0,0],4); },

  fish:() => { const [c, s] = pick(['#ff8a24','#ffffff'],['#3a9df0','#ffd02e'],['#b765f0','#ff9ecf']); swimmer({c, belly:c, fin:s === '#ffffff' ? '#ffb03d' : s, w:.2, h:.38, l:.5, back:.26, more:({y}) => { for (const z of [.2,-.14]) { const k = Math.sqrt(1-(z/.5)**2); hoop(s,1,.075,[0,y,z],undefined,6.28,[.2*k,.38*k,.6]); } }}); },
  shark:() => swimmer({c:'#6d8299', belly:'#f1f5f8', l:.88, w:.27, h:.29, back:.42, teeth:true}),
  whale:() => swimmer({c:'#3f7fc2', belly:'#dcecf7', l:.88, w:.46, h:.46, back:0, flat:true, more:({y}) => { bend('#aee4ff',[[0,y+.44,.2],[0,y+.7,.2],[-.16,y+.82,.2]],.035,.05); bend('#aee4ff',[[0,y+.44,.2],[0,y+.7,.2],[.16,y+.82,.2]],.035,.05); hoop('#2c5f96',.3,.018,[0,y-.02,.67],[-.25,0,Math.PI],Math.PI); }}),
  dolphin:() => swimmer({c:'#5fa3cf', belly:'#eef7fb', l:.78, w:.22, h:.25, snout:.15, back:.26, flat:true}),
  seal:() => { const c = '#8b98a8'; ball(c,1,[0,.27,-.1],[.3,.25,.58]); bend(c,[[0,.35,.24],[0,.62,.42],[0,.85,.44]],.23,.17); ball(c,.22,[0,.92,.47]); ball('#c8d1da',.12,[0,.86,.64],[1.3,.8,.8]); ball(INK,.045,[0,.91,.74]); eyes(.11,.98,.62,.045); pair(x => { ball(c,.2,[x*.36,.1,.12],[1.3,.25,.7],[0,x*.5,-x*.25]); ball(c,.17,[x*.13,.12,-.74],[.8,.25,1.4],[0,-x*.4,0]); }); },
  octopus:() => { const c = pick('#b04fc4','#ff6f61','#3d9bff'); ball(c,.38,[0,.78,0],[1,1.12,1]); around(8,a => { const s = Math.sin(a), k = Math.cos(a); bend(c,[[s*.2,.52,k*.2],[s*.44,.24,k*.44],[s*.62,.07,k*.62],[s*.78,.18,k*.78]],.1,.035); ball('#ffd6f2',.035,[s*.63,.13,k*.63]); }); eyes(.14,.8,.33,.06,true); hoop('#5c2468',.08,.016,[0,.64,.35],[.15,0,Math.PI],Math.PI); },
  squid:() => { const c = '#ff7f8e'; spun(c,[[0,1.45],[.14,1.25],[.25,.95],[.27,.6],[.2,.5],[0,.48]]); slab(c,[[0,.36],[.36,.02],[0,-.12],[-.36,.02]],.05,[0,1.14,0],undefined,.01); around(8,a => bend(c,[[Math.sin(a)*.13,.5,Math.cos(a)*.13],[Math.sin(a)*.2,.25,Math.cos(a)*.2],[Math.sin(a)*.32,.03,Math.cos(a)*.32]],.045,.025)); eyes(.13,.66,.22,.055,true); },
  crab:() => { const c = '#ee4b32'; ball(c,1,[0,.32,0],[.46,.24,.34]); pair(x => { bone(c,[x*.13,.5,.2],[x*.14,.7,.26],.03); ball('#ffffff',.085,[x*.14,.74,.27]); ball(INK,.045,[x*.14,.75,.345]); for (let i=0; i<3; i++) { bone(c,[x*.38,.28,-.18+i*.15],[x*.66,.34,-.28+i*.2],.035); bone(c,[x*.66,.34,-.28+i*.2],[x*.74,0,-.32+i*.24],.032,.015); } bend(c,[[x*.38,.36,.2],[x*.64,.42,.36],[x*.62,.6,.5]],.06,.06); ball(c,.15,[x*.6,.72,.52],[.85,1.1,.7]); cone(c,.06,.2,[x*.52,.88,.52],[0,0,x*.3],5); cone(c,.08,.26,[x*.68,.9,.52],[0,0,-x*.1],5); }); hoop('#8a1f16',.1,.016,[0,.3,.35],[0,0,Math.PI],Math.PI); },
  lobster:() => { const c = '#d9382a'; for (let i=0; i<6; i++) ball(c,.2-.018*i,[0,.24,.28-i*.18],[1.1,.8,.8]); around(5,a => { if (Math.cos(a) < 0) return; }); [-.5,0,.5].forEach(a => ball(c,.13,[Math.sin(a)*.18,.18,-.78-Math.cos(a)*.08],[.7,.3,1.3],[0,a,0])); ball(c,.2,[0,.28,.4]); eyes(.09,.42,.52,.04,true); pair(x => { bend(c,[[x*.14,.3,.45],[x*.42,.32,.62],[x*.38,.36,.85]],.055,.05); ball(c,.15,[x*.38,.38,1],[.75,.5,1.2]); cone(c,.06,.24,[x*.31,.38,1.18],[1.4,0,0],5); cone(c,.07,.28,[x*.45,.38,1.18],[1.4,0,0],5); bend('#ff8a6b',[[x*.05,.4,.55],[x*.2,.65,.8],[x*.42,.68,1.05]],.015); for (let i=0; i<3; i++) bone(c,[x*.15,.2,.2-i*.17],[x*.42,0,.24-i*.22],.025,.015); }); },
  jellyfish:() => { const c = pick('#ff9de0','#8fd0ff','#c4a2f5'); dome(c,.45,[0,.8,0],[1,.95,1],undefined,1.75); around(9,a => ball('#ffffff',.075,[Math.sin(a)*.4,.73,Math.cos(a)*.4])); around(6,a => bend('#ffe3f6',[[Math.sin(a)*.24,.74,Math.cos(a)*.24],[Math.sin(a+.4)*.26,.45,Math.cos(a+.4)*.26],[Math.sin(a)*.2,.2,Math.cos(a)*.2],[Math.sin(a+.5)*.25,0,Math.cos(a+.5)*.25]],.045,.02)); eyes(.13,.92,.42,.05); },
  penguin:() => bird({c:'#2f3142', belly:'#ffffff', beak:'#ffae2b', bill:.17, leg:.04, stand:true, head:.27, fat:.36, tail:null, more:({hy, hz, head}) => { pair(x => ball('#ffffff',.13,[x*.1,hy+.01,hz+.15],[1,1.15,.9])); eyes(.12,hy+.05,hz+head*.93,.045); pair(x => ball('#ffb3bd',.035,[x*.17,hy-.06,hz+head*.88])); }}),
  bird:() => { const c = pick('#46a5f0','#ff6f61','#ffd02e'); bird({c, belly:'#fff6e6', fly:true, legs:null, leg:.05}); },
  parrot:() => bird({c:'#e8402f', belly:'#ff6a4d', wing:'#2f7ff0', tail:'#ffd02e', beak:'#3a3438', wide:.09, fly:true, legs:null, leg:.05, headC:'#e8402f', more:({hy, hz}) => pair(x => ball('#ffffff',.08,[x*.13,hy+.03,hz+.14],[1,1,.8]))}),
  owl:() => bird({c:'#8a6242', belly:'#f0dcb8', wing:'#6d4a30', stand:true, leg:.05, head:.31, beak:'#ffae2b', bill:.12, more:({hy, hz}) => pair(x => { ball('#ffffff',.14,[x*.13,hy+.05,hz+.2],[1,1,.6]); ball('#ffb92e',.1,[x*.13,hy+.05,hz+.25],[1,1,.55]); ball(INK,.055,[x*.13,hy+.05,hz+.3]); cone('#8a6242',.09,.22,[x*.18,hy+.32,hz],[0,0,-x*.3],4); })}),
  eagle:() => bird({c:'#5b3d2a', belly:'#6d4a34', headC:'#ffffff', tail:'#ffffff', wing:'#4a3122', beak:'#ffb92e', wide:.09, bill:.2, fly:true, legs:null, leg:.05}),
  flamingo:() => bird({c:'#ff86ad', wing:'#ff6a99', beak:'#33303a', wide:.055, bill:.17, leg:.85, legs:'#ff6a99', neck:.65, head:.15, fat:.27}),
  peacock:() => bird({c:'#1f6fd0', wing:'#1a9a8a', beak:'#ffd9a0', leg:.24, neck:.2, head:.17, fat:.26, tail:null, crest:'#1a9a8a', more:({y}) => { for (let i=-5; i<=5; i++) { const a = i*.27; bone('#2aa86c',[0,y,-.3],[Math.sin(a)*.95,y+Math.cos(a)*.95,-.42],.05,.09); ball('#ffc21f',.11,[Math.sin(a)*.98,y+Math.cos(a)*.98,-.4],[1,1.1,.3]); ball('#1f4fd0',.06,[Math.sin(a)*.98,y+Math.cos(a)*.98,-.37],[1,1,.4]); } }}),
  chicken:() => bird({c:'#ffffff', beak:'#ffae2b', crest:'#e8402f', leg:.24, head:.2, more:({hy, hz}) => pair(x => ball('#e8402f',.05,[x*.04,hy-.16,hz+.18],[1,1.5,.8]))}),
  chick:() => bird({c:'#ffd93b', beak:'#ff9a2b', bill:.11, leg:.12, head:.27, fat:.29, tail:null}),
  duck:() => bird({c:pick('#ffd93b','#ffffff','#a9805a'), headC:pick('#ffd93b','#ffffff','#2f8f5a'), beak:'#ff9a2b', wide:.1, bill:.2, leg:.1, neck:.1}),
  goose:() => bird({c:'#ffffff', beak:'#ff9a2b', wide:.07, leg:.18, neck:.5, head:.16}),
  swan:() => bird({c:'#ffffff', beak:'#ff8a24', wide:.05, leg:.02, neck:.62, head:.15, fat:.36, more:({hy, hz}) => ball(INK,.04,[0,hy+.04,hz+.14])}),
  turkey:() => bird({c:'#7a4a2c', headC:'#5aa9d6', beak:'#ffae2b', leg:.24, neck:.15, head:.16, fat:.36, tail:null, more:({y, hy, hz}) => { for (let i=-4; i<=4; i++) { const a = i*.32; ball(i%2 ? '#c9632c' : '#8a4a24',.17,[Math.sin(a)*.55,y+.08+Math.cos(a)*.55,-.34],[.75,2,.35],[0,0,-a]); } ball('#e8402f',.05,[0,hy-.13,hz+.16],[.8,2,.8]); }}),
  bat:() => { const c = '#5b4a78'; ball(c,1,[0,.5,0],[.22,.26,.2]); ball(c,.2,[0,.82,.04]); eyes(.09,.86,.2,.045,true); pair(x => { cone(c,.09,.24,[x*.12,1.04,.02],[0,0,-x*.25],4); cone('#ffffff',.018,.06,[x*.04,.72,.22],[Math.PI,0,0],4); slab('#7a63a3',[[0,.14],[x*.4,.42],[x*1,.24],[x*.82,-.02],[x*.66,.06],[x*.5,-.12],[x*.32,0],[x*.16,-.16],[0,-.08]],.035,[x*.14,.55,-.02],[0,-x*.2,0],.01); }); },
  bee:() => bug({c:'#ffcb2e', head:'#33303a', legs:3, y:.42, more:({y, w, h, l}) => { for (const z of [.02,-.22]) { const k = Math.sqrt(1-(z/l)**2)*1.01; hoop('#33303a',1,.09,[0,y,z],undefined,6.28,[w*k,h*k,.6]); } pair(x => { ball('#e6f6ff',.3,[x*.32,y+.34,-.04],[1,.14,.6],[0,x*.4,x*.5]); }); cone('#33303a',.05,.16,[0,y,-l-.05],[-Math.PI/2,0,0],5); }}),
  butterfly:() => { const [c, d] = pick(['#ff8a24','#ffd76b'],['#3f8ff0','#a9dcff'],['#e65fb0','#ffd0ee']); pill(INK,.06,.55,[0,.6,0]); ball(INK,.09,[0,.98,0]); pair(x => { bend(INK,[[x*.03,1.03,0],[x*.1,1.2,.02],[x*.18,1.24,.03]],.014); ball(c,.36,[x*.4,.84,-.02],[1,.85,.1],[0,-x*.3,x*.45]); ball(c,.27,[x*.32,.42,-.02],[1,.9,.1],[0,-x*.3,-x*.5]); ball(d,.17,[x*.46,.88,.005],[1,.85,.13],[0,-x*.3,x*.45]); ball(d,.12,[x*.36,.4,.005],[1,.9,.16],[0,-x*.3,-x*.5]); }); eyes(.04,1,.075,.022); },
  ladybird:() => bug({c:'#e8332a', w:.4, h:.32, l:.42, y:.3, more:({y, w, h, l}) => { box(INK,[.02,.03,l*1.7],[0,y+h*.99,-.03]); [[.4,.72,.3],[.55,.6,-.25],[.22,.85,-.62],[.82,.3,.08],[.72,.32,-.5]].forEach(([a, b, z]) => pair(x => ball(INK,.07,[x*a*w,y+b*h*1.02,z*l]))); }}),
  bug:() => { const c = '#7fcf4a'; for (let i=0; i<5; i++) { ball(i%2 ? '#a5e26a' : c,.2,[0,.24+Math.sin(i*1.5+.5)*.08,.3-i*.27]); pair(x => ball('#ff9a3d',.05,[x*.1,.04,.3-i*.27])); } ball(c,.25,[0,.38,.56]); eyes(.1,.45,.77,.045,true); pair(x => { bone('#33303a',[x*.08,.58,.55],[x*.15,.78,.6],.018); ball('#ff5d5d',.05,[x*.15,.79,.6]); }); },
  worm:() => { bend('#ff9a8d',[[0,.1,-.7],[0,.42,-.38],[0,.12,-.05],[0,.12,.2],[0,.62,.42]],.12,.13,24); eyes(.055,.68,.52,.035,true); hoop('#e8776b',.13,.02,[0,.3,-.28],[.3,0,0]); },
  snail:() => { const c = '#f2cf9a'; ball(c,1,[0,.12,.05],[.17,.12,.62]); bone(c,[0,.14,.5],[0,.42,.62],.13,.12); ball(c,.14,[0,.44,.63]); pair(x => { bone(c,[x*.06,.5,.65],[x*.1,.74,.72],.022); ball('#ffffff',.055,[x*.1,.76,.73]); ball(INK,.03,[x*.1,.77,.78]); }); tube('#d9713c',.36,.36,.26,[0,.5,-.12],[0,0,Math.PI/2],18); pair(x => { hoop('#8f4320',.25,.035,[x*.13,.5,-.12],[0,Math.PI/2,0]); hoop('#8f4320',.12,.035,[x*.14,.5,-.12],[0,Math.PI/2,0]); }); },
  spider:() => bug({c:'#4a3f5c', head:'#4a3f5c', legs:4, w:.32, h:.3, l:.34, y:.4, legC:'#33293f', feelers:false, more:({y}) => { ball('#ff5d5d',.08,[0,y+.26,-.1],[1,.5,1]); pair(x => cone('#ffffff',.02,.07,[x*.05,y-.1,.52],[Math.PI,0,0],4)); }}),
  ant:() => { bug({c:'#7a3526', head:'#7a3526', legs:3, w:.13, h:.13, l:.18, y:.28, legC:'#4f2017'}); ball('#7a3526',.22,[0,.32,-.38],[.9,.85,1.2]); },
  scorpion:() => { const c = '#b5532f'; bug({c, head:c, legs:4, w:.2, h:.14, l:.32, y:.2, legC:'#8a3b1f', feelers:false}); bend(c,[[0,.2,-.3],[0,.3,-.68],[0,.75,-.74],[0,.92,-.42]],.09,.07); cone('#5c2413',.06,.2,[0,.88,-.28],[2,0,0],6); pair(x => { bend(c,[[x*.14,.2,.35],[x*.38,.22,.5],[x*.32,.24,.72]],.045,.045); cone(c,.05,.2,[x*.27,.25,.86],[1.5,0,0],5); cone(c,.05,.2,[x*.38,.25,.86],[1.5,0,0],5); }); },
  mosquito:() => { bug({c:'#6a6f86', head:'#4b4f63', legs:3, w:.11, h:.11, l:.36, y:.46, legC:'#4b4f63', feelers:false}); bone('#33303a',[0,.45,.52],[0,.3,.92],.018,.006); pair(x => ball('#dcefff',.28,[x*.3,.62,-.05],[1,.1,.42],[0,x*.5,x*.35])); },

  ghost:() => ghostly('#ffffff',() => { pair(x => ball(INK,.065,[x*.13,.78,.33],[.8,1.3,.7])); ball('#5a4b7a',.07,[0,.58,.38],[1,1.2,.5]); }),
  alien:() => { const c = '#7fdc5a'; ball(c,.36,[0,.98,0],[1.1,.95,.9]); pair(x => { ball(INK,.13,[x*.17,1,.26],[.8,1.25,.6],[0,0,x*.35]); ball('#ffffff',.035,[x*.19,1.06,.34]); bone(c,[x*.12,1.25,0],[x*.2,1.55,0],.02); ball('#ffe45c',.06,[x*.2,1.57,0]); bone(c,[x*.1,.3,0],[x*.12,.06,.02],.06); ball(c,.08,[x*.13,.04,.06],[1,.5,1.4]); bend(c,[[x*.14,.55,0],[x*.36,.42,.08],[x*.44,.6,.14]],.045,.04); }); tube('#a77bff',.12,.2,.42,[0,.47,0]); hoop('#2f6b2a',.07,.012,[0,.8,.31],[.2,0,Math.PI],Math.PI); },
  robot:() => { const c = pick('#9fb4c7','#ffb84d','#6fc7d9'), d = '#4a5568'; box(c,[.62,.56,.42],[0,.62,0]); box(d,[.36,.24,.03],[0,.64,.22]); [['#ff5d5d',-.1],['#ffd02e',0],['#4fd0a0',.1]].forEach(([k, x]) => ball(k,.04,[x,.64,.24])); box(c,[.52,.4,.4],[0,1.14,0]); box('#22314a',[.42,.2,.03],[0,1.16,.2]); pair(x => { ball('#7df3ff',.06,[x*.1,1.17,.22]); tube(d,.05,.05,.1,[x*.29,1.14,0],[0,0,Math.PI/2]); bone(d,[x*.32,.78,0],[x*.5,.5,.08],.05); ball(c,.1,[x*.51,.47,.1]); tube(d,.07,.07,.24,[x*.16,.25,0]); box(c,[.2,.12,.32],[x*.16,.08,.04]); }); bone(d,[0,1.34,0],[0,1.52,0],.02); ball('#ff5d5d',.06,[0,1.55,0]); },
  monster:() => { const c = pick('#8d55e6','#2cc7bd','#ff7a5c'); ball(c,.44,[0,.56,0],[1,1.1,.9]); for (let i=0; i<18; i++) { const a = i*2.4, y = .15+i*.05; cone(c,.07,.18,[Math.sin(a)*.4*Math.sqrt(1-((y-.56)/.55)**2),y,Math.cos(a)*.3*Math.sqrt(1-((y-.56)/.55)**2)-.06],[0,0,-Math.sin(a)*1.3],4); } ball('#ffffff',.17,[0,.74,.34]); ball(INK,.09,[0,.75,.46]); ball('#ffffff',.03,[.035,.79,.54]); slab('#5a1f3c',[[-.2,.05],[.2,.05],[.12,-.09],[-.12,-.09]],.04,[0,.45,.37],[.05,0,0]); pair(x => { cone('#ffffff',.035,.09,[x*.09,.47,.41],[Math.PI,0,0],4); cone('#ffe1a6',.07,.24,[x*.2,1.13,0],[0,0,-x*.35]); ball(c,.12,[x*.19,.06,.1],[1,.6,1.4]); bend(c,[[x*.38,.6,.02],[x*.56,.6,.1],[x*.6,.82,.14]],.065,.06); }); },
  zombie:() => person({skin:'#9ccb7a', top:'#5f7f9a', legs:'#57496a', hair:'#3b4a2c', arms:'#9ccb7a', face:false, more:() => { box('#5a2f3a',[.14,.045,.03],[0,.99,.275]); box('#ffffff',[.035,.03,.02],[.03,1.005,.29]); pair(x => { bone('#9ccb7a',[x*.17,.78,.02],[x*.2,.82,.5],.07,.065); ball('#9ccb7a',.08,[x*.2,.82,.54]); }); }}),
  vampire:() => person({skin:'#f0e4ea', top:'#2b2833', legs:'#2b2833', hair:INK, cape:'#b3202c', more:() => { box('#ffffff',[.14,.3,.02],[0,.66,.2],[-.16,0,0]); ball('#b3202c',.04,[0,.8,.17],[1.6,1,1]); pair(x => { cone('#ffffff',.016,.06,[x*.035,.99,.285],[Math.PI,0,0],4); slab('#b3202c',[[0,0],[x*.22,.26],[x*.24,-.02]],.03,[x*.06,.76,-.06],[0,-x*.4,0]); }); cone(INK,.07,.14,[0,1.31,.2],[2.2,0,0],4); }}),
  witch:() => person({skin:pick('#f1c6a0','#9ccb7a','#8a5a3c'), top:'#5a3b8c', robe:true, hair:'#e0632a', long:true, hat:() => { tube('#3a2a5c',.44,.44,.04,[0,1.33,-.02],[-.1,0,0]); cone('#3a2a5c',.27,.55,[0,1.6,-.05],[-.14,0,0]); tube('#ffc21f',.255,.275,.07,[0,1.39,-.03],[-.12,0,0]); }}),
  wizard:() => person({top:'#3454b8', robe:true, hair:'#f1f1f4', hat:() => { tube('#2b4399',.42,.42,.04,[0,1.33,-.02],[-.1,0,0]); cone('#2b4399',.27,.62,[0,1.63,-.05],[-.12,0,0]); [[.12,1.5,.17],[-.1,1.68,.1],[.02,1.42,.24]].forEach(at => gem('#ffd84a',.05,at)); ball('#f1f1f4',.2,[0,.86,.2],[1,1.6,.55]); bone('#8a5a3c',[.42,0,.14],[.42,1.15,.14],.03); ball('#7df3ff',.09,[.42,1.22,.14]); }}),
  fairy:() => person({top:'#ff8fc8', arms:'#ffd0ee', legs:'#ffd0ee', shoes:'#ff5fa8', long:true, hair:pick('#ffd24a','#33241d','#c85a2a'), hat:() => { crown('#ffd84a',1.42); wings('#c9f1ff',.78,-.2,1.25); bone('#ffffff',[.37,.5,.13],[.5,.86,.25],.018); slab('#ffd84a',starShape(.12),.04,[.52,.94,.27]); tube('#ff8fc8',.2,.4,.24,[0,.46,0]); }}),
  mermaid:() => { const skin = SKIN(); ball(skin,.27,[0,1.12,.02]); dome('#e8402f',.3,[0,1.14,-.02],undefined,[-.35,0,0],1.7); ball('#e8402f',.28,[0,.88,-.14],[1.05,1.4,.6]); eyes(.1,1.13,.26,.04); hoop('#8a3d3a',.065,.012,[0,1.06,.275],[0,0,Math.PI],Math.PI); tube(skin,.14,.17,.28,[0,.75,0]); pair(x => { ball('#c77bff',.085,[x*.08,.8,.12]); bone(skin,[x*.15,.84,0],[x*.36,.6,.12],.055,.05); }); bend('#26b8a8',[[0,.62,0],[0,.4,.05],[0,.18,-.12],[0,.14,-.45]],.19,.07); slab('#5fe0cf',[[0,0],[.3,.24],[.16,.34],[0,.22],[-.16,.34],[-.3,.24]],.04,[0,.12,-.45],[-1.35,0,0],.01); },
  genie:() => { const c = '#4fb3f0'; ball(c,.27,[0,1.15,.02]); eyes(.1,1.17,.25,.04); hoop('#1f3f6b',.08,.014,[0,1.09,.265],[0,0,Math.PI],Math.PI); cone(INK,.08,.22,[0,.88,.2],[Math.PI,0,0],5); ball('#8d55e6',.2,[0,1.36,-.02],[1.25,.7,1.2]); ball('#ffc21f',.06,[0,1.38,.2]); ball(c,.26,[0,.78,0],[1.1,.9,.8]); pair(x => { bend(c,[[x*.26,.85,0],[x*.42,.7,.12],[x*.1,.68,.28]],.075,.06); hoop('#ffc21f',.08,.025,[x*.28,.68,.2],[0,.9*x,0]); }); bend(c,[[0,.65,0],[.12,.42,0],[-.08,.2,0],[.05,.02,0]],.2,.03); },
  elf:() => person({top:'#3fa34d', legs:'#e8402f', shoes:'#3fa34d', hat:() => { cone('#3fa34d',.29,.5,[0,1.52,-.05],[-.15,0,0]); tube('#ffffff',.29,.3,.08,[0,1.3,-.02],[-.12,0,0]); ball('#ffc21f',.06,[0,1.78,-.09]); }, more:() => { pair(x => cone(SKIN(),.07,.24,[x*.36,1.12,0],[0,0,-x*1.2],5)); tube('#33241d',.235,.245,.06,[0,.5,0]); box('#ffc21f',[.09,.08,.03],[0,.5,.24]); }}),
  ogre:() => person({skin:'#d9543f', top:'#e8b23c', legs:'#6b4330', hair:'#33241d', more:() => pair(x => { cone('#fffaf0',.05,.2,[x*.15,1.42,.1],[0,0,-x*.3]); cone('#fffaf0',.025,.09,[x*.06,1.04,.29],undefined,4); })}),
  goblin:() => person({skin:'#7fbf4a', top:'#8a5a3c', legs:'#4a3a5c', hair:null, more:() => { pair(x => cone('#7fbf4a',.1,.36,[x*.42,1.16,0],[0,0,-x*1.35],5)); cone('#6aa63a',.06,.2,[0,1.06,.36],[1.7,0,0],6); }}),
  troll:() => person({skin:'#6aa3a8', top:'#7a5a48', legs:'#4b3b38', hair:null, more:() => { for (const a of [-.4,0,.4]) cone('#ff5fa8',.1,.5,[Math.sin(a)*.2,1.52,0],[0,0,-a],6); ball('#5a9095',.08,[0,1.07,.3]); pair(x => ball('#6aa3a8',.1,[x*.32,1.1,0],[1,1.2,.5])); }}),
  ninja:() => person({top:'#2b2d3d', legs:'#2b2d3d', shoes:'#16171f', hands:'#2b2d3d', hair:null, face:false, more:() => { dome('#2b2d3d',.325,[0,1.15,0],[1,1,1],[-.12,0,0],1.42); dome('#2b2d3d',.32,[0,1.05,0],[1,1,1],[Math.PI+.1,0,0],1.42); tube('#e8332a',.327,.327,.06,[0,1.23,0]); pair(x => box('#e8332a',[.06,.26,.02],[x*.05,1.13,-.36],[.5,0,x*.25])); tube('#e8332a',.235,.245,.06,[0,.5,0]); bone('#c9d1da',[-.25,.55,-.24],[.3,1.25,-.24],.025); bone('#33241d',[.22,1.15,-.24],[.36,1.33,-.24],.035); }}),
  pirate:() => person({top:'#e8402f', arms:'#ffffff', legs:'#2f3b63', hat:() => { slab('#2b2833',[[-.46,0],[-.34,.26],[0,.42],[.34,.26],[.46,0],[0,.08]],.16,[0,1.26,.06],[-.12,0,0],.02); ball('#ffffff',.06,[0,1.46,.17]); }, more:() => { ball(INK,.075,[.11,1.1,.27],[1,1,.4]); hoop(INK,.305,.016,[0,1.17,0],[1.4,.3,0]); box('#ffffff',[.12,.38,.03],[0,.64,.21],[-.15,0,0]); tube('#33241d',.235,.245,.07,[0,.5,0]); box('#ffc21f',[.1,.09,.03],[0,.5,.25]); }}),
  princess:() => person({top:pick('#ff8fc8','#8fd0ff','#c4a2f5'), robe:true, long:true, hair:pick('#8a4f24','#1f1a1c','#ffd24a'), hat:() => { crown(); ball('#ff3f6e',.035,[0,1.41,.2]); tube('#ffffff',.37,.39,.05,[0,.03,0]); }}),
  prince:() => person({top:'#3454b8', legs:'#f1ece2', shoes:'#6b4330', cape:'#c62f3d', hat:() => { crown(); tube('#ffc21f',.235,.245,.05,[0,.5,0]); }}),
  superhero:() => person({top:pick('#3a63e0','#e8332a','#2fa36b'), legs:pick('#3a63e0','#e8332a','#2fa36b'), shoes:'#e8332a', cape:'#e8332a', up:true, more:() => { slab('#ffd02e',starShape(.12),.03,[0,.68,.215],[-.16,0,0]); tube('#ffd02e',.24,.25,.06,[0,.48,0]); box('#e8332a',[.42,.1,.03],[0,1.12,.255]); pair(x => ball('#ffffff',.045,[x*.11,1.12,.27])); pair(x => ball(INK,.026,[x*.11,1.12,.31])); }}),
  villain:() => person({top:'#5a2b86', legs:'#2b2833', cape:'#2b2833', hair:'#1f1a1c', hands:'#6fdc5a', more:() => { box('#2b2833',[.42,.1,.03],[0,1.12,.255]); pair(x => { ball('#ff5d5d',.04,[x*.11,1.12,.275]); cone('#5a2b86',.07,.22,[x*.18,1.42,0],[0,0,-x*.35]); }); slab('#6fdc5a',[[-.05,.12],[.07,.12],[.01,.02],[.07,.02],[-.05,-.13],[-.01,-.02],[-.07,-.02]],.03,[0,.68,.215],[-.16,0,0]); }}),
  knight:() => person({top:'#aeb8c4', arms:'#8f9aa8', legs:'#8f9aa8', shoes:'#6f7a88', hands:'#6f7a88', hair:null, face:false, more:() => { ball('#b8c2ce',.335,[0,1.12,0]); box(INK,[.42,.06,.05],[0,1.14,.3]); box('#8f9aa8',[.05,.34,.05],[0,1.06,.325]); bend('#e8332a',[[0,1.42,.05],[0,1.62,-.05],[0,1.5,-.35]],.05,.08); slab('#3a63e0',[[-.2,.2],[.2,.2],[.2,-.04],[0,-.27],[-.2,-.04]],.05,[.42,.55,.2],[0,.2,0],.02); box('#ffd02e',[.06,.4,.03],[.42,.56,.25],[0,.2,0]); bone('#e8edf2',[-.37,.55,.18],[-.37,1.25,.26],.035,.015); box('#ffc21f',[.2,.04,.05],[-.37,.6,.19]); }}),
  skeleton:() => { const c = '#fffaf0'; ball(c,.3,[0,1.16,0],[1,.92,.95]); box(c,[.26,.14,.2],[0,.94,.12]); pair(x => { ball(INK,.085,[x*.11,1.15,.24],[1,1.1,.6]); bone(c,[x*.06,.42,0],[x*.12,.06,0],.035); ball(c,.07,[x*.13,.04,.05],[1,.6,1.5]); bone(c,[x*.2,.76,0],[x*.36,.46,.1],.032); ball(c,.06,[x*.37,.43,.12]); }); cone(INK,.035,.07,[0,1.05,.29],undefined,4); for (let i=-2; i<=2; i++) box(INK,[.012,.09,.02],[i*.045,.94,.22]); bone(c,[0,.4,0],[0,.88,0],.04); [.76,.66,.56].forEach((y, i) => hoop(c,.18-i*.025,.026,[0,y,.01],[Math.PI/2,0,0])); ball(c,.13,[0,.42,0],[1.2,.6,.8]); },
  clown:() => person({skin:'#ffeee0', top:'#ffd02e', arms:'#e8402f', legs:'#3a86f0', shoes:'#e8402f', hair:null, hat:() => { pair(x => { ball('#ff7a2e',.17,[x*.3,1.2,-.02]); ball('#ff7a2e',.13,[x*.32,1.02,-.03]); }); cone('#3a86f0',.17,.36,[0,1.53,0]); ball('#ffd02e',.06,[0,1.72,0]); }, more:() => { ball('#ff2f3d',.075,[0,1.08,.32]); around(10,a => ball('#ffffff',.08,[Math.sin(a)*.2,.83,Math.cos(a)*.18])); [.7,.58].forEach(y => ball('#e8402f',.05,[0,y,.23])); }}),
  astronaut:() => person({top:'#f1f4f7', legs:'#f1f4f7', shoes:'#9aa7b8', hands:'#9aa7b8', hair:null, more:() => { hoop('#f1f4f7',.3,.075,[0,1.1,.08]); dome('#f1f4f7',.37,[0,1.1,-.03],undefined,[-Math.PI/2-.15,0,0],1.75); box('#dfe5eb',[.4,.44,.2],[0,.7,-.28]); box('#3a86f0',[.18,.12,.03],[0,.66,.22],[-.16,0,0]); ball('#ff5d5d',.03,[-.04,.67,.245]); hoop('#ff7a2e',.085,.02,[.12,.35,0],[Math.PI/2,0,0]); hoop('#ff7a2e',.085,.02,[-.12,.35,0],[Math.PI/2,0,0]); }}),
  snowman:() => { ball('#ffffff',.42,[0,.38,0]); ball('#ffffff',.31,[0,.93,0]); ball('#ffffff',.23,[0,1.35,0]); cone('#ff8a24',.045,.26,[0,1.35,.32],[Math.PI/2,0,0],7); eyes(.08,1.42,.2,.03); [.8,.95,1.08].forEach(y => ball(INK,.03,[0,y,.3-(y-.95)**2*.6])); hoop('#e8402f',.2,.06,[0,1.17,0],[Math.PI/2,0,0]); box('#e8402f',[.1,.3,.05],[.12,1.02,.27],[-.1,0,.15]); tube(INK,.25,.25,.03,[0,1.53,0]); tube(INK,.17,.17,.25,[0,1.66,0]); pair(x => { bone('#7a4a2c',[x*.26,1,0],[x*.62,1.22,.05],.022); bone('#7a4a2c',[x*.5,1.15,.03],[x*.56,1.34,.05],.016); }); },
  santa:() => person({skin:'#f1c6a0', top:'#d9302c', legs:'#d9302c', shoes:INK, hands:INK, hair:'#ffffff', hat:() => { cone('#d9302c',.29,.5,[.04,1.5,-.06],[-.15,0,-.2]); tube('#ffffff',.31,.32,.1,[0,1.3,-.02],[-.12,0,0]); ball('#ffffff',.08,[.13,1.74,-.1]); }, more:() => { ball('#d9302c',.29,[0,.6,.02],[1.05,.9,1]); ball('#ffffff',.23,[0,.9,.19],[1.05,1.05,.6]); pair(x => ball('#ffffff',.075,[x*.07,1.03,.3],[1.3,.7,.7])); ball('#f0a585',.045,[0,1.08,.31]); tube(INK,.3,.3,.08,[0,.55,.02]); box('#ffc21f',[.12,.1,.04],[0,.55,.32]); }}),
  teacher:() => person({top:'#2fa38f', legs:'#4a4458', more:() => { pair(x => hoop(INK,.075,.013,[x*.11,1.1,.3])); box(INK,[.06,.014,.014],[0,1.11,.31]); box('#c62f3d',[.24,.3,.06],[.4,.5,.2],[0,.3,0]); }}),
  farmer:() => person({top:'#d9443a', legs:'#3f66b0', hat:() => { tube('#f0cf7a',.5,.5,.035,[0,1.3,-.02],[-.1,0,0]); dome('#f0cf7a',.27,[0,1.3,-.03],[1,.85,1]); tube('#c62f3d',.275,.275,.05,[0,1.34,-.03]); }, more:() => { box('#3f66b0',[.27,.26,.04],[0,.58,.215],[-.12,0,0]); pair(x => box('#3f66b0',[.05,.3,.03],[x*.1,.77,.18],[-.2,0,0])); bone('#8a5a3c',[-.4,0,.14],[-.4,1.05,.14],.022); [-.08,0,.08].forEach(x => bone('#aeb8c4',[-.4+x,1.05,.14],[-.4+x,1.25,.14],.013)); bone('#aeb8c4',[-.49,1.05,.14],[-.31,1.05,.14],.015); }}),
  scarecrow:() => { person({skin:'#ecc987', top:'#4f8fd0', legs:'#8a5a3c', shoes:'#f0cf7a', hands:'#f0cf7a', arms:'#4f8fd0', hair:null, hat:() => { tube('#a9723c',.46,.46,.035,[0,1.32,-.02],[-.1,0,0]); cone('#a9723c',.26,.4,[0,1.5,-.03],[-.1,0,.12]); }, more:() => { cone('#ff8a24',.04,.14,[0,1.06,.32],[Math.PI/2,0,0],5); box('#e8402f',[.12,.12,.02],[.08,.6,.235],[-.12,0,.2]); }}); },
  doctor:() => person({top:'#ffffff', legs:'#4fa3c4', more:() => { box('#e8332a',[.12,.035,.02],[.09,.66,.22],[-.15,0,0]); box('#e8332a',[.035,.12,.02],[.09,.66,.222],[-.15,0,0]); hoop('#33303a',.15,.016,[0,.76,.12],[.9,0,Math.PI],Math.PI); ball('#aeb8c4',.045,[-.07,.6,.24]); }}),
  chef:() => person({top:'#ffffff', legs:'#4a4458', hat:() => { tube('#ffffff',.25,.24,.2,[0,1.42,-.02]); around(6,a => ball('#ffffff',.14,[Math.sin(a)*.17,1.6,Math.cos(a)*.17-.02])); ball('#ffffff',.17,[0,1.66,-.02]); }, more:() => { ball('#e8402f',.07,[0,.82,.17],[1.7,.8,.8]); [.7,.58].forEach(y => pair(x => ball('#33303a',.02,[x*.06,y,.225]))); }}),
  baby:() => { const skin = SKIN(); ball(skin,.34,[0,.76,0]); eyes(.12,.77,.31,.045); hoop('#ffd02e',.05,.018,[0,.63,.35]); ball('#ff7fbd',.055,[0,.64,.35]); bend('#8a4f24',[[0,1.08,0],[.04,1.18,.05],[-.03,1.17,.1]],.025,.012); ball('#8fd0ff',.27,[0,.33,0],[1,.95,.9]); pair(x => { ball(skin,.1,[x*.3,.4,.14]); ball(skin,.12,[x*.18,.1,.24],[1,.8,1.4]); }); ball('#ffffff',.27,[0,.19,0],[1.03,.7,.95]); },
  poo:() => { const c = '#8a5434'; tube(c,.4,.46,.22,[0,.12,0]); hoop(c,.33,.15,[0,.17,0],[Math.PI/2,0,0]); hoop(c,.23,.14,[0,.4,0],[Math.PI/2,0,0]); hoop(c,.12,.12,[0,.6,0],[Math.PI/2,0,0]); bend(c,[[0,.62,0],[0,.82,0],[.07,.95,0]],.13,.02); eyes(.13,.48,.33,.06,true); hoop('#ffffff',.12,.025,[0,.27,.46],[.1,0,Math.PI],Math.PI); },
  angel:() => person({top:'#ffffff', robe:true, hair:'#ffd24a', hat:() => { hoop('#ffd84a',.2,.03,[0,1.58,0],[Math.PI/2-.15,0,0]); wings('#ffffff',.8,-.22,1.45); }}),
  dancer:() => person({top:'#e8332a', long:true, up:true, more:() => { tube('#e8332a',.2,.48,.36,[0,.4,0]); tube('#ffd02e',.47,.5,.05,[0,.23,0]); ball('#ff7fbd',.08,[.22,1.32,.1]); }}),
  footballer:() => person({top:pick('#ffd02e','#e8332a','#3a86f0'), arms:pick('#ffd02e','#e8332a','#3a86f0'), legs:pick('#2f9e52','#ffffff','#ffffff'), shoes:INK, more:() => { ball('#ffffff',.15,[.12,.15,.36]); around(5,a => ball(INK,.04,[.12+Math.sin(a)*.12,.15+Math.cos(a)*.12,.42])); }}),
};
function circleFan(r) { return Array.from({length:15}, (_, i) => { const a = -.35+i*(Math.PI+.7)/14; return [Math.cos(a)*r,Math.sin(a)*r]; }); }
