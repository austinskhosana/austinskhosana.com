import { discard, faceCamera, isSolid, rideable, standee, THREE, Group, Vector3, clamp, ease, lerp, lumpy, makeStar, merge, mesh, paperFigure, pickups, pop, random, sea, skin, solid, gold, turn, GROW } from './kit.js';

const CONFETTI = ['#ff5d5d','#ffc824','#4fd0a0','#5aa9ff','#c884ff'];
const LEAP = 13, RUN = 9.5;
// x, height, distance along, radius. go: how far a moving island travels.
const COURSE = [
  {x:0,y:0,z:0,r:8},{x:3,y:1,z:16.5,r:5},{x:-4,y:2.4,z:28.5,r:4.6},{x:4,y:3.4,z:39,r:4.2},{x:4,y:3.9,z:49,r:2.7,go:[5,0]},
  {x:4,y:4.8,z:61,r:5.4},{x:-6,y:6,z:71,r:4.2},{x:-14,y:7.4,z:80,r:4.2},{x:-10,y:7,z:94,r:6.6},{x:2,y:8.3,z:103,r:4.2},
  {x:8,y:10.2,z:112,r:2.7,go:[0,1.9]},{x:13,y:12,z:122,r:4.8},{x:5,y:13,z:132.5,r:4.2},{x:-3,y:14,z:142,r:4.2},{x:0,y:15,z:159,r:9.5},
];
const TIPS = {mushrooms:[2,5,8,12], slimes:[1,5,8,11,13]};

export function hopper(stage, drawing, tell) {
  const {world, camera} = stage;
  const rand = random(29);
  const has = {jetpack:false, mushrooms:false, slimes:false};
  const goal = COURSE.length-1;

  /* The islands */
  const shapes = {grass:[], soil:[], rock:[]};
  const island = (r, x = 0, y = 0, z = 0, seed = 1) => ({
    grass:lumpy(new THREE.CylinderGeometry(r,r*.97,1,Math.round(9+r)),.02,seed).translate(x,y-.5,z),
    soil:new THREE.CylinderGeometry(r*.94,r*.78,1.5,Math.round(8+r)).translate(x,y-1.7,z),
    rock:lumpy(new THREE.ConeGeometry(r*.78,r*1.5,Math.round(7+r*.5),3).rotateX(Math.PI),.24,seed+4).translate(x,y-2.4-r*.72,z),
  });
  const add = parts => { for (const [part, shape] of Object.entries(parts)) shapes[part].push(shape); };
  const lands = COURSE.map((place, i) => {
    const spot = {...place, i, home:new Vector3(place.x,place.y,place.z), at:new Vector3(place.x,place.y,place.z), moved:new Vector3(), squash:0};
    if (!place.go) add(island(place.r,place.x,place.y,place.z,i));
    else {
      spot.group = new Group();
      for (const [part, shape] of Object.entries(island(place.r,0,0,0,i))) {
        const item = mesh(shape,skin(part,{mode:GROW}));
        spot.group.add(item);
        spot.skins = [...(spot.skins ?? []),item.material];
      }
      spot.group.add(mesh(new THREE.TorusGeometry(place.r*.99,.16,6,24).rotateX(Math.PI/2),solid('#ffc824',{glow:.35}),0,-.1,0));
      world.add(spot.group);
    }
    return spot;
  });
  const spots = [];
  // Far-off islands, so the world goes on forever.
  for (let i=0; i<30; i++) {
    const side = i%2 ? 1 : -1, r = 5+rand()*11;
    const x = side*(34+rand()*95), y = -13+rand()*34, z = -45+rand()*280;
    add(island(r,x,y,z,i+20));
    for (let j=0; j<r*.8; j++) {
      const a = rand()*6.28, d = Math.sqrt(rand())*r*.8;
      spots.push({x:x+Math.cos(a)*d, y, z:z+Math.sin(a)*d, size:.8+rand()*.7, fixed:true});
    }
  }
  lands.forEach(({x, y, z, r, go, i}) => {
    if (go) return;
    // Decoration keeps to the rim, away from where you land and leave.
    const next = COURSE[i+1], out = next ? Math.atan2(next.x-x,next.z-z) : 0, last = COURSE[i-1], back = last ? Math.atan2(last.x-x,last.z-z) : Math.PI;
    for (let j=0; j<r*2.2; j++) {
      const a = rand()*6.28;
      if (Math.abs(turn(a,out)) < .75 || Math.abs(turn(a,back)) < .75) continue;
      spots.push({x:x+Math.sin(a)*r*.86, y, z:z+Math.cos(a)*r*.86, size:.32+rand()*.26, fixed:true});
    }
  });
  for (let i=0; i<60; i++) spots.push({x:(rand() < .5 ? -1 : 1)*(26+rand()*90), y:-6+rand()*30, z:-30+rand()*240, size:.7, sky:true});
  const showcase = [];
  lands.forEach(({x, y, z, r, go, i}) => {
    if (go) return;
    const next = COURSE[i+1] ?? {x,z:z+1}, out = Math.atan2(next.x-x,next.z-z);
    for (const side of r > 6 ? [-1.45,1.45] : [i%2 ? -1.5 : 1.5]) showcase.push({at:new Vector3(x+Math.sin(out+side)*r*.86,y,z+Math.cos(out+side)*r*.86), size:2.1, most:4.8, face:Math.PI+out+side*.5});
  });
  spots.filter((spot, i) => spot.size >= .8 && !spot.sky && i%4 === 0).slice(0,44).forEach(({x, y, z}) => showcase.push({at:new Vector3(x,y,z), size:5.5, face:x > 0 ? -2.1 : 2.1}));
  stage.furnish(spots.filter(spot => !spot.sky),showcase);
  for (const [part, list] of Object.entries(shapes)) {
    const item = mesh(merge(list),skin(part,{mode:GROW}));
    item.frustumCulled = false;
    stage.addRaised(item);
  }
  stage.addGround(sea(-17,900));

  /* The castle and its giant star */
  const end = lands[goal], castle = new Group();
  const stone = [], roofs = [];
  for (const [x, z, h, r] of [[-5,3.4,6,1.5],[5,3.4,6,1.5],[-3,6,8.4,1.5],[3,6,8.4,1.5],[0,6.6,11.5,1.9]]) {
    stone.push(new THREE.CylinderGeometry(r,r*1.08,h,9).translate(x,h/2,z),new THREE.CylinderGeometry(r*1.22,r*1.1,.7,9).translate(x,h,z));
    roofs.push(new THREE.ConeGeometry(r*1.35,r*2.1,9).translate(x,h+r*1.35,z));
  }
  stone.push(new THREE.BoxGeometry(9,4,1.2).translate(0,2,5));
  castle.add(mesh(merge(stone),skin('peak',{mode:0})), mesh(merge(roofs),skin('kerb',{mode:0})), mesh(new THREE.CylinderGeometry(1.25,1.25,.4,14,1).rotateX(Math.PI/2),solid('#5a3a2c'),0,1.5,4.35), mesh(new THREE.BoxGeometry(2.5,1.6,.4),solid('#5a3a2c'),0,.8,4.35));
  castle.position.copy(end.at);
  world.add(castle);
  const prize = mesh(makeStar(1.9),gold());
  world.add(prize);

  /* Stars to collect */
  const places = [];
  lands.forEach(({at, r, go}, i) => {
    if (!i || i === goal) return;
    const n = go ? 1 : 2;
    for (let j=0; j<n; j++) {
      const a = i*1.9+j*Math.PI, d = n === 1 ? 0 : r*.42;
      places.push({at:new Vector3(at.x+Math.sin(a)*d,at.y+1.5,at.z+Math.cos(a)*d), land:i, off:new Vector3(Math.sin(a)*d,1.5,Math.cos(a)*d)});
    }
  });
  const counted = places.length;
  for (const i of TIPS.mushrooms) for (let j=0; j<4; j++) places.push({at:lands[i].home.clone().add(new Vector3(0,5+j*1.9,0)), extra:'mushrooms', on:false});
  const stars = pickups(stage,makeStar(.62),places);

  /* Bouncy mushrooms */
  const mushrooms = TIPS.mushrooms.map(i => {
    const group = new Group(), cap = new Group();
    cap.add(mesh(new THREE.SphereGeometry(1.5,14,7,0,7,0,1.6).scale(1,.72,1),solid('#ff4d5e')));
    for (const [a, b] of [[0,.15],[1,.75],[2.2,.8],[3.4,.75],[4.6,.8],[5.7,.72]]) cap.add(mesh(new THREE.SphereGeometry(.27,8,6).scale(1,.5,1),solid('#fff'),Math.sin(a)*b*1.45,.72*1.5*Math.cos(b*1.02)+.02,Math.cos(a)*b*1.45,false));
    cap.position.y = .75;
    group.add(cap,mesh(new THREE.CylinderGeometry(.55,.72,.95,9),solid('#fff1da'),0,.45,0));
    group.position.copy(lands[i].home);
    group.scale.setScalar(.001);
    world.add(group);
    return {group, cap, i, press:0};
  });

  /* Slimes to squash */
  const slimes = TIPS.slimes.map((i, n) => {
    const group = new Group(), blob = new Group(), jelly = solid(['#8a5cf0','#36c48b','#ff7ac0','#3d9bff','#ff9a3d'][n],{glow:.16});
    blob.add(mesh(lumpy(new THREE.SphereGeometry(.95,12,8,0,7,0,1.75),.05,n).scale(1,1.05,1),jelly));
    for (const x of [-1,1]) blob.add(mesh(new THREE.SphereGeometry(.24,9,7),solid('#fff',{glow:.4}),x*.34,.62,.7), mesh(new THREE.SphereGeometry(.12,8,6),solid('#221c22'),x*.34,.62,.9));
    group.add(blob);
    group.scale.setScalar(.001);
    world.add(group);
    return {group, blob, guest:null, i, a:n*2, flat:0, back:0};
  });

  /* The hero: a paper cut-out that hops along, always turned to face you */
  const hero = new Group(), lean = new Group(), seat = new Group(), pack = new Group(), flames = [];
  for (const x of [-1,1]) {
    const flame = mesh(new THREE.ConeGeometry(.17,1,7).rotateX(Math.PI).translate(0,-.5,0),new THREE.MeshBasicMaterial({color:'#ffb52e', toneMapped:false}),x*.88,.62,-.05,false);
    pack.add(mesh(new THREE.CylinderGeometry(.24,.24,1,10),solid('#e9edf3'),x*.88,1.2,-.05), mesh(new THREE.ConeGeometry(.24,.42,10),solid('#ff5a3c'),x*.88,1.9,-.05), mesh(new THREE.CylinderGeometry(.16,.26,.2,10),solid('#3b3a44'),x*.88,.66,-.05),flame);
    flames.push(flame);
  }
  pack.add(mesh(new THREE.BoxGeometry(1.8,.14,.12),solid('#3b3a44'),0,1.25,-.12));
  pack.scale.setScalar(.001);
  let figure = null, steed = null, wearing = {}, tune = {size:1, level:0}, GRAVITY = 30, tide = 0;
  lean.add(seat,pack);
  hero.add(lean);
  world.add(hero);

  const at = new Vector3(), go = new Vector3(), way = new Vector3(0,0,1), right = new Vector3(), want = new Vector3(), from = new Vector3(), look = new Vector3(), spare = new Vector3();
  const seen = {p:new Vector3(0,8,-14), look:new Vector3()};
  let phase = 'ready', time = 0, clock = 0, land = 0, grounded = true, rescued = false, bounced = false, jumps = 0, squash = 0, got = 0, fuel = 1, flash = 0, aim = null, swing = 0, stride = 0, idle = 0, heading = 0;

  function begin() {
    at.set(0,0,-2.5); go.set(0,0,0); way.set(0,0,1);
    land = 0; grounded = true; rescued = bounced = false; got = 0; fuel = 1; jumps = 0; aim = null;
    stars.reset();
    for (const slime of slimes) slime.flat = slime.back = 0;
  }
  begin();
  const over = (place, x, z, more = 0) => Math.hypot(x-place.at.x,z-place.at.z) < place.r+more;
  // The island you would land on if you jumped this way.
  function ahead(dx, dz) {
    let best = null, most = .1;
    for (const place of lands) {
      if (place.i === land) continue;
      const x = place.at.x-at.x, z = place.at.z-at.z, d = Math.hypot(x,z), gap = d-place.r;
      if (gap > 9 || place.at.y-at.y > LEAP*LEAP/(2*GRAVITY)-.4 || place.at.y-at.y < -9) continue;
      const score = (x*dx+z*dz)/d-Math.max(0,gap)*.03;
      if (score > .45 && score > most) { best = place; most = score; }
    }
    return best;
  }
  function leap(power = LEAP, sound = 'jump') {
    go.y = power;
    grounded = false;
    squash = -.32;
    tell(sound);
    stage.burst(spare.copy(at).setY(at.y+.1),['#fff','#fff3dc'],{count:7, speed:4, size:.2, span:.45});
  }
  function launch(place) {
    aim = place;
    const rise = place.at.y-at.y+.3, time = (LEAP+Math.sqrt(Math.max(4,LEAP*LEAP-2*GRAVITY*rise)))/GRAVITY;
    const x = place.at.x-at.x, z = place.at.z-at.z, d = Math.hypot(x,z), reach = clamp((d-place.r*.45)/time,4,13);
    go.x = x/d*reach; go.z = z/d*reach;
    jumps = 1;
    leap();
  }

  function step(dt, input) {
    time += dt;
    clock += dt;
    tide += dt*(1+tune.level*.45);
    for (const place of lands) if (place.go) {
      spare.copy(place.at);
      place.at.x = place.home.x+Math.sin(tide*.9)*place.go[0];
      place.at.y = place.home.y+Math.sin(tide*1.1)*place.go[1];
      place.moved.subVectors(place.at,spare);
      place.group.position.copy(place.at);
      // The first wave builds these too; afterwards they simply stay.
      if (stage.reached(place.at) === 1) for (const material of place.skins) material.userData.mode.value = 0;
    }
    /* Which way? Pointing is measured on screen, from the hero. */
    let x = 0, z = 0;
    right.set(-way.z,0,way.x);
    if (phase === 'play') {
      let sx = input.keys?.x ?? 0, sy = input.keys?.y ?? 0;
      if (input.point) {
        spare.copy(at).setY(at.y+1).project(camera);
        const dx = (input.point.x-spare.x)*camera.aspect, dy = (input.point.y-spare.y)*1.9;
        const d = Math.hypot(dx,dy);
        if (d > .1) { sx = dx/d; sy = dy/d; }
      }
      const d = Math.hypot(sx,sy);
      if (d > .1) { x = (right.x*sx+way.x*sy)/d; z = (right.z*sx+way.z*sy)/d; }
    }
    const moving = x || z;
    idle = moving || input.hold ? 0 : idle+dt;
    const here = lands[land];
    if (grounded) {
      at.add(here.moved);
      const rate = ease(moving ? 11 : 14,dt);
      go.x = lerp(go.x,x*RUN,rate);
      go.z = lerp(go.z,z*RUN,rate);
    } else {
      // After a fall, the hero is put back in the middle before it can run again.
      if (moving && !rescued && !(aim && x*go.x+z*go.z > 0)) {
        aim = null;
        go.x = lerp(go.x,x*RUN,ease(4.5,dt));
        go.z = lerp(go.z,z*RUN,ease(4.5,dt));
      }
      // An island that moves is still there when you land.
      if (aim && (aim.go || bounced)) {
        const dx = aim.at.x-at.x, dz = aim.at.z-at.z, d = Math.hypot(dx,dz);
        const left = (go.y+Math.sqrt(Math.max(0,go.y*go.y+2*GRAVITY*(at.y-aim.at.y))))/GRAVITY;
        if (left > .06 && d > .1) { const k = Math.min(15,Math.max(0,d-aim.r*.4)/left)/d; go.x = dx*k; go.z = dz*k; }
      }
      go.y -= GRAVITY*dt;
    }
    /* Jumping: one hop from the ground, a second in the air, or a jetpack */
    const flying = has.jetpack && input.hold && !grounded && fuel > 0 && go.y < 7;
    if (phase === 'play' && input.press) {
      if (grounded) { jumps = 1; aim = null; leap(); }
      else if (jumps < 2 && !has.jetpack && !rescued) { jumps = 2; aim = null; leap(LEAP*.92); }
    }
    if (flying) {
      go.y = Math.min(7.5,go.y+62*dt);
      fuel = Math.max(0,fuel-dt*.5);
      aim = null;
      if (Math.random() < dt*50) stage.burst(spare.set(at.x+(Math.random() < .5 ? -.9 : .9),at.y+.4,at.z),['#ffb52e','#ff6a2a','#fff1a8'],{count:1, speed:3, size:.24, span:.4, push:look.set(0,-7,0), drop:0});
    } else if (grounded) fuel = Math.min(1,fuel+dt*1.4);
    const wasY = at.y;
    at.addScaledVector(go,grounded ? 0 : dt);
    if (grounded) {
      at.x += go.x*dt; at.z += go.z*dt;
      if (!over(here,at.x,at.z,-.25)) {
        // At the edge: hop to the next island, or stop safely.
        const next = moving && phase === 'play' ? ahead(x,z) : null;
        if (next) launch(next);
        else {
          const dx = at.x-here.at.x, dz = at.z-here.at.z, d = Math.hypot(dx,dz), k = (here.r-.26)/d;
          at.x = here.at.x+dx*k; at.z = here.at.z+dz*k;
        }
      }
    } else if (go.y <= 0) for (const place of lands) {
      if (wasY >= place.at.y-.35-Math.abs(place.moved.y) && at.y <= place.at.y && over(place,at.x,at.z,tune.level < 0 ? 1.1 : .35)) {
        at.y = place.at.y;
        land = place.i;
        grounded = true;
        rescued = bounced = false;
        aim = null;
        jumps = 0;
        squash = clamp(-go.y*.022,.12,.42);
        go.y = 0;
        tell('land');
        stage.burst(spare.copy(at).setY(at.y+.1),['#fff','#fff3dc'],{count:8, speed:4.5, size:.2, span:.45});
        break;
      }
    }
    if (at.y < lands[land].at.y-15) {
      const {at:safe} = lands[land];
      at.set(safe.x,safe.y+7,safe.z);
      go.set(0,0,0);
      aim = null;
      rescued = true;
      flash = 1;
      tell('oops');
    }

    /* Mushrooms, slimes and stars */
    mushrooms.forEach(shroom => {
      pop(shroom.group,has.mushrooms,dt);
      shroom.press = lerp(shroom.press,0,ease(7,dt));
      shroom.cap.scale.set(1+shroom.press*.3,1-shroom.press*.55,1+shroom.press*.3);
      const {home} = lands[shroom.i];
      if (has.mushrooms && phase === 'play' && Math.hypot(at.x-home.x,at.z-home.z) < 1.5 && at.y-home.y < 1.9 && at.y-home.y > -.2 && go.y <= .1) {
        at.y = home.y+1.9;
        shroom.press = 1;
        jumps = 1;
        rescued = false;
        // A bounce carries you over to the next island, if you're heading for one.
        aim = moving ? ahead(x,z) : null;
        bounced = Boolean(aim);
        go.x *= .25; go.z *= .25;
        if (aim) { go.x = x*.1; go.z = z*.1; }
        leap(26,'bounce');
        stage.burst(spare.copy(at),CONFETTI,{count:16, speed:8});
      }
    });
    slimes.forEach(slime => {
      const {at:home, r} = lands[slime.i];
      slime.back = Math.max(0,slime.back-dt);
      const alive = has.slimes && !slime.back;
      pop(slime.group,alive,dt);
      slime.a += dt*(.75+slime.i*.02)*(1+tune.level*.6);
      const bounce = Math.abs(Math.sin(time*4.4+slime.i));
      spare.set(home.x+Math.sin(slime.a)*r*.58,home.y+bounce*.75,home.z+Math.cos(slime.a)*r*.58);
      slime.group.position.copy(spare);
      slime.group.rotation.y = slime.guest && !isSolid(slime.guest) ? Math.atan2(camera.position.x-spare.x,camera.position.z-spare.z) : Math.atan2(at.x-spare.x,at.z-spare.z);
      slime.blob.scale.set(1.12-bounce*.18,.78+bounce*.34,1.12-bounce*.18);
      const near = Math.hypot(at.x-spare.x,at.z-spare.z);
      if (!alive || phase !== 'play' || near > 1.45 || Math.abs(at.y-spare.y) > 1.7) return;
      if (go.y < -1 && at.y > spare.y+.35) {
        slime.back = 9;
        got++;
        jumps = 1;
        leap(14.5,'squash');
        stage.burst(spare,CONFETTI,{count:20, speed:9, size:.26});
      } else if (flash < .1) {
        const k = 9/Math.max(.2,near);
        go.set((at.x-spare.x)*k,8,(at.z-spare.z)*k);
        grounded = false;
        aim = null;
        flash = 1;
        tell('bump');
      }
    });
    for (const star of stars.items) {
      if (star.extra) star.on = has[star.extra];
      else if (lands[star.land].go) star.at.copy(lands[star.land].at).add(star.off);
      if (star.on && !star.taken && phase === 'play' && Math.hypot(star.at.x-at.x,star.at.z-at.z) < 1.5 && Math.abs(star.at.y-at.y-1.1) < 1.8) {
        star.taken = true;
        got++;
        tell('coin',got);
        stage.burst(star.at,['#ffd84a','#fff3b8'],{count:8, speed:5, size:.16});
      }
    }
    stars.update(dt,time);
    prize.position.set(end.at.x,end.at.y+2.9+Math.sin(time*2)*.25,end.at.z-1);
    prize.rotation.y = time*1.4;
    prize.scale.setScalar(Math.max(.001,stage.reached(end.at)*(phase === 'done' ? Math.max(0,1-clock*3) : 1)));
    castle.scale.setScalar(Math.max(.001,stage.reached(end.at)));
    if (phase === 'play' && Math.hypot(at.x-prize.position.x,at.z-prize.position.z) < 2.4 && Math.abs(at.y-end.at.y) < 4.5) {
      phase = 'done';
      clock = 0;
      for (let i=0; i<4; i++) stage.burst(prize.position,CONFETTI,{count:30, speed:15, size:.32, span:2.2, drop:9});
      tell('finish',{won:true, title:'You reached the castle!'});
    }
    if (phase === 'done') {
      // A little victory hop on the spot, clear of the castle.
      go.x = lerp(go.x,0,ease(8,dt));
      go.z = lerp(go.z,(end.at.z-2.5-at.z)*2,ease(8,dt));
      if (grounded) leap(9,'land');
    }

    /* Paper hero */
    const pace = Math.hypot(go.x,go.z);
    stride += pace*dt*1.5;
    squash = lerp(squash,0,ease(9,dt));
    flash = Math.max(0,flash-dt*1.4);
    hero.position.copy(at);
    hero.scale.setScalar(Math.max(.001,stage.reached(at)*tune.size));
    // Paper always turns to face you. A 3D model looks where it runs, and at you when the game hasn't started.
    const facing = Math.atan2(camera.position.x-at.x,camera.position.z-at.z);
    if (isSolid(seat) || isSolid(steed)) {
      if (phase !== 'play') heading = facing;
      else if (pace > .8) heading += turn(heading,Math.atan2(go.x,go.z))*ease(12,dt);
      hero.rotation.y = heading;
    } else hero.rotation.y = facing;
    faceCamera(seat,camera);
    faceCamera(steed,camera);
    right.set(-way.z,0,way.x);
    const sideways = (go.x*right.x+go.z*right.z)/RUN;
    lean.rotation.z = lerp(lean.rotation.z,-sideways*.2+(grounded ? Math.sin(stride*1.7)*.13*Math.min(1,pace/4) : 0),ease(14,dt));
    lean.position.y = grounded ? Math.abs(Math.sin(stride*1.7))*.22*Math.min(1,pace/4) : 0;
    const breathe = Math.sin(time*2.4)*.015;
    lean.scale.set(1+squash*.7,1-squash+breathe,1);
    hero.visible = flash < .05 || Math.sin(time*40) > -.4;
    pop(pack,has.jetpack,dt);
    for (const flame of flames) flame.scale.set(1,flying ? 1.1+Math.random()*.5 : .001,1);

    /* Camera: behind the hero, looking to the next island */
    const next = lands[Math.min(goal,land+1)], after = lands[Math.min(goal,land+2)];
    want.set((next.home.x*.5+after.home.x*.5)-at.x*1,0,(next.home.z*.5+after.home.z*.5)-at.z);
    if (land >= goal-1) want.set(end.home.x-at.x*.6,0,Math.max(6,end.home.z+4-at.z));
    want.normalize();
    way.lerp(want,ease(1.5,dt)).normalize();
    if (phase === 'ready') {
      swing += dt*.2;
      const a = Math.PI*.98+Math.sin(swing*1.4)*.6;
      from.set(at.x+Math.sin(a)*10.5,at.y+3.7,at.z+Math.cos(a)*10.5);
      look.set(at.x,at.y+2.2,at.z+2);
    } else if (phase === 'done') {
      swing += dt*.5;
      from.set(at.x+Math.sin(Math.PI+Math.sin(swing)*.5)*10,at.y+3.5,at.z+Math.cos(Math.PI+Math.sin(swing)*.5)*10);
      look.set(at.x,at.y+2.6,at.z);
    } else {
      from.copy(at).addScaledVector(way,-11.5*(1+Math.max(0,tune.size-1)*.35));
      from.y = lerp(at.y,Math.max(at.y,lands[land].at.y),.6)+6.4;
      look.copy(at).addScaledVector(way,5);
      look.y = lerp(at.y,lands[land].at.y,.4)+1;
    }
    const chase = phase === 'play' ? 5.5 : 2.6;
    seen.p.lerp(from,ease(chase,dt));
    seen.look.lerp(look,ease(chase+1,dt));
    camera.position.copy(seen.p);
    camera.lookAt(seen.look);
    camera.fov = lerp(camera.fov,phase === 'play' ? 56 : 46,ease(3,dt));
    camera.updateProjectionMatrix();
  }

  return {
    centre:() => at,
    set(name, on) {
      has[name] = on;
      if (name === 'jetpack') stage.burst(spare.copy(at).setY(at.y+1.4),['#ffb52e','#fff','#ff6a2a'],{count:18, speed:8});
      if (name === 'mushrooms') for (const {i} of mushrooms) stage.burst(spare.copy(lands[i].home).setY(lands[i].home.y+1),CONFETTI,{count:10, speed:7});
    },
    wear({hero:who, ride, crowd, collect, size, level, float}, drawing) {
      tune = {size, level};
      GRAVITY = float ? 17 : 30;
      if (wearing.who !== who || wearing.drawing !== drawing) {
        discard(figure);
        seat.add(figure = who ? standee(who,2.7) : paperFigure(drawing,2.5));
      }
      if (wearing.ride !== ride) {
        discard(steed);
        const {figure:beast = null, saddle = 0} = ride ? rideable(ride,2.4) : {};
        steed = beast;
        if (steed) { steed.position.z = isSolid(steed) ? 0 : .22; lean.add(steed); }
        seat.position.y = pack.position.y = ride ? saddle-.15 : 0;
      }
      if (wearing.crowd !== crowd.join()) slimes.forEach((slime, i) => {
        discard(slime.guest);
        slime.guest = crowd.length ? standee(crowd[i%crowd.length],2.1,Math.floor(i/crowd.length)) : null;
        for (const part of slime.blob.children) part.visible = !slime.guest;
        if (slime.guest) slime.blob.add(slime.guest);
      });
      stars.wear(collect,1.75);
      wearing = {who, ride, crowd:crowd.join(), drawing};
    },
    start() { begin(); phase = 'play'; clock = 0; },
    frame() { for (let i=0; i<60; i++) step(1/60,{}); time = 0; },
    step,
    hud:() => ({main:'', note:land === goal ? 'Grab the giant star!' : 'Reach the castle', count:got}),
    get playing() { return phase === 'play'; },
    get action() { return phase === 'play' ? has.jetpack ? {name:'Fly', level:fuel} : {name:'Jump', level:1} : null; },
    counted,
    debug:{at, go, lands, get land() { return land; }, get phase() { return phase; }, get grounded() { return grounded; }},
  };
}
