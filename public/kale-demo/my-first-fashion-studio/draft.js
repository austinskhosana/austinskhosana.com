// Drafts the jacket's flat pattern pieces, in centimetres, from chest, arm and body measurements.
// x runs from the centre of the body to the side; y runs down from the neck end of the shoulder.
const at = (x, y) => ({x, y});
const slope = 17 * Math.PI/180;
const down = {x:-Math.sin(slope), y:Math.cos(slope)}; // Square to the shoulder seam.

export function measure(points) {
  let total = 0;
  for (let i=1; i<points.length; i++) total += Math.hypot(points[i].x-points[i-1].x, points[i].y-points[i-1].y);
  return total;
}
function curve(a, b, c, d, n = 40) {
  return Array.from({length:n+1}, (_,i) => {
    const t = i/n, u = 1-t;
    const mix = k => u*u*u*a[k] + 3*u*u*t*b[k] + 3*u*t*t*c[k] + t*t*t*d[k];
    return at(mix('x'),mix('y'));
  });
}
// The point a given distance along a seam, with the direction pointing out of the piece.
function along(points, distance) {
  for (let i=1; i<points.length; i++) {
    const a = points[i-1], b = points[i];
    const step = Math.hypot(b.x-a.x,b.y-a.y);
    if (distance <= step || i === points.length-1) {
      const t = Math.min(1,distance/step);
      return {x:a.x+(b.x-a.x)*t, y:a.y+(b.y-a.y)*t, out:at((b.y-a.y)/step,-(b.x-a.x)/step)};
    }
    distance -= step;
  }
}
function solve(low, high, target, length) {
  for (let i=0; i<60; i++) {
    const middle = (low+high)/2;
    if (length(middle) < target) low = middle;
    else high = middle;
  }
  return (low+high)/2;
}
const flip = points => points.map(p => at(-p.x,p.y)).reverse();

const EASE = 16;       // Room to move and to wear a jumper underneath.
const STAND = 2;       // Front edge past the centre line.
const FACING = 6;      // Folded inside the front edge, including 1 cm to turn under.
const CUFF = 5;
const HEM = 3.5;
const CAP_EASE = .8;   // The sleeve top is this much longer than the armhole.

export function draft({chest, arm, body}) {
  const width = (chest+EASE)/4;
  const neck = .3*chest + 10.2;
  const neckWidth = neck/5 + .7;
  const frontDrop = neck/5 + 1.5;
  const backDrop = 1.8;
  const underarm = backDrop + .2*chest + 6.4;
  const shoulder = .17*chest + .5;
  const length = body + 2;
  const hemWidth = width + 1.5;

  const high = at(neckWidth,0);
  const tip = at(neckWidth + shoulder*Math.cos(slope), shoulder*Math.sin(slope));
  const side = at(width,underarm);
  const hemSide = at(hemWidth,length-.6);
  const drop = underarm-tip.y;
  const reach = width-tip.x;
  const armhole = (depth, scoop) => curve(tip,
    at(tip.x+down.x*drop*depth-scoop, tip.y+down.y*drop*depth),
    at(width-.75*reach-1.5-scoop, underarm), side);
  const hemLine = curve(hemSide, at(hemWidth*.67,length), at(hemWidth*.33,length), at(0,length));

  /* Back, half of it, cut on the fold. */
  const backNeck = curve(at(0,backDrop), at(neckWidth*.45,backDrop), at(high.x-1.1,1.2), high);
  const backArmhole = armhole(.5,0);
  const back = {
    id:'back', name:'Back', cut:'Cut 1 on the fold', colour:'yellow',
    edges: [
      {points:backNeck, seam:1}, {points:[high,tip], seam:1}, {points:backArmhole, seam:1},
      {points:[side,hemSide], seam:1}, {points:hemLine, seam:HEM},
      {points:[at(0,length),at(0,backDrop)], seam:0},
    ],
    folds:[{line:[at(0,backDrop),at(0,length)], text:'Place on the fold of the fabric'}],
    grain:[at(width*.5,underarm+3), at(width*.5,length-3)],
    label:at(width*.5,underarm-7),
  };

  /* Front, with the facing cut in one piece and folded in at the front edge. */
  const frontNeck = curve(at(0,frontDrop), at(neckWidth*.6,frontDrop),
    at(high.x+down.x*frontDrop*.5,down.y*frontDrop*.5), high);
  const frontArmhole = armhole(.55,1);
  const mirrored = FACING-STAND; // How far the folded facing reaches past the centre front.
  const j = frontNeck.findIndex(p => p.x >= mirrored);
  const [p, q] = [frontNeck[j-1],frontNeck[j]];
  const facingTop = at(mirrored, p.y + (q.y-p.y)*(mirrored-p.x)/(q.x-p.x));
  const foldOver = point => at(-2*STAND-point.x,point.y);
  const facingNeck = [...frontNeck.slice(0,j),facingTop].map(foldOver).reverse();
  const edge = -STAND-FACING;

  const pocketTop = underarm+1.5;
  const pocketWidth = width-5.5;
  const pocketHeight = Math.min(pocketWidth*1.08, length-4-pocketTop);
  const pocketAt = 4;
  const firstButton = frontDrop+1.8;
  const buttonGap = (length-6.5-firstButton)/3;
  const buttons = [0,1,2,3].map(i => at(0,firstButton+i*buttonGap));

  const front = {
    id:'front', name:'Front', cut:'Cut 2, one flipped over', colour:'yellow',
    edges: [
      {points:[...facingNeck,at(-STAND,frontDrop),...frontNeck], seam:1},
      {points:[high,tip], seam:1}, {points:frontArmhole, seam:1}, {points:[side,hemSide], seam:1},
      {points:[...hemLine,at(edge,length)], seam:HEM},
      {points:[at(edge,length),at(edge,facingTop.y)], seam:0},
    ],
    folds:[{line:[at(-STAND,frontDrop),at(-STAND,length)], text:'Fold the facing in here'}],
    guides:[{line:[at(0,frontDrop),at(0,length)], text:'Center front'}],
    corners:[at(pocketAt,pocketTop),at(pocketAt+pocketWidth,pocketTop)],
    buttons,
    notes:[{at:at(pocketAt+pocketWidth/2,pocketTop-.5), text:'Pocket top, left front only'}],
    grain:[at(width*.8,underarm+3), at(width*.8,length-3)],
    label:at(width*.44,underarm-8),
  };

  /* Sleeve, solved so its top always fits the two armholes. Front is on the left. */
  const frontHole = measure(frontArmhole), backHole = measure(backArmhole);
  const capHeight = .25*(frontHole+backHole);
  const cap = b => [
    ...curve(at(-b,capHeight), at(-.54*b,capHeight), at(-.45*b,0), at(0,0)),
    ...curve(at(0,0), at(.5*b,0), at(.62*b,capHeight), at(b,capHeight)).slice(1),
  ];
  const bicep = solve(5,40,frontHole+backHole+CAP_EASE, b => measure(cap(b)));
  const capLine = cap(bicep);
  const wrist = .72*bicep;
  const sleeveLength = arm;
  const taper = (bicep-wrist)/(sleeveLength-capHeight);
  const wide = y => bicep-taper*(y-capHeight);
  const fold1 = sleeveLength, fold2 = fold1+CUFF, end = fold2+CUFF+2;
  // Past the wrist the outline mirrors itself, so the folded cuff lies flat on the sleeve.
  const outline = [
    at(bicep,capHeight), at(wrist,fold1), at(wide(fold1-CUFF),fold2), at(wrist,fold2+CUFF), at(wide(fold1-2),end),
  ];
  const sleeve = {
    id:'sleeve', name:'Sleeve', cut:'Cut 1 pink this way up, 1 teal flipped over', colour:'pink',
    edges:[
      {points:capLine, seam:1}, {points:outline, seam:1},
      {points:[outline.at(-1),at(-outline.at(-1).x,end)], seam:0}, {points:flip(outline), seam:1},
    ],
    folds:[
      {line:[at(-wrist,fold1),at(wrist,fold1)], text:'Fold 1: turn the cuff up here'},
      {line:[at(-outline[2].x,fold2),at(outline[2].x,fold2)], text:'Fold 2: fold to the inside here'},
    ],
    notes:[{at:at(-bicep*.62,capHeight+1), text:'Front'}, {at:at(bicep*.62,capHeight+1), text:'Back'}],
    grain:[at(0,capHeight+3), at(0,fold1-3)],
    label:at(0,capHeight*.55),
  };

  /* Collar, solved so its neck edge always fits the neckline. */
  const halfNeck = measure(backNeck)+measure(frontNeck);
  const collarWidth = .055*chest + 3.4;
  const collarNeck = x => curve(at(0,0), at(x*.4,0), at(x*.75,-.4), at(x,-1.2));
  const collarEnd = solve(5,40,halfNeck, x => measure(collarNeck(x)));
  const rightNeck = collarNeck(collarEnd);
  const point = at(collarEnd+1.4,-collarWidth-1.4);
  const outer = curve(at(0,-collarWidth), at(collarEnd*.5,-collarWidth), at(collarEnd*.8,-collarWidth-.6), point);
  const neckEdge = [...rightNeck.slice().reverse(), ...rightNeck.slice(1).map(p => at(-p.x,p.y))];
  const collar = {
    id:'collar', name:'Collar', cut:'Cut 2', colour:'yellow',
    edges:[
      {points:[...flip(outer),...outer.slice(1)], seam:1}, {points:[point,rightNeck.at(-1)], seam:1},
      {points:neckEdge, seam:1}, {points:[at(-collarEnd,-1.2),at(-point.x,point.y)], seam:1},
    ],
    grain:[at(-7,-1.8), at(7,-1.8)],
    label:at(0,-collarWidth*.62),
  };

  const r = 2.5, w = pocketWidth, h = pocketHeight;
  const pocket = {
    id:'pocket', name:'Pocket', cut:'Cut 1', colour:'purple',
    edges:[
      {points:[at(0,0),at(w,0)], seam:3},
      {points:[at(w,0), ...curve(at(w,h-r),at(w,h-r*.45),at(w-r*.45,h),at(w-r,h),12),
        ...curve(at(r,h),at(r*.45,h),at(0,h-r*.45),at(0,h-r),12), at(0,0)], seam:1},
    ],
    grain:[at(w*.5,h*.5), at(w*.5,h-1.5)],
    label:at(w*.5,h*.22),
  };

  const radius = pocketWidth*.27;
  const starPoints = Array.from({length:11}, (_,i) => {
    const size = i%2 ? radius*.45 : radius;
    return at(size*Math.sin(i*Math.PI/5),-size*Math.cos(i*Math.PI/5));
  });
  const star = {id:'star', name:'Star', cut:'Cut 1 in felt', colour:'lemon', edges:[{points:starPoints, seam:0}], label:at(0,.1)};

  /* Notches sit at matching distances, so the pieces line up when they are sewn. */
  const notch = (points, distance) => along(points,distance);
  const capLength = measure(capLine);
  front.notches = [notch(frontArmhole,frontHole-7), {...at(0,frontDrop), out:at(0,-1)}];
  back.notches = [notch(backArmhole,backHole-7), notch(backArmhole,backHole-8)];
  sleeve.notches = [notch(capLine,7), notch(capLine,frontHole+CAP_EASE/2), notch(capLine,capLength-7), notch(capLine,capLength-8)];
  collar.notches = [{...at(0,0), out:at(0,1)}];

  return {
    pieces:[front,back,sleeve,collar,pocket,star],
    finished:{around:4*width, chest:2*width, body:length, sleeve:sleeveLength, shoulders:2*tip.x, hem:2*hemWidth,
      pocket:[pocketWidth,pocketHeight], buttonGap},
    checks:{
      sleeveEase:capLength-frontHole-backHole,
      collarGap:measure(neckEdge)-2*halfNeck,
      underarm:length-underarm, sleeveSeam:sleeveLength-capHeight, bicep:2*bicep, armhole:frontHole+backHole, capHeight,
      wrist:2*wrist, neck:2*halfNeck,
    },
  };
}

/* The line to cut on: every edge moved out by its own seam allowance. */
export function cutLine({edges}) {
  const cross = (a, b, c, d) => {
    const x1 = b.x-a.x, y1 = b.y-a.y, x2 = d.x-c.x, y2 = d.y-c.y;
    const area = x1*y2-y1*x2;
    if (Math.abs(area) < 1e-6*Math.hypot(x1,y1)*Math.hypot(x2,y2)) return at((b.x+c.x)/2,(b.y+c.y)/2);
    const t = ((c.x-a.x)*y2-(c.y-a.y)*x2)/area;
    return at(a.x+x1*t,a.y+y1*t);
  };
  const sides = edges.flatMap(({points, seam}) => points.slice(1).flatMap((b,i) => {
    const a = points[i];
    const step = Math.hypot(b.x-a.x,b.y-a.y);
    if (step < 1e-6) return [];
    const ox = (b.y-a.y)/step*seam, oy = -(b.x-a.x)/step*seam;
    return [[at(a.x+ox,a.y+oy),at(b.x+ox,b.y+oy)]];
  }));
  const corners = sides.map((side,i) => cross(...sides.at(i-1),...side));
  return [...corners,corners[0]];
}
export const seamLine = ({edges}) => edges.flatMap(({points}) => points);
export function bounds(points) {
  const xs = points.map(p => p.x), ys = points.map(p => p.y);
  const x = Math.min(...xs), y = Math.min(...ys);
  return {x, y, width:Math.max(...xs)-x, height:Math.max(...ys)-y};
}
