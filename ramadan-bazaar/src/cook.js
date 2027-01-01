// The rules of cooking biryani by hand. No pictures here, so a robot can test it.
//
//   chop     slice the onion wherever you like: even slices are best
//   fry      stir the slices in circles until they are golden: a steady hand is best, hurrying splashes
//   fill     chicken, yogurt and spices first, and the rice on top
//   saffron  paint the rice gold: a little everywhere is best, because the cup runs out
//   lid      put the lid on
//   wait     leave it alone until the steam comes: good rice needs patience
//   done     lift the lid
//
// There is no clock, and nobody can lose. Places in the pot go from -1 to 1, and so do places along the onion.

export const STEPS = ["chop", "fry", "fill", "saffron", "lid", "wait", "done"];
export const SLICES = 7, TURNS = 5, FAST = 12, FIRST = ["chicken", "yogurt", "spices"], WAIT = 7, CUP = 8.5;
/** Half of the onion's length. */
export const ONION = 0.94;

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));

export class Biryani {
  constructor() {
    Object.assign(this, { step: "chop", out: [], t: 0, edges: [-ONION, ONION], turned: 0, last: null, spin: 0, splashes: 0, calm: 1, inside: [], cup: 1, heat: 0, peeks: 0 });
    this.rice = []; for (let i = 0; i < 160; i++) { const a = i * 2.39996, r = Math.sqrt((i + 0.5) / 160) * 0.94; this.rice.push({ x: Math.cos(a) * r, z: Math.sin(a) * r, gold: 0 }); } // the places the saffron can reach
  }
  say(type, o = {}) { this.out.push({ type, ...o }); }
  /** What happened since the last time this was asked. */
  news() { const o = this.out; this.out = []; return o; }
  go(step) { this.step = step; this.last = null; this.spin = 0; this.say("step", { step }); }

  // ---- 1. The onion ----
  get slices() { return this.edges.length - 1; }
  /** Cuts the onion at x. A cut right beside another one moves over a little, so every cut counts. */
  cut(x) {
    if (this.step !== "chop") return false; const E = this.edges; x = clamp(x, -ONION + 0.07, ONION - 0.07); let i = E.findIndex((e, k) => k && x < e); if (i < 1) i = E.length - 1; const room = E[i] - E[i - 1];
    if (room < 0.14) { const big = E.slice(1).map((e, k) => [e - E[k], k]).sort((a, b) => b[0] - a[0])[0]; x = E[big[1]] + big[0] / 2; i = big[1] + 1; } else x = clamp(x, E[i - 1] + 0.07, E[i] - 0.07);
    E.splice(i, 0, x); this.say("cut", { x, at: i }); if (this.slices >= SLICES) this.go("fry"); return true;
  }
  /** 1 when every slice is about as thick as the next one. */
  get even() { const w = this.edges.slice(1).map((e, i) => e - this.edges[i]), mean = w.reduce((a, b) => a + b, 0) / w.length, off = w.reduce((a, b) => a + Math.abs(b - mean), 0) / w.length / mean; return clamp(1.25 - off * 1.25); }

  // ---- 2. Stirring ----
  /** The spoon is at x, z. Only going around the pot counts. Call it with null when the spoon is lifted. */
  stir(x, z, dt) {
    if (this.step !== "fry") return; if (x === null) { this.last = null; this.spin = 0; return; } const r = Math.hypot(x, z), a = Math.atan2(z, x), was = this.last; this.last = r > 0.12 ? a : null; if (was === null || this.last === null || dt <= 0) return;
    let d = a - was; if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; this.spin = d / dt; const fast = Math.abs(this.spin) > FAST;
    this.turned += Math.min(Math.abs(d), FAST * dt) * (fast ? 0.55 : 1); this.calm = Math.min(1, this.calm + dt * 0.8); if (fast && this.calm >= 1) { this.calm = 0; this.splashes++; this.say("splash"); }
    if (this.gold >= 1) { this.say("golden"); this.go("fill"); }
  }
  get gold() { return clamp(this.turned / (TURNS * Math.PI * 2)); }

  // ---- 3. Filling the pot ----
  /** Whether this may go in now. */
  may(what) { return this.step === "fill" && !this.inside.includes(what) && (what !== "rice" || FIRST.every((f) => this.inside.includes(f))); }
  add(what) { if (this.step !== "fill" || this.inside.includes(what)) return false; if (!this.may(what)) { this.say("early", { what }); return false; } this.inside.push(what); this.say("add", { what }); if (what === "rice") this.go("saffron"); return true; }

  // ---- 4. Saffron ----
  pour(x, z, dt) {
    if (this.step !== "saffron") return; if (Math.hypot(x, z) > 1.12) return; this.cup = Math.max(0, this.cup - dt / CUP); for (const p of this.rice) { const d = Math.hypot(p.x - x, p.z - z); if (d < 0.36) p.gold = Math.min(1, p.gold + dt * 5.5 * (1 - d / 0.4)); }
    if (this.cover > 0.94 || !this.cup) { this.say("painted", { cover: this.cover }); this.go("lid"); }
  }
  /** How much of the rice is golden. */
  get cover() { return this.rice.reduce((s, p) => s + (p.gold > 0.35 ? 1 : 0), 0) / this.rice.length; }

  // ---- 5 and 6. The lid, and waiting ----
  close() { if (this.step !== "lid") return false; this.go("wait"); return true; }
  get ready() { return this.step === "wait" && this.heat >= 1; }
  lift() { if (this.step !== "wait") return false; if (!this.ready) { this.peeks++; if (this.peeks < 4) this.heat = Math.max(0, this.heat - 0.12); this.say("peek", { n: this.peeks }); return false; } this.go("done"); return true; }
  update(dt) { this.t += dt; if (this.step === "wait" && this.heat < 1) { this.heat += dt / WAIT; if (this.heat >= 1) { this.heat = 1; this.say("steam"); } } }

  // ---- How it went ----
  /** Four things a good cook does, each from 0 to 1. */
  get marks() { return { even: this.even, steady: clamp(1 - this.splashes * 0.14), golden: clamp((this.cover - 0.3) / 0.6), patient: clamp(1 - this.peeks * 0.34) }; }
  get stars() { const m = Object.values(this.marks), k = m.reduce((a, b) => a + b, 0) / m.length; return k >= 0.8 ? 3 : k >= 0.5 ? 2 : 1; }

  /** Does the next useful bit. The Help me button, the keyboard and the robot use it. */
  help(dt = 0.1) {
    if (this.step === "chop") { const E = this.edges, big = E.slice(1).map((e, k) => [e - E[k], k]).sort((a, b) => b[0] - a[0] || a[1] - b[1])[0], left = SLICES - this.slices, n = Math.max(2, Math.round(big[0] / ((2 * ONION) / SLICES))); void left; return this.cut(E[big[1]] + big[0] / n); }
    if (this.step === "fry") { this.way = (this.way || 0) + 6.5 * dt; const at = [Math.cos(this.way) * 0.6, Math.sin(this.way) * 0.6]; this.stir(...at, dt); return at; }
    if (this.step === "fill") return this.add([...FIRST, "rice"].find((f) => this.may(f)));
    if (this.step === "saffron") { this.path = (this.path || 0) + dt / (CUP * 0.92); const k = Math.min(1, this.path), a = Math.sqrt(k) * 17, r = Math.sqrt(k) * 0.84, at = [Math.cos(a) * r, Math.sin(a) * r]; this.pour(...at, dt); return at; }
    if (this.step === "lid") return this.close(); if (this.step === "wait") return this.ready && this.lift(); return false;
  }
}
