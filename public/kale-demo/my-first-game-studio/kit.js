// The 3D kit the games are made from. A change to the world spreads outwards from the hero as a wave.
import * as THREE from '../vendor/three.module.min.js';
import { alive, hasModel, modelSkin, shapeOf } from './models.js';
import { floats, picture, scaleOf } from './stickers.js';
import { lookOf, parts, themes } from './themes.js';

export { THREE };
export const { Vector3, Group, Mesh } = THREE;
export const clamp = (value, low, high) => Math.min(high,Math.max(low,value));
export const lerp = (a, b, t) => a+(b-a)*t;
export const ease = (rate, dt) => 1-Math.exp(-rate*dt);
export const turn = (from, to) => Math.atan2(Math.sin(to-from),Math.cos(to-from));
export function random(seed) {
  return () => (seed = (Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
}
function hash(x, z) {
  const n = Math.sin(x*127.1+z*311.7)*43758.5453;
  return n-Math.floor(n);
}
export function noise(x, z) {
  const i = Math.floor(x), j = Math.floor(z);
  const u = (x-i)**2*(3-2*(x-i)), v = (z-j)**2*(3-2*(z-j));
  return lerp(lerp(hash(i,j),hash(i+1,j),u),lerp(hash(i,j+1),hash(i+1,j+1),u),v);
}

/* ---------- Materials that know about the wave ---------- */

const wave = {uCenter:{value:new Vector3()}, uRadius:{value:0}};
const slots = Object.fromEntries(parts.map(name => [name,{
  uOld:{value:new THREE.Color('#fff')}, uNew:{value:new THREE.Color('#fff')}, uGlowOld:{value:0}, uGlowNew:{value:0},
}]));
const road = {uStyleOld:{value:3}, uStyleNew:{value:3}, uKerbOld:slots.kerb.uOld, uKerbNew:slots.kerb.uNew};
export const STILL = 0, GROW = 1, SHRINK = 2;

const vertexHead = `
uniform vec3 uCenter; uniform float uRadius; uniform float uMode;
varying float vWave;
`;
const vertexBody = `
#include <begin_vertex>
#ifdef USE_INSTANCING
  vec3 origin = (modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz;
#else
  vec3 origin = (modelMatrix*vec4(transformed,1.)).xyz;
#endif
vWave = clamp((uRadius-distance(origin.xz,uCenter.xz))/16.,0.,1.);
#ifdef USE_INSTANCING
  float back = vWave-1.;
  if (uMode == 1.) transformed *= vWave <= 0. ? 0. : 1.+2.7*back*back*back+1.7*back*back;
  if (uMode == 2.) transformed *= 1.-vWave;
#else
  if (uMode == 1.) transformed.y -= (1.-vWave)*(1.-vWave)*24.;
  if (uMode == 2.) transformed.y -= vWave*vWave*50.;
#endif
`;
const paint = `
vec3 paint(vec3 colour, vec3 kerb, float style) {
#ifdef ROAD
  float x = vRoad.x, y = vRoad.y;
  if (style == 1.) {
    float band = floor(x*7.);
    return .5+.5*cos(6.2832*(band/7.+vec3(0.,.33,.67))+vec3(.1,-.1,.2));
  }
  if (x < .055 || x > .945) return fract(y*.25) < .5 ? kerb : vec3(.93);
  if (abs(x-.5) < .012 && fract(y*.125) < .5) return mix(colour,vec3(1.),.72);
#endif
  return colour;
}
`;
function dress(material, part, mode, extra = {}) {
  const slot = slots[part];
  material.userData.mode = {value:mode};
  material.onBeforeCompile = shader => {
    Object.assign(shader.uniforms,wave,slot,road,{uMode:material.userData.mode});
    if (extra.blend) Object.assign(shader.uniforms,{uOld2:slots.rock.uOld, uNew2:slots.rock.uNew, uOld3:slots.peak.uOld, uNew3:slots.peak.uNew, uPeakGlow:slots.peak.uGlowNew});
    const defines = (extra.road ? '#define ROAD\n' : '')+(extra.blend ? '#define BLEND\n' : '');
    shader.vertexShader = defines+vertexHead+`
#ifdef ROAD
varying vec2 vRoad;
#endif
#ifdef BLEND
attribute vec2 blend; varying vec2 vBlend;
#endif
`+shader.vertexShader.replace('#include <begin_vertex>',vertexBody+`
#ifdef ROAD
vRoad = uv;
#endif
#ifdef BLEND
vBlend = blend;
#endif
`);
    shader.fragmentShader = defines+`
uniform vec3 uOld, uNew, uKerbOld, uKerbNew; uniform float uGlowOld, uGlowNew, uStyleOld, uStyleNew, uMode;
varying float vWave;
#ifdef ROAD
varying vec2 vRoad;
#endif
#ifdef BLEND
varying vec2 vBlend; uniform vec3 uOld2, uNew2, uOld3, uNew3; uniform float uPeakGlow;
#endif
`+paint+shader.fragmentShader.replace('#include <color_fragment>',`
if ((uMode == 1. && vWave <= 0.) || (uMode == 2. && vWave >= 1.)) discard;
vec3 before = paint(uOld,uKerbOld,uStyleOld), after = paint(uNew,uKerbNew,uStyleNew);
#ifdef BLEND
before = mix(mix(before,uOld2,vBlend.x),uOld3,vBlend.y);
after = mix(mix(after,uNew2,vBlend.x),uNew3,vBlend.y);
#endif
float turned = smoothstep(0.,.4,vWave);
vec3 bare = mix(before,after,turned);
diffuseColor.rgb = bare*(1.-.62*mix(uGlowOld,uGlowNew,turned));
#include <color_fragment>
`).replace('#include <emissivemap_fragment>',`
#include <emissivemap_fragment>
float crest = vWave > 0. && vWave < 1. ? 1.-abs(vWave*2.-1.) : 0.;
totalEmissiveRadiance += bare*mix(uGlowOld,uGlowNew,turned)*.72+vec3(1.,.93,.75)*crest*.55;
#ifdef BLEND
totalEmissiveRadiance += bare*vBlend.y*uPeakGlow*.6;
#endif
`);
  };
  material.customProgramCacheKey = () => 'kale'+Boolean(extra.road)+Boolean(extra.blend);
  return material;
}
export function skin(part, {mode = STILL, ...extra} = {}) {
  return dress(new THREE.MeshLambertMaterial({flatShading:true, vertexColors:Boolean(extra.shaded)}),part,mode,extra);
}
// Shadows have to grow and shrink too.
function shadowSkin(mode) {
  const material = new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking});
  material.onBeforeCompile = shader => {
    Object.assign(shader.uniforms,wave,{uMode:mode});
    shader.vertexShader = vertexHead+shader.vertexShader.replace('#include <begin_vertex>',vertexBody);
  };
  return material;
}
export function solid(colour, {glow = 0, double = false} = {}) {
  return new THREE.MeshLambertMaterial({color:colour, flatShading:true, emissive:glow ? colour : '#000', emissiveIntensity:glow, side:double ? THREE.DoubleSide : THREE.FrontSide});
}
export function mesh(geometry, material, x = 0, y = 0, z = 0, shadow = true) {
  const item = new Mesh(geometry,material);
  item.position.set(x,y,z);
  item.castShadow = shadow;
  item.receiveShadow = shadow;
  return item;
}

/* ---------- Shapes ---------- */

const G = THREE;
export function lumpy(geometry, amount, seed = 1) {
  const shape = geometry.index ? geometry.toNonIndexed() : geometry;
  const at = shape.attributes.position;
  for (let i=0; i<at.count; i++) {
    const x = at.getX(i), y = at.getY(i), z = at.getZ(i);
    // The same corner always moves the same way, so faces stay joined.
    const k = 1+(hash(Math.round(x*50)+seed,Math.round(y*50)*1.7+Math.round(z*50))-.5)*amount;
    at.setXYZ(i,x*k,y*k,z*k);
  }
  shape.computeVertexNormals();
  return shape;
}
const stick = (r, h, sides = 6, top = r*.75) => new G.CylinderGeometry(top,r,h,sides).translate(0,h/2,0);
const cone = (r, h, y, sides = 7) => new G.ConeGeometry(r,h,sides).translate(0,y+h/2,0);
const ball = (r, y, seed = 3) => lumpy(new G.IcosahedronGeometry(r,1),.22,seed).translate(0,y,0);
const kinds = {
  pine:() => [[stick(.35,1.6),'trunk'],[cone(2,2.8,1.1),'leaf'],[cone(1.6,2.5,2.8),'leaf'],[cone(1.1,2.2,4.4),'leaf']],
  round:() => [[stick(.4,2.4),'trunk'],[ball(2,3.8),'leaf2']],
  rock:() => [[lumpy(new G.DodecahedronGeometry(1.4,0),.5,8).translate(0,.5,0),'rock']],
  flower:() => [[stick(.07,.9,4),'leaf'],[new G.OctahedronGeometry(.42).translate(0,1.05,0),'kerb']],
  crystal:() => [[new G.OctahedronGeometry(1.1).scale(.75,2.6,.75).translate(0,2,0),'leaf'],[new G.OctahedronGeometry(.8).scale(.6,1.9,.6).rotateZ(.5).translate(.9,1,0),'leaf']],
  crystal2:() => [[new G.OctahedronGeometry(1.1).scale(.75,2.2,.75).rotateZ(-.2).translate(0,1.8,0),'leaf2']],
  asteroid:() => [[lumpy(new G.IcosahedronGeometry(2.4,1),.5,12),'rock']],
  lollipop:() => [[stick(.17,3.4,6,.17),'trunk'],[new G.CylinderGeometry(1.7,1.7,.6,18).rotateX(Math.PI/2).translate(0,4.7,0),'leaf'],[new G.TorusGeometry(1.05,.2,5,18).translate(0,4.7,.3),'trunk'],[new G.TorusGeometry(1.05,.2,5,18).translate(0,4.7,-.3),'trunk']],
  gumdrop:() => [[new G.SphereGeometry(1.7,10,6,0,7,0,1.57).scale(1,1.3,1),'leaf2']],
  gumdrop2:() => [[new G.SphereGeometry(1.2,10,6,0,7,0,1.57).scale(1,1.3,1),'kerb']],
  cane:() => [[stick(.3,4,8,.3),'trunk'],[new G.TorusGeometry(.8,.3,8,10,Math.PI).translate(-.8,4,0),'kerb'],[stick(.32,.7,8,.32).translate(0,.9,0),'kerb'],[stick(.32,.7,8,.32).translate(0,2.4,0),'kerb']],
  snowpine:() => [[stick(.35,1.6),'trunk'],[cone(2,2.8,1.1),'leaf'],[cone(1.6,2.5,2.8),'leaf2'],[cone(1.1,2.2,4.4),'leaf2']],
  snowman:() => [[ball(1.3,1.1),'leaf2'],[ball(.9,2.8),'leaf2'],[new G.ConeGeometry(.14,.8,5).rotateX(1.57).translate(0,2.85,1.1),'kerb'],[stick(.55,.7,8,.55).translate(0,3.5,0),'leaf']],
  spike:() => [[new G.ConeGeometry(1.4,5.4,5).rotateZ(.14).translate(0,2.4,0),'trunk'],[new G.ConeGeometry(.8,3,5).rotateZ(-.3).translate(1.2,1.2,.4),'rock']],
  ember:() => [[lumpy(new G.DodecahedronGeometry(1.2,0),.4,5).translate(0,.4,0),'rock'],[cone(.7,2.2,.8,5),'leaf']],
  coral:() => [[stick(.4,2.4,5),'leaf'],[stick(.28,2,5).rotateZ(.7).translate(0,1.1,0),'leaf'],[stick(.28,1.8,5).rotateZ(-.8).translate(0,1.5,0),'leaf'],[new G.IcosahedronGeometry(.55).translate(0,2.6,0),'leaf']],
  coral2:() => [[new G.SphereGeometry(1.6,9,5,0,7,0,1.7).scale(1,.8,1),'leaf2'],[stick(.3,1.8,5).translate(1.6,0,0),'trunk']],
  kelp:() => [[new G.BoxGeometry(.5,3,.12).translate(0,1.5,0).rotateZ(.12),'grassy'],[new G.BoxGeometry(.45,3,.12).translate(-.3,4.1,0).rotateZ(-.1),'grassy']],
};

/* ---------- The stage ---------- */

export function createStage(canvas) {
  const renderer = new THREE.WebGLRenderer({canvas, antialias:true, powerPreference:'high-performance'});
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1;
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog('#fff',100,400);
  const camera = new THREE.PerspectiveCamera(60,1.6,.3,900);
  const sun = new THREE.DirectionalLight('#fff',3);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048,2048);
  Object.assign(sun.shadow.camera,{left:-48, right:48, top:48, bottom:-48, near:1, far:220});
  sun.shadow.bias = -.0006;
  sun.shadow.normalBias = .05;
  const hemi = new THREE.HemisphereLight('#fff','#888',1.5);
  scene.add(sun,sun.target,hemi);

  const skyUniforms = {uTop:{value:new THREE.Color()}, uLow:{value:new THREE.Color()}, uSun:{value:new THREE.Color()}, uStars:{value:0}, uTime:{value:0}};
  const sky = new Mesh(new THREE.SphereGeometry(700,32,20),new THREE.ShaderMaterial({
    side:THREE.BackSide, depthWrite:false, fog:false, uniforms:skyUniforms,
    vertexShader:'varying vec3 vAt; void main() { vAt = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader:`uniform vec3 uTop, uLow, uSun; uniform float uStars, uTime; varying vec3 vAt;
      float grain(vec3 p) { return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453); }
      void main() {
        vec3 at = normalize(vAt);
        vec3 colour = mix(uLow,uTop,smoothstep(-.06,.55,at.y));
        float glare = max(0.,dot(at,normalize(vec3(-.55,.5,-.67))));
        colour += uSun*(pow(glare,900.)*1.4+pow(glare,22.)*.16)*(1.-uStars*.75);
        vec3 cell = floor(at*90.), inside = fract(at*90.)-.5;
        float seed = grain(cell);
        float star = step(.986,seed)*smoothstep(.34,.0,length(inside))*(.65+.35*sin(uTime*2.+seed*400.));
        colour += star*uStars*vec3(1.,.96,.88)*1.4;
        gl_FragColor = vec4(colour,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  }));
  sky.frustumCulled = false;
  scene.add(sky);

  const planets = new Group();
  const giant = mesh(new THREE.IcosahedronGeometry(46,4),new THREE.MeshLambertMaterial({color:'#ff9d6b', emissive:'#c2467a', emissiveIntensity:.35, fog:false, flatShading:true}),170,120,-330,false);
  const ring = new Mesh(new THREE.RingGeometry(60,84,48),new THREE.MeshBasicMaterial({color:'#ffd9a8', side:THREE.DoubleSide, transparent:true, opacity:.75, fog:false}));
  ring.rotation.set(1.25,.35,0);
  giant.add(ring);
  const moon = mesh(new THREE.IcosahedronGeometry(22,3),new THREE.MeshLambertMaterial({color:'#7fe0e6', emissive:'#2a7fa8', emissiveIntensity:.4, fog:false, flatShading:true}),-260,150,190,false);
  const far = mesh(new THREE.IcosahedronGeometry(30,3),new THREE.MeshLambertMaterial({color:'#d58cff', emissive:'#6a35b8', emissiveIntensity:.4, fog:false, flatShading:true}),300,70,210,false);
  planets.add(giant,moon,far);
  planets.visible = false;
  scene.add(planets);

  /* Clouds */
  const rand = random(5);
  const cloudMaterial = new THREE.MeshLambertMaterial({color:'#fff', emissive:'#fff', emissiveIntensity:.28, flatShading:true, transparent:true, opacity:.94});
  const clouds = new THREE.InstancedMesh(lumpy(new THREE.IcosahedronGeometry(1,1),.2,2),cloudMaterial,26*4);
  const puffs = Array.from({length:26}, () => {
    const angle = rand()*6.283, reach = 90+rand()*240, y = 52+rand()*46, scale = 5+rand()*7;
    return {angle, reach, y, bits:Array.from({length:4}, (_,i) => ({x:(i-1.5)*scale*1.05, y:(rand()-.5)*scale*.3, z:(rand()-.5)*scale*.8, s:scale*(i === 1 || i === 2 ? 1.15 : .72)}))};
  });
  clouds.frustumCulled = false;
  scene.add(clouds);

  /* Snow, embers and bubbles drift around the camera */
  const airGeometry = new THREE.BufferGeometry();
  const AIR = 420, BOX = 70;
  const airAt = new Float32Array(AIR*3).map(() => (rand()-.5)*BOX);
  airGeometry.setAttribute('position',new THREE.BufferAttribute(airAt,3));
  const dot = document.createElement('canvas');
  dot.width = dot.height = 32;
  const dotInk = dot.getContext('2d');
  dotInk.fillStyle = '#fff';
  dotInk.arc(16,16,15,0,7);
  dotInk.fill();
  const airMaterial = new THREE.PointsMaterial({size:.5, map:new THREE.CanvasTexture(dot), transparent:true, opacity:0, depthWrite:false, alphaTest:.1});
  const air = new THREE.Points(airGeometry,airMaterial);
  air.frustumCulled = false;
  scene.add(air);

  /* Bursts of confetti, dust and flame */
  const BITS = 260;
  const bits = new THREE.InstancedMesh(new THREE.TetrahedronGeometry(1),new THREE.MeshBasicMaterial({toneMapped:false}),BITS);
  bits.frustumCulled = false;
  bits.count = BITS;
  const pool = Array.from({length:BITS}, () => ({life:0, at:new Vector3(), go:new Vector3(), size:.2, drop:1, span:1}));
  let nextBit = 0;
  const colour = new THREE.Color();
  for (let i=0; i<BITS; i++) bits.setColorAt(i,colour.set('#fff'));
  scene.add(bits);
  function burst(at, colours, {count = 14, speed = 7, size = .22, drop = 14, span = .8, push = null} = {}) {
    for (let i=0; i<count; i++) {
      const bit = pool[nextBit];
      bit.at.copy(at);
      bit.go.set(Math.random()-.5,Math.random()*.9+.1,Math.random()-.5).normalize().multiplyScalar(speed*(.5+Math.random()*.7));
      if (push) bit.go.multiplyScalar(.25).add(push);
      Object.assign(bit,{life:span*(.6+Math.random()*.4), span, size:size*(.6+Math.random()*.8), drop});
      bits.setColorAt(nextBit,colour.set(colours[i%colours.length]));
      nextBit = (nextBit+1)%BITS;
    }
    bits.instanceColor.needsUpdate = true;
  }

  /* Things that belong to one world: trees in a meadow, lollipops in candy land */
  const world = new Group();
  scene.add(world);
  let spots = [], grounds = [], sets = {}, theme = null, look = null, lookKey = '', before = null, shelves = [], shown = [], crews = [], spreading = 1e4, slow = 1;
  const matrix = new THREE.Matrix4(), quaternion = new THREE.Quaternion(), up = new Vector3(0,1,0), scaleBy = new Vector3(), place = new Vector3();

  function scatter(name) {
    if (sets[name]) return sets[name];
    const {props, floating} = themes[name];
    const chosen = Object.fromEntries(props.map(kind => [kind,[]]));
    const pick = random(name.length*77+3);
    spots.forEach((spot, i) => chosen[props[i%props.length]].push({...spot, y:spot.y+(floating && !spot.fixed ? pick()*26-13 : 0), turn:pick()*6.28, size:spot.size*(.75+pick()*.6)}));
    const list = [];
    for (const [kind, places] of Object.entries(chosen)) {
      if (!places.length) continue;
      for (const [geometry, part] of kinds[kind]()) {
        const material = skin(part === 'grassy' ? 'leaf2' : part,{mode:GROW});
        const item = new THREE.InstancedMesh(geometry.index ? geometry.toNonIndexed() : geometry,material,places.length);
        item.geometry.computeVertexNormals();
        places.forEach(({x,y,z,turn:angle,size}, i) => {
          matrix.compose(place.set(x,y,z),quaternion.setFromAxisAngle(up,angle),scaleBy.setScalar(size));
          item.setMatrixAt(i,matrix);
        });
        item.castShadow = item.receiveShadow = true;
        item.customDepthMaterial = shadowSkin(material.userData.mode);
        item.frustumCulled = false;
        world.add(item);
        list.push(item);
      }
    }
    return sets[name] = list;
  }
  const setMode = (list, mode) => { for (const item of list) { item.visible = true; item.material.userData.mode.value = mode; } };

  const mood = {top:new THREE.Color(), low:new THREE.Color(), fog:new THREE.Color(), sun:new THREE.Color(), hemi:new THREE.Color(), under:new THREE.Color(), near:100, far:400, power:3, fill:1.5, stars:0, planets:0, clouds:0, air:0};
  function settle() {
    for (const slot of Object.values(slots)) {
      slot.uOld.value.copy(slot.uNew.value);
      slot.uGlowOld.value = slot.uGlowNew.value;
    }
    road.uStyleOld.value = road.uStyleNew.value;
    if (before && before !== theme) for (const item of sets[before] ?? []) item.visible = false;
    if (theme) setMode(sets[theme] ?? [],STILL);
    for (const ground of grounds) {
      ground.visible = !themes[theme]?.floating;
      ground.material.userData.mode.value = STILL;
    }
    before = theme;
  }
  // first: the world builds itself from nothing.
  function setLook(state, centre, first = false) {
    const name = state.world, next = lookOf(state), key = JSON.stringify(next);
    if (key === lookKey && !first) return;
    settle();
    theme = name;
    look = next;
    lookKey = key;
    for (const part of parts) {
      slots[part].uNew.value.set(look[part]);
      slots[part].uGlowNew.value = look.glow?.includes(part) ? 1 : 0;
      if (first) { slots[part].uOld.value.set(look[part]); slots[part].uGlowOld.value = slots[part].uGlowNew.value; }
    }
    road.uStyleNew.value = look.style;
    if (first) road.uStyleOld.value = look.style;
    if (before && before !== name) setMode(sets[before] ?? [],SHRINK);
    setMode(scatter(name),before === name && !first ? STILL : GROW);
    for (const ground of grounds) {
      const was = !first && themes[before]?.floating;
      ground.visible = !(look.floating && (first || was));
      ground.material.userData.mode.value = first || (was && !look.floating) ? GROW : look.floating ? SHRINK : STILL;
    }
    for (const item of raised) item.material.userData.mode.value = first ? GROW : STILL;
    wave.uCenter.value.copy(centre);
    spreading = 0;
    if (look.air) airMaterial.color.set(look.air[0]);
    building = first;
    if (first) blendMood(1);
  }
  const raised = [];
  const target = new THREE.Color();
  function blendMood(t) {
    mood.top.lerp(target.set(look.sky[0]),t);
    mood.low.lerp(target.set(look.sky[1]),t);
    mood.fog.lerp(target.set(look.fog[0]),t);
    mood.sun.lerp(target.set(look.sun[0]),t);
    mood.hemi.lerp(target.set(look.hemi[0]),t);
    mood.under.lerp(target.set(look.hemi[1]),t);
    for (const [key, value] of [['near',look.fog[1]],['far',look.fog[2]],['power',look.sun[1]],['fill',look.hemi[2]],['stars',look.stars ?? 0],['planets',look.planets ?? 0],['clouds',look.clouds ?? 0],['air',look.air ? .9 : 0]]) mood[key] = lerp(mood[key],value,t);
    skyUniforms.uTop.value.copy(mood.top);
    skyUniforms.uLow.value.copy(mood.low);
    skyUniforms.uSun.value.copy(mood.sun);
    skyUniforms.uStars.value = mood.stars;
    scene.fog.color.copy(mood.fog);
    scene.fog.near = mood.near;
    scene.fog.far = mood.far;
    sun.color.copy(mood.sun);
    sun.intensity = mood.power;
    hemi.color.copy(mood.hemi);
    hemi.groundColor.copy(mood.under);
    hemi.intensity = mood.fill;
    planets.visible = mood.planets > .02;
    for (const planet of planets.children) planet.scale.setScalar(Math.max(.001,mood.planets));
    airMaterial.opacity = mood.air;
    air.visible = mood.air > .02;
    clouds.visible = mood.clouds > .02;
  }

  let building = false;
  // 0 until the first wave reaches a place, then 1. Coins and karts use it to pop in with their world.
  function reached(at) {
    if (!building) return 1;
    return clamp((spreading-Math.hypot(at.x-wave.uCenter.value.x,at.z-wave.uCenter.value.z))/16,0,1);
  }

  let time = 0;
  const focus = new Vector3();
  function update(dt, at) {
    time += dt;
    skyUniforms.uTime.value = time;
    focus.copy(at);
    if (spreading < 1e4) {
      spreading += dt*(40+spreading*.95);
      if (spreading > 520) { spreading = 1e4; building = false; settle(); }
      wave.uRadius.value = spreading;
    }
    blendMood(ease(1.7,dt));
    sun.position.set(at.x-46,at.y+72,at.z-38);
    sun.target.position.copy(at);
    sky.position.copy(camera.position);
    planets.position.copy(camera.position);
    planets.rotation.y = time*.004;
    puffs.forEach(({angle,reach,y,bits:lumps}, i) => {
      const a = angle+time*.006, x = Math.cos(a)*reach+camera.position.x*.6, z = Math.sin(a)*reach+camera.position.z*.6;
      lumps.forEach((lump, j) => {
        matrix.compose(place.set(x+lump.x,y+lump.y,z+lump.z),quaternion.identity(),scaleBy.set(lump.s,lump.s*.72,lump.s).multiplyScalar(Math.max(.001,mood.clouds)));
        clouds.setMatrixAt(i*4+j,matrix);
      });
    });
    clouds.instanceMatrix.needsUpdate = true;
    if (air.visible) {
      const drift = (look.air?.[1] ?? 0)*dt;
      airMaterial.size = look.air?.[2] ?? airMaterial.size;
      for (let i=0; i<AIR; i++) {
        airAt[i*3] += Math.sin(time+i)*dt*1.4;
        airAt[i*3+1] += drift*(.6+(i%5)*.2);
        const centre = [camera.position.x,camera.position.y,camera.position.z];
        for (let axis=0; axis<3; axis++) {
          const offset = airAt[i*3+axis]-centre[axis];
          airAt[i*3+axis] -= Math.round(offset/BOX)*BOX;
        }
      }
      airGeometry.attributes.position.needsUpdate = true;
    }
    pool.forEach((bit, i) => {
      if (bit.life > 0) {
        bit.life -= dt;
        bit.go.y -= bit.drop*dt;
        bit.at.addScaledVector(bit.go,dt);
      }
      const size = bit.life > 0 ? bit.size*Math.min(1,bit.life/bit.span*2) : 0;
      quaternion.setFromAxisAngle(place.set(1,.7,.3).normalize(),bit.life*9+i);
      matrix.compose(bit.at,quaternion,scaleBy.setScalar(size));
      bits.setMatrixAt(i,matrix);
    });
    bits.instanceMatrix.needsUpdate = true;
    for (const crew of crews) crew.update(dt,time);
    slow = lerp(slow,spreading < 130 ? .45 : 1,ease(4,dt));
  }

  /* Size and speed: drop to fewer pixels on a machine that can't keep up. */
  let ratio = Math.min(devicePixelRatio || 1,2), slowFrames = 0;
  function resize() {
    const {clientWidth, clientHeight} = canvas;
    if (!clientWidth || !clientHeight) return;
    renderer.setPixelRatio(ratio);
    renderer.setSize(clientWidth,clientHeight,false);
    camera.aspect = clientWidth/clientHeight;
    camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(canvas);
  function watchSpeed(ms) {
    slowFrames = ms > 26 && ms < 200 ? slowFrames+1 : Math.max(0,slowFrames-.5);
    if (slowFrames > 45 && ratio > .8) { ratio = Math.max(.8,ratio*.75); slowFrames = 0; resize(); }
  }

  return {
    THREE, scene, camera, renderer, world, burst, reached, setLook, update, resize, watchSpeed,
    get theme() { return theme; },
    // Skips the wave, for people who ask for less motion.
    finish() { spreading = 1e3; blendMood(1); },
    get slow() { return slow; },
    get spreading() { return spreading; },
    render:() => renderer.render(scene,camera),
    // spots: where trees or lollipops stand. ground: what falls away in space. raised: what is always there.
    // showcase: the best places for things a child asks for.
    furnish(list, showcase = []) { spots = list; shelves = showcase; },
    setThings(names) {
      const now = shelves.map((_, i) => names.length ? names[i%names.length] : null);
      for (const crew of crews) crew.drop();
      crews = names.map(noun => {
        const mine = shelves.map((shelf, i) => ({...shelf, i})).filter(({i}) => now[i] === noun);
        const crowd = cutouts(noun,mine.length), sizes = mine.map(({i}) => shown[i] === noun ? 1 : 0), lift = floats(noun), living = alive(noun);
        world.add(crowd.many);
        return {drop:crowd.drop, update(dt, time) {
          mine.forEach(({at:spot, size = 1, most = Infinity, face = 0, i}, j) => {
            sizes[j] = lerp(sizes[j],1,ease(4+j%5,dt));
            const big = Math.min(most,size*scaleOf(noun)*(lift ? 1.1 : 1));
            place.copy(spot);
            place.y += lift ? big*.9+Math.sin(time*1.3+i)*size*.16 : living ? Math.abs(Math.sin(time*2.6+i*1.3))*size*.09-size*.03 : -size*.03;
            crowd.put(j,place,big*sizes[j]*reached(spot),face+(living ? Math.sin(time*.7+i*2)*.35 : 0));
          });
          crowd.done();
        }};
      });
      shown = now;
    },
    addGround(item) { grounds.push(item); world.add(item); },
    addRaised(item) {
      item.customDepthMaterial = shadowSkin(item.material.userData.mode);
      raised.push(item);
      world.add(item);
    },
    clear() {
      world.traverse(item => {
        item.geometry?.dispose();
        item.dispose?.();
        for (const material of [item.material ?? []].flat()) { material.map?.dispose(); material.dispose(); }
      });
      world.clear();
      spots = [];
      grounds = [];
      raised.length = 0;
      sets = {};
      theme = before = look = null;
      lookKey = '';
      shelves = [];
      shown = [];
      crews = [];
      spreading = 1e4;
      for (const bit of pool) bit.life = 0;
    },
  };
}

/* ---------- Land that rolls down to meet a path ---------- */

export function land(size, steps, height, {peak = 26, rocky = 12} = {}) {
  const flat = new THREE.PlaneGeometry(size,size,steps,steps).rotateX(-Math.PI/2);
  const corners = flat.attributes.position;
  for (let i=0; i<corners.count; i++) {
    const edge = Math.abs(corners.getX(i)) > size*.49 || Math.abs(corners.getZ(i)) > size*.49;
    const x = corners.getX(i)+(edge ? 0 : (hash(i,1)-.5)*size/steps*.5), z = corners.getZ(i)+(edge ? 0 : (hash(i,2)-.5)*size/steps*.5);
    corners.setXYZ(i,x,height(x,z),z);
  }
  const shape = flat.toNonIndexed();
  const at = shape.attributes.position;
  const blend = new Float32Array(at.count*2), shades = new Float32Array(at.count*3);
  const a = new Vector3(), b = new Vector3(), c = new Vector3();
  for (let i=0; i<at.count; i+=3) {
    a.fromBufferAttribute(at,i); b.fromBufferAttribute(at,i+1); c.fromBufferAttribute(at,i+2);
    const y = (a.y+b.y+c.y)/3;
    const steep = 1-Math.abs(b.sub(a).cross(c.sub(a)).normalize().y);
    const stone = clamp(steep*3.4-.75+(y > rocky ? (y-rocky)*.05 : 0),0,1), snow = clamp((y-peak)*.35,0,1), shade = .9+hash(i,7)*.2;
    for (let k=0; k<3; k++) {
      blend.set([stone,snow],(i+k)*2);
      shades.set([shade,shade,shade],(i+k)*3);
    }
  }
  shape.setAttribute('blend',new THREE.BufferAttribute(blend,2));
  shape.setAttribute('color',new THREE.BufferAttribute(shades,3));
  shape.computeVertexNormals();
  const ground = new Mesh(shape,skin('grass',{blend:true, shaded:true, mode:GROW}));
  ground.receiveShadow = true;
  ground.frustumCulled = false;
  return ground;
}
export function sea(y, size = 900) {
  const water = new Mesh(new THREE.PlaneGeometry(size,size,56,56).rotateX(-Math.PI/2),skin('water',{mode:STILL}));
  water.position.y = y;
  water.receiveShadow = true;
  water.frustumCulled = false;
  return water;
}

/* ---------- Characters ---------- */

// The child's drawing, cut out of thick card and stood up in the 3D world.
export function paperFigure(drawing, height = 2) {
  const texture = new THREE.CanvasTexture(drawing);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  const shape = new THREE.PlaneGeometry(height*drawing.width/drawing.height,height).translate(0,height/2,0);
  const face = new THREE.MeshLambertMaterial({map:texture, emissiveMap:texture, emissive:'#fff', emissiveIntensity:.42, alphaTest:.5, side:THREE.DoubleSide});
  const card = new THREE.MeshLambertMaterial({color:'#fff', emissive:'#fff', emissiveIntensity:.3, alphaMap:null, map:texture, alphaTest:.5, side:THREE.DoubleSide});
  card.onBeforeCompile = shader => {
    shader.fragmentShader = shader.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\ndiffuseColor.rgb = vec3(.97);');
  };
  const figure = new Group();
  for (let i=0; i<5; i++) {
    const layer = new Mesh(shape,i === 0 || i === 4 ? face : card);
    layer.position.z = (i-2)*height*.012;
    layer.castShadow = i === 2;
    figure.add(layer);
  }
  return figure;
}

// Any word Kale knows, as a 3D model that faces +z. Only a word without a model is a paper picture.
export function standee(noun, height, version = 0) {
  if (!hasModel(noun)) return paperFigure(picture(noun),height);
  const figure = new Group(), shape = shapeOf(noun,version), model = mesh(shape,modelSkin());
  model.scale.setScalar(height);
  figure.add(model);
  Object.assign(figure.userData,{solid:true, tall:shape.boundingBox.max.y*height});
  return figure;
}
// Something to ride, and how high its back is. A rocket or a carrot lies down to be ridden.
const down = new THREE.Raycaster(), high = new Vector3(), straight = new Vector3(0,-1,0);
export function rideable(noun, height) {
  const figure = standee(noun,height);
  if (!figure.userData.solid) return {figure, saddle:height*.7};
  const [model] = figure.children, {max} = model.geometry.boundingBox;
  let back = model.geometry.userData.seat*height;
  if (!alive(noun) && 1.5*Math.max(max.x,max.z)*2 < max.y) {
    model.rotation.x = Math.PI/2;
    model.position.set(0,max.z*height,-height/2);
    back = 0;
  }
  figure.updateMatrixWorld(true);
  down.set(high.set(0,height*3,back),straight);
  const [hit] = down.intersectObject(figure);
  return {figure, saddle:hit ? hit.point.y : figure.userData.tall*.8};
}
export const isSolid = item => Boolean(item && (item.userData.solid || item.children[0]?.userData.solid));
// Turns a paper cut-out to face the camera, so it is never seen edge on. A 3D model looks where it is going.
const eye = new Vector3();
export function faceCamera(item, camera) {
  if (!item) return;
  if (isSolid(item)) { item.rotation.y = 0; return; }
  item.parent.worldToLocal(eye.copy(camera.position));
  item.rotation.y = Math.atan2(eye.x-item.position.x,eye.z-item.position.z);
}
export function discard(item) {
  if (!item) return;
  item.removeFromParent();
  item.traverse(({geometry, material}) => {
    geometry?.dispose();
    for (const one of [material ?? []].flat()) { one.map?.dispose(); one.dispose(); }
  });
}
// Lots of the same thing, in every colour it comes in.
function herd(noun, count) {
  const versions = Math.min(shapeOf(noun).userData.choices,Math.max(1,count)), many = new Group();
  const matrix = new THREE.Matrix4().makeScale(0,0,0), spin = new THREE.Quaternion(), size = new Vector3();
  const sheets = Array.from({length:versions}, (_, version) => {
    const sheet = new THREE.InstancedMesh(shapeOf(noun,version),modelSkin(),Math.ceil(Math.max(1,count)/versions));
    for (let i=0; i<sheet.count; i++) sheet.setMatrixAt(i,matrix);
    sheet.castShadow = sheet.receiveShadow = true;
    sheet.frustumCulled = false;
    many.add(sheet);
    return sheet;
  });
  return {
    many,
    // How far up its middle is, for something that floats.
    middle:shapeOf(noun).boundingBox.max.y/2,
    put(i, at, scale, angle = 0) { sheets[i%versions].setMatrixAt(Math.floor(i/versions),matrix.compose(at,spin.setFromAxisAngle(UP,angle),size.setScalar(Math.max(.0001,scale)))); },
    done() { for (const sheet of sheets) sheet.instanceMatrix.needsUpdate = true; },
    drop() { discard(many); for (const sheet of sheets) sheet.dispose(); },
  };
}
export function cutouts(noun, count) {
  if (hasModel(noun)) return herd(noun,count);
  const map = new THREE.CanvasTexture(picture(noun));
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  const material = new THREE.MeshBasicMaterial({map, alphaTest:.5, side:THREE.DoubleSide});
  material.onBeforeCompile = shader => {
    shader.vertexShader = shader.vertexShader.replace('#include <begin_vertex>',`
vec3 middle = (modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz;
vec2 facing = normalize(cameraPosition.xz-middle.xz);
vec3 transformed = vec3(facing.y*position.x,position.y,-facing.x*position.x);
`);
  };
  material.customProgramCacheKey = () => 'cutout';
  const many = new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1).translate(0,.5,0),material,Math.max(1,count));
  many.count = count;
  many.castShadow = true;
  many.frustumCulled = false;
  const matrix = new THREE.Matrix4(), still = new THREE.Quaternion(), size = new Vector3();
  return {
    many, middle:.5,
    put(i, at, scale) { many.setMatrixAt(i,matrix.compose(at,still,size.setScalar(Math.max(.0001,scale)))); },
    done() { many.instanceMatrix.needsUpdate = true; },
    drop() { discard(many); many.dispose(); },
  };
}

export function makeKart(colour, trim = '#fff4df') {
  const kart = new Group(), body = new Group(), wheels = [];
  const paintwork = solid(colour), pale = solid(trim), dark = solid('#2c2930'), metal = solid('#aeb4bf');
  const shell = new THREE.CylinderGeometry(.92,1.12,.62,8,1).rotateY(Math.PI/8).scale(1,1,1.55);
  body.add(
    mesh(shell,paintwork,0,.62,0),
    mesh(new THREE.BoxGeometry(1.1,.3,1.3).translate(0,0,.65),paintwork,0,.55,1.05),
    mesh(new THREE.BoxGeometry(2.1,.14,.5),pale,0,.42,2.35),
    mesh(new THREE.CylinderGeometry(.62,.7,.34,8),dark,0,.96,-.1),
    mesh(new THREE.BoxGeometry(.34,.06,2.5),pale,0,.945,.7),
    mesh(new THREE.BoxGeometry(2,.12,.55).rotateX(.16),pale,0,1.62,-1.65),
    mesh(new THREE.BoxGeometry(.12,.75,.3),dark,.6,1.25,-1.55), mesh(new THREE.BoxGeometry(.12,.75,.3),dark,-.6,1.25,-1.55),
    mesh(new THREE.CylinderGeometry(.13,.16,.6,8).rotateX(1.57),metal,.42,.62,-1.85), mesh(new THREE.CylinderGeometry(.13,.16,.6,8).rotateX(1.57),metal,-.42,.62,-1.85),
  );
  for (const [x, z, r] of [[1.12,1.2,.46],[-1.12,1.2,.46],[1.18,-1.1,.58],[-1.18,-1.1,.58]]) {
    const wheel = new Group();
    wheel.add(mesh(new THREE.CylinderGeometry(r,r,.5,12).rotateZ(1.5708),dark),mesh(new THREE.CylinderGeometry(r*.5,r*.5,.54,6).rotateZ(1.5708),pale));
    wheel.position.set(x,r,z);
    kart.add(wheel);
    wheels.push(wheel);
  }
  const rockets = new Group(), flames = [];
  for (const x of [-1.05,1.05]) {
    const flame = mesh(new THREE.ConeGeometry(.3,1.7,7).rotateX(-1.5708).translate(0,0,-.85),new THREE.MeshBasicMaterial({color:'#ffb52e'}),x,1.05,-1.75,false);
    rockets.add(
      mesh(new THREE.CylinderGeometry(.36,.36,1.9,10).rotateX(1.5708),solid('#f4f1ec'),x,1.05,-.75),
      mesh(new THREE.ConeGeometry(.36,.7,10).rotateX(1.5708),solid('#e8503a'),x,1.05,.55),
      mesh(new THREE.CylinderGeometry(.28,.4,.3,10).rotateX(1.5708),dark,x,1.05,-1.75),flame);
    flames.push(flame);
  }
  rockets.scale.setScalar(.001);
  body.add(rockets);
  kart.add(body);
  return {kart, body, wheels, rockets, flames, paintwork, shell:body.children.filter(item => item !== rockets)};
}

export function makeDragon(colour = '#e0492f', belly = '#ffc862') {
  const dragon = new Group(), skinTone = solid(colour), under = solid(belly), horn = solid('#fff1d2'), web = solid(belly,{double:true});
  const spine = Array.from({length:11}, (_,i) => {
    const r = i < 2 ? .62 : i < 5 ? .95+(.18*(i-2)) : 1.3*(1-(i-4)/7.6);
    const link = new Group();
    link.add(mesh(lumpy(new THREE.IcosahedronGeometry(r,1),.12,i+2).scale(1,.92,1.25),skinTone));
    if (i > 1 && i < 8) link.add(mesh(new THREE.IcosahedronGeometry(r*.78,1).scale(1,.8,1.2),under,0,-r*.3,0));
    link.add(mesh(new THREE.ConeGeometry(.22,.62,4),horn,0,r*.98,0));
    dragon.add(link);
    return link;
  });
  spine[10].add(mesh(new THREE.ConeGeometry(.75,1.5,4).rotateX(-1.5708),under,0,0,-.8));
  const head = new Group();
  head.add(mesh(lumpy(new THREE.IcosahedronGeometry(1.02,1),.1,9).scale(1,.9,1.05),skinTone),
    mesh(new THREE.BoxGeometry(1.05,.62,1.25),skinTone,0,-.18,1.1), mesh(new THREE.BoxGeometry(.95,.2,1.05),under,0,-.6,1));
  for (const x of [-1,1]) {
    head.add(mesh(new THREE.ConeGeometry(.2,1.15,5).rotateX(-.9),horn,x*.48,1,-.55),
      mesh(new THREE.SphereGeometry(.3,10,8),new THREE.MeshLambertMaterial({color:'#fff',emissive:'#fff',emissiveIntensity:.4}),x*.62,.32,.6), mesh(new THREE.SphereGeometry(.16,8,6),solid('#201b1b'),x*.72,.36,.82),
      mesh(new THREE.SphereGeometry(.1,6,5),solid('#201b1b'),x*.28,-.02,1.72));
  }
  dragon.add(head);
  const wings = [-1,1].map(side => {
    const inner = new Group(), outer = new Group();
    const sheet = points => {
      const shape = new THREE.BufferGeometry();
      shape.setAttribute('position',new THREE.Float32BufferAttribute(points.flat(),3));
      shape.computeVertexNormals();
      return shape;
    };
    const s = side;
    inner.add(mesh(sheet([[0,0,1],[s*3.4,.1,1.3],[0,0,-1.3], [s*3.4,.1,1.3],[s*3.1,0,-1.7],[0,0,-1.3]]),web), mesh(new THREE.CylinderGeometry(.12,.18,3.5,5).rotateZ(1.5708).translate(s*1.7,0,1.15),skinTone));
    outer.add(mesh(sheet([[0,0,1.3],[s*3.9,.1,.1],[s*2.2,0,-1.3], [0,0,1.3],[s*2.2,0,-1.3],[-s*.3,0,-1.7]]),web), mesh(new THREE.CylinderGeometry(.06,.12,4,5).rotateZ(1.5708).rotateY(s*.3).translate(s*1.9,.02,.72),skinTone));
    outer.position.x = s*3.4;
    inner.add(outer);
    inner.position.set(s*.75,.55,-2.6);
    dragon.add(inner);
    return {side, inner, outer};
  });
  function flap(time, bend = 0, strength = 1) {
    const beat = Math.sin(time*5.2);
    spine.forEach((link, i) => {
      link.position.set(Math.sin(time*2.4-i*.5)*.09*i-bend*i*i*.05,Math.sin(time*5.2-i*.42)*.1*Math.min(i,4)+(i < 2 ? .5-i*.25 : 0),-i*1.12);
      link.rotation.y = Math.sin(time*2.4-i*.5)*.12+bend*i*.08;
    });
    head.position.set(0,.85+beat*.06,1.05);
    head.rotation.set(-beat*.05,-bend*.35,0);
    for (const {side, inner, outer} of wings) {
      inner.rotation.z = side*(.18+beat*.55*strength);
      outer.rotation.z = side*(Math.sin(time*5.2-.8)*.6*strength-.05);
    }
  }
  flap(0);
  return {dragon, flap, head, skinTone};
}
export function makeStar(r = .75) {
  const points = Array.from({length:10}, (_,i) => new THREE.Vector2(Math.sin(i*Math.PI/5)*(i%2 ? r*.5 : r),Math.cos(i*Math.PI/5)*(i%2 ? r*.5 : r)));
  return new THREE.ExtrudeGeometry(new THREE.Shape(points),{depth:r*.2, bevelEnabled:true, bevelThickness:r*.14, bevelSize:r*.1, bevelSegments:1}).translate(0,0,-r*.1);
}
export const gold = () => new THREE.MeshLambertMaterial({color:'#ffc824', emissive:'#ff9d00', emissiveIntensity:.42, flatShading:true});
export function pop(group, shown, dt) {
  const size = lerp(group.scale.x,shown ? 1 : .001,ease(7,dt));
  group.scale.setScalar(size);
  group.visible = size > .01;
}

/* ---------- Building blocks for games ---------- */

// Joins shapes into one, so a whole island chain draws in a single pass.
export function merge(shapes) {
  const pieces = shapes.map(shape => (shape.index ? shape.toNonIndexed() : shape).attributes.position.array);
  const all = new Float32Array(pieces.reduce((sum, piece) => sum+piece.length,0));
  let at = 0;
  for (const piece of pieces) { all.set(piece,at); at += piece.length; }
  const joined = new THREE.BufferGeometry();
  joined.setAttribute('position',new THREE.BufferAttribute(all,3));
  joined.computeVertexNormals();
  return joined;
}

const UP = new Vector3(0,1,0);
// A closed path through some points. bend is positive where it turns right.
export function loop(points, step = 2) {
  const curve = new THREE.CatmullRomCurve3(points.map(point => new Vector3(...point)),true,'centripetal');
  curve.arcLengthDivisions = 1600;
  const length = curve.getLength(), count = Math.round(length/step);
  const list = Array.from({length:count}, (_,i) => {
    const t = curve.getTangentAt(i/count);
    return {p:curve.getPointAt(i/count), t, side:new Vector3().crossVectors(t,UP).normalize(), bend:0};
  });
  const heading = ({t}) => Math.atan2(t.x,t.z);
  list.forEach((sample, i) => {
    const a = list[(i+count-3)%count], b = list[(i+3)%count];
    sample.bend = -turn(heading(a),heading(b))/(6*length/count);
  });
  const basis = new THREE.Matrix4(), left = new Vector3(), lift = new Vector3();
  function at(s, out = {p:new Vector3(), t:new Vector3(), side:new Vector3(), bend:0}) {
    const place = ((s/length%1)+1)%1*count, i = Math.floor(place)%count, k = place-Math.floor(place);
    const a = list[i], b = list[(i+1)%count];
    out.p.lerpVectors(a.p,b.p,k);
    out.t.lerpVectors(a.t,b.t,k).normalize();
    out.side.lerpVectors(a.side,b.side,k).normalize();
    out.bend = lerp(a.bend,b.bend,k);
    return out;
  }
  return {
    length, list, at,
    // Puts something on the path, facing along it.
    put(item, s, x = 0, y = 0) {
      const spot = at(s);
      item.position.copy(spot.p).addScaledVector(spot.side,x);
      item.position.y += y;
      left.copy(spot.side).negate();
      lift.crossVectors(spot.t,left);
      item.quaternion.setFromRotationMatrix(basis.makeBasis(left,lift,spot.t));
      return spot;
    },
    nearest(x, z) {
      let best = Infinity, y = 0;
      for (const {p} of list) {
        const d = (p.x-x)**2+(p.z-z)**2;
        if (d < best) { best = d; y = p.y; }
      }
      return {d:Math.sqrt(best), y};
    },
  };
}
export function ribbon(path, half, thick = 1.3) {
  const {list, length} = path, at = [], uv = [];
  const corner = (sample, x, y) => sample.p.clone().addScaledVector(sample.side,x).setY(sample.p.y+y);
  const quad = (a, b, c, d, u1, u2, v1, v2) => {
    for (const [p,u,v] of [[a,u1,v1],[b,u2,v1],[d,u1,v2],[b,u2,v1],[c,u2,v2],[d,u1,v2]]) { at.push(p.x,p.y,p.z); uv.push(u,v); }
  };
  // The stripes have to meet where the loop closes.
  const metre = Math.round(length/8)*8/list.length;
  list.forEach((a, i) => {
    const b = list[(i+1)%list.length], v1 = i*metre, v2 = v1+metre;
    const [al,ar,bl,br] = [corner(a,-half,0),corner(a,half,0),corner(b,-half,0),corner(b,half,0)];
    const [au,aw,bu,bw] = [corner(a,-half*.9,-thick),corner(a,half*.9,-thick),corner(b,-half*.9,-thick),corner(b,half*.9,-thick)];
    quad(al,ar,br,bl,0,1,v1,v2);
    quad(ar,aw,bw,br,.97,.999,v1,v2);
    quad(au,al,bl,bu,0,.03,v1,v2);
    quad(aw,au,bu,bw,.7,.3,v1,v2);
  });
  const shape = new THREE.BufferGeometry();
  shape.setAttribute('position',new THREE.Float32BufferAttribute(at,3));
  shape.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  shape.computeVertexNormals();
  const strip = new Mesh(shape,skin('road',{road:true, mode:GROW}));
  strip.castShadow = strip.receiveShadow = true;
  strip.frustumCulled = false;
  return strip;
}

// Coins and stars: they spin, pop when taken, and can be switched on by a prompt.
export function pickups(stage, geometry, places) {
  const many = new THREE.InstancedMesh(geometry,gold(),places.length);
  many.castShadow = true;
  many.frustumCulled = false;
  stage.world.add(many);
  const matrix = new THREE.Matrix4(), spin = new THREE.Quaternion(), size = new Vector3(), spot = new Vector3();
  const items = places.map(place => ({size:1, on:true, taken:false, shown:0, ...place}));
  let outfits = [], worn = '';
  return {
    items,
    // Stars can be anything: bananas, pizza, lost socks.
    wear(names, size = 2) {
      if (worn === names.join()) return;
      worn = names.join();
      for (const {drop} of outfits) drop();
      outfits = names.map(noun => ({...cutouts(noun,places.length), size}));
      for (const {many:sheet} of outfits) stage.world.add(sheet);
      many.visible = !names.length;
      for (const item of items) item.shown = 0;
    },
    reset() { for (const item of items) item.taken = false; },
    update(dt, time) {
      items.forEach((item, i) => {
        item.shown = lerp(item.shown,item.on && !item.taken ? 1 : 0,ease(item.taken ? 22 : 9,dt));
        spot.copy(item.at);
        spot.y += Math.sin(time*2.6+i*.7)*.14+(item.taken ? (1-item.shown)*2.4 : 0);
        matrix.compose(spot,spin.setFromAxisAngle(UP,time*2.6+i*.35),size.setScalar(Math.max(.0001,item.size*item.shown*stage.reached(item.at))));
        many.setMatrixAt(i,matrix);
        outfits.forEach((outfit, k) => {
          const big = i%outfits.length === k ? outfit.size*item.size*item.shown*stage.reached(item.at) : 0;
          outfit.put(i,size.copy(spot).setY(spot.y-big*outfit.middle),big,time*2.2+i*.35);
        });
      });
      many.instanceMatrix.needsUpdate = true;
      for (const outfit of outfits) outfit.done();
    },
  };
}
