// Gentle synthesized folk loop and effects — no audio files, all WebAudio.

let ctx = null;
let master = null;
let step = 0;
let timer = null;

const MELODY = [392, 440, 523, 587, 659, 587, 523, 440, 349, 392, 440, 523, 440, 392, 330, 392];
const BASS = [196, 0, 147, 0, 175, 0, 147, 0, 196, 0, 147, 0, 165, 0, 196, 0];

export function startAudio() {
  if (ctx) { ctx.resume(); return; }
  try {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
  } catch { return; }
  master = ctx.createGain();
  master.gain.value = 0.16;
  master.connect(ctx.destination);
  timer = setInterval(playStep, 430);
}

function tone(freq, dur, type, vol, when = 0) {
  if (!ctx || !freq) return;
  const t = ctx.currentTime + when;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type;
  o.frequency.value = freq;
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.03);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(master);
  o.start(t);
  o.stop(t + dur + 0.05);
}

function playStep() {
  const i = step % MELODY.length;
  tone(MELODY[i], 0.85, 'triangle', 0.20);
  tone(MELODY[i] * 2, 0.4, 'sine', 0.045);
  if (BASS[i]) tone(BASS[i], 1.1, 'sine', 0.24);
  step++;
}

export function chime() {
  [880, 1175, 1568].forEach((f, i) => tone(f, 0.9, 'sine', 0.22, i * 0.09));
}
export function fanfare() {
  [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, 1.0, 'triangle', 0.26, i * 0.14));
}
export function blip() { tone(660, 0.18, 'sine', 0.16); }
export function gateSound() {
  [262, 330, 392, 523].forEach((f, i) => tone(f, 1.4, 'triangle', 0.24, i * 0.18));
}
