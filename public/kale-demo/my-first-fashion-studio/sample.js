// Shared coordinates for the drawing guide, coloured-pencil sample and flat lay.
export const width = 1536, height = 1024;
const left = 'M396 201 Q347 239 272 338 Q187 452 123 560 Q64 657 51 717 L43 718 L7 794 L205 921 L260 847 L255 840 L338 733 L450 423 L475 252 Z';
const right = 'M1109 201 Q1160 240 1231 338 Q1310 437 1386 563 Q1457 671 1478 717 L1485 716 L1528 794 L1311 928 L1261 854 L1267 847 L1172 727 L1057 405 L1032 238 Z';
const body = 'M396 201 Q422 180 539 118 L618 14 Q759 30 891 16 L974 124 Q1093 181 1109 201 C1056 258 1048 396 1105 463 Q1137 499 1146 562 Q1196 832 1192 970 Q758 980 318 970 Q315 809 368 536 Q372 507 401 466 C470 372 441 244 396 201 Z';
const neck = 'M618 14 Q758 30 891 16 Q862 169 771 216 L734 216 Q656 152 618 14Z';
const collar1 = 'M618 14 Q573 64 538 107 Q559 185 610 304 L737 210 Q649 118 618 14Z';
const collar2 = 'M891 16 L974 109 Q953 189 901 303 L771 213 Q853 127 891 16Z';
const cuff1 = 'M46 717 L260 847 L205 921 L7 794 Z';
const cuff2 = 'M1261 854 L1485 716 L1528 794 L1311 928 Z';
const placket = 'M704 224 L793 215 L789 974 L695 974 Z';
const hem = 'M318 919 Q741 927 1192 919 L1192 970 Q758 980 318 970Z';
const pocket = 'M807 522 L1130 519 L1140 789 Q1141 874 1054 875 L896 876 Q804 875 806 787 Z';
const star = 'M971 602 L997 656 L1056 665 L1013 707 L1025 762 L971 736 L917 762 L927 704 L885 665 L944 656 Z';
const buttons = [[750,267],[746,446],[744,625],[744,812]];
const panels = [left, right, body, neck, collar1, collar2, cuff1, cuff2, placket, hem];
const seams = ['M552 122 L403 204','M960 127 L1105 206','M646 83 Q750 101 863 85',
  'M239 829 L335 700','M1180 699 L1289 832','M806 563 L1130 560'];
const pencil = '#46322c';

// The same pieces, shared with the tech pack's line drawing.
export const pattern = {
  left, right, body, neck, collar1, collar2, cuff1, cuff2, placket, hem, pocket, star,
  buttons: buttons.map(([x,y]) => 'M'+(x-29)+' '+y+'a29 29 0 1 0 58 0a29 29 0 1 0 -58 0Z').join(''),
};
export const buttonSpots = buttons;
export const stitches = {
  body: seams.slice(0,2).join(''),
  neck: seams[2],
  cuff2: seams.slice(3,5).join(''),
  hem: 'M332 936 Q774 945 1179 935',
  pocket: seams[5] + 'M826 528 L825 792 Q825 856 900 856 L1040 856 Q1124 856 1120 786 L1114 526',
};

export function jacket(sample) {
  const paper = document.createElement('canvas');
  paper.width = width;
  paper.height = height;
  const ctx = paper.getContext('2d');
  ctx.lineJoin = ctx.lineCap = 'round';
  // Repeatable small pencil variations preserve the pattern when undoing or resizing.
  let seed = 946;
  const rand = () => (seed = (Math.imul(seed,1664525) + 1013904223) >>> 0) / 4294967296;
  const jitter = n => (rand() - .5) * n;
  function line(d, colour = pencil, weight = 7, rough = 6) {
    ctx.strokeStyle = colour;
    ctx.lineWidth = weight;
    if (!sample) {
      ctx.strokeStyle = '#cec7c0';
      ctx.lineWidth = 6;
      ctx.stroke(new Path2D(d));
      return;
    }
    const path = document.createElementNS('http://www.w3.org/2000/svg','path');
    path.setAttribute('d',d);
    const length = path.getTotalLength();
    const n = Math.ceil(length/13);
    ctx.beginPath();
    for (let i=0; i<=n; i++) {
      const p = path.getPointAtLength(i*length/n);
      ctx.lineTo(p.x+jitter(rough),p.y+jitter(rough));
    }
    ctx.stroke();
  }
  // Overlapping wax pencil strokes, with a separate hatch direction on each panel.
  function colourIn(d, colour, angle) {
    ctx.save();
    const path = new Path2D(d);
    ctx.clip(path);
    ctx.globalAlpha = .68;
    ctx.fillStyle = colour;
    ctx.fill(path);
    ctx.translate(width/2,height/2);
    ctx.rotate(angle);
    for (let y=-935; y<935; y+=5) {
      ctx.strokeStyle = rand() < .09 ? '#fffdf1' : colour;
      ctx.globalAlpha = .16 + rand()*.55;
      ctx.lineWidth = 3 + 12*rand();
      ctx.beginPath();
      ctx.moveTo(-950,y+jitter(9));
      for(let x=-900; x<=990; x+=90) ctx.lineTo(x, y+jitter(12));
      ctx.stroke();
    }
    ctx.restore();
  }
  function patch(d,c,a) {
    if(sample) colourIn(d,c,a);
    else {
      // Cover the hidden construction lines where the pattern pieces overlap.
      ctx.fillStyle = '#fff';
      ctx.fill(new Path2D(d));
    }
    line(d);
    if(sample) line(d,'#42281d88',3,14);
  }
  const colours = ['#00aaa8','#ff536e','#ffbc09','#ed920c','#ffcb20','#ffcb20','#009b9f','#f94367','#ffb315','#ffb311'];
  const angles = [-1.06,.93,-.81,.77,1.09,-1.13,.57,-.54,-1.5,.04];
  panels.forEach((p,i)=>patch(p,colours[i],angles[i]));
  seams.slice(0,5).forEach(s=>line(s,'#53321cb0',4,4));
  if(sample){
    patch(pocket,'#7637a8',-.88);
    line(seams[5],pencil,6);
    ctx.setLineDash([14,13]);
    line('M826 528 L825 792 Q825 856 900 856 L1040 856 Q1124 856 1120 786 L1114 526 M815 542 L1125 539','#f7d8fd',5,3);
    line('M332 936 Q774 945 1179 935','#a35929',4,5);
    ctx.setLineDash([]);
    patch(star,'#ffdf4f',1.17);
  }
  for (const [x,y] of buttons) {
    patch('M'+(x-29)+' '+y+'a29 29 0 1 0 58 0a29 29 0 1 0 -58 0Z','#fa4a1c',.78);
    if(sample) {
      line('M'+(x-8)+' '+(y-7)+'l15 14 M'+(x+8)+' '+(y-7)+'l-15 14',pencil,5,1);
    }
  }
  if (sample) {
    // Break up the wax on the paper grain. Only the drawn sample is processed.
    const pixels = ctx.getImageData(0,0,width,height);
    const data = pixels.data;
    for (let i=3;i<data.length;i+=4) {
      if (data[i]) data[i]*=rand()<.07 ? rand()*.55 : .86 + .24*rand();
    }
    ctx.putImageData(pixels,0,0);
  }
  return paper;
}
