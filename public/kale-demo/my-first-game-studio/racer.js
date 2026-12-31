import { drives } from './models.js';
import { discard, faceCamera, isSolid, rideable, standee, THREE, Group, Vector3, clamp, ease, land, lerp, loop, lumpy, makeKart, makeStar, mesh, noise, paperFigure, pickups, pop, random, ribbon, sea, solid } from './kit.js';

const HALF = 8, LAPS = 2;
const TRACK = [[0,2,-120],[70,3,-128],[128,6,-92],[122,10,-30],[72,12,5],[86,9,60],[130,6,104],[88,4,144],[20,3,128],[-20,6,76],[-62,10,50],[-116,12,86],[-152,8,40],[-126,4,-22],[-80,3,-46],[-112,2,-98],[-58,1,-134]];
const CONFETTI = ['#ff5d5d','#ffc824','#4fd0a0','#5aa9ff','#c884ff'];
const ordinal = place => place+(['','st','nd','rd'][place] ?? 'th');

function critter(colour, ears) {
  const fur = solid(colour), dark = solid('#2a2426'), pale = solid('#fff3e0');
  const body = new Group();
  body.add(mesh(lumpy(new THREE.IcosahedronGeometry(.62,1),.1,4),fur,0,1.35,-.1), mesh(lumpy(new THREE.IcosahedronGeometry(.66,1),.08,6),fur,0,2.25,-.05), mesh(new THREE.IcosahedronGeometry(.28,1),pale,0,2.08,.52));
  for (const x of [-1,1]) {
    body.add(mesh(new THREE.SphereGeometry(.09,8,6),dark,x*.25,2.36,.53));
    body.add(ears === 'long' ? mesh(new THREE.CapsuleGeometry(.15,.75,3,6),fur,x*.27,3.15,-.1) : ears === 'round' ? mesh(new THREE.IcosahedronGeometry(.25,1),fur,x*.48,2.75,-.1) : mesh(new THREE.ConeGeometry(.25,.6,4),fur,x*.36,2.95,-.1));
  }
  return body;
}
function dinosaur(colour, belly) {
  const all = new Group(), scales = solid(colour), under = solid(belly), dark = solid('#241f22'), white = solid('#fff',{glow:.3});
  const body = new Group();
  body.add(
    mesh(lumpy(new THREE.IcosahedronGeometry(1.05,1),.12,3).scale(.95,1.05,1.35),scales,0,2.1,0),
    mesh(new THREE.IcosahedronGeometry(.82,1).scale(.9,.95,1.2),under,0,1.85,.35),
    mesh(new THREE.CylinderGeometry(.5,.78,1.4,7).rotateX(.5),scales,0,3.05,.95),
    mesh(new THREE.BoxGeometry(1.05,.85,1.15),scales,0,3.95,1.35), mesh(new THREE.BoxGeometry(.86,.5,.95),scales,0,3.8,2.2), mesh(new THREE.BoxGeometry(.78,.2,1.3),under,0,3.38,1.85),
    mesh(new THREE.ConeGeometry(.72,3,7).rotateX(-1.75),scales,0,2.15,-2.2));
  for (let i=0; i<6; i++) body.add(mesh(new THREE.ConeGeometry(.2,.6-.05*Math.abs(i-2),4),under,0,[4.55,3.95,3.35,3.05,2.75,2.55][i],[1,.35,-.15,-.85,-1.7,-2.5][i]));
  for (const x of [-1,1]) {
    body.add(mesh(new THREE.SphereGeometry(.2,8,6),white,x*.5,4.15,1.65), mesh(new THREE.SphereGeometry(.11,8,6),dark,x*.62,4.17,1.74), mesh(new THREE.CapsuleGeometry(.1,.4,2,5).rotateX(1.1),scales,x*.62,2.55,1.15));
  }
  const legs = [-1,1].map(x => {
    const leg = new Group();
    leg.add(mesh(lumpy(new THREE.IcosahedronGeometry(.55,1),.1,2).scale(.8,1.2,1),scales,0,-.25,0), mesh(new THREE.CylinderGeometry(.2,.24,1,6),scales,0,-1.05,0), mesh(new THREE.BoxGeometry(.5,.24,.85),under,0,-1.55,.2));
    leg.position.set(x*.72,1.68,-.1);
    all.add(leg);
    return leg;
  });
  all.add(body);
  return {all, run(time, speed) {
    legs.forEach((leg, i) => { leg.rotation.x = Math.sin(time*11+i*Math.PI)*.85*speed; });
    body.position.y = Math.abs(Math.sin(time*11))*.28*speed;
    body.rotation.x = Math.sin(time*22)*.04*speed;
  }};
}

export function racer(stage, drawing, tell) {
  const path = loop(TRACK);
  const {world, camera} = stage;
  const rand = random(11);
  // Towards the road, and a little towards whoever is coming.
  const facing = (x, z, {p, t}) => Math.atan2((p.x-x)*.16-t.x,(p.z-z)*.16-t.z);
  const has = {rockets:false, dinosaurs:false, jumps:false};
  const height = (x, z) => {
    const {d, y} = path.nearest(x,z);
    const rim = clamp((Math.hypot(x,z)-175)/110,0,1);
    const hills = noise(x*.02+4,z*.02)*36-9+noise(x*.07,z*.07)*5+rim*rim*42;
    const t = clamp((d-HALF-2)/38,0,1);
    return lerp(y-1.15,hills,t*t*(3-2*t));
  };
  stage.addGround(land(640,132,height,{peak:29, rocky:14}));
  stage.addGround(sea(-3));
  const spots = [];
  for (let tries=0; tries<1500 && spots.length<330; tries++) {
    const close = tries%3 < 2;
    const {p, side} = path.at(rand()*path.length);
    const off = (rand() < .5 ? -1 : 1)*(12+rand()*rand()*52);
    const x = close ? p.x+side.x*off : (rand()-.5)*480, z = close ? p.z+side.z*off : (rand()-.5)*480;
    if (path.nearest(x,z).d < 12.5) continue;
    const y = height(x,z);
    if (y > -2 && y < 30) spots.push({x,y:y-.2,z,size:.95+rand()*.9});
  }
  const showcase = [];
  for (let s=16, i=0; s<path.length-6; s+=19, i++) {
    const here = path.at(s), {p, side} = here, off = (i%2 ? 1 : -1)*(12.5+i%3*2.4), x = p.x+side.x*off, z = p.z+side.z*off;
    // Not on another part of the road.
    if (path.nearest(x,z).d > 11) showcase.push({at:new Vector3(x,Math.max(height(x,z),-2.6)-.1,z), size:5, face:facing(x,z,here)});
  }
  stage.furnish(spots,showcase);
  stage.addRaised(ribbon(path,HALF));

  /* Along the road */
  const arch = new Group();
  const flag = document.createElement('canvas');
  flag.width = 256; flag.height = 32;
  const ink = flag.getContext('2d');
  for (let i=0; i<32; i++) for (let j=0; j<4; j++) { ink.fillStyle = (i+j)%2 ? '#2a2629' : '#fff'; ink.fillRect(i*8,j*8,8,8); }
  const checks = new THREE.CanvasTexture(flag);
  checks.colorSpace = THREE.SRGBColorSpace;
  checks.magFilter = THREE.NearestFilter;
  arch.add(mesh(new THREE.BoxGeometry(HALF*2+3,2.4,.7),new THREE.MeshLambertMaterial({map:checks}),0,8.6,0));
  for (const x of [-1,1]) arch.add(mesh(new THREE.CylinderGeometry(.55,.7,9.8,8),solid('#ff5a3c'),x*(HALF+1),4.6,0), mesh(new THREE.IcosahedronGeometry(1,1),solid('#ffc824',{glow:.3}),x*(HALF+1),10.4,0));
  const line = mesh(new THREE.PlaneGeometry(HALF*1.78,2.6).rotateX(-Math.PI/2),new THREE.MeshLambertMaterial({map:checks}),0,.06,0);
  line.castShadow = false;
  arch.add(line);
  path.put(arch,24);
  world.add(arch);

  const chevron = new THREE.Shape([[-2.1,0],[0,1.5],[2.1,0],[2.1,1.1],[0,2.6],[-2.1,1.1]].map(point => new THREE.Vector2(...point)));
  const pads = [[.13,3],[.3,-3],[.47,0],[.63,3.5],[.8,-3.5],[.93,1]].map(([f, x]) => {
    const pad = new Group(), glow = new THREE.MeshBasicMaterial({color:'#2ff0ff', side:THREE.DoubleSide, toneMapped:false});
    for (let i=0; i<3; i++) {
      const arrow = new THREE.Mesh(new THREE.ShapeGeometry(chevron).rotateX(Math.PI/2),glow);
      arrow.position.set(0,.09,i*2.1-3);
      pad.add(arrow);
    }
    path.put(pad,f*path.length,x);
    world.add(pad);
    return {pad, glow, s:f*path.length, x};
  });
  const wedge = new THREE.ExtrudeGeometry(new THREE.Shape([[0,0],[8,0],[8,2.5]].map(point => new THREE.Vector2(...point))),{depth:10, bevelEnabled:false}).rotateY(-Math.PI/2).translate(5,0,0);
  const ramps = [.2,.4,.55,.87].map(f => {
    const ramp = new Group();
    ramp.add(mesh(wedge,solid('#ff8a2b',{glow:.12})));
    for (const x of [-2.6,0,2.6]) {
      const arrow = new THREE.Mesh(new THREE.ShapeGeometry(chevron).rotateX(Math.PI/2).scale(.55,1,1),new THREE.MeshBasicMaterial({color:'#fff6d8', side:THREE.DoubleSide}));
      arrow.position.set(x,1.42,3.2);
      arrow.rotation.x = -Math.atan(2.5/8);
      ramp.add(arrow);
    }
    path.put(ramp,f*path.length);
    ramp.scale.setScalar(.001);
    world.add(ramp);
    return {ramp, s:f*path.length};
  });
  const coinPlaces = [];
  for (let i=0; i<13; i++) {
    const s = path.length*(i+.5)/13, x = [-4,0,4,2,-2][i%5];
    for (let j=0; j<5; j++) {
      const {p, side} = path.at(s+j*4.6);
      coinPlaces.push({at:p.clone().addScaledVector(side,x).setY(p.y+1.35), s:(s+j*4.6)%path.length, x, y:1.35});
    }
  }
  for (const {s} of ramps) for (let j=0; j<5; j++) {
    const y = 5.6+Math.sin(j/4*Math.PI)*2.6, {p} = path.at(s+13+j*5.2);
    coinPlaces.push({at:p.clone().setY(p.y+y), s:(s+13+j*5.2)%path.length, x:0, y, on:false, sky:true});
  }
  const coins = pickups(stage,makeStar(.82),coinPlaces);

  /* The racers */
  const player = {...makeKart('#ff5f2b'), me:true};
  const seat = new Group();
  let figure = null, wearing = {}, steed = null, tune = {size:1, level:0, float:false};
  seat.position.set(0,.95,-.15);
  seat.rotation.y = Math.PI;
  player.body.add(seat);
  const crowd = [['#3d8bff','#b98a5e','round','#35b36b','#d9f07c'],['#ffc51f','#f2f0ec','long','#8d5bd6','#ffd0f2'],['#9a5cf0','#ff9d4d','point','#ef5a7a','#ffd9a0'],['#2fbf9b','#8b8f9c','round','#ffa62b','#fff0b8'],['#ff6fae','#5b4638','point','#2f9fd6','#c9f5ff']];
  const rivals = crowd.map(([paint, fur, ears, scales, belly], i) => {
    const kart = makeKart(paint), driver = critter(fur,ears), dino = dinosaur(scales,belly), wheels = new Group(), beast = new Group();
    kart.body.add(driver);
    wheels.add(...kart.kart.children);
    dino.all.scale.setScalar(.88);
    beast.add(dino.all);
    beast.scale.setScalar(.001);
    kart.kart.add(wheels,beast);
    return {...kart, driver, guest:null, i, wheelsGroup:wheels, beast, dino, skill:i*.55, lane:[-3.4,3.4,0,-5,5][i]};
  });
  const all = [player,...rivals];
  for (const racer of all) world.add(racer.kart);

  let phase = 'ready', clock = 0, time = 0, idle = 9, got = 0, fuel = 1, shake = 0, wave = 0, told = 0, place = 6;
  const seen = {p:new Vector3(), look:new Vector3()};
  function line_up() {
    rivals.forEach((rival, i) => Object.assign(rival,{s:7+i*3.6, x:i%2 ? 3.6 : -3.6}));
    Object.assign(player,{s:2, x:0});
    for (const racer of all) Object.assign(racer,{v:0, slide:0, y:0, rise:0, air:false, boost:0, spin:0, lean:0});
    coins.reset();
    got = 0; fuel = 1; place = 6;
  }
  line_up();

  const spot = path.at(0), ahead = path.at(0), from = new Vector3(), look = new Vector3();
  const dust = new Vector3(), push = new Vector3(), was = new Vector3();
  function rampUnder(racer) {
    if (!has.jumps || Math.abs(racer.x) > 5.4) return null;
    const s = racer.s%path.length;
    return ramps.find(ramp => s >= ramp.s && s < ramp.s+8) ? Math.max(0,(s-ramps.find(ramp => s >= ramp.s && s < ramp.s+8).s)/8*2.5) : null;
  }
  function drive(racer, dt, steer, top) {
    path.at(racer.s,spot);
    const limit = racer.boost > 0 ? top+17 : top;
    racer.v = lerp(racer.v,limit,ease(racer.v > limit ? 1.1 : racer.boost > 0 ? 3.4 : .95,dt));
    racer.boost -= dt;
    const grip = racer.air ? .25 : 1;
    racer.slide = lerp(racer.slide,steer*17-spot.bend*racer.v*(racer.me ? 5.2 : 0)*grip,ease(racer.air ? 2 : 7,dt));
    racer.x += racer.slide*dt;
    const edge = HALF-1.5;
    if (Math.abs(racer.x) > edge) {
      racer.x = clamp(racer.x,-edge,edge);
      if (racer.me && racer.v > 26) { racer.v -= 16*dt; shake = Math.max(shake,.12); }
    }
    racer.s += racer.v*dt;
    const ramp = rampUnder(racer);
    if (ramp !== null && racer.y <= ramp+.4) { racer.y = ramp; racer.rise = 15.5; racer.air = false; racer.onRamp = true; }
    else if (racer.y > 0 || racer.onRamp) {
      if (racer.onRamp && racer.me) tell('jump');
      racer.onRamp = false;
      racer.air = true;
      racer.rise -= (tune.float ? 14 : 27)*dt;
      racer.y += racer.rise*dt;
      if (racer.y <= 0) {
        racer.y = 0;
        racer.air = false;
        stage.burst(racer.kart.position,['#fff','#ffe9c4'],{count:12, speed:8, size:.3});
        if (racer.me) { shake = .35; racer.boost = Math.max(racer.boost,.7); }
      }
    }
    racer.lean = lerp(racer.lean,steer,ease(8,dt));
  }
  function show(racer, dt) {
    path.put(racer.kart,racer.s,racer.x,racer.y);
    racer.kart.scale.setScalar(Math.max(.001,stage.reached(racer.kart.position)*(racer.me ? tune.size : 1)));
    racer.body.rotation.z = racer.lean*.16;
    racer.kart.rotateY(-racer.lean*.3);
    if (racer.air) racer.kart.rotateX(clamp(-racer.rise*.028,-.4,.3));
    racer.body.position.y = Math.sin(time*31+racer.s)*.025*(racer.v > 3);
    for (const wheel of racer.wheels) wheel.rotation.x += racer.v*dt*1.6;
  }

  function step(dt, input) {
    clock += dt;
    time += dt;
    const racing = phase === 'race';
    idle = input.x === null ? idle+dt : 0;
    if (phase === 'count') {
      const left = 3-Math.floor(clock/.72);
      if (left !== told) { told = left; tell(left > 0 ? 'count' : 'go',left); }
      if (left <= 0) { phase = 'race'; clock = 0; for (const racer of all) racer.boost = racer.me ? .9 : .35; }
    }
    if (racing || phase === 'done') {
      const auto = idle > .9 || phase === 'done';
      const aim = clamp(-(player.x-Math.sin(time*.5)*2.2)*.35,-1,1);
      drive(player,dt,auto ? aim+path.at(player.s,ahead).bend*player.v*.28 : input.x ?? 0,phase === 'done' ? 11 : (auto ? 34 : 38)+Math.min(got,40)*.06+(has.rockets ? 4 : 0));
      const spent = player.s%path.length;
      for (const {s, x, glow} of pads) {
        glow.color.setHSL(.5,1,.55+.2*Math.sin(time*9-s));
        if (Math.abs(spent-s) < 3.4 && Math.abs(player.x-x) < 3 && player.y < .5 && player.boost < .8) { player.boost = 1.15; tell('boost'); }
      }
      if (has.rockets) {
        if (input.hold && fuel > .04) { player.boost = Math.max(player.boost,.12); fuel -= dt*.62; if (input.press) tell('boost'); }
        else fuel = Math.min(1,fuel+dt*.24);
      }
      for (const rival of rivals) {
        // The pack keeps swapping places around the hero until the last stretch, when it is up to the player.
        const gap = player.s-rival.s, end = LAPS*path.length-player.s < 320;
        const offset = [13,-24,30,5,21][rival.i]+Math.sin(time*.21+rival.i*1.7)*9;
        const pace = 36.4+tune.level*1.7+rival.skill*.8+(end ? 0 : clamp((gap+offset)*.5,-10,14+Math.max(0,player.v-36)));
        let want = rival.lane+Math.sin(time*.4+rival.i*2)*1.8;
        // Nobody drives between the camera and the hero.
        if (gap > 2 && gap < 17) want = player.x+(rival.x > player.x ? 5.5 : -5.5)*(Math.abs(player.x) > 3 && Math.sign(rival.x-player.x) === Math.sign(player.x) ? -1 : 1);
        drive(rival,dt,clamp((want-rival.x)*.22,-.7,.7),pace);
        const ds = rival.s-player.s, dx = rival.x-player.x;
        if (Math.abs(ds) < 3.6 && Math.abs(dx) < 2.5 && Math.abs(rival.y-player.y) < 2 && racing) {
          const way = Math.sign(dx) || 1;
          rival.slide += way*9;
          player.slide -= way*7;
          if (shake < .1) { tell('bump'); stage.burst(from.lerpVectors(rival.kart.position,player.kart.position,.5).setY(player.kart.position.y+1),['#fff','#ffd24a'],{count:7, speed:6}); }
          shake = Math.max(shake,.2);
        }
        for (const other of rivals) if (other.i > rival.i && Math.abs(other.s-rival.s) < 4 && Math.abs(other.x-rival.x) < 2.7) {
          const way = Math.sign(other.x-rival.x) || 1;
          other.slide += way*30*dt; rival.slide -= way*30*dt;
        }
      }
      for (const coin of coins.items) if (!coin.taken && coin.on && Math.abs(coin.s-spent) < 2.4 && Math.abs(coin.x-player.x) < 2.2 && Math.abs(coin.y-1.2-player.y) < 2.6) {
        coin.taken = true;
        coin.back = time+9;
        got++;
        tell('coin',got);
        stage.burst(coin.at,['#ffd84a','#fff3b8'],{count:6, speed:5, size:.16});
      }
      for (const coin of coins.items) if (coin.taken && time > coin.back) coin.taken = false;
      if (racing) place = 1+rivals.filter(rival => rival.s > player.s).length;
      if (racing && player.s >= LAPS*path.length+24) {
        phase = 'done';
        clock = 0;
        for (let i=0; i<4; i++) stage.burst(dust.copy(player.kart.position).setY(player.kart.position.y+4),CONFETTI,{count:30, speed:15, size:.34, span:2.2, drop:9});
        tell('finish',{won:place === 1, title:place === 1 ? 'You won the race!' : 'You came '+ordinal(place)+'!'});
      }
    }
    for (const racer of all) show(racer,dt);
    const flaming = player.boost > 0;
    pop(player.rockets,has.rockets,dt);
    for (const flame of player.flames) flame.scale.set(1,1,(flaming ? 1.7 : .55)+Math.random()*.4);
    if (racing && (flaming || Math.abs(player.lean) > .7) && !player.air && Math.random() < dt*44) {
      dust.set((Math.random()-.5)*2.2,.4,-2.2).applyQuaternion(player.kart.quaternion).add(player.kart.position);
      push.copy(path.at(player.s,ahead).t).multiplyScalar(player.v*.35).setY(2);
      stage.burst(dust,flaming ? ['#ffb52e','#ff6a2a','#fff1a8'] : ['#fff','#ece6dc'],{count:2, speed:4, size:.27, span:.5, push, drop:3});
    }
    for (const rival of rivals) {
      pop(rival.wheelsGroup,!has.dinosaurs,dt);
      pop(rival.beast,has.dinosaurs,dt);
      if (rival.beast.visible) rival.dino.run(time+rival.i*.37,clamp(rival.v/24,.12,1));
    }
    for (const {ramp} of ramps) pop(ramp,has.jumps,dt);
    for (const coin of coins.items) if (coin.sky) coin.on = has.jumps;
    coins.update(dt,time);
    seat.rotation.z = -player.lean*.18+Math.sin(time*9)*.02;
    if (isSolid(steed)) steed.rotation.x = Math.sin(time*11)*.05*Math.min(1,player.v/20);
    for (const paper of [seat,steed,...rivals.map(({guest}) => guest)]) faceCamera(paper,camera);
    const arrive = Math.max(.001,stage.reached(arch.position));
    arch.scale.setScalar(arrive);
    for (const {pad} of pads) pad.scale.setScalar(Math.max(.001,stage.reached(pad.position)));

    /* Camera */
    shake = Math.max(0,shake-dt);
    const me = player.kart.position, far = 1+Math.max(0,tune.size-1)*.62;
    if (phase === 'ready' || phase === 'done') {
      wave += dt*.22;
      const angle = (phase === 'ready' ? .55+Math.sin(wave*1.3)*.55 : Math.PI+Math.sin(wave*3)*.6);
      path.at(player.s+(phase === 'ready' ? 3 : 0),ahead);
      const reach = (phase === 'ready' ? 13 : 10.5)*far;
      from.copy(me).addScaledVector(ahead.t,Math.cos(angle)*reach).addScaledVector(ahead.side,Math.sin(angle)*reach);
      from.y = me.y+(phase === 'ready' ? 4.6 : 4);
      look.copy(me).addScaledVector(ahead.t,phase === 'ready' ? 2.5 : 0);
      look.y += 1.7;
    } else {
      path.at(player.s-9.4*far,ahead);
      from.copy(ahead.p).addScaledVector(ahead.side,player.x*.82);
      from.y += 4.7*far+player.y*.62;
      path.at(player.s+11,ahead);
      look.copy(ahead.p).addScaledVector(ahead.side,player.x*.6);
      look.y += 1.3+player.y*.55;
    }
    // On the lap of honour the camera rides along.
    if (phase === 'done') for (const point of [seen.p,seen.look]) point.add(me).sub(was);
    was.copy(me);
    const chase = phase === 'race' ? 12 : 2.6;
    seen.p.lerp(from,ease(chase,dt));
    seen.look.lerp(look,ease(chase,dt));
    camera.position.copy(seen.p);
    camera.position.x += Math.sin(time*63)*shake*.5;
    camera.position.y += Math.sin(time*71)*shake*.5;
    camera.lookAt(seen.look);
    const wide = (phase === 'race' ? 62+clamp(player.v-34,0,24)*.75 : 50);
    camera.fov = lerp(camera.fov,wide,ease(4,dt));
    camera.updateProjectionMatrix();
  }

  return {
    centre:() => player.kart.position,
    set(name, on) {
      has[name] = on;
      if (name === 'dinosaurs') for (const rival of rivals) stage.burst(dust.copy(rival.kart.position).setY(rival.kart.position.y+1.5),CONFETTI,{count:12, speed:9});
      if (name === 'rockets') stage.burst(dust.copy(player.kart.position).setY(player.kart.position.y+1.5),['#ffb52e','#fff','#ff6a2a'],{count:18, speed:9});
    },
    // Who and what: the hero, the ride, the other racers and the things to collect.
    wear({hero, ride, crowd, collect, paint, size, level, float}, drawing) {
      tune = {size, level, float};
      if (wearing.hero !== hero || wearing.drawing !== drawing) {
        discard(figure);
        seat.add(figure = hero ? standee(hero,3.3) : paperFigure(drawing,3.1));
      }
      if (wearing.ride !== ride) {
        discard(steed);
        const {figure:beast = null, saddle = 0} = ride ? rideable(ride,4.1) : {};
        steed = beast;
        if (steed) { steed.position.set(0,-.1,.35); player.body.add(steed); }
        for (const part of [...player.shell,...player.wheels]) part.visible = !ride;
        seat.position.set(0,ride ? saddle-.25 : .95,ride ? .3 : -.15);
      }
      // Somebody in 3D sits down in the kart; a drawing stands up in it, so you can see it all.
      if (!ride) seat.position.y = isSolid(seat) ? .5 : .95;
      player.paintwork.color.set(!paint.ride || paint.ride === 'rainbow' ? '#ff5f2b' : paint.ride);
      if (wearing.crowd !== crowd.join()) rivals.forEach((rival, i) => {
        discard(rival.guest);
        const who = crowd[i%crowd.length], wheels = crowd.length > 0 && drives(who);
        rival.guest = crowd.length ? standee(who,wheels ? 2.9 : 3,Math.floor(i/crowd.length)) : null;
        // A bus or a train needs no kart.
        for (const part of [...rival.shell,...rival.wheels]) part.visible = !wheels;
        rival.driver.visible = !rival.guest;
        if (!rival.guest) return;
        rival.guest.position.set(0,wheels ? .05 : isSolid(rival.guest) ? .6 : .95,-.15);
        rival.body.add(rival.guest);
        if (wearing.drawing) stage.burst(dust.copy(rival.kart.position).setY(rival.kart.position.y+1.5),CONFETTI,{count:12, speed:9});
      });
      coins.wear(collect,2.1);
      wearing = {hero, ride, crowd:crowd.join(), drawing};
    },
    start() { line_up(); phase = 'count'; clock = 0; told = 0; idle = 0; },
    // Jump the camera to where it wants to be, so a new game opens on the hero.
    frame() { for (let i=0; i<60; i++) step(1/60,{x:null}); time = 0; },
    step,
    hud:() => ({main:ordinal(place), note:'Lap '+Math.min(LAPS,Math.floor(Math.max(0,player.s-24)/path.length)+1)+' of '+LAPS, count:got}),
    get playing() { return phase === 'race' || phase === 'count'; },
    get action() { return has.rockets ? {name:'Boost', level:fuel} : null; },
    debug:{player, rivals, path, get phase() { return phase; }},
  };
}
