// A small PDF writer. Every position is in centimetres from the top left of an A4 page, so prints are true to size.
const PT = 72/2.54;
export const PAGE = {width:21, height:29.7};
const n = value => Number(value.toFixed(3));
// Helvetica character widths, in thousandths of the type size, from the space to the tilde.
const widths = [278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,
  278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,
  944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,
  278,556,500,722,500,500,500,334,260,334,584];
const special = {'–':150, '—':151, '‘':145, '’':146, '“':147, '”':148, '•':149};

const encode = text => [...text].map(c => String.fromCharCode(special[c] ?? c.charCodeAt(0))).join('');
export const textWidth = (text, size, bold) =>
  [...encode(text)].reduce((sum,c) => sum + (widths[c.charCodeAt(0)-32] ?? 556),0) / 1000 * size / PT * (bold ? 1.07 : 1);

const rgb = hex => [1,3,5].map(i => n(parseInt(hex.slice(i,i+2),16)/255)).join(' ');

export class Pdf {
  pages = [];

  page() {
    this.ops = [];
    this.pages.push(this.ops);
  }
  xy(x, y) { return n(x*PT) + ' ' + n((PAGE.height-y)*PT); }

  // Runs draw() with everything outside the box hidden.
  clip(x, y, width, height, draw) {
    this.ops.push('q ' + this.xy(x,y+height) + ' ' + n(width*PT) + ' ' + n(height*PT) + ' re W n');
    draw();
    this.ops.push('Q');
  }
  paint({color = '#222222', weight = .7, dash = [], fill, close}, path) {
    this.ops.push('q ' + rgb(color) + ' RG ' + weight + ' w 1 j 1 J [' + dash.map(d => n(d*PT)).join(' ') + '] 0 d'
      + (fill ? ' ' + rgb(fill) + ' rg' : ''), path + (close ? ' h' : '') + (fill ? ' B' : ' S'), 'Q');
  }
  line(points, style = {}) {
    this.paint(style, points.map((p,i) => this.xy(p.x,p.y) + (i ? ' l' : ' m')).join(' '));
  }
  circle(x, y, r, style = {}) {
    this.line(Array.from({length:37}, (_,i) => ({x:x+r*Math.cos(i*Math.PI/18), y:y+r*Math.sin(i*Math.PI/18)})),style);
  }
  // Draws an SVG path made of M, L, H, V, Q, C and Z. map() places its points on the page.
  svg(d, map, style = {}) {
    const tokens = d.match(/[MLHVQCZ]|-?[\d.]+/g);
    const path = [];
    let command, x = 0, y = 0, i = 0;
    const next = () => Number(tokens[i++]);
    const put = (px, py) => { const p = map(px,py); return this.xy(p.x,p.y); };
    while (i < tokens.length) {
      if (/[A-Z]/.test(tokens[i])) command = tokens[i++];
      if (command === 'Z') { path.push('h'); continue; }
      if (command === 'H') { x = next(); path.push(put(x,y) + ' l'); continue; }
      if (command === 'V') { y = next(); path.push(put(x,y) + ' l'); continue; }
      const c = Array.from({length:{M:2,L:2,Q:4,C:6}[command]}, next);
      const [ex, ey] = c.slice(-2);
      if (command === 'M') { path.push(put(ex,ey) + ' m'); command = 'L'; }
      else if (command === 'L') path.push(put(ex,ey) + ' l');
      else {
        const curve = command === 'C' ? c
          : [x+(c[0]-x)*2/3, y+(c[1]-y)*2/3, ex+(c[0]-ex)*2/3, ey+(c[1]-ey)*2/3, ex, ey];
        path.push([0,2,4].map(k => put(curve[k],curve[k+1])).join(' ') + ' c');
      }
      [x, y] = [ex, ey];
    }
    this.paint(style,path.join(' '));
  }
  text(text, x, y, {size = 10, bold = false, color = '#222222', align = 'left', angle = 0} = {}) {
    const shift = {left:0, center:.5, right:1}[align]*textWidth(text,size,bold);
    const cos = Math.cos(angle), sin = Math.sin(angle);
    this.ops.push('BT ' + rgb(color) + ' rg /' + (bold ? 'F2 ' : 'F1 ') + size + ' Tf '
      + [cos,-sin,sin,cos].map(n).join(' ') + ' ' + this.xy(x-shift*cos,y-shift*sin) + ' Tm ('
      + encode(text).replace(/[\\()]/g,'\\$&') + ') Tj ET');
  }
  // Wraps text to a width and returns where the next line would start.
  paragraph(text, x, y, width, style = {}) {
    const {size = 10, bold} = style;
    const leading = size*1.4/PT;
    let line = '';
    for (const word of text.split(' ')) {
      const longer = line ? line + ' ' + word : word;
      if (line && textWidth(longer,size,bold) > width) {
        this.text(line,x,y,style);
        y += leading;
        line = word;
      } else line = longer;
    }
    this.text(line,x,y,style);
    return y+leading;
  }

  bytes(title) {
    const objects = [
      '<< /Type /Catalog /Pages 2 0 R /ViewerPreferences << /PrintScaling /None >> >>',
      '<< /Type /Pages /Count ' + this.pages.length + ' /Kids [' + this.pages.map((_,i) => 6+2*i + ' 0 R').join(' ') + '] >>',
      '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
      '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>',
      '<< /Title (' + encode(title).replace(/[\\()]/g,'\\$&') + ') >>',
    ];
    this.pages.forEach((ops,i) => {
      const stream = ops.join('\n');
      objects.push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + n(PAGE.width*PT) + ' ' + n(PAGE.height*PT)
        + '] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ' + (7+2*i) + ' 0 R >>',
        '<< /Length ' + stream.length + ' >>\nstream\n' + stream + '\nendstream');
    });
    let file = '%PDF-1.4\n';
    const offsets = objects.map((object,i) => {
      const start = file.length;
      file += (i+1) + ' 0 obj\n' + object + '\nendobj\n';
      return start;
    });
    const xref = file.length;
    file += 'xref\n0 ' + (objects.length+1) + '\n0000000000 65535 f \n'
      + offsets.map(o => String(o).padStart(10,'0') + ' 00000 n \n').join('')
      + 'trailer << /Size ' + (objects.length+1) + ' /Root 1 0 R /Info 5 0 R >>\nstartxref\n' + xref + '\n%%EOF';
    return Uint8Array.from(file, c => c.charCodeAt(0));
  }
}
