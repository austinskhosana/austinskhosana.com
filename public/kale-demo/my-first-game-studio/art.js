// The starter hero, drawn by code in crayon.
function random(seed) {
  return () => (seed = (Math.imul(seed,1664525) + 1013904223) >>> 0) / 4294967296;
}
function paper(size) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  return [canvas,canvas.getContext('2d')];
}
const oval = (x, y, rx, ry = rx) =>
  'M' + (x-rx) + ' ' + y + 'a' + rx + ' ' + ry + ' 0 1 0 ' + 2*rx + ' 0a' + rx + ' ' + ry + ' 0 1 0 ' + -2*rx + ' 0Z';

/* ---------- The starter hero: a crayon kale leaf with a cape ---------- */

const PAD = 900;

function leaf() {
  const steps = 180;
  return Array.from({length:steps+1}, (_,i) => {
    const angle = i/steps*Math.PI*2;
    const frill = 1 + .075*Math.sin(angle*15) + .03*Math.sin(angle*7+1);
    return (i ? 'L' : 'M') + (450+235*frill*Math.cos(angle)).toFixed(1) + ' ' + (330+262*frill*Math.sin(angle)).toFixed(1);
  }).join('') + 'Z';
}

export function starterHero() {
  const [canvas, ctx] = paper(PAD);
  const rand = random(21);
  const jitter = n => (rand()-.5)*n;
  const ink = '#33402b';
  ctx.lineJoin = ctx.lineCap = 'round';

  function outline(d, colour = ink, weight = 11) {
    const path = document.createElementNS('http://www.w3.org/2000/svg','path');
    path.setAttribute('d',d);
    const length = path.getTotalLength();
    const n = Math.ceil(length/11);
    ctx.beginPath();
    for (let i=0; i<=n; i++) {
      const p = path.getPointAtLength(i*length/n);
      ctx.lineTo(p.x+jitter(6),p.y+jitter(6));
    }
    ctx.strokeStyle = colour;
    ctx.lineWidth = weight;
    ctx.stroke();
  }
  function crayon(d, colour, angle) {
    const path = new Path2D(d);
    ctx.save();
    ctx.clip(path);
    ctx.fillStyle = colour;
    ctx.globalAlpha = .82;
    ctx.fill(path);
    ctx.translate(450,450);
    ctx.rotate(angle);
    for (let y=-660; y<660; y+=7) {
      ctx.strokeStyle = rand() < .1 ? '#fffdf1' : colour;
      ctx.globalAlpha = .2+rand()*.5;
      ctx.lineWidth = 4+11*rand();
      ctx.beginPath();
      ctx.moveTo(-680,y+jitter(9));
      for (let x=-600; x<=700; x+=100) ctx.lineTo(x,y+jitter(12));
      ctx.stroke();
    }
    ctx.restore();
    outline(d);
  }
  crayon('M320 480 Q190 620 150 800 Q300 742 450 806 Q600 742 750 800 Q710 620 580 480Z','#e2382f',.9);
  outline('M385 560 L372 770','#5d8a35',40);
  outline('M515 560 L528 770','#5d8a35',40);
  crayon('M392 752 Q398 850 290 846 Q276 800 344 762Z','#ffbe37',.3);
  crayon('M508 752 Q502 850 610 846 Q624 800 556 762Z','#ffbe37',-.3);
  outline('M232 420 Q150 440 118 360','#5d8a35',34);
  outline('M668 420 Q750 440 782 360','#5d8a35',34);
  crayon(leaf(),'#5fae3e',-.75);
  for (const d of ['M450 130 L450 236','M450 176 L352 120','M450 176 L548 120','M330 226 L262 196','M570 226 L638 196','M308 470 L252 500','M592 470 L648 500']) {
    outline(d,'#cfe8a4',9);
  }
  crayon(oval(366,330,56,64),'#fffdf5',0);
  crayon(oval(534,330,56,64),'#fffdf5',0);
  ctx.globalAlpha = 1;
  for (const x of [380,520]) {
    ctx.fillStyle = '#26221c';
    ctx.fill(new Path2D(oval(x,342,27,34)));
    ctx.fillStyle = '#fff';
    ctx.fill(new Path2D(oval(x+9,328,10)));
  }
  crayon(oval(300,424,32,22),'#f58aa0',.4);
  crayon(oval(600,424,32,22),'#f58aa0',.4);
  outline('M378 432 Q450 520 522 432',ink,13);
  return canvas;
}
