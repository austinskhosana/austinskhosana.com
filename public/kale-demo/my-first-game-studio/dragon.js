import { cutouts, discard, faceCamera, rideable, standee, THREE, Group, Vector3, clamp, ease, land, lerp, loop, lumpy, makeDragon, merge, mesh, noise, paperFigure, pop, random, sea, skin, solid, GROW } from './kit.js';

const CONFETTI = ['#ff5d5d','#ffc824','#4fd0a0','#5aa9ff','#c884ff'];
const ROUTE = [[0,20,-150],[80,17,-160],[150,26,-110],[165,30,-30],[110,20,20],[60,15,70],[95,24,130],[50,32,175],[-30,24,165],[-75,16,110],[-60,18,45],[-120,28,10],[-175,30,-50],[-140,20,-120],[-70,16,-120]];
const WIDE = 12, TALL = 8, RINGS = 22;

export function dragon(stage, drawing, tell) {
  const path = loop(ROUTE);
  const {world, camera} = stage;
  const rand = random(17);
  const has = {fire:false, babies:false};
  const height = (x, z) => {
    const {d} = path.nearest(x,z);
    const peaks = 10+noise(x*.017+9,z*.017)*52+noise(x*.05,z*.05)*13;
    const t = clamp((d-15)/44,0,1);
    return lerp(-5.5+noise(x*.05,z*.05)*2,peaks,t*t*(3-2*t));
  };
  stage.addGround(land(780,140,height,{peak:42, rocky:22}));
  stage.addGround(sea(-1.5));
  const spots = [];
  for (let tries=0; tries<1800 && spots.length<360; tries++) {
    const {p, side} = path.at(rand()*path.length);
    const off = (rand() < .5 ? -1 : 1)*(19+rand()*52), x = p.x+side.x*off, z = p.z+side.z*off;
    const y = height(x,z);
    if (path.nearest(x,z).d > 18 && y > -.5 && y < 34) spots.push({x,y:y-.3,z,size:1.2+rand()*1.3});
  }
  const showcase = [];
  for (let s=20, i=0; s<path.length; s+=21, i++) {
    const {p, side, t} = path.at(s), off = (i%2 ? 1 : -1)*(16+i%3*5), x = p.x+side.x*off, z = p.z+side.z*off;
    showcase.push({at:new Vector3(x,Math.max(height(x,z),-1.6),z), size:9, face:Math.atan2((p.x-x)*.09-t.x,(p.z-z)*.09-t.z)});
  }
  stage.furnish(spots,showcase);

  /* Rock towers to swerve around */
  const towers = [.09,.2,.29,.41,.5,.59,.7,.79,.9].map((f, i) => {
    const s = f*path.length, x = [-7,6,-3,8,-8,4,-6,7,0][i], {p, side} = path.at(s);
    return {s, x, at:p.clone().addScaledVector(side,x), top:p.y+[4,9,-3,6,10,2,8,5,-2][i], r:3.3};
  });
  const rocks = [], caps = [];
  for (const {at, top, r} of towers) {
    const tall = top+9;
    rocks.push(lumpy(new THREE.CylinderGeometry(r*.62,r*1.5,tall,8,5),.24,top).translate(at.x,tall/2-9,at.z));
    caps.push(lumpy(new THREE.CylinderGeometry(r*.74,r*.66,1.4,8),.06,top).translate(at.x,top+.4,at.z));
  }
  stage.addRaised(mesh(merge(rocks),skin('rock',{mode:GROW})));
  stage.addRaised(mesh(merge(caps),skin('grass',{mode:GROW})));

  /* Rings of light */
  const hoop = new THREE.TorusGeometry(4.5,.42,8,32);
  const rings = Array.from({length:RINGS}, (_, i) => {
    const s = (i+1.6)/(RINGS+1)*path.length;
    const x = Math.sin(i*1.15)*7.5, y = Math.cos(i*.8)*4.6;
    const glow = new THREE.MeshLambertMaterial({color:'#ffc824', emissive:'#ffa200', emissiveIntensity:.75, transparent:true});
    const ring = mesh(hoop,glow);
    path.put(ring,s,x,y);
    // A ring stands clear of any rock tower.
    const tower = towers.find(tower => Math.abs(tower.s-s) < 9 && Math.abs(tower.x-x) < 8);
    const shift = tower ? (tower.x > 0 ? -7 : 7) : x;
    if (tower) path.put(ring,s,shift,y);
    world.add(ring);
    return {ring, glow, s, x:shift, y, hit:0, gone:false};
  });

  /* Balloons to pop once the dragon breathes fire */
  const balloons = Array.from({length:16}, (_, i) => {
    const s = (i+1.1)/16.5*path.length, x = Math.cos(i*2.1)*9, y = Math.sin(i*1.7)*5+1;
    const group = new Group(), paint = ['#ff5d6c','#3d9bff','#ffc51f','#9a5cf0','#35c48b'][i%5];
    group.add(mesh(new THREE.SphereGeometry(2.3,12,9).scale(1,1.12,1),solid(paint,{glow:.18})), mesh(new THREE.SphereGeometry(2.34,12,9,0,.6).scale(1,1.12,1),solid('#fff',{glow:.1})), mesh(new THREE.SphereGeometry(2.34,12,9,3.1,.6).scale(1,1.12,1),solid('#fff',{glow:.1})),
      mesh(new THREE.ConeGeometry(.9,1.5,8).rotateX(Math.PI),solid(paint),0,-2.7,0), mesh(new THREE.BoxGeometry(1.1,.8,1.1),solid('#a8703f'),0,-4.4,0));
    const {p, side} = path.at(s);
    group.position.copy(p).addScaledVector(side,x);
    group.position.y += y;
    group.scale.setScalar(.001);
    world.add(group);
    return {group, guest:null, s, home:group.position.y, popped:false};
  });

  /* The dragon, its rider and its babies */
  const mount = new Group(), {dragon:beast, flap, skinTone} = makeDragon();
  beast.scale.setScalar(.62);
  const rider = new Group();
  let figure = null, steed = null, prizes = null, wearing = {}, seat = .65, tune = {size:1, level:0};
  rider.rotation.y = Math.PI;
  rider.position.set(0,.65,-1.4);
  mount.add(beast,rider);
  world.add(mount);
  const babies = [['#35b98a','#d9f59a'],['#4a8dff','#c4e8ff'],['#ff78b4','#ffe0ef']].map(([colour, belly], i) => {
    const one = makeDragon(colour,belly), group = new Group();
    one.dragon.scale.setScalar(.3);
    one.head.scale.setScalar(1.5);
    group.add(one.dragon);
    group.scale.setScalar(.001);
    world.add(group);
    return {...one, group, i};
  });
  const flames = Array.from({length:14}, () => {
    const ball = mesh(new THREE.IcosahedronGeometry(.75,1),new THREE.MeshBasicMaterial({color:'#ffb12e', toneMapped:false}),0,0,0,false);
    ball.visible = false;
    world.add(ball);
    return {ball, go:new Vector3(), life:0, target:null};
  });

  let phase = 'ready', time = 0, s = 0, x = 0, y = 0, vx = 0, vy = 0, v = 0, rush = 0, got = 0, popped = 0, idle = 9, shake = 0, swing = 0, reload = 0, passed = 0, bend = 0;
  const seen = {p:new Vector3(), look:new Vector3()}, from = new Vector3(), look = new Vector3(), spare = new Vector3(), push = new Vector3(), was = new Vector3();
  const spot = path.at(0), near = path.at(0);
  const trail = [];
  function begin() {
    s = 2; x = y = vx = vy = 0; v = 0; got = popped = passed = 0; rush = 0;
    for (const ring of rings) { ring.gone = false; ring.hit = 0; }
    for (const balloon of balloons) balloon.popped = false;
  }
  begin();

  function step(dt, input) {
    time += dt;
    const flying = phase === 'play';
    idle = input.x === null || input.x === undefined ? idle+dt : 0;
    v = lerp(v,phase === 'ready' ? 0 : phase === 'done' ? 14 : 27+(rush > 0 ? 13 : 0),ease(rush > 0 ? 4 : 1.6,dt));
    rush -= dt;
    s += v*dt;
    path.at(s,spot);
    let ax = 0, ay = 0;
    if (flying && idle < .9) { ax = (input.x ?? 0)*WIDE; ay = (input.y ?? 0)*TALL; }
    else if (flying) {
      const next = rings.find(ring => ring.s > s+1);
      if (next) { ax = next.x*.92; ay = next.y*.92; }
      const tower = towers.find(tower => tower.s > s-3 && tower.s < s+24);
      if (tower && Math.abs(tower.x-ax) < 6.5) ax = tower.x+(ax >= tower.x ? 7 : -7);
    } else { ax = Math.sin(time*.7)*2; ay = Math.sin(time*.9)*1.2; }
    vx = lerp(vx,(ax-x)*2.6,ease(5,dt));
    vy = lerp(vy,(ay-y)*2.6,ease(5,dt));
    x = clamp(x+vx*dt,-WIDE,WIDE);
    y = clamp(y+vy*dt,-TALL,TALL);

    path.put(mount,s,x,y);
    mount.scale.setScalar(Math.max(.001,stage.reached(mount.position)*tune.size));
    bend = lerp(bend,clamp(-vx*.05-spot.bend*14,-1,1),ease(4,dt));
    mount.rotateX(clamp(-vy*.045,-.5,.5));
    mount.rotateY(-clamp(vx*.03,-.4,.4));
    mount.rotateZ(clamp(vx*.042+spot.bend*9,-.75,.75));
    flap(time*(rush > 0 ? 1.35 : 1),bend*.4);
    rider.position.y = seat+Math.sin(time*5.2-.5)*.08;
    rider.rotation.z = -clamp(vx*.02,-.25,.25);

    faceCamera(rider,camera);
    faceCamera(steed,camera);
    trail.unshift({p:mount.position.clone(), q:mount.quaternion.clone()});
    trail.length = Math.min(trail.length,240);

    /* Rings, with a prize inside each one */
    prizes?.sheets.forEach((sheet, k) => {
      rings.forEach((ring, i) => {
        const big = i%prizes.sheets.length === k && !ring.gone ? 4.3*stage.reached(ring.ring.position) : 0;
        sheet.put(i,spare.copy(ring.ring.position).setY(ring.ring.position.y-big*sheet.middle+Math.sin(time*2.4+i)*.25),big,time*1.7+i);
      });
      sheet.done();
    });
    for (const ring of rings) {
      if (ring.gone && !ring.hit) { ring.ring.visible = false; continue; }
      const arrived = stage.reached(ring.ring.position);
      if (ring.hit > 0) {
        ring.hit += dt*2.6;
        ring.ring.scale.setScalar(1+ring.hit*.8);
        ring.glow.opacity = Math.max(0,1-ring.hit);
        if (ring.hit > 1) ring.hit = 0;
      } else {
        ring.ring.visible = true;
        ring.glow.opacity = 1;
        ring.ring.scale.setScalar(Math.max(.001,arrived*(1-tune.level*.22)*(1+Math.sin(time*4+ring.s)*.03)));
      }
      if (flying && !ring.gone && s >= ring.s) {
        ring.gone = true;
        passed++;
        if (Math.hypot(x-ring.x,y-ring.y) < 5.1-tune.level*1.1) {
          got++;
          ring.hit = .01;
          rush = .9;
          tell('ring',got);
          stage.burst(ring.ring.position,['#ffd84a','#fff3b8','#ff9d2e'],{count:22, speed:12, size:.34});
        }
      }
    }
    for (const tower of towers) {
      if (!flying || Math.abs(tower.s-s) > 3.4 || Math.abs(tower.x-x) > tower.r || mount.position.y > tower.top+2) continue;
      if (shake <= 0) { tell('bump'); stage.burst(mount.position,['#fff','#cbbfae'],{count:16, speed:9, size:.4}); }
      shake = .4;
      vx = (x >= tower.x ? 1 : -1)*26;
      v = Math.min(v,17);
    }

    /* Fire */
    reload -= dt;
    if (has.fire && flying && input.hold && reload <= 0) {
      const flame = flames.find(({life}) => life <= 0);
      if (flame) {
        reload = .15;
        flame.ball.position.set(0,.5,2.4).applyQuaternion(mount.quaternion).add(mount.position);
        flame.go.set(0,0,1).applyQuaternion(mount.quaternion).multiplyScalar(v+66);
        flame.life = 1.25;
        flame.target = balloons.filter(balloon => !balloon.popped && balloon.s > s+4 && balloon.s < s+90).sort((a, b) => a.s-b.s)[0];
        tell('fire');
      }
    }
    for (const flame of flames) {
      flame.life -= dt;
      flame.ball.visible = flame.life > 0;
      if (flame.life <= 0) continue;
      const {position} = flame.ball, {target} = flame;
      if (target && !target.popped) {
        push.subVectors(target.group.position,position);
        const d = push.length();
        flame.go.lerp(push.multiplyScalar((v+66)/d),ease(5.5,dt));
        if (d < 3.6) {
          target.popped = true;
          popped++;
          flame.life = 0;
          tell('pop',popped);
          stage.burst(target.group.position,CONFETTI,{count:34, speed:14, size:.42, span:1.2});
        }
      }
      position.addScaledVector(flame.go,dt);
      flame.ball.scale.setScalar(.8+Math.random()*.5);
      if (Math.random() < dt*60) stage.burst(position,['#ffb52e','#ff6a2a','#fff1a8'],{count:1, speed:3, size:.42, span:.4, drop:0});
    }
    for (const balloon of balloons) {
      pop(balloon.group,has.fire && !balloon.popped,balloon.popped ? dt*4 : dt);
      balloon.group.position.y = balloon.home+Math.sin(time*1.1+balloon.s)*.9;
      balloon.group.rotation.y = balloon.guest ? Math.atan2(camera.position.x-balloon.group.position.x,camera.position.z-balloon.group.position.z) : time*.4+balloon.s;
    }
    for (const {group, flap:beat, i} of babies) {
      pop(group,has.babies,dt);
      if (!group.visible) continue;
      const back = trail[Math.min(trail.length-1,3+i*4)];
      spare.set([-5.6,5.6,-.5][i]+Math.sin(time*1.1+i*2)*.7,[.4,1,4.9][i]+Math.sin(time*2.2+i*2)*.7,[3.5,4.5,6][i]).applyQuaternion(back.q).add(back.p);
      group.position.lerp(spare,ease(16,dt));
      group.quaternion.slerp(back.q,ease(6,dt));
      beat(time*1.7+i*.8,bend*.3,1.2);
    }
    if (flying && s >= path.length-8) {
      phase = 'done';
      for (let i=0; i<4; i++) stage.burst(mount.position,CONFETTI,{count:30, speed:16, size:.4, span:2.2, drop:9});
      tell('finish',{won:true, title:wearing.collect ? 'You got '+got+' '+wearing.collect+'!' : 'You flew through '+got+(got === 1 ? ' ring!' : ' rings!')});
    }

    /* Camera */
    shake = Math.max(0,shake-dt);
    if (phase === 'ready' || phase === 'done') {
      swing += dt*.24;
      const a = phase === 'ready' ? -.6-Math.sin(swing*1.4)*.5 : Math.PI+Math.sin(swing*2.5)*.6;
      from.copy(mount.position).addScaledVector(spot.t,Math.cos(a)*12.5).addScaledVector(spot.side,Math.sin(a)*12.5);
      from.y += 2.6;
      look.copy(mount.position).addScaledVector(spot.t,-1);
      look.y += .8;
    } else {
      path.at(s-12.5*(1+Math.max(0,tune.size-1)*.5),near);
      from.copy(near.p).addScaledVector(near.side,x*.72);
      from.y += y*.74+4.1;
      path.at(s+15,near);
      look.copy(near.p).addScaledVector(near.side,x*.6);
      look.y += y*.66+.4;
    }
    if (phase === 'done') for (const point of [seen.p,seen.look]) point.add(mount.position).sub(was);
    was.copy(mount.position);
    const chase = flying ? 11 : 2.8;
    seen.p.lerp(from,ease(chase,dt));
    seen.look.lerp(look,ease(chase,dt));
    camera.position.copy(seen.p);
    camera.position.x += Math.sin(time*63)*shake*.7;
    camera.position.y += Math.sin(time*71)*shake*.7;
    camera.lookAt(seen.look);
    camera.fov = lerp(camera.fov,flying ? 62+(rush > 0 ? 11 : 0) : 50,ease(3.5,dt));
    camera.updateProjectionMatrix();
  }

  return {
    centre:() => mount.position,
    set(name, on) {
      has[name] = on;
      if (name === 'babies') {
        for (const {group} of babies) group.position.copy(mount.position);
        stage.burst(mount.position,CONFETTI,{count:26, speed:10, size:.3});
      }
      if (name === 'fire' && on) {
        push.set(0,0,1).applyQuaternion(mount.quaternion).multiplyScalar(26+v);
        spare.set(0,.5,2.4).applyQuaternion(mount.quaternion).add(mount.position);
        stage.burst(spare,['#ffb52e','#ff6a2a','#fff1a8'],{count:40, speed:11, size:.5, push, drop:0});
      }
    },
    wear({hero, ride, crowd, collect, paint, size, level}, drawing, names = '') {
      tune = {size, level};
      if (wearing.hero !== hero || wearing.drawing !== drawing) {
        discard(figure);
        rider.add(figure = hero ? standee(hero,2.7) : paperFigure(drawing,2.5));
      }
      if (wearing.ride !== ride) {
        discard(steed);
        const alone = ride === 'self';
        const {figure:flier = null, saddle = 0} = ride && !alone ? rideable(ride,4.4) : {};
        steed = flier;
        if (steed) { steed.position.set(0,-2,-1.2); mount.add(steed); }
        beast.visible = !ride;
        rider.scale.setScalar(alone ? 1.5 : 1);
        rider.position.z = alone ? 0 : -1.4;
        seat = alone ? -1.2 : ride ? saddle-2.2 : .65;
      }
      skinTone.color.set(!paint.ride || paint.ride === 'rainbow' ? '#e0492f' : paint.ride);
      if (wearing.crowd !== crowd.join()) balloons.forEach((balloon, i) => {
        discard(balloon.guest);
        balloon.guest = crowd.length ? standee(crowd[i%crowd.length],5.6,Math.floor(i/crowd.length)) : null;
        for (const part of balloon.group.children) part.visible = !balloon.guest;
        if (balloon.guest) { balloon.guest.position.y = -(balloon.guest.userData.tall ?? 5.6)/2; balloon.group.add(balloon.guest); }
      });
      if (prizes?.key !== collect.join()) {
        for (const {drop} of prizes?.sheets ?? []) drop();
        prizes = {key:collect.join(), sheets:collect.map(noun => cutouts(noun,RINGS))};
        for (const {many} of prizes.sheets) world.add(many);
      }
      wearing = {hero, ride, crowd:crowd.join(), collect:names, drawing};
    },
    start() { begin(); phase = 'play'; idle = 9; },
    frame() { for (let i=0; i<60; i++) step(1/60,{x:null}); time = 0; },
    step,
    hud:() => ({main:'', note:has.fire ? popped+(wearing.crowd ? ' zapped' : popped === 1 ? ' balloon popped' : ' balloons popped') : Math.max(0,RINGS-passed)+' rings to go', count:got}),
    get playing() { return phase === 'play'; },
    get action() { return has.fire && phase === 'play' ? {name:'Fire', level:1} : null; },
    debug:{path, rings, get s() { return s; }, get phase() { return phase; }},
  };
}
