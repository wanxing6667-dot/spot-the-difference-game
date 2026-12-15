// Tiny WebAudio sound effects, synthesized live: no audio files, no network.
// The context is created on the first user gesture, as browsers require.
let ctx = null;
let muted = false;

function ensureContext() {
  if (!ctx) {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return null;
    ctx = new AudioCtor();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, start, dur, type = 'sine', gain = 0.16) {
  const audio = ensureContext();
  if (!audio || muted) return;
  const osc = audio.createOscillator();
  const amp = audio.createGain();
  const t = audio.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  amp.gain.setValueAtTime(0, t);
  amp.gain.linearRampToValueAtTime(gain, t + 0.012);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(amp).connect(audio.destination);
  osc.start(t);
  osc.stop(t + dur + 0.05);
}

export const sound = {
  get muted() { return muted; },
  toggleMute() { muted = !muted; return muted; },
  found(streak = 1) {
    const base = 660 + Math.min(streak, 6) * 60;
    tone(base, 0, 0.18, 'sine', 0.18);
    tone(base * 1.5, 0.07, 0.24, 'sine', 0.16);
  },
  miss() { tone(160, 0, 0.22, 'triangle', 0.14); tone(120, 0.05, 0.26, 'triangle', 0.12); },
  hint() { tone(880, 0, 0.3, 'sine', 0.1); tone(1174, 0.1, 0.36, 'sine', 0.09); },
  win() { [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.13, 0.42, 'sine', 0.17)); },
  lose() { [392, 330, 262].forEach((f, i) => tone(f, i * 0.16, 0.4, 'triangle', 0.14)); },
  click() { tone(520, 0, 0.07, 'sine', 0.07); },
};
