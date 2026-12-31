// Tools for making small low-poly models out of simple shapes, painted per corner so each is one mesh.
import * as THREE from '../vendor/three.module.min.js';

const G = THREE;
let parts = [], variant = 0, choices = 1;
// A different colour for each of the few versions of a model, so a crowd isn't all the same.
export const pick = (...options) => { choices = Math.max(choices,options.length); return options[variant%options.length]; };

export function put(geometry, colour, [x = 0, y = 0, z = 0] = [], {s, r} = {}) {
  if (s) geometry.scale(...s);
  if (r) geometry.rotateX(r[0] ?? 0).rotateY(r[1] ?? 0).rotateZ(r[2] ?? 0);
  parts.push([geometry.translate(x,y,z),colour]);
}
export const box = (c, size, at, r) => put(new G.BoxGeometry(...size),c,at,{r});
// Bigger balls get more sides; an eye or a sprinkle needs very few.
export const ball = (c, r, at, s, turn) => {
  const big = r*Math.max(...(s ?? [1]));
  put(new G.IcosahedronGeometry(r,big > .25 ? 2 : big > .05 ? 1 : 0),c,at,{s, r:turn});
};
// For the few places that need more sides than that.
export const round = (c, r, at, sides, s) => put(new G.IcosahedronGeometry(r,sides),c,at,{s});
export const gem = (c, r, at, s, turn) => put(new G.OctahedronGeometry(r),c,at,{s, r:turn});
export const tube = (c, top, bottom, h, at, r, sides = 12) => put(new G.CylinderGeometry(top,bottom,h,sides),c,at,{r});
export const cone = (c, r, h, at, turn, sides = 9) => put(new G.ConeGeometry(r,h,sides),c,at,{r:turn});
export const hoop = (c, r, thick, at, turn, arc = Math.PI*2, s) => put(new G.TorusGeometry(r,thick,7,Math.max(6,Math.round(22*arc/6.28)),arc),c,at,{r:turn, s});
export const pill = (c, r, long, at, turn) => put(new G.CapsuleGeometry(r,long,4,9),c,at,{r:turn});
export const spun = (c, profile, at, r, sides = 14) => put(new G.LatheGeometry(profile.map(point => new G.Vector2(...point)),sides),c,at,{r});
export const dome = (c, r, at, s, turn, part = Math.PI/2) => put(new G.SphereGeometry(r,14,7,0,Math.PI*2,0,part),c,at,{s, r:turn});
// One slice of a dome, for an umbrella.
export const slice = (c, r, at, s, i, of) => put(new G.SphereGeometry(r,3,6,i*Math.PI*2/of,Math.PI*2/of,0,Math.PI/2),c,at,{s});
export function slab(c, points, depth, at, r, bevel = 0) {
  const shape = points instanceof G.Shape ? points : new G.Shape(points.map(point => new G.Vector2(...point)));
  put(new G.ExtrudeGeometry(shape,{depth, bevelEnabled:bevel > 0, bevelThickness:bevel, bevelSize:bevel, bevelSegments:1, curveSegments:8}).translate(0,0,-depth/2),c,at,{r});
}
// A rod from one place to another: legs, necks, branches.
const up = new G.Vector3(0,1,0);
export function bone(c, from, to, r1 = .08, r2 = r1, sides = 9) {
  const a = new G.Vector3(...from), b = new G.Vector3(...to), way = b.clone().sub(a), long = way.length();
  const rod = new G.CylinderGeometry(r2,r1,long,sides).applyQuaternion(new G.Quaternion().setFromUnitVectors(up,way.normalize()));
  put(rod,c,a.add(b).multiplyScalar(.5).toArray());
}
// A bendy tube through some points, thinning towards the end.
export function bend(c, points, r1, r2 = r1, steps = 14) {
  const curve = new G.CatmullRomCurve3(points.map(point => new G.Vector3(...point)));
  const pipe = new G.TubeGeometry(curve,steps,1,8), at = pipe.attributes.position, middle = new G.Vector3(), point = new G.Vector3();
  for (let i=0; i<=steps; i++) for (let j=0; j<=8; j++) {
    const n = i*9+j;
    curve.getPointAt(i/steps,middle);
    point.fromBufferAttribute(at,n).sub(middle).multiplyScalar(r1+(r2-r1)*i/steps).add(middle);
    at.setXYZ(n,...point);
  }
  put(pipe,c);
  ball(c,r1,points[0]);
  ball(c,Math.max(r2,.01),points.at(-1));
}
export const pair = make => { make(-1); make(1); };
export const around = (count, make, start = 0) => { for (let i=0; i<count; i++) make(start+i*Math.PI*2/count,i); };
export const eyes = (x, y, z, r = .06, white = false) => pair(side => {
  if (white) round('#ffffff',r*1.75,[side*x,y,z],2);
  round('#241f22',r,[side*x*1.02,y,z+(white ? r*1.1 : 0)],2);
  round('#ffffff',r*.36,[side*x*1.02+r*.35,y+r*.4,z+r*(white ? 1.9 : .85)],1);
});
export const heart = r => {
  const shape = new G.Shape();
  shape.moveTo(0,-r);
  shape.bezierCurveTo(-r*1.7,r*.1,-r*.95,r*1.25,0,r*.42);
  shape.bezierCurveTo(r*.95,r*1.25,r*1.7,r*.1,0,-r);
  return shape;
};
export const starShape = (r, inner = .5, points = 5) => Array.from({length:points*2}, (_, i) => { const a = i*Math.PI/points, k = i%2 ? r*inner : r; return [Math.sin(a)*k,Math.cos(a)*k]; });
export const circle = (r, count = 16) => Array.from({length:count}, (_, i) => [Math.cos(i*6.2832/count)*r,Math.sin(i*6.2832/count)*r]);

const colour = new G.Color();
// Joins the pieces, stands them on the ground and makes them one unit big.
export function sculpt(make, version = 0) {
  parts = [];
  choices = 1;
  variant = version;
  make();
  const pieces = parts.map(([shape, paint]) => [shape.index ? shape.toNonIndexed() : shape,paint]);
  const count = pieces.reduce((sum, [shape]) => sum+shape.attributes.position.count,0);
  const at = new Float32Array(count*3), paints = new Float32Array(count*3);
  let n = 0;
  for (const [shape, paint] of pieces) {
    at.set(shape.attributes.position.array,n*3);
    colour.set(paint);
    for (let i=0; i<shape.attributes.position.count; i++) paints.set([colour.r,colour.g,colour.b],(n+i)*3);
    n += shape.attributes.position.count;
    shape.dispose();
  }
  parts = [];
  const joined = new G.BufferGeometry();
  joined.setAttribute('position',new G.BufferAttribute(at,3));
  joined.setAttribute('color',new G.BufferAttribute(paints,3));
  joined.computeBoundingBox();
  const {min, max} = joined.boundingBox;
  const size = 1/Math.max(max.y-min.y,(max.x-min.x)/1.3,(max.z-min.z)/1.4);
  joined.translate(-(min.x+max.x)/2,-min.y,-(min.z+max.z)/2).scale(size,size,size);
  joined.computeVertexNormals();
  joined.computeBoundingBox();
  joined.computeBoundingSphere();
  // Where the model's own middle ended up, which is where a rider sits.
  joined.userData = {choices, seat:-(min.z+max.z)/2*size};
  return joined;
}
