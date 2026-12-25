// The sound around the child: wind, water, waves, birds, gulls, goat bells, ovens. All made in the browser, with no instruments.
const MIX = { // how loud each layer is, and who may be heard
  title: { wind: 0.1, water: 0.05, birds: 7 }, well: { wind: 0.13, water: 0.1, birds: 8, cat: 26 }, baker: { wind: 0.09, oven: 1, birds: 11 }, orchard: { wind: 0.12, water: 0.16, birds: 6, goats: 9 }, harbor: { wind: 0.15, waves: 0.3, gulls: 8, creak: 13 }, school: { wind: 0.17, birds: 5, bell: 38 }, garden: { wind: 0.08, birds: 6 }, night: { wind: 0.09, crickets: 1 }, road: { wind: 0.16 },
};
export class Around {
  constructor(ctx, noise) {
    const c = (this.c = ctx), out = (this.out = c.createGain()); out.gain.value = 1; out.connect(c.destination); this.bed = {}; this.at = {}; this.t = 0; this.mix = MIX.title; this.rich = 0;
    const layer = (k, type, f, q, lfo, depth) => { const s = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain(); s.buffer = noise[k === "water" ? 1 : 0]; s.loop = true; b.type = type; b.frequency.value = f; b.Q.value = q; g.gain.value = 0; s.connect(b).connect(g).connect(out); s.start(0, Math.random() * 2); if (lfo) { const o = c.createOscillator(), d = c.createGain(); o.frequency.value = lfo; d.gain.value = depth; o.connect(d).connect(b.frequency); o.start(); } this.bed[k] = g; };
    layer("wind", "lowpass", 420, 0.7, 0.09, 170); layer("water", "bandpass", 1500, 0.6, 0.31, 420); layer("waves", "lowpass", 520, 0.4, 0.11, 330); const w = c.createOscillator(), wg = c.createGain(); w.frequency.value = 0.13; wg.gain.value = 0.11; this.swell = wg; w.connect(wg); w.start(); this.white = noise[1];
  }
  place(k) { this.mix = MIX[k] || MIX.title; this.at = {}; this.rich = this.mix.water || 0; for (const b in this.bed) this.level(b, this.mix[b] || 0); try { this.swell.disconnect(); if (this.mix.waves) this.swell.connect(this.bed.waves.gain); } catch {} }
  level(b, v, s = 1.2) { this.bed[b].gain.setTargetAtTime(v, this.c.currentTime, s); }
  // More water in the garden sounds fuller: a trickle, then a stream, then a fall.
  water(n) { const v = Math.min(0.24, n ? 0.045 + n * 0.007 : 0); if (v !== this.rich) { this.rich = v; this.level("water", v); } }
  duck(on) { this.out.gain.setTargetAtTime(on ? 0.3 : 1, this.c.currentTime, 0.15); }
  note(f0, f1, d, v, t = 0, type = "sine", pan = 0, wob = 0) { const c = this.c, o = c.createOscillator(), g = c.createGain(), p = c.createStereoPanner?.(), w = c.currentTime + t; o.type = type; o.frequency.setValueAtTime(f0, w); o.frequency.exponentialRampToValueAtTime(f1, w + d); if (wob) { const l = c.createOscillator(), lg = c.createGain(); l.frequency.value = wob; lg.gain.value = v * 0.6; l.connect(lg).connect(g.gain); l.start(w); l.stop(w + d); } g.gain.setValueAtTime(0.0001, w); g.gain.linearRampToValueAtTime(v, w + Math.min(0.03, d / 3)); g.gain.exponentialRampToValueAtTime(0.0001, w + d); o.connect(g); if (p) { p.pan.value = pan; g.connect(p).connect(this.out); } else g.connect(this.out); o.start(w); o.stop(w + d + 0.02); }
  puff(f, d, v, t = 0, pan = 0) { const c = this.c, s = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain(), w = c.currentTime + t; s.buffer = this.white; b.type = "bandpass"; b.frequency.value = f; b.Q.value = 1.4; g.gain.setValueAtTime(v, w); g.gain.exponentialRampToValueAtTime(0.0001, w + d); s.connect(b).connect(g).connect(this.out); s.start(w, Math.random() * 2, d + 0.05); }
  tick(dt) {
    this.t += dt; const m = this.mix, r = Math.random, pan = r() * 1.6 - 0.8, due = (k, every) => { if (!every) return false; if (this.at[k] === undefined) { this.at[k] = this.t + 1 + r() * every * 0.6; return false; } if (this.t < this.at[k]) return false; this.at[k] = this.t + every * (0.55 + r() * 0.9); return true; };
    if (due("birds", m.birds)) { const f = 2300 + r() * 1500, n = 2 + ((r() * 4) | 0), up = r() > 0.5; for (let i = 0; i < n; i++) this.note(f * (1 + r() * 0.12), f * (up ? 1.28 : 0.8), 0.07 + r() * 0.06, 0.016, i * (0.11 + r() * 0.05), "sine", pan); }
    if (due("gulls", m.gulls)) for (let i = 0; i < 2 + ((r() * 2) | 0); i++) { this.note(1080 + r() * 120, 700, 0.34, 0.016, i * 0.42, "triangle", pan, 17); this.note(2160, 1420, 0.3, 0.004, i * 0.42, "sine", pan); }
    if (due("goats", m.goats)) { const f = 820 + r() * 260; for (let i = 0; i < 2 + ((r() * 3) | 0); i++) { this.note(f, f * 0.995, 0.35, 0.013, i * 0.23, "sine", pan); this.note(f * 2.71, f * 2.7, 0.16, 0.005, i * 0.23, "sine", pan); } if (r() > 0.55) this.note(430, 360, 0.5, 0.012, 1.2, "triangle", pan, 13); }
    if (due("cat", m.cat)) { this.note(560, 760, 0.2, 0.012, 0, "triangle", pan); this.note(760, 480, 0.34, 0.012, 0.19, "triangle", pan); }
    if (due("creak", m.creak)) { this.note(150, 190, 0.5, 0.012, 0, "triangle", pan, 21); this.note(185, 140, 0.6, 0.01, 0.6, "triangle", pan, 19); }
    if (due("bell", m.bell)) for (const [k, v, d] of [[1, 0.014, 2.6], [2.76, 0.005, 1.2], [5.4, 0.002, 0.6]]) this.note(660 * k, 659 * k, d, v, 0, "sine", 0.5);
    if (m.oven && r() < dt * 5) this.puff(900 + r() * 2400, 0.03 + r() * 0.05, 0.02 + r() * 0.035);
    if (m.crickets && due("cr", 1.1)) for (let i = 0; i < 3; i++) this.note(4300, 4280, 0.045, 0.005, i * 0.07, "sine", pan);
    if (this.rich > 0.05 && r() < dt * (1 + this.rich * 14)) this.note(420 + r() * 500, 900 + r() * 700, 0.06 + r() * 0.05, 0.006 + this.rich * 0.03, 0, "sine", pan);
  }
}
export function noises(c) { // brown for wind and waves, pink-ish for water. The ends are blended so the loop has no click.
  return [0, 1].map((k) => { const n = c.sampleRate * 3, b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); let l = 0, m = 0; for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; if (k) { m = 0.82 * m + 0.18 * w; d[i] = m * 1.6; } else { l = (l + w * 0.02) / 1.02; d[i] = l * 3; } } const f = 4000; for (let i = 0; i < f; i++) d[i] = d[i] * (i / f) + d[n - f + i] * (1 - i / f); return b; });
}
