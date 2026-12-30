// The rules of the Bridge of Thanks: an old bridge without a middle, and pictures of things to be thankful for. Every picture
// that is chosen becomes a plank, and every choice is right. Nothing here draws anything.
//
// Forward is toward smaller z, the river lies at y = 0, and people walk DECK meters above it. The way over is a `chain`:
// the near bank, planks, a stone pier, planks, a pier with an old gate, planks, and the far bank with the sleeping star.
import { FALL, SINK, STEP, Walker, clamp } from "./walker.js";

export const DECK = 3, DEEP = 1.35, DOOR = 0.8;
/** The pictures, in groups of things that belong together. Their names and questions are in words.js. Nothing in this list
 *  is ever walked on: the pictures stand in the railing beside their planks. */
export const GROUPS = {
  food: ["water", "bread", "dates"], people: ["family", "friends", "teacher"], sky: ["sun", "rain", "moon"], home: ["sleep", "house", "light"], can: ["run", "make", "play"],
  grow: ["flowers", "tree", "seed"], animals: ["cat", "birds", "bees"], learn: ["books", "questions", "again"], quiet: ["breath", "clothes", "better", "calm"],
};
export const PICTURES = Object.values(GROUPS).flat();
/** planks: how many each gap needs. gap: how far apart they are. side: how far they lie to the left and right.
 *  shy: the pictures only come while she stands still. gate: what the old gate asks. need: how long the star needs. */
export const LEVELS = {
  easy: { planks: [2, 3, 2], gap: 0, wide: 2.6, side: 0, edge: true, help: 0.6, shy: false, gate: ["mine"], need: 3 },
  medium: { planks: [3, 4, 3], gap: 0.75, wide: 2.3, side: 0.3, edge: false, help: 0.45, shy: false, gate: ["mine", "first"], need: 3.4 },
  tricky: { planks: [4, 5, 4], gap: 1.05, wide: 1.8, side: 0.75, edge: false, help: 0.3, shy: true, gate: ["mine", "first", "first"], need: 4 },
};
export const HARD = Object.keys(LEVELS);
const STONE = [["bank", 9], ["pier", 4.2], ["gate", 6.4], ["far", 8]], SWAY = [1, -0.8, 0.6, -1, 0.9];

/** Where everything lies, in one level. */
export function build(L) {
  const chain = [], stone = (n) => { const [id, d] = STONE[n], z0 = n ? z : d; chain.push({ id, stone: n, x: 0, z: z0 - d / 2, w: 4, d, top: DECK }); z = z0 - d; }; let z = 0, i = 0; stone(0);
  L.planks.forEach((many, g) => { for (let n = 0; n < many; n++) { z -= L.gap; chain.push({ plank: i, gap: g, x: L.side * SWAY[(n + g) % 5], z: z - DEEP / 2, w: L.wide, d: DEEP, top: DECK, side: i++ % 2 ? 1 : -1 }); z -= DEEP; } z -= L.gap; stone(g + 1); });
  const by = (id) => chain.find((c) => c.id === id), gate = { gate: true, x: 0, z: by("gate").z - 1.5, w: 1.6, d: 0.4, top: DECK + 3.2 }, wall = [-1, 1].map((k) => ({ gate: true, x: k * (DOOR + 1), z: gate.z, w: 2, d: 0.5, top: DECK + 3.2 })), far = by("far"), star = { star: true, x: 0, z: far.z - 1.5, r: 0.85, top: DECK + 0.62 };
  return { chain, planks: chain.filter((c) => c.plank !== undefined), gate, wall, star, end: far.z - far.d / 2 };
}
/** Where the picture of a plank stands: in the railing beside it, looking toward the beginning of the bridge. */
export const stand = (p) => [p.x + p.side * (p.w / 2 + 0.44), DECK + 0.98, p.z];
export const dice = (...n) => { let s = n.reduce((a, b) => (Math.imul(a, 31) + b + 7) | 0, 17); return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
export const shuffle = (list, R) => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = (R() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

export class BridgeOfThanks extends Walker {
  constructor(level = "easy", from = {}, seed = 1) {
    super(); this.level = level; this.L = LEVELS[level]; Object.assign(this, build(this.L)); this.phase = "walk"; this.seed = from.seed ?? seed; this.picks = []; this.extra = [...(from.extra || [])].filter((p) => PICTURES.includes(p)); this.round = from.round || 0; this.turn = 0; this.tries = 0; this.hush = 0; this.fly = null; this.offer = null; this.mark = 1; this.order = shuffle(Object.keys(GROUPS), dice(this.seed));
    (from.picks || []).filter((p) => PICTURES.includes(p)).slice(0, this.planks.length).forEach((p, i) => { this.planks[i].pic = p; this.planks[i].made = true; this.picks.push(p); }); this.count(); const front = this.front, at = clamp(from.on ?? 0, 0, this.chain.indexOf(front)), c = this.chain[at], m = this.me;
    Object.assign(m, { x: c.x, y: DECK, z: at ? (c.id === "gate" && this.open ? this.gate.z - 0.9 : c.id ? c.z + c.d / 2 - 0.9 : c.z) : 5.4, on: c }); this.last = c; this.safe = [m.x, DECK, m.z]; this.far = at;
  }
  /** What can be stood on now. */
  count() { this.solids = [...this.chain.filter((c) => c.stone !== undefined || c.made), ...this.wall, ...(this.open ? [] : [this.gate]), this.star]; }
  get open() { return this.round >= this.L.gate.length; }
  /** The last piece of the way that can be reached without a gap in it. */
  get front() { let i = 0; while (this.chain[i + 1] && (this.chain[i + 1].stone !== undefined || this.chain[i + 1].made)) i++; return this.chain[i]; }
  static in(s, x, z, pad = 0) { return Walker.in(s, x, z, pad); }
  ground(x, z, y) { let best = null; for (const s of this.solids) if (s.top <= y + STEP && (!best || s.top > best.top) && Walker.in(s, x, z, 0.04)) best = s; return best; }

  // ---- Moving ----
  walls(m) {
    const [x0, z0] = this.was || [m.x, m.z]; super.walls(m); const on = m.on; if (on) {
      const w = on.w / 2 - 0.24; if (Math.abs(m.x - on.x) > w && Walker.in(on, m.x, m.z, 0.3)) { m.x = on.x + clamp(m.x - on.x, -w, w); m.vx = 0; } // a railing on both sides
      if (on.id === "bank" && m.z > 8.2) { m.z = 8.2; m.vz = 0; } if (on.id === "far" && m.z < this.end + 0.6) { m.z = this.end + 0.6; m.vz = 0; }
      const idle = Math.hypot(this.input.x, this.input.z) < 0.12, there = (x, z) => { const g = this.ground(x, z, m.y); return g && g.top > m.y - STEP; }; if ((this.L.edge || this.held || idle) && !there(m.x, m.z)) { if (there(m.x, z0)) { m.z = z0; m.vz = 0; } else if (there(x0, m.z)) { m.x = x0; m.vx = 0; } else { m.x = x0; m.z = z0; m.vx = m.vz = 0; } m.pushed = on; }
    }
    const f = this.front, most = f.z - f.d / 2 - 1.1; if (f.id !== "far" && m.z < most) { m.z = most; m.vz = Math.max(0, m.vz); if (!this.told || this.t - this.told > 4) { this.told = this.t; this.say("far"); } } // Noor does not fly her past the part that is not there yet
    this.was = [m.x, m.z];
  }
  /** If she is about to come down beside something, she comes down on it. While she glides, Noor is even more careful. */
  help(dt) {
    const m = this.me, h = m.y - DECK; if (h < 0.02) return; const t = m.glide ? h / SINK : (m.vy + Math.sqrt(m.vy * m.vy + 2 * FALL * h)) / FALL; if (t < 0.02 || (t > 0.85 && !m.glide)) return; const px = m.x + m.vx * t, pz = m.z + m.vz * t, most = m.glide && !this.input.to ? 2.4 : this.L.help; let best = null;
    for (const s of this.solids) { if (s.gate || s.star) continue; const x = clamp(px, s.x - s.w / 2 + 0.25, s.x + s.w / 2 - 0.25), z = clamp(pz, s.z - s.d / 2 + 0.25, s.z + s.d / 2 - 0.25), d = Math.hypot(x - px, z - pz); if (d < 1e-3) return; if (d < most + 0.25 && (!best || d < best.d)) best = { d, x, z }; }
    if (!best) return; const k = (1 - Math.exp(-dt * (m.glide ? 30 : 16))) / Math.max(t, 0.1); m.vx += (best.x - px) * k; m.vz += (best.z - pz) * k;
  }
  touch(g, hard) { this.say("ground", { hard, plank: g.plank }); this.held = Math.hypot(this.input.x, this.input.z) > 0.12; }
  /** To the place that was tapped, one piece of the bridge at a time. */
  aim(m, i) {
    const T = i.to, goal = T.goal === undefined ? (T.goal = this.chain.indexOf(this.chain.find((c) => (c.stone !== undefined || c.made) && Walker.in(c, T.x, T.z, 0.3)))) : T.goal, at = this.chain.indexOf(this.last); if (goal < 0 || Math.abs(goal - at) < 1) return super.aim(m, i);
    const n = this.chain[at + Math.sign(goal - at)]; if (n.stone === undefined && !n.made) { i.to = null; return { x: 0, z: 0 }; } if (T.n !== n) { T.n = n; T.via = { x: goal === at + Math.sign(goal - at) ? T.x : n.x, z: clamp(goal === at + Math.sign(goal - at) ? T.z : n.z, n.z - n.d / 2 + 0.4, n.z + n.d / 2 - 0.4), y: DECK + 0.01 }; if (n.d > 3) T.via.z = at < goal ? n.z + n.d / 2 - 0.5 : n.z - n.d / 2 + 0.5; } if (Math.abs(this.last.x - n.x) > 0.01 && m.on && Math.abs(m.x - T.via.x) > 0.3 && this.last.d > 3) T.via.x = clamp(m.x, n.x - n.w / 2 + 0.35, n.x + n.w / 2 - 0.35);
    if (this.last.id === "gate") { const down = goal > at, side = m.z > this.gate.z ? 1 : -1; if (down ? side > 0 || m.z > this.gate.z - 0.55 : side < 0 || m.z < this.gate.z + 0.55) { const s = down ? 1 : -1; if (this.open) T.via = Math.abs(m.x) > 0.3 && Math.abs(m.z - this.gate.z) > 0.5 ? { x: 0, z: this.gate.z + s * 1.05, y: DECK + 0.01 } : { x: 0, z: this.gate.z - s * 0.8, y: DECK + 0.01 }; T.n = null; } }
    i.to = T.via; const a = super.aim(m, i); if (i.to) i.to = T; else if (this.phase === "walk" && T.via.time < 9) i.to = T; return a;
  }

  // ---- The pictures ----
  /** The three pictures for one plank: things that belong together, and later anything she has not chosen yet. */
  three(n) { const R = dice(this.seed, n, this.turn), left = (l) => l.filter((p) => !this.picks.includes(p) && !this.extra.includes(p)), g = this.order[(n + this.turn) % this.order.length], own = left(GROUPS[g]); if (n < this.order.length && own.length >= 3) return { ask: g, pics: shuffle(own, R).slice(0, 3) }; return { ask: "else", pics: shuffle(left(PICTURES), R).slice(0, 3) }; }
  /** What the old gate asks: which of these is on your bridge, or which of them came first. */
  riddle() { const R = dice(this.seed, 99, this.round, this.tries), kind = this.L.gate[this.round]; if (kind === "first") { const three = shuffle(this.picks, R).slice(0, 3), right = this.picks.find((p) => three.includes(p)); return { ask: "first", pics: three, right }; } const right = shuffle(this.picks, R)[0], others = shuffle(PICTURES.filter((p) => !this.picks.includes(p) && !this.extra.includes(p)), R).slice(0, 2); return { ask: "mine", pics: shuffle([right, ...others], R), right }; }
  /** Where the pictures are shown, and which ones. */
  show(dt) {
    const m = this.me, on = m.on, f = this.front, next = this.chain[this.chain.indexOf(f) + 1], P = this.planks.filter((p) => p.made).length; let key = null, z = 0;
    if (on && !this.fly) { if (on.id === "gate" && !this.open && m.z > this.gate.z && m.z - this.gate.z < 3.4) { key = `gate ${this.round} ${this.tries}`; z = this.gate.z + 0.1; } else if (on === f && next && (on.id !== "gate" || this.open) && m.z - (on.z - on.d / 2) < 2.9) { key = `plank ${P} ${this.turn}`; z = on.z - on.d / 2; } }
    let o = this.offer; if (key && o?.key !== key && (!o || o.k <= 0.02 || o.done)) { const T = key[0] === "g" ? this.riddle() : this.three(P); o = this.offer = { key, k: 0, x: on.x, y: DECK, z, slot: key[0] === "g" ? null : next, like: (dice(this.seed, P, 5)() * 3) | 0, ...T }; }
    if (!o) return; const want = o.key === key && (!this.L.shy || this.hush > 0.4 || (o.k > 0.5 && Math.hypot(m.vx, m.vz) < 1.3)); o.k = clamp(o.k + (want ? dt / 0.7 : -dt / (this.L.shy ? 1.1 : 0.5))); if (want && !o.said) { o.said = true; this.say("offer", { ask: o.ask }); } if (!want && o.k <= 0 && o.key !== key) this.offer = null; const r = (m.x - o.x) / (on ? on.w / 2 - 0.24 : 1); if (on) this.mark = on.w > 3 ? (m.x < -0.5 ? 0 : m.x > 0.5 ? 2 : 1) : r < -0.4 ? 0 : r > 0.4 ? 2 : 1;
  }
  /** Noor brings three others, for whoever does not find the right one. */
  others() { if (!this.offer?.slot || this.offer.k < 0.5) return false; this.turn++; this.say("others"); return true; }
  choose(i) {
    const o = this.offer; if (!o || o.k < 0.55 || !o.pics[i]) return; const id = o.pics[i];
    if (o.slot) { this.offer = null; o.slot.pic = id; this.picks.push(id); this.fly = { id, i, o, slot: o.slot, t: 0 }; this.say("thanks", { id, n: this.picks.length }); return; }
    if (id === o.right) { this.round++; this.tries = 0; this.offer = null; this.say("yes", { id, i }); if (this.open) { this.count(); this.say("gate"); } }
    else if (o.ask === "mine") { this.extra.push(id); this.tries++; this.offer = null; this.say("also", { id, i }); } else this.say("later", { id, i });
  }

  // ---- Where to go next, for Noor's hint and for the robot ----
  goal() {
    const o = this.offer, m = this.me, on = this.last, i = this.chain.indexOf(on), n = this.chain[i + 1]; if (o && o.k > 0.55) { const pic = o.slot ? o.like : o.pics.indexOf(o.right); return { x: o.x + (pic - 1) * 1.3, y: DECK + 0.9, z: o.z - 1.2, pic }; }
    if (on.id === "far") return { x: 0, y: DECK, z: this.star.z + 2.0, id: "star" }; if (on.id === "gate" && !this.open && m.z > this.gate.z) return { x: 0, y: DECK, z: this.gate.z + 1.5, wait: true };
    if (n.stone !== undefined || n.made) return { x: n.x, y: DECK, z: n.stone !== undefined ? n.z + n.d / 2 - 0.6 : n.z, c: i + 1 }; return { x: on.x, y: DECK, z: on.z - on.d / 2 + 0.6, wait: true };
  }

  update(dt) {
    this.t += dt; const m = this.me, i = this.input; if (this.phase === "fall") { this.lift(dt); this.was = null; if (this.phase === "walk") this.last = m.on || this.last; }
    else if (this.phase === "walk") {
      if (this.offer?.k > 0.55) { if (i.pick !== undefined) this.choose(i.pick); else if (i.pressed) this.choose(this.mark); if (i.pressed) { i.pressed = false; i.jump = false; } } i.pick = undefined; if (Math.hypot(i.x, i.z) < 0.12 || i.pressed) this.held = false; this.was = [m.x, m.z]; const v = this.move(dt); this.hush = m.on && v < 0.3 && !i.to && Math.hypot(i.x, i.z) < 0.12 ? this.hush + dt : 0;
      if (m.on && m.on !== this.last && m.on.top === DECK) { this.last = m.on; const c = this.chain.indexOf(m.on); if (c > this.far) { this.far = c; this.say(m.on.stone !== undefined ? "stone" : "onto", { c, plank: m.on.plank, id: m.on.id }); } }
      if (m.on && (m.on.plank !== undefined || Walker.in(m.on, m.x, m.z, -0.3))) this.safe = m.on.plank !== undefined ? [m.on.x, DECK, m.on.z] : [m.x, DECK, m.z]; if (m.y < 0.9) { this.say("fall", { x: m.x, y: m.y, z: m.z }); this.phase = "fall"; this.fallT = 0; this.from = { x: m.x, z: m.z, y: m.y }; m.glide = false; m.on = null; i.to = null; this.calm = 0; }
      if (this.last.id === "far" && m.on && m.z - this.star.z < 3.3 && this.hush > 0.05) { if (!this.sat && this.hush > 0.3) { this.sat = true; this.say("sit"); } this.calm += dt; if (this.calm >= this.L.need) { this.phase = "awake"; this.say("awake"); } } else { if (this.calm > 1) this.say("moved"); this.calm = 0; }
    }
    if (this.phase !== "awake") this.show(dt); if (this.fly && (this.fly.t += dt / 1.25) >= 1) { const s = this.fly.slot; s.made = true; this.fly = null; this.count(); this.say("plank", { i: s.plank }); } i.pressed = false;
  }
}
