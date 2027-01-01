// Music and sound effects, all made in code.
{
const F = FIL;
const SONG = { // root note, scale, wave
  living: [57, [0, 2, 4, 7, 9], 'triangle'], bedroom: [60, [0, 2, 4, 7, 9], 'sine'], kitchen: [55, [0, 2, 4, 5, 7, 9], 'square'], classroom: [58, [0, 2, 4, 7, 9], 'square'],
  playground: [62, [0, 2, 4, 7, 9], 'triangle'], market: [56, [0, 2, 4, 5, 7, 9], 'triangle'], jungle: [52, [0, 3, 5, 7, 10], 'triangle'], ice: [59, [0, 2, 3, 7, 8], 'sine'], space: [54, [0, 2, 4, 6, 7, 11], 'sawtooth'], volcano: [50, [0, 3, 5, 6, 7, 10], 'sawtooth'] };
const CH = [[0, 4, 7], [-3, 0, 4], [-7, -3, 0], [-5, -1, 2]], CM = [[0, 3, 7], [-4, 0, 3], [-2, 2, 5], [-5, -2, 2]];
F.Audio = class {
  constructor() { this.on = false; this.danger = 0; this.theme = 'living'; this.step = 0; this.ducked = false; }
  start() {
    if (this.on) { this.ctx.resume?.(); return; }
    try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { return; }
    const c = this.ctx, comp = c.createDynamicsCompressor(); comp.connect(c.destination); this.master = c.createGain(); this.master.connect(comp);
    this.fx = c.createGain(); this.fx.connect(this.master); this.mus = c.createGain(); this.dk = c.createGain(); this.mus.connect(this.dk); this.dk.connect(this.master);
    const n = this.noiseBuf = c.createBuffer(1, c.sampleRate, c.sampleRate), d = n.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    this.on = true; this.volumes(); this.next = c.currentTime + 0.1; this.timer = setInterval(() => this.tick(), 40); c.resume?.();
    const l = c.createBufferSource(), f = c.createBiquadFilter(); this.rum = c.createGain(); l.buffer = n; l.loop = true; f.type = 'lowpass'; f.frequency.value = 130; this.rum.gain.value = 0; l.connect(f); f.connect(this.rum); this.rum.connect(this.fx); l.start();
  }
  volumes() { if (!this.on) return; const s = F.SETTINGS, t = this.ctx.currentTime; this.fx.gain.setTargetAtTime(s.fx * 0.9, t, 0.05); this.mus.gain.setTargetAtTime(s.music * 0.5, t, 0.05); this.master.gain.setTargetAtTime(s.muted ? 0 : 1, t, 0.05); }
  duck(b) { if (this.on) this.dk.gain.setTargetAtTime(b ? 0.28 : 1, this.ctx.currentTime, 0.12); this.ducked = b; }
  lava(b) { if (this.on) this.rum.gain.setTargetAtTime(b ? 0.35 : 0, this.ctx.currentTime, 0.5); }
  hold(b) { if (this.on) b ? this.ctx.suspend() : this.ctx.resume(); }
  tone(f, t, len, type, vol, to, out) { const c = this.ctx, o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + len); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + len); o.connect(g); g.connect(out || this.fx); o.start(t); o.stop(t + len + 0.03); }
  noise(t, len, vol, freq, type = 'lowpass', to, out) { const c = this.ctx, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.noiseBuf; f.type = type; f.frequency.setValueAtTime(freq, t); if (to) f.frequency.exponentialRampToValueAtTime(to, t + len); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + len); s.connect(f); f.connect(g); g.connect(out || this.fx); s.start(t, Math.random() * 0.5, len + 0.05); }
  tick() { // music sequencer, speeds up with danger
    const c = this.ctx; if (c.state !== 'running') { this.next = c.currentTime + 0.1; return; } if (this.next < c.currentTime) this.next = c.currentTime + 0.05;
    while (this.next < c.currentTime + 0.14) {
      const [root, sc, wave] = SONG[this.theme] || SONG.living, minor = sc.includes(3), s = this.step++, b = s % 16, bar = Math.floor(s / 16), ch = (minor ? CM : CH)[bar % 4], t = this.next, hz = n => 440 * 2 ** ((n - 69) / 12), D = this.danger, m = this.mus;
      if (b % 4 === 0) { this.tone(120, t, 0.14, 'sine', 0.5, 42, m); } if (b % 8 === 4) this.noise(t, 0.12, 0.2, 1800, 'bandpass', 0, m); if (b % 2 === 0 || D > 0.6) this.noise(t, 0.03, 0.06, 7000, 'highpass', 0, m);
      if ([0, 3, 6, 8, 11, 14].includes(b)) this.tone(hz(root - 24 + ch[0]), t, 0.2, 'triangle', 0.42, 0, m);
      if (b % 4 === 2) for (const q of ch) this.tone(hz(root + q), t, 0.16, 'triangle', 0.08, 0, m);
      const r = Math.sin((bar % 8) * 12.9 + b * 78.2) * 43758.5, k = r - Math.floor(r); if (k < 0.42 + D * 0.3 || b === 0) { const i = Math.floor(k * 97) % sc.length; this.tone(hz(root + 12 + sc[i] + (bar % 4 === 2 && k > 0.2 ? 12 : 0)), t, 0.17, wave, wave === 'square' || wave === 'sawtooth' ? 0.05 : 0.13, 0, m); }
      this.next += 60 / (122 + D * 44) / 4;
    }
  }
  play(n) {
    if (!this.on || this.ctx.state !== 'running') return; const t = this.ctx.currentTime, T = (...a) => this.tone(...a), N = (...a) => this.noise(...a);
    ({ jump: () => T(300, t, 0.18, 'square', 0.12, 640), climb: () => T(240, t, 0.12, 'triangle', 0.25, 420), boing: () => { T(170, t, 0.4, 'sine', 0.5, 720); T(340, t + 0.03, 0.3, 'triangle', 0.14, 1100); }, land: () => { T(150, t, 0.1, 'sine', 0.4, 60); N(t, 0.07, 0.16, 900); },
      star: () => [76, 80, 83, 88].forEach((k, i) => T(440 * 2 ** ((k - 69) / 12), t + i * 0.07, 0.3, 'triangle', 0.25)), checkpoint: () => [67, 72, 76].forEach((k, i) => T(440 * 2 ** ((k - 69) / 12), t + i * 0.1, 0.25, 'square', 0.11)),
      burn: () => { N(t, 0.9, 0.7, 4000, 'highpass', 900); T(500, t, 0.5, 'sawtooth', 0.14, 90); }, erupt: () => { N(t, 1.6, 0.9, 90, 'lowpass', 600); T(60, t, 1.4, 'sine', 0.7, 38); }, tick: () => T(880, t, 0.08, 'square', 0.1), crumble: () => { for (let i = 0; i < 4; i++) N(t + i * 0.09, 0.07, 0.35, 500 + i * 150); }, collapse: () => N(t, 0.6, 0.6, 700, 'lowpass', 120),
      win: () => [60, 64, 67, 72, 76, 79, 84].forEach((k, i) => T(440 * 2 ** ((k - 69) / 12), t + i * 0.09, 0.4, 'triangle', 0.28)), over: () => [67, 63, 60, 55].forEach((k, i) => T(440 * 2 ** ((k - 69) / 12), t + i * 0.18, 0.35, 'triangle', 0.28)), click: () => T(620, t, 0.07, 'triangle', 0.22, 860) })[n]?.();
  }
};
}
