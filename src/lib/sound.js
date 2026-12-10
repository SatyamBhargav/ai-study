// Tiny synthesised sound effects with the Web Audio API, so there are no audio files to ship.
let ctx = null;
let enabled = true;

export const setSoundEnabled = (on) => { enabled = on; };

function audio() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, start, dur, type = 'sine', gain = 0.08) {
  const a = audio();
  if (!a) return;
  const t0 = a.currentTime + start;
  const osc = a.createOscillator();
  const g = a.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(a.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

const play = (notes) => {
  if (!enabled) return;
  try { notes.forEach((n) => tone(...n)); } catch { /* audio is a nice-to-have */ }
};

export const sfx = {
  check: () => play([[660, 0, 0.12, 'triangle'], [990, 0.07, 0.16, 'triangle']]),
  uncheck: () => play([[520, 0, 0.1, 'triangle', 0.05], [390, 0.06, 0.12, 'triangle', 0.05]]),
  log: () => play([[523, 0, 0.1, 'sine'], [784, 0.08, 0.18, 'sine']]),
  click: () => play([[880, 0, 0.05, 'square', 0.025]]),
  tick: () => play([[1200, 0, 0.03, 'square', 0.02]]),
  levelUp: () => play([[523, 0, 0.14, 'triangle'], [659, 0.1, 0.14, 'triangle'], [784, 0.2, 0.14, 'triangle'], [1047, 0.3, 0.3, 'triangle']]),
  badge: () => play([[880, 0, 0.18, 'sine'], [1318, 0.12, 0.3, 'sine']]),
  bell: () => play([[784, 0, 0.6, 'sine', 0.1], [1175, 0.25, 0.7, 'sine', 0.08], [1568, 0.5, 0.9, 'sine', 0.06]]),
};
