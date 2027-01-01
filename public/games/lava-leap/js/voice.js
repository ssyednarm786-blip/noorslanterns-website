// The narrator: recorded lines, played in order, with captions. Runs on game time, so pausing pauses the voice.
{
const F = FIL;
F.Voice = class {
  constructor(audio, cap) { this.a = audio; this.cap = cap; this.buf = {}; this.want = {}; this.q = []; this.now = null; this.left = 0; this.gap = 0; this.bags = {}; this.last = {}; }
  // sound files: next to the page, or inside it in the offline copy
  async load(g) {
    if (this.want[g] || !this.a.on) return; this.want[g] = 1;
    try {
      let d; if (window.VO) { const s = atob(window.VO[g]), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); d = u.buffer; }
      else { const r = await fetch('vo/' + g + '.mp3'); if (!r.ok) throw new Error(r.status); d = await r.arrayBuffer(); }
      this.buf[g] = await new Promise((ok, no) => this.a.ctx.decodeAudioData(d, ok, no));
    } catch { this.want[g] = 0; this.failed = true; } // captions still run on time without sound
  }
  // one line from a set, never the same one twice in a row
  pick(key) { const n = F.SAY[key].length; let b = this.bags[key]; if (!b || !b.length) { b = this.bags[key] = [...Array(n).keys()].sort(() => Math.random() - 0.5); if (n > 1 && b[0] === this.last[key]) b.push(b.shift()); } const i = this.last[key] = b.shift(); return { g: 'common', id: key + '.' + i, text: F.SAY[key][i] }; }
  // items: {g, id, text, who, on (called when it starts), quiet (no caption)}
  // follow: let the line being spoken finish first
  say(items, done, follow) { if (follow && this.now) { this.q = [].concat(items); this.done = done; return; } this.stop(); this.q = [].concat(items); this.done = done; this.next(); }
  soft(items) { if (this.busy) return false; this.say(items); return true; }
  get busy() { return !!this.now || this.q.length > 0; }
  next() {
    const it = this.now = this.q.shift() || null; if (!it) { this.cap(null); this.a.duck(false); const d = this.done; this.done = null; d?.(); return; }
    const x = F.VOX[it.g]?.[it.id] || [0, 1 + it.text.length * 0.055]; this.left = x[1]; this.gap = it.gap ?? 0.12; it.on?.(); this.cap(it.quiet ? null : it); this.a.duck(true);
    const b = this.buf[it.g]; if (b && this.a.on && F.SETTINGS.voice > 0) { const c = this.a.ctx, s = this.src = c.createBufferSource(), v = c.createGain(); v.gain.value = F.SETTINGS.voice * 1.9; this.vol = v; s.buffer = b; s.connect(v); v.connect(this.a.master); s.start(0, x[0], x[1] + 0.08); this.played = (this.played || 0) + 1; }
  }
  stop() { try { if (this.vol && this.now) { const t = this.a.ctx.currentTime; this.vol.gain.setTargetAtTime(0, t, 0.015); this.src.stop(t + 0.08); } } catch { } this.src = null; this.q = []; this.now = null; this.done = null; this.cap(null); this.a.duck(false); }
  update(dt) { if (!this.now) return; if (this.left > 0) this.left -= dt; else if ((this.gap -= dt) <= 0) this.next(); }
};
}
