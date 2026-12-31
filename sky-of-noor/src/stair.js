// The rules of the Quiet Stair: an old broken tower, and steps that come while the player stands still and slowly fade when
// she rushes. Nothing here draws anything.
//
// The tower stands at 0, 0, and the stair goes around the outside of it. A place on it is an angle, a distance from the
// middle and a height: angle 0 looks to larger z, as in the Ring House. The stair is a list of `nodes`: landings of stone
// that are always there, and steps that come and go. k is how much of a step is there, from 0 to 1.
import { FALL, FLY, RUN, SINK, STEP, Walker, clamp, turnTo } from "./walker.js";

/** One flight: [which way around (1 or -1), how many steps, "steps" or "wide", how many steps the other way has (0: no other way)]. */
export const LEVELS = {
  easy: { reach: 6, last: 2, pace: 0.26, fade: 7, edge: true, help: 0.6, need: 2.4, gap: 0.6, wide: 1.2, top: 6, flights: [[1, 8, "steps", 0], [1, 8, "steps", 3], [-1, 9, "steps", 3], [-1, 4, "wide", 0]] },
  medium: { reach: 5, last: 2, pace: 0.33, fade: 4.5, edge: false, help: 0.42, need: 2.8, gap: 0.9, wide: 1.08, top: 7, flights: [[1, 9, "steps", 0], [-1, 9, "steps", 3], [1, 5, "wide", 0], [1, 9, "steps", 4], [-1, 5, "wide", 3]] },
  tricky: { reach: 5, last: 1, pace: 0.4, fade: 2.6, edge: false, help: 0.26, need: 3.2, gap: 1.2, wide: 1.0, top: 8, flights: [[1, 10, "steps", 0], [-1, 9, "steps", 4], [-1, 5, "wide", 3], [1, 10, "steps", 7], [1, 6, "wide", 0], [-1, 5, "wide", 4]] },
};
export const HARD = Object.keys(LEVELS);
/** The tower is TOWER wide on each side. Steps lie between LANE[0] and LANE[1], and MID is where she walks. */
export const TOWER = 4.6, LANE = [4.6, 6.3], MID = 5.5, PITCH = 0.155, RISE = 0.26, HOP = 0.4, LAND = 0.21, BASE = { hw: 0.52, r: 8.4 }, OLD = 2;
/** On the open top: a small turning stair in the middle, and a round place under the star. */
export const TURN = { lo: 1.1, hi: 2.65, mid: 1.9, pitch: 0.42, rise: 0.28 }, NEST = 1.12, STARUP = 1.95;
const SOLID = 0.14, IN = 4.02, FIRST = 0.3;
export const polar = (a, r) => [Math.sin(a) * r, Math.cos(a) * r];

/** The whole stair of one level, from the terrace to the place under the star. */
export function build(L) {
  const nodes = [], add = (o) => { const n = { k: o.firm ? 1 : 0, near: [], main: true, i: nodes.length, ...o }; n.top = n.y; nodes.push(n); return n; }, join = (a, b) => { a.near.push(b); b.near.push(a); };
  const wide = L.wide / MID / 2, gap = L.gap / MID;
  const flight = (from, dir, many, kind, main, f) => { let last = from, edge = from.a + dir * from.hw, y = from.y; const hop = kind === "wide", all = []; for (let n = 1; n <= many; n++) { const half = hop ? wide : PITCH / 2; if (hop) edge += dir * gap; const a = edge + dir * half; edge = a + dir * half; y += hop ? HOP : RISE; const firm = f === 0 && n <= OLD; const s = add({ kind: "step", a, y, hw: half, lo: LANE[0], hi: LANE[1], main, f, n, dir, hop, firm, end: !main && n === many }); join(last, s); all.push(s); last = s; } return { last, edge, y, hop, all }; };
  let at = add({ kind: "land", a: 0, y: 0, hw: BASE.hw, lo: LANE[0], hi: BASE.r, f: 0, land: 0, firm: true }); const lands = [at];
  L.flights.forEach(([dir, many, kind, other], f) => {
    Object.assign(at, { fork: other > 0, next: kind, dir }); const from = at, w = flight(from, dir, many, kind, true, f), y = w.y + (w.hop ? HOP : RISE), a = w.edge + dir * (LAND + (w.hop ? gap : 0)); if (other) flight(from, -dir, other, kind, false, f);
    at = add({ kind: "land", a, y, hw: LAND, lo: LANE[0], hi: LANE[1], f: f + 1, land: f + 1, firm: true }); join(w.last, at); lands.push(at);
  });
  for (const n of lands) for (const s of n.near) if (turnTo(n.a, s.a) > 0) n.right = true; else n.left = true;
  const f = L.flights.length, H = at.y, floor = add({ kind: "floor", a: at.a, y: H, hw: 9, lo: 0, hi: TOWER, f, firm: true }), dir = -L.flights[f - 1][0]; join(at, floor); at.next = "top"; let last = floor, y = H;
  for (let n = 1; n <= L.top; n++) { y += TURN.rise; const s = add({ kind: "step", a: at.a + dir * (0.55 + (n - 1) * TURN.pitch), y, hw: TURN.pitch / 2, lo: TURN.lo, hi: TURN.hi, f: f + 1, n, dir, turn: true }); join(last, s); last = s; }
  const nest = add({ kind: "nest", a: last.a, y: y + TURN.rise, hw: 9, lo: 0, hi: NEST, f: f + 1, n: L.top + 1 }); join(last, nest); nodes.forEach((n) => (n.near = n.near.map((m) => m.i)));
  return { nodes, lands, floor, nest, main: nodes.filter((n) => n.main), H, dir };
}

export class QuietStair extends Walker {
  constructor(level = "easy", from = 0) {
    super(); this.level = level; this.L = LEVELS[level]; Object.assign(this, build(this.L)); this.phase = "walk"; this.hush = 0; this.rush = 0; this.stops = 0; this.first = {}; this.land(from);
  }
  land(n) { const p = this.lands[n] || this.lands[0], m = this.me, [x, z] = polar(p.a, n ? MID : 6.6); Object.assign(m, { x, z, y: p.y, vx: 0, vy: 0, vz: 0, a: n ? p.a + (p.dir || 1) * 1.57 : Math.PI, air: 0, glide: false, on: p }); this.th = p.a; this.node = p; this.reached = p.land; this.safe = [x, p.y, z]; this.safeNode = p; this.look(); }
  solid(n) { return n.firm || n.k > SOLID; }
  /** Where to stand on a node. */
  spot(n) { if (n.kind === "floor") return polar(this.main[n.f === undefined ? 0 : this.main.indexOf(n) + 1].a - this.dir * 0.44, TURN.mid); if (n.kind === "nest") return [0, 0]; return polar(n.a, n.turn ? TURN.mid : n.land === 0 ? 6.2 : MID); }

  // ---- The ground ----
  over(n, r, th) { return r >= n.lo - 0.03 && r <= n.hi + 0.03 && Math.abs(turnTo(n.a, th)) <= n.hw + (n.hop ? 0.012 : 0.006); }
  ground(x, z, y) { const r = Math.hypot(x, z), th = Math.atan2(x, z); let best = null; for (const n of this.nodes) if (n.y <= y + STEP && (!best || n.y > best.y) && this.solid(n) && this.over(n, r, th)) best = n; return best; }
  /** How near to the middle and how far out she can be here. The stair has a soft railing on both sides, so nobody falls off sideways. */
  sides(th) {
    const n = this.node, door = this.lands[this.lands.length - 1], through = Math.abs(turnTo(door.a, th)) < 0.15; if (n.kind === "nest") return [0, Math.abs(turnTo(n.a, th)) < 0.3 ? TURN.hi - 0.2 : 0.9]; if (n.turn) return [this.solid(this.nest) && n.n === this.L.top ? 0 : TURN.lo + 0.12, TURN.hi - 0.18];
    if (n.kind === "floor") { const up = this.nodes.some((s) => s.turn && this.solid(s) && s.y > this.me.y + STEP && s.y < this.me.y + 1.4 && Math.abs(turnTo(s.a, th)) < s.hw + 0.12); return [up ? TURN.hi + 0.2 : 0, through ? LANE[1] - 0.22 : IN]; }
    return [n === door && through ? 0 : TOWER + 0.3, n.land === 0 ? LANE[1] - 0.22 + (n.hi - LANE[1]) * clamp((n.hw - 0.1 - Math.abs(turnTo(n.a, th))) / 0.12) : n.hi - 0.22];
  }
  /** A landing has a railing at each end where no step begins. */
  rails(th) { const n = this.node; if (n.land === undefined || !this.me.on) return th; const d = turnTo(n.a, th), most = n.hw - 0.05; return d > most && !n.right ? n.a + most : d < -most && !n.left ? n.a - most : th; }
  walls(m) {
    let r = Math.hypot(m.x, m.z), th = Math.atan2(m.x, m.z); const was = this.th ?? th, r0 = this.r ?? r, turn = turnTo(was, th); if (r > 0.7) { const c = Math.cos(turn), s = Math.sin(turn), { vx, vz } = m; m.vx = vx * c + vz * s; m.vz = vz * c - vx * s; } // holding one direction follows the tower around
    { const a = this.rails(th); if (a !== th) { th = a; m.vx = m.vz = 0; m.pushed = m.on; } } const [lo, hi] = this.sides(th); if (r < lo || r > hi) { r = r < lo ? Math.min(lo, Math.max(r, r0 + 0.05)) : Math.max(hi, Math.min(r, r0 - 0.05)); const x = Math.sin(th), z = Math.cos(th), out = m.vx * x + m.vz * z; m.vx -= out * x; m.vz -= out * z; }
    const idle = Math.hypot(this.input.x, this.input.z) < 0.12; if (m.on && (this.L.edge || this.held || idle)) { const [x, z] = polar(th, r), g = this.ground(x, z, m.y); if (!g || g.y < m.y - STEP) { th = was; r = clamp(r0, lo, hi); m.vx = m.vz = 0; m.pushed = m.on; if (!this.held && !idle && (!this.edged || this.t - this.edged > 5)) { this.edged = this.t; this.say("edge"); } } } // in Easy she stops where the steps stop, and nobody slides off after a jump or after letting go
    [m.x, m.z] = polar(th, r); this.th = th; this.r = r;
  }
  /** If she is about to land just beside a step, she lands on it. */
  help(dt) {
    const m = this.me, r = this.r || MID, s = Math.sin(this.th), c = Math.cos(this.th), along = m.vx * c - m.vz * s;
    if (m.glide && !this.input.to) for (const i of this.node.near) { const n = this.nodes[i], d = turnTo(this.th, n.a) * r, w = Math.sign(turnTo(this.node.a, n.a)); if (!(n.hop || (n.land && this.node.hop)) || !this.solid(n) || w * along < 0 || m.y < n.y + 0.02) continue; const t = Math.max(0.1, (m.y - n.y) / SINK), most = Math.max(0, w * d + n.hw * r * 0.35) / t; if (w * along > most) { const k = (w * along - most) * w * (1 - Math.exp(-dt * 40)); m.vx -= c * k; m.vz += s * k; } return; } // Noor sets her down on the next step, not behind it
    for (const n of this.nodes) { const h = m.y - n.y; if (h < 0.02 || h > 1.6 || !(n.hop || n.land) || !this.solid(n)) continue; const t = m.glide ? h / SINK : (m.vy + Math.sqrt(m.vy * m.vy + 2 * FALL * h)) / FALL; if (t > 0.8 || t < 0.02) continue; const d = turnTo(this.th, n.a) * r - along * t, half = n.hw * r; if (Math.abs(d) < half * 0.8 || Math.abs(d) > half + this.L.help) continue; const k = ((Math.abs(d) - half * 0.6) * Math.sign(d) / Math.max(t, 0.08)) * (1 - Math.exp(-dt * 16)); m.vx += c * k; m.vz -= s * k; return; }
  }

  // ---- The steps that come and go ----
  /** Which steps can show from here, and how far along the stair each of them is. */
  look() {
    const n = this.node, most = n.kind === "floor" || n.turn ? this.L.last : this.L.reach, far = new Map([[n.i, 0]]), row = [n];
    while (row.length) { const a = row.shift(), d = far.get(a.i); if (d >= most || (a !== n && a.firm && a.kind !== "step")) continue; for (const i of a.near) { const b = this.nodes[i]; if (far.has(i) || (n.kind !== "step" && a === n && b.y < n.y)) continue; far.set(i, d + 1); row.push(b); } }
    this.far = far; this.farthest = Math.max(0, ...[...far].filter(([i]) => !this.nodes[i].firm).map(([, d]) => d)); this.hush = 0; this.new = 0;
  }
  /** True when everything that can show from here is there. */
  get ready() { return this.hush > FIRST + this.farthest * this.L.pace + 0.45; }
  breathe(dt) {
    const m = this.me, i = this.input, quiet = m.on && !i.to && Math.hypot(i.x, i.z) < 0.12 && Math.hypot(m.vx, m.vz) < 0.3; this.quiet = quiet;
    if (quiet) { this.rush = 0; this.hush += dt; if (this.hush > 0.2 && this.safeNode !== this.node) { this.safeNode = this.node; } if (this.hush > 0.2) this.safe = [m.x, m.y, m.z]; } else { this.hush = 0; this.new = 0; this.rush += dt; }
    for (const n of this.nodes) {
      if (n.firm) continue; const d = this.far.get(n.i), was = n.k;
      if (quiet && d !== undefined) { if (this.hush > (d ? FIRST + (d - 1) * this.L.pace : 0)) n.k = Math.min(1, n.k + dt / 0.5); if (was <= SOLID && n.k > SOLID) { if (!this.new++) this.stops++; this.say("step", { i: n.i, n: n.n, d }); } }
      else if (quiet || this.rush > 0.35) { n.k = Math.max(0, n.k - dt / this.L.fade); if (was > SOLID && n.k <= SOLID) this.say("gone", { i: n.i, under: n === m.on }); }
    }
  }

  // ---- Where to go next, for Noor's hint and for the robot ----
  /** The nodes from one to another. */
  path(a, b) { const from = new Map([[a.i, -1]]), row = [a.i]; while (row.length && !from.has(b.i)) { const q = row.shift(); for (const j of this.nodes[q].near) if (!from.has(j)) { from.set(j, q); row.push(j); } } const out = []; for (let i = b.i; i !== undefined && i >= 0; i = from.get(i)) out.unshift(this.nodes[i]); return out; }
  goal() {
    const n = this.node, to = (q, more) => { const [x, z] = this.spot(q); return { x, y: q.y, z, node: q.i, ...more }; }; if (n.kind === "nest") return to(n, { id: "nest" }); const at = this.main.indexOf(n);
    if (at < 0) return to(this.lands[n.f], { back: true }); let j = at; while (this.main[j + 1] && this.solid(this.main[j + 1]) && j - at < this.L.reach) { j++; if (this.main[j].kind !== "step") break; } return j === at ? to(this.main[at + 1], { wait: true }) : to(this.main[j]);
  }

  update(dt) {
    this.t += dt; const m = this.me; if (this.phase === "fall") { this.lift(dt); if (this.phase === "walk") { this.th = Math.atan2(m.x, m.z); this.r = Math.hypot(m.x, m.z); m.on = this.safeNode; this.node = this.safeNode; this.look(); } }
    else if (this.phase === "walk") {
      if (Math.hypot(this.input.x, this.input.z) < 0.12 || this.input.pressed) this.held = false; this.move(dt); if (m.on && m.on !== this.node) { this.node = m.on; this.look(); if (m.on.kind === "floor" && !this.first.top) { this.first.top = true; this.say("top"); } if (m.on.turn && !this.first.turn) { this.first.turn = true; this.say("last"); } if (m.on.end) this.say("end", { i: m.on.i }); }
      this.breathe(dt); if (m.on && !this.solid(m.on)) m.on = null;
      const low = Math.max(...this.nodes.filter((n) => n.firm && n.y < this.safe[1] - 0.2 && this.over(n, this.r, this.th)).map((n) => n.y), -99); if (m.y < Math.max(low - 0.5, this.safe[1] - 2.3)) this.catch();
      if (this.node.kind === "nest" && this.quiet) { if (!this.sat) { this.sat = true; this.say("sit"); } this.calm += dt; if (this.calm >= this.L.need) { this.phase = "awake"; this.say("awake"); } } else { if (this.calm > 1) this.say("moved"); this.calm = 0; }
    }
    this.input.pressed = false;
  }
  /** Falling never hurts: a small cloud carries her back to where she last stood still, and that step waits for her. */
  catch() { const m = this.me; this.say("fall", { x: m.x, y: m.y, z: m.z }); this.phase = "fall"; this.fallT = 0; this.from = { x: m.x, z: m.z, y: m.y }; m.glide = false; m.on = null; this.input.to = null; if (!this.safeNode.firm) this.safeNode.k = 1; this.calm = 0; }
  touch(g, hard) { this.say("ground", { hard, i: g.i, hop: g.hop }); this.held = Math.hypot(this.input.x, this.input.z) > 0.12; }

  /** Walks up the stair to the place that was tapped, and jumps where the steps are far apart. */
  aim(m, i) {
    const t = i.to, stop = { x: 0, z: 0 }, end = () => ((i.to = null), stop), th = this.th, r = this.r, s = Math.sin(th), c = Math.cos(th); t.time = (t.time || 0) + 1 / 60; if (t.time > 20) return end();
    const goal = t.node !== undefined ? this.nodes[t.node] : this.ground(t.x, t.z, t.y ?? 99); if (!goal) return end(); t.node = goal.i; const go = (along, out) => { const l = Math.max(1, Math.hypot(along, out)); return { x: (c * along + s * out) / l, z: (-s * along + c * out) / l }; };
    if (!m.on) { // in the air: on to the next step, not farther
      const n = t.hop ? this.nodes[t.hop] : this.node, d = turnTo(th, n.a) * r, far = Math.abs(d), h = Math.max(0, m.y - n.y), fall = (m.vy + Math.sqrt(Math.max(0, m.vy * m.vy + 2 * FALL * h))) / FALL, slow = (m.vy > 0 ? m.vy / FALL : 0) + (h + (m.vy > 0 ? (m.vy * m.vy) / (2 * FALL) : 0)) / SINK, hold = m.vy > 0 || far > RUN * fall + 0.05, time = hold && m.vy < 0.2 ? slow : fall, v = clamp(far / Math.max(0.12, time), 0, FLY) / (hold ? FLY : RUN); return { ...go(Math.sign(d) * v, clamp((MID - r) * 2, -0.4, 0.4)), hold, top: RUN };
    }
    const here = this.node; if (here === goal) { // the last bit, to the very spot
      const exact = goal.kind === "land" || goal.kind === "floor", T = exact ? t : (() => { const [x, z] = this.spot(goal); return { x, z }; })(); const [lo, hi] = this.sides(th); const a = goal.kind === "nest" ? th : Math.atan2(T.x, T.z), d = turnTo(th, a) * r, out = clamp(Math.hypot(T.x, T.z), goal.kind === "nest" ? 0 : lo, hi) - r; if ((Math.abs(d) < 0.1 && Math.abs(out) < 0.12) || m.pushed || (goal.kind === "nest" && r < 0.25)) return end(); return go(clamp(d * 3, -1, 1), clamp(out * 3, -1, 1));
    }
    const way = this.path(here, goal), n = way[1]; if (!this.solid(n)) { this.say("soon"); return end(); } if (n.hop && Math.min(n.firm ? 1 : n.k, here.firm ? 1 : here.k) < 0.5) return end(); // these are too thin to jump on now, so she stops and lets them come back
    if (here.kind === "floor" && n.turn) { const a = n.a - this.dir * 0.42, d = turnTo(th, a) * r; if (Math.abs(d) > 0.35 && r > TURN.hi) return go(clamp(d * 3, -1, 1), clamp((3.2 - r) * 3, -1, 1)); if (r > TURN.mid + 0.2) return go(clamp(d * 3, -1, 1), -1); return go(clamp(turnTo(th, n.a) * r * 3, -1, 1), clamp((TURN.mid - r) * 3, -1, 1)); }
    if (n.kind === "nest") return go(0, -1); if (here.kind === "nest") return go(clamp(turnTo(th, n.a) * 2, -1, 1), 1); if (n.kind === "floor" && here.kind === "land") { const d = turnTo(th, here.a) * r; return go(clamp(d * 4, -1, 1), Math.abs(d) < 0.4 ? -1 : 0); } if (here.kind === "floor") { const d = turnTo(th, n.a) * r; return go(clamp(d * 3, -1, 1), Math.abs(d) < 0.3 ? 1 : clamp((3.4 - r) * 3, -1, 1)); }
    const d = turnTo(th, n.a) * r, lane = clamp(((n.turn ? TURN.mid : MID) - r) * 3, -0.6, 0.6); if (n.hop || here.hop) { const edge = Math.abs(d) - n.hw * r, far = here.land === undefined ? 2.6 : 2.3; if (Math.abs(d) < far || edge < 1.45) { t.hop = n.i; return { ...go(Math.sign(d), lane), press: true, hold: true }; } }
    return go(Math.sign(d), lane);
  }
}
