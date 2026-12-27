// Sounds made in code: taps, a small bell, footsteps, birds, crickets, water and a friendly murmur. No music and no recordings.
export class Sound {
  constructor() { this.on = true; this.c = null; this.beds = {}; }
  /** Browsers allow sound only after a tap. */
  wake() {
    if (!this.on) return; if (!this.c) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return; try { this.c = new A(); } catch { return; } this.out = this.c.createGain(); this.out.gain.value = 0.8; this.out.connect(this.c.destination); const n = this.c.sampleRate * 2; this.noise = this.c.createBuffer(1, n, this.c.sampleRate); const d = this.noise.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; for (const k in this.wanted || {}) this.bed(k, this.wanted[k]); }
    if (this.c.state === "suspended" && !this.held) this.c.resume();
  }
  set(on) { this.on = on; if (!on) this.c?.suspend(); else { this.wake(); if (!this.held) this.c?.resume(); } }
  hold(on) { this.held = on; if (!this.c) return; if (on) this.c.suspend(); else if (this.on) this.c.resume(); }
  tone(f, long, loud, { type = "sine", to = f, at = 0, soft = 0.004 } = {}) { const c = this.c; if (!c || !this.on) return; const t = c.currentTime + at, o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (to !== f) o.frequency.exponentialRampToValueAtTime(to, t + long); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(loud, t + soft); g.gain.exponentialRampToValueAtTime(0.0001, t + long); o.connect(g).connect(this.out); o.start(t); o.stop(t + long + 0.05); }
  hiss(f, q, long, loud, at = 0) { const c = this.c; if (!c || !this.on) return; const t = c.currentTime + at, s = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.noise; b.type = "bandpass"; b.frequency.value = f; b.Q.value = q; g.gain.setValueAtTime(loud, t); g.gain.exponentialRampToValueAtTime(0.0001, t + long); s.connect(b).connect(g).connect(this.out); s.start(t, Math.random()); s.stop(t + long + 0.05); }
  tap() { this.tone(520, 0.06, 0.07, { to: 420 }); }
  put(kind) { const f = { walls: 170, stalls: 260, food: 420, lights: 640, plants: 230 }[kind] || 260; this.tone(f, 0.12, 0.2, { to: f * 0.62, type: "triangle" }); this.hiss(f * 5, 0.8, 0.07, 0.16); if (kind === "lights") this.bell(0.09, 1); if (kind === "plants") this.hiss(3800, 0.6, 0.2, 0.05); }
  away() { this.tone(360, 0.13, 0.1, { to: 540, type: "triangle" }); }
  no() { this.tone(300, 0.14, 0.06, { to: 280 }); }
  bell(loud = 0.12, k = 0) { const f = [784, 880, 988, 1175, 1319][k % 5]; for (const [m, l, d] of [[1, 1, 1.5], [2.01, 0.4, 0.9], [2.98, 0.22, 0.6], [4.2, 0.1, 0.35]]) this.tone(f * m, d, loud * l, { soft: 0.003 }); }
  glad() { [0, 2, 3, 4].forEach((k, i) => setTimeout(() => this.bell(0.1, k), i * 170)); }
  // the kitchen
  plate() { this.tone(1650, 0.05, 0.05, { to: 1500 }); this.tone(620, 0.07, 0.07, { type: "triangle" }); }
  ding(k = 0) { const f = [880, 1175, 1320][k]; this.tone(f, 0.35, 0.09); this.tone(f * 2, 0.2, 0.03); }
  coin(k = 1) { const f = 1100 * Math.pow(1.06, Math.min(10, k)); this.tone(f, 0.08, 0.07, { type: "triangle" }); this.tone(f * 1.5, 0.26, 0.07, { at: 0.07, type: "triangle" }); }
  chop() { this.hiss(1400, 1.2, 0.04, 0.3); this.tone(210, 0.05, 0.16, { to: 120, type: "triangle" }); }
  pour(long) { const c = this.c; if (!c || !this.on) return; for (let t = 0; t < long; t += 0.045) this.tone(500 + (t / long) * 700 + Math.random() * 160, 0.05, 0.025, { at: t, to: 900 + (t / long) * 700 }); this.hiss(2400, 0.7, long, 0.05); }
  drum() { for (const [t, f, l] of [[0, 110, 0.4], [0.24, 170, 0.2], [0.36, 170, 0.2], [0.6, 110, 0.4], [0.84, 170, 0.24]]) { this.tone(f, 0.2, l, { to: f * 0.55, at: t }); this.hiss(f * 12, 0.8, 0.05, l * 0.3, t); } }
  bleat() { const c = this.c; if (!c || !this.on) return; const t = c.currentTime, o = c.createOscillator(), g = c.createGain(), v = c.createOscillator(), a = c.createGain(), b = c.createBiquadFilter(); o.type = "sawtooth"; o.frequency.setValueAtTime(430, t); o.frequency.linearRampToValueAtTime(350, t + 0.6); v.frequency.value = 11; a.gain.value = 45; v.connect(a).connect(o.frequency); b.type = "bandpass"; b.frequency.value = 1100; b.Q.value = 1.4; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.13, t + 0.05); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.62); o.connect(b).connect(g).connect(this.out); o.start(t); v.start(t); o.stop(t + 0.7); v.stop(t + 0.7); for (let i = 0; i < 4; i++) this.hiss(3000, 1, 0.05, 0.12, 0.75 + i * 0.16); }
  sizzle(n) { this.bed("pan", Math.min(1, n * 0.3)); }
  hoof() { this.tone(190, 0.05, 0.16, { to: 110, type: "triangle" }); this.hiss(900, 1.5, 0.04, 0.12); }

  /** Sounds that go on: day, night, water, people. `loud` is 0 to 1. */
  bed(name, loud) {
    (this.wanted ||= {})[name] = loud; const c = this.c; if (!c) return; let b = this.beds[name];
    if (!b) {
      if (!loud) return; const g = c.createGain(); g.gain.value = 0; g.connect(this.out); b = this.beds[name] = { g };
      const loop = (type, f, q, l) => { const s = c.createBufferSource(), k = c.createBiquadFilter(), e = c.createGain(); s.buffer = this.noise; s.loop = true; k.type = type; k.frequency.value = f; k.Q.value = q; e.gain.value = l; s.connect(k).connect(e).connect(g); s.start(0, Math.random()); return [k, e]; };
      if (name === "water") { loop("bandpass", 1500, 0.5, 0.1); loop("highpass", 5200, 0.4, 0.025); b.beat = () => this.tone(700 + Math.random() * 900, 0.05, 0.016 * b.loud, { to: 1700 }); b.every = 0.16; }
      if (name === "day") { const [k] = loop("lowpass", 420, 0.3, 0.05); void k; b.beat = () => { const f = 2300 + Math.random() * 1500, n = 2 + ((Math.random() * 4) | 0); for (let i = 0; i < n; i++) this.tone(f * (1 + 0.12 * Math.random()), 0.09, 0.018 * b.loud, { to: f * 1.25, at: i * 0.13 }); }; b.every = 3.4; }
      if (name === "night") { loop("lowpass", 300, 0.3, 0.04); b.beat = () => { for (let i = 0; i < 5; i++) this.tone(4300, 0.03, 0.009 * b.loud, { at: i * 0.055, type: "triangle" }); }; b.every = 0.95; }
      if (name === "pan") { loop("bandpass", 5200, 0.35, 0.085); loop("bandpass", 2600, 0.6, 0.03); b.beat = () => this.hiss(4000 + Math.random() * 3500, 2, 0.03, 0.07 * b.loud); b.every = 0.09; }
      if (name === "people") { for (const [f, q] of [[230, 3], [430, 3.5], [760, 3]]) { const [, e] = loop("bandpass", f, q, 0.13); const o = c.createOscillator(), a = c.createGain(); o.frequency.value = 1.7 + Math.random() * 2.2; a.gain.value = 0.07; o.connect(a).connect(e.gain); o.start(); } }
    }
    b.loud = loud; b.g.gain.setTargetAtTime(loud, c.currentTime, name === "pan" ? 0.12 : 0.9);
  }
  beat(dt) { if (!this.c || !this.on || this.held) return; for (const k in this.beds) { const b = this.beds[k]; if (!b.beat || !b.loud) continue; b.t = (b.t ?? 1) - dt; if (b.t <= 0) { b.t = b.every * (0.5 + Math.random()); b.beat(); } } }
}

/** Reads English words aloud with the device's own voice. Never used for Quran. */
export function readAloud(text) { const s = window.speechSynthesis; if (!s) return; s.cancel(); const u = new SpeechSynthesisUtterance(text.replace(/ﷺ/g, ", peace be upon him,")); u.lang = "en-US"; u.rate = 0.92; s.speak(u); }
export const hushVoice = () => window.speechSynthesis?.cancel();
