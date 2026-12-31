// Lays the drafted jacket out as a printable booklet: measurements, cutting list, sewing steps and full-size pieces.
import { Pdf, PAGE } from './pdf.js';
import { draft, cutLine, seamLine, bounds } from './draft.js';
import { pattern, stitches, buttonSpots } from './sample.js';

const accent = '#a83c26', grey = '#8a817a';
const left = 1.8, wide = PAGE.width-3.6;
// Fits inside the printable area of both A4 and US Letter paper.
const tile = {width:19, height:25.9, x:1, y:1.9};
const cm = value => (Math.round(value*2)/2) + ' cm';
const upTo = (value, step) => Math.ceil(value/step)*step;

// How much fabric the pieces need, with a little spare for shrinking and straightening.
export function shopping(plan) {
  const size = Object.fromEntries(plan.pieces.map(piece => [piece.id,bounds(cutLine(piece))]));
  const area = id => ({across:upTo(size[id].width+2,5), down:upTo(size[id].height*1.05+2,5)});
  return {
    yellow:upTo((Math.max(size.front.height,size.back.height)+size.collar.height)*1.05+4,10),
    sleeve:area('sleeve'), pocket:area('pocket'), star:area('star'),
    interfacing:{across:upTo(size.collar.width+2,5), down:upTo(size.front.height+size.collar.height+2,5)},
    folded:size.back.width+size.front.width,
  };
}

function flatDrawing(pdf, x, y, scale, isBack) {
  const map = (px, py) => ({x:x+px*scale, y:y+py*scale});
  const shapes = isBack
    ? ['left','right','body','cuff1','cuff2','hem'] : ['left','right','body','neck','collar1','collar2','cuff1','cuff2','placket','hem','pocket','star'];
  for (const id of shapes) {
    pdf.svg(pattern[id],map,{fill:'#ffffff', weight:.8});
    if (stitches[id] && !(isBack && id === 'neck')) pdf.svg(stitches[id],map,{weight:.4, dash:[.07,.06]});
  }
  if (isBack) pdf.svg('M618 14 Q573 64 538 107 Q757 205 974 109 Q930 60 891 16 Q758 30 618 14 Z',map,{fill:'#ffffff', weight:.8});
  else for (const [bx,by] of buttonSpots) {
    const p = map(bx,by);
    pdf.circle(p.x,p.y,24*scale,{fill:'#ffffff', weight:.8});
  }
  return map;
}

function frontPage(pdf, fit, plan) {
  const {finished:f} = plan;
  pdf.page();
  pdf.text('Jacket tech pack and sewing pattern',left,2.6,{size:22, bold:true});
  pdf.text('Size ' + fit.size.label + ', drafted for chest ' + fit.chest + ' cm, arm ' + fit.arm + ' cm, body ' + fit.body + ' cm',left,3.5,{size:12, color:'#5d5854'});

  let y = 4.5;
  pdf.line([{x:left,y},{x:left+wide,y},{x:left+wide,y:y+2.5},{x:left,y:y+2.5},{x:left,y}],{color:accent, weight:1.2});
  pdf.text('Sew a test version in cheap fabric first',left+.5,y+.75,{size:12, bold:true, color:accent});
  pdf.paragraph('This pattern was drafted by computer from the measurements above. Nobody has sewn or fitted it yet. An old sheet is fine for the test. Try it on, mark any changes on the paper pieces, then cut the real fabric.',
    left+.5,y+1.3,wide-1,{size:10});

  const scale = .0052, top = 8.9;
  const map = flatDrawing(pdf,left+.4,top,scale,false);
  flatDrawing(pdf,left+9.6,top+.35,scale*.82,true);
  pdf.text('Front',left+4.3,top+6.6,{size:10, bold:true, align:'center'});
  pdf.text('Back',left+12.9,top+6.6,{size:10, bold:true, align:'center'});
  const marks = {A:['M374 500 L1138 500',476,500], B:['M590 20 L590 970',590,740], C:['M1146 172 Q1290 325 1424 530 Q1500 650 1572 778',1392,480],
    D:['M396 -50 L1109 -50',752,-50], E:['M318 1040 L1192 1040',755,1040]};
  for (const [letter,[d,mx,my]] of Object.entries(marks)) {
    pdf.svg(d,map,{color:accent, weight:1});
    const p = map(mx,my);
    pdf.circle(p.x,p.y,.24,{color:accent, fill:accent});
    pdf.text(letter,p.x,p.y+.12,{size:9, bold:true, color:'#ffffff', align:'center'});
  }

  y = 17.1;
  pdf.text('Finished measurements',left,y,{size:14, bold:true});
  pdf.text('Laid flat. Half a centimetre either way is fine.',left+wide,y,{size:10, color:'#5d5854', align:'right'});
  y += .75;
  const rows = [['A','Chest, underarm to underarm',f.chest],['B','Length, neck end of shoulder to hem',f.body],
    ['C','Sleeve, shoulder seam to folded cuff',f.sleeve],['D','Shoulder to shoulder',f.shoulders],['E','Hem, side to side',f.hem],
    ['','Around the neck seam',plan.checks.neck],['','Upper sleeve, laid flat',plan.checks.bicep/2],['','Cuff, laid flat',plan.checks.wrist/2],
    ['','Pocket, wide and tall',f.pocket],['','Space between buttons',f.buttonGap]];
  for (const [letter,name,value] of rows) {
    pdf.line([{x:left,y:y-.5},{x:left+wide,y:y-.5}],{color:'#d8d2cc', weight:.5});
    pdf.text(letter,left+.1,y,{size:11, bold:true, color:accent});
    pdf.text(name,left+1,y,{size:11});
    pdf.text([value].flat().map(cm).join(' × '),left+wide,y,{size:11, bold:true, align:'right'});
    y += .78;
  }
}

function cuttingPage(pdf, plan) {
  const need = shopping(plan);
  const box = ({across,down}) => across + ' × ' + down + ' cm piece';
  pdf.page();
  pdf.text('What to buy',left,2.6,{size:18, bold:true});
  let y = 3.6;
  const table = rows => {
    for (const [name,detail] of rows) {
      pdf.text(name,left,y,{size:10.5, bold:true});
      y = Math.max(y+.5,pdf.paragraph(detail,left+5.2,y,wide-5.2,{size:10.5}))+.14;
    }
  };
  table([
    ['Yellow cotton twill',need.yellow + ' cm, from fabric 140 cm wide. Medium weight, about 200 to 250 g per square metre.'],
    ['Teal cotton twill',box(need.sleeve) + ', for one sleeve.'],
    ['Pink cotton twill',box(need.sleeve) + ', for the other sleeve.'],
    ['Purple cotton twill',box(need.pocket) + ', for the pocket.'],
    ['Pale yellow felt',box(need.star) + ', for the star.'],
    ['Iron-on interfacing',box(need.interfacing) + ', light to medium weight.'],
    ['Buttons','4 orange buttons, 20 mm across.'],
    ['Thread','White, for the seams and the stitching that shows. Pale yellow for the star.'],
    ['Needle','Sewing machine needle, size 80 or 90.'],
  ]);
  y += .5;
  pdf.text('Print and join the pattern',left,y,{size:18, bold:true});
  y += .9;
  const bullets = items => {
    items.forEach((item,i) => {
      pdf.text(String(i+1),left,y,{size:10.5, bold:true, color:accent});
      y = pdf.paragraph(item,left+.8,y,wide-.8,{size:10.5})+.12;
    });
  };
  bullets([
    'Print at 100% or “Actual size”. Turn off “Fit to page”. A4 and US Letter paper both work.',
    'Measure the test square at the bottom of this page. It must be exactly 5 cm. If it isn’t, change the print settings before going on.',
    'Trim each pattern page along its right and bottom grey lines. Lay it over the next page so the grey lines meet, then tape.',
    'Page 1A joins 1B on its right and 2A below it.',
  ]);
  y += .5;
  pdf.text('Cut the fabric',left,y,{size:18, bold:true});
  y += .9;
  bullets([
    'Wash and iron the fabric first, so the jacket won’t shrink later.',
    'Cut on the thick outer line. The thin dashed line is where you sew. The seam allowance is already added: 1 cm on seams, 3.5 cm at the hem and 3 cm at the pocket top.',
    'Keep the long arrows level with the edge of the fabric.',
    'Fold the yellow fabric in half with its right side inside. Put the back on the fold, the front beside it and the collar below. This gives you one back, two fronts and two collars.',
    'Cut one pink sleeve with the pattern facing up on the right side of the fabric. Flip the pattern over and cut the teal one.',
    'Cut one pocket and one star. Snip 5 mm into the fabric at each short notch line.',
    'Mark the buttons, fold lines and pocket corners with chalk.',
    'Cut interfacing for one collar, and two strips 6 cm wide for the front facings.',
  ]);
  const square = 23;
  pdf.line([[0,0],[5,0],[5,5],[0,5],[0,0]].map(([dx,dy]) => ({x:left+dx, y:square+dy})),{weight:1});
  pdf.text('Test square',left+5.6,square+.4,{size:12, bold:true});
  pdf.text('Each side must measure exactly 5 cm.',left+5.6,square+1,{size:10.5});
}

function sewingPage(pdf, plan) {
  const {finished:f} = plan;
  pdf.page();
  pdf.text('Sew the jacket',left,2.6,{size:18, bold:true});
  let y = pdf.paragraph('For a grown-up who can use a sewing machine. Sew 1 cm from the edge with the right sides of the fabric together, unless a step says something else. “Finish” means zigzag or overlock the raw edge.',left,3.4,wide,{size:10.5, color:'#5d5854'})+.35;
  const steps = [
    ['Interfacing','Iron it to the wrong side of one collar and of both front facings, from the front fold line to the edge.'],
    ['Pocket','Sew the star to the middle of the pocket, 3 mm from its edge. Fold the pocket top down 1 cm, then 2 cm, and stitch. Press the other edges under by 1 cm. Pin the pocket to the left front (the wearer’s left) at the corner marks. Sew the sides and bottom, and go over the top corners twice.'],
    ['Shoulders','Join both fronts to the back. Finish, press towards the back and topstitch.'],
    ['Front facings','Press the long edge under by 1 cm. Fold the facing back on its fold line, right sides together. Sew along the neck from the fold to the centre front notch and stop. Snip up to the last stitch, turn out and press.'],
    ['Collar','Press under 1 cm on the neck edge of the interfaced collar. Put the two collars right sides together and sew the three outer sides. Trim the corners, turn out, press and topstitch.'],
    ['Join the collar','Pin the plain collar’s open edge to the outside of the neckline. Match the middle notch to the centre back and the ends to the centre front snips. Snip the neckline curve so it opens out, then sew. Tuck the seam into the collar and stitch the folded edge down on the inside.'],
    ['Sleeves','Pin each sleeve into its armhole while the jacket is flat. Match one notch at the front, two at the back and the top notch to the shoulder seam. The sleeve is 8 mm longer than the armhole, so ease it in evenly. Pink goes on the wearer’s left, teal on the right. Finish, press towards the body and topstitch.'],
    ['Sides','Sew each sleeve and side as one long seam, from the sleeve end to the hem. Match the underarm seams. Finish and press.'],
    ['Cuffs','Press the sleeve end under by 1 cm. Fold it to the inside at fold 2 and stitch near the pressed edge. Turn the cuff up to the outside at fold 1. Hold it with a few stitches at the seam.'],
    ['Hem','Fold each front facing back on its fold line, right sides together. Sew across it on the hem line, 3.5 cm from the bottom. Trim and turn out. Fold the rest of the hem up 1 cm, then 2.5 cm, and stitch.'],
    ['Front edges','Topstitch 5 mm from each front edge. Sew the inner edge of the facing down, about 4.7 cm from the front edge. On the left front, slip the line behind the pocket edge.'],
    ['Buttons','Make four upright buttonholes on the left front marks, 23 mm long and ' + cm(f.buttonGap) + ' apart. Sew the buttons to the right front marks. Pull each one hard to check it’s secure.'],
  ];
  steps.forEach(([name,detail],i) => {
    pdf.text(String(i+1),left,y,{size:11, bold:true, color:accent});
    pdf.text(name,left+.9,y,{size:11, bold:true});
    y = pdf.paragraph(detail,left+4.4,y,wide-4.4,{size:10.5})+.2;
  });
  return y;
}

function drawPiece(pdf, piece, map) {
  const lines = points => points.map(p => map(p.x,p.y));
  pdf.line(lines(cutLine(piece)),{weight:1.6});
  pdf.line(lines(seamLine(piece)),{weight:.6, dash:[.25,.15], color:'#555555'});
  for (const {line, text} of piece.folds ?? []) {
    pdf.line(lines(line),{weight:.9, dash:[.6,.15,.1,.15], color:accent});
    const [a, b] = line;
    const upright = Math.abs(b.y-a.y) > Math.abs(b.x-a.x);
    const p = upright ? map(a.x+.45,a.y+(b.y-a.y)*.62) : map((a.x+b.x)/2,a.y-.2);
    pdf.text(text,p.x,p.y,{size:9, color:accent, align:'center', angle:upright ? -Math.PI/2 : 0});
  }
  for (const {line, text} of piece.guides ?? []) {
    pdf.line(lines(line),{weight:.5, dash:[.1,.15]});
    const p = map(line[0].x+.45,line[0].y+(line[1].y-line[0].y)*.62);
    pdf.text(text,p.x,p.y,{size:9, align:'center', angle:-Math.PI/2});
  }
  for (const {x, y, out} of piece.notches ?? []) pdf.line(lines([{x:x+out.x*.4,y:y+out.y*.4},{x:x+out.x,y:y+out.y}]),{weight:1.6});
  for (const {x, y} of piece.corners ?? []) {
    pdf.line(lines([{x:x-.3,y},{x:x+.3,y}]),{weight:.8});
    pdf.line(lines([{x,y:y-.3},{x,y:y+.3}]),{weight:.8});
  }
  for (const {x, y} of piece.buttons ?? []) {
    const p = map(x,y);
    pdf.circle(p.x,p.y,1,{weight:.6, dash:[.1,.1]});
    pdf.line(lines([{x,y:y-1.15},{x,y:y+1.15}]),{weight:1});
  }
  for (const {at, text} of piece.notes ?? []) {
    const p = map(at.x,at.y);
    pdf.text(text,p.x,p.y,{size:9, align:'center'});
  }
  if (piece.grain) {
    const [a, b] = lines(piece.grain);
    pdf.line([a,b],{weight:.8});
    const turn = Math.atan2(b.y-a.y,b.x-a.x);
    for (const [tip, way] of [[a,turn],[b,turn+Math.PI]]) {
      pdf.line([-.45,.45].map(d => ({x:tip.x+.35*Math.cos(way+d), y:tip.y+.35*Math.sin(way+d)})).toSpliced(1,0,tip),{weight:.8});
    }
  }
  const p = map(piece.label.x,piece.label.y);
  const small = piece.id === 'star';
  pdf.text(piece.name,p.x,p.y,{size:small ? 11 : 20, bold:true, align:'center'});
  pdf.text(piece.cut,p.x,p.y+(small ? .5 : .75),{size:small ? 7 : 11, align:'center'});
}

function piecePages(pdf, piece, label) {
  const box = bounds(cutLine(piece));
  const pad = .1;
  const columns = Math.ceil((box.width+2*pad)/tile.width), rows = Math.ceil((box.height+2*pad)/tile.height);
  for (let row=0; row<rows; row++) for (let column=0; column<columns; column++) {
    pdf.page();
    const map = (x, y) => ({
      x:tile.x+pad+x-box.x-column*tile.width,
      y:tile.y+pad+y-box.y-row*tile.height,
    });
    pdf.clip(tile.x,tile.y,tile.width,tile.height,() => drawPiece(pdf,piece,map));
    const right = tile.x+tile.width, bottom = tile.y+tile.height;
    pdf.line([{x:tile.x,y:tile.y},{x:right,y:tile.y},{x:right,y:bottom},{x:tile.x,y:bottom},{x:tile.x,y:tile.y}],{color:'#b8b0a8', weight:.5});
    const code = (r, c) => (r+1) + 'ABCD'[c];
    const joins = [column+1 < columns && code(row,column+1) + ' on the right', row+1 < rows && code(row+1,column) + ' below'].filter(Boolean);
    pdf.text(piece.name + (rows*columns > 1 ? ' ' + code(row,column) : '') + (joins.length ? ': joins ' + joins.join(' and ') : ''),
      tile.x+.1,tile.y-.25,{size:9, bold:true, color:grey});
    pdf.text(label,right-.1,tile.y-.25,{size:9, color:grey, align:'right'});
  }
}

export function booklet(fit) {
  const plan = draft(fit);
  const pdf = new Pdf();
  const label = 'Jacket, size ' + fit.size.label;
  frontPage(pdf,fit,plan);
  cuttingPage(pdf,plan);
  sewingPage(pdf,plan);
  plan.pieces.forEach(piece => piecePages(pdf,piece,label));
  return {bytes:pdf.bytes(label.replace('–',' to ')), pages:pdf.pages.length};
}
