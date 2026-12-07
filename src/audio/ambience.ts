/** Tiny WebAudio ambience synthesiser. Off by default; started only from a user gesture. */
type Theme = 'fantasy' | 'noir' | 'scifi' | 'sample' | 'home';

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let timers: number[] = [];
let nodes: AudioScheduledSourceNode[] = [];
let currentTheme: Theme | null = null;

function ac() {
  if (!ctx) {
    const C = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    ctx = new C();
    master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);
  }
  return ctx;
}

function drone(freqs: number[], type: OscillatorType, gain: number, filterHz: number) {
  const c = ac();
  const f = c.createBiquadFilter();
  f.type = 'lowpass';
  f.frequency.value = filterHz;
  f.connect(master!);
  for (const fr of freqs) {
    const o = c.createOscillator();
    o.type = type;
    o.frequency.value = fr;
    o.detune.value = (Math.random() - 0.5) * 12;
    const g = c.createGain();
    g.gain.value = gain;
    const lfo = c.createOscillator();
    lfo.frequency.value = 0.05 + Math.random() * 0.1;
    const lg = c.createGain();
    lg.gain.value = gain * 0.6;
    lfo.connect(lg).connect(g.gain);
    o.connect(g).connect(f);
    o.start();
    lfo.start();
    nodes.push(o, lfo);
  }
}

function pluck(freq: number, type: OscillatorType, dur: number, vol: number) {
  const c = ac();
  const o = c.createOscillator();
  o.type = type;
  o.frequency.value = freq;
  const g = c.createGain();
  const now = c.currentTime;
  g.gain.setValueAtTime(0, now);
  g.gain.linearRampToValueAtTime(vol, now + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
  o.connect(g).connect(master!);
  o.start(now);
  o.stop(now + dur + 0.05);
}

function noise(vol: number, hz: number) {
  const c = ac();
  const len = c.sampleRate * 2;
  const buf = c.createBuffer(1, len, c.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * 0.5;
  const src = c.createBufferSource();
  src.buffer = buf;
  src.loop = true;
  const f = c.createBiquadFilter();
  f.type = 'bandpass';
  f.frequency.value = hz;
  const g = c.createGain();
  g.gain.value = vol;
  src.connect(f).connect(g).connect(master!);
  src.start();
  nodes.push(src);
}

const SCALES: Record<string, number[]> = {
  fantasy: [220, 247, 262, 294, 330, 392, 440],
  noir: [147, 175, 196, 220, 262, 277, 330],
  scifi: [392, 440, 523, 587, 659, 784, 880],
};

export function startAmbience(theme: Theme, volume: number) {
  if (currentTheme === theme) {
    setVolume(volume);
    return;
  }
  stopAmbience();
  const c = ac();
  void c.resume();
  currentTheme = theme;
  const key = theme === 'home' || theme === 'sample' ? 'fantasy' : theme;
  if (key === 'fantasy') {
    drone([110, 165], 'triangle', 0.05, 600);
    noise(0.015, 400); // hearth crackle bed
  } else if (key === 'noir') {
    drone([73.4, 110, 138.6], 'sine', 0.05, 500);
    noise(0.02, 3000); // vinyl hiss
  } else {
    drone([98, 147, 196], 'sawtooth', 0.02, 900);
  }
  const scale = SCALES[key];
  const tick = () => {
    const n = scale[Math.floor(Math.random() * scale.length)];
    if (key === 'fantasy') pluck(n, 'triangle', 1.6, 0.08);
    else if (key === 'noir') pluck(n, 'sine', 2.4, 0.06);
    else pluck(n * (Math.random() > 0.5 ? 1 : 2), 'sine', 0.5, 0.04);
    timers.push(window.setTimeout(tick, 1400 + Math.random() * 2600));
  };
  timers.push(window.setTimeout(tick, 800));
  setVolume(volume);
}

export function setVolume(v: number) {
  if (master && ctx) master.gain.setTargetAtTime(Math.max(0, Math.min(1, v)) * 0.8, ctx.currentTime, 0.4);
}

export function stopAmbience() {
  timers.forEach((t) => clearTimeout(t));
  timers = [];
  nodes.forEach((n) => {
    try {
      n.stop();
    } catch {
      /* already stopped */
    }
  });
  nodes = [];
  currentTheme = null;
  if (master && ctx) master.gain.setTargetAtTime(0, ctx.currentTime, 0.1);
}

/** Short dice-rattle sound effect (only when ambience is on). */
export function diceSound() {
  if (!ctx || !master || !currentTheme) return;
  for (let i = 0; i < 5; i++) window.setTimeout(() => pluck(800 + Math.random() * 900, 'square', 0.05, 0.05), i * 70);
}
