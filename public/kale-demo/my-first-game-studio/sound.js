// Small synthesised sounds, so the games need no audio files.
let audio = null, out = null, on = true;

function wake() {
  if (!audio) {
    audio = new AudioContext();
    out = audio.createGain();
    out.gain.value = .16;
    out.connect(audio.destination);
  }
  if (audio.state === 'suspended') audio.resume();
}
function tone(from, to, length, {type = 'triangle', after = 0, loud = 1} = {}) {
  const start = audio.currentTime+after, wave = audio.createOscillator(), level = audio.createGain();
  wave.type = type;
  wave.frequency.setValueAtTime(from,start);
  wave.frequency.exponentialRampToValueAtTime(to,start+length);
  level.gain.setValueAtTime(0,start);
  level.gain.linearRampToValueAtTime(loud,start+.008);
  level.gain.exponentialRampToValueAtTime(.001,start+length);
  wave.connect(level).connect(out);
  wave.start(start);
  wave.stop(start+length+.02);
}
let noise = null;
function whoosh(from, to, length, loud = 1) {
  if (!noise) {
    noise = audio.createBuffer(1,audio.sampleRate,audio.sampleRate);
    const data = noise.getChannelData(0);
    for (let i=0; i<data.length; i++) data[i] = Math.random()*2-1;
  }
  const start = audio.currentTime, source = audio.createBufferSource(), filter = audio.createBiquadFilter(), level = audio.createGain();
  source.buffer = noise;
  source.loop = true;
  filter.type = 'bandpass';
  filter.Q.value = 1.2;
  filter.frequency.setValueAtTime(from,start);
  filter.frequency.exponentialRampToValueAtTime(to,start+length);
  level.gain.setValueAtTime(.001,start);
  level.gain.linearRampToValueAtTime(loud,start+length*.25);
  level.gain.exponentialRampToValueAtTime(.001,start+length);
  source.connect(filter).connect(level).connect(out);
  source.start(start);
  source.stop(start+length);
}
const scale = [523,587,659,784,880,1047,1175,1319];
const chord = (notes, gap, length) => notes.forEach((note, i) => tone(note,note,length,{after:i*gap}));
const sounds = {
  coin:n => { const note = scale[n%8]; tone(note,note,.09); tone(note*1.5,note*1.5,.16,{after:.06}); },
  ring:n => { const note = scale[n%8]; chord([note,note*1.25,note*1.5],.05,.35); },
  jump:() => tone(260,560,.16,{loud:.7}),
  bounce:() => tone(180,980,.38),
  land:() => tone(150,80,.08,{loud:.6}),
  squash:() => { tone(420,110,.18,{type:'square', loud:.35}); tone(784,1047,.16,{after:.08}); },
  bump:() => tone(190,70,.16,{type:'square', loud:.4}),
  oops:() => tone(500,130,.45,{loud:.7}),
  boost:() => whoosh(300,1900,.7,1.1),
  fire:() => whoosh(900,240,.24,.7),
  pop:() => { tone(900,220,.09,{type:'square', loud:.4}); tone(1047,1568,.18,{after:.05}); },
  count:() => tone(440,440,.18),
  go:() => tone(880,880,.42),
  finish:() => chord([523,659,784,1047,1319],.11,.5),
  magic:() => { whoosh(240,2600,1.5,.6); chord([523,659,784,988,1175,1568],.09,.5); },
};
export function play(name, detail = 0) {
  if (!on) return;
  wake();
  sounds[name]?.(detail);
}
export function setSound(value) { on = value; }
