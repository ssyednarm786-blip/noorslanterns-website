// The rules of the Star Well: a deep round shaft, and everything that the other four places have taught. Nothing here draws
// anything.
//
// She climbs around the inside of the wall. A place is an angle, a distance from the middle and a height, as in the Quiet
// Stair: angle 0 looks to larger z. The camera stands in the shaft, so a smaller angle is to the right on the screen, and
// that is the way up. The climb is a list of `nodes`, in parts:
//   still   steps that nobody can see. The pool shows them while its water is still        (Mirror Lake)
//   rings   platforms on old brass rails. They move one place each time she stands still   (the Ring House)
//   quiet   steps that come while she stands still, and slowly fade when she rushes         (the Quiet Stair)
//   thanks  planks that grow from thank-yous, with the pictures of her own bridge           (the Bridge of Thanks)
//   both    a platform that moves and steps that come, together, just below the top
import { FALL, FLY, RUN, SINK, STEP, Walker, clamp, smooth, turnTo } from "./walker.js";
import { PICTURES, dice, shuffle } from "./bridge.js";

export const WALL = 7.4, LANE = [5.5, 7.35], MID = 6.35, POOL = 3.6, RIM = 9.3, SEAT = 1.35, BEAM = 0.8, STARUP = 1.95, UP = -1;
/** The water of the pool lies at 0, and the floor beside it at GROUND. */
export const GROUND = 0.3, RISE = 0.28, HOP = 0.4, PITCH = 0.16, SLOT = 0.44, LEDGE = 0.25, PLANK = 0.205, LIFT = 1.15;
/** edge: she stops where the way stops. calm: how long the pool needs. beat: how long a platform waits. gap: how far the
 *  planks are apart. still: how many steps, and where other steps begin that lead nowhere: [angle, how many].
 *  rings: for each platform its first place, its last place and where in its rhythm it begins. */
export const LEVELS = {
  easy: { edge: true, help: 0.6, need: 2.6, calm: 1.5, pace: 0.26, fade: 7, reach: 6, beat: 1.5, gap: 0, foot: -0.22, plan: [["still", 6, []], ["rings", [[0, 3, 0]]], ["thanks", 3], ["quiet", 8]] },
  medium: { edge: false, help: 0.42, need: 3, calm: 2.2, pace: 0.32, fade: 4.5, reach: 5, beat: 1.4, gap: 0.6, foot: 1.75, plan: [["still", 7, [[-0.45, 3]]], ["rings", [[0, 2, 0], [3, 5, 2]]], ["quiet", 8], ["thanks", 4], ["both", [0, 2, 0], 5]] },
  tricky: { edge: false, help: 0.28, need: 3.4, calm: 2.9, pace: 0.38, fade: 2.8, reach: 5, beat: 1.3, gap: 0.95, foot: 2.9, plan: [["still", 8, [[-0.45, 3], [1.35, 4]]], ["rings", [[0, 1, 0], [2, 4, 3], [5, 8, 5]]], ["quiet", 9], ["thanks", 5], ["both", [0, 3, 0], 6]] },
};
export const HARD = Object.keys(LEVELS);
export const polar = (a, r) => [Math.sin(a) * r, Math.cos(a) * r];
const SOLID = 0.14, FIRST = 0.3, MOVE = 0.95;

/** The whole climb of one level, from the pool to the star. */
export function build(L) {
  const nodes = [], add = (o) => { const n = { k: o.firm ? 1 : 0, near: [], main: true, i: nodes.length, lo: LANE[0], hi: LANE[1], ...o }; Object.defineProperty(n, "top", { get: () => n.y }); nodes.push(n); return n; }, join = (a, b) => { a.near.push(b.i); b.near.push(a.i); };
  const floor = add({ kind: "floor", a: 0, y: GROUND, hw: 9, lo: POOL, hi: WALL, part: 0, firm: true }), ledges = [floor], rings = []; let last = floor, y = GROUND, edge = L.foot, gap = L.gap / MID;
  const flight = (from, start, y0, many, part, seen, main) => { let l = from, e = start, h = y0; for (let n = 1; n <= many; n++) { h += RISE; const s = add({ kind: "step", a: e + UP * (PITCH / 2), y: h, hw: PITCH / 2, part, n, seen, main, foot: start, end: !main && n === many }); e += UP * PITCH; join(l, s); l = s; } return [l, e, h]; };
  L.plan.forEach(([kind, x, more], p) => {
    if (kind === "still") { for (const [a, many] of more) flight(floor, a, GROUND, many, p, true, false); [last, edge, y] = flight(floor, edge, GROUND, x, p, true, true); }
    else if (kind === "quiet") [last, edge, y] = flight(last, edge, y, x, p, false, true);
    else if (kind === "thanks") for (let n = 0; n < x; n++) { edge += UP * gap; const hop = L.gap > 0; y += hop ? HOP : RISE; const s = add({ kind: "plank", a: edge + UP * PLANK, y, hw: PLANK, part: p, n: n + 1, plank: n, hop }); edge += UP * PLANK * 2; join(last, s); last = s; }
    else { const list = kind === "both" ? [x] : x, first = list[0][0]; for (const [lo, hi, phase] of list) { y += RISE; const a0 = edge, r = add({ kind: "ring", part: p, lo2: lo, hi2: hi, phase, first, y0: y, a0, hw: SLOT / 2, firm: true, beats: 0 }); r.at = (s) => [a0 + UP * SLOT * (s - first + 0.5), r.y0 + LIFT * (s - lo)]; r.slot = r.from = place(r, 0); [r.a, r.y] = r.at(r.slot); rings.push(r); join(last, r); last = r; y += LIFT * (hi - lo); } edge += UP * SLOT * (list[list.length - 1][1] - first + 1); if (kind === "both") [last, edge, y] = flight(last, edge, y, more, p, false, true); }
    const end = p === L.plan.length - 1, jump = kind === "thanks" && L.gap > 0; edge += UP * (jump ? gap : 0); y += jump ? HOP : RISE; const l = add({ kind: "ledge", a: edge + UP * LEDGE, y, hw: LEDGE, part: p + 1, ledge: p + 1, firm: true, next: end ? "top" : L.plan[p + 1][0], hop: jump, peak: end }); edge += UP * LEDGE * 2; join(last, l); ledges.push(l); last = l;
  });
  floor.next = L.plan[0][0]; floor.ledge = 0; const H = y, part = L.plan.length + 1, rim = add({ kind: "rim", a: last.a, y: H, hw: 9, lo: WALL - 0.1, hi: RIM, part, firm: true }), beam = add({ kind: "beam", a: last.a + UP * 0.72, y: H, hw: 9, lo: SEAT - 0.2, hi: WALL + 0.05, part, firm: true }), seat = add({ kind: "seat", a: beam.a, y: H, hw: 9, lo: 0, hi: SEAT, part, firm: true }); join(last, rim); join(rim, beam); join(beam, seat);
  return { nodes, ledges, rings, rim, beam, seat, floor, H, main: nodes.filter((n) => n.main), planks: nodes.filter((n) => n.kind === "plank") };
}
/** In which place a platform is after so many turns: up, and down again. */
export function place(r, n) { const l = r.hi2 - r.lo2, p = (((n + r.phase) % (2 * l)) + 2 * l) % (2 * l); return r.lo2 + (p <= l ? p : 2 * l - p); }

export class StarWell extends Walker {
  constructor(level = "easy", from = {}, seed = 1) {
    super(); this.level = level; this.L = LEVELS[level]; Object.assign(this, build(this.L)); this.phase = "walk"; this.hush = 0; this.rush = 0; this.stops = 0; this.still = 0; this.moving = 0; this.wait = 0; this.seed = from.seed ?? seed; this.turn = 0; this.mark = 1; this.offer = null; this.fly = null;
    this.own = (from.own || []).filter((p) => PICTURES.includes(p)); this.picks = []; (from.picks || []).filter((p) => PICTURES.includes(p)).slice(0, this.planks.length).forEach((p, i) => this.grow(this.planks[i], p)); this.land(clamp(from.at || 0, 0, this.ledges.length - 1));
  }
  grow(s, id) { s.pic = id; s.made = true; s.k = 1; this.picks.push(id); }
  land(n) { const p = this.ledges[n], a = n ? p.a : 0, r = n ? MID : 5.4, [x, z] = polar(a, r), m = this.me; Object.assign(m, { x, z, y: p.y, vx: 0, vy: 0, vz: 0, a: n ? a + UP * 1.57 : 0, air: 0, glide: false, on: p }); this.th = a; this.r = r; this.node = this.safeNode = p; this.reached = n; this.safe = [x, p.y, z]; this.look(); }
  solid(n) { return n.firm || n.made || (n.kind === "step" && n.k > SOLID); }
  /** Can she go straight from one node to the next now? A platform only meets its neighbors at the ends of its rail. */
  linked(a, b) { if (!a.near.includes(b.i)) return false; for (const [r, o] of [[a, b], [b, a]]) if (r.kind === "ring") { if (this.moving && r.part === this.busy) return false; if (r.slot !== (o.i < r.i ? r.lo2 : r.hi2)) return false; } return true; }

  // ---- The ground ----
  over(n, r, th) {
    if (r < n.lo - 0.03 || r > n.hi + 0.03) return false; if (n.kind === "beam") return Math.abs(Math.sin(turnTo(n.a, th))) * r <= BEAM; return n.hw > 4 || Math.abs(turnTo(n.a, th)) <= n.hw + (n.hop ? 0.012 : 0.007);
  }
  ground(x, z, y) { const r = Math.hypot(x, z), th = Math.atan2(x, z); let best = null; for (const n of this.nodes) if (n.y <= y + STEP && (!best || n.y > best.y) && this.solid(n) && this.over(n, r, th)) best = n; return best; }
  /** On the crossing beam: how far she is beside its middle. */
  beside(th, r) { return Math.sin(turnTo(this.beam.a, th)) * r; }
  /** How near to the middle and how far out she can be. There is a soft railing on the open side, so nobody falls sideways. */
  sides(th, r) {
    const n = this.node, across = Math.abs(this.beside(th, r)) < BEAM - 0.24, top = this.ledges[this.ledges.length - 1], door = Math.abs(turnTo(top.a, th)) < top.hw - 0.03; if (n.kind === "floor") return [POOL + 0.42, WALL - 0.3];
    if (n.kind === "rim") return [across ? 0 : door ? LANE[0] + 0.25 : WALL + 0.12, RIM - 0.3]; if (n === top) return [LANE[0] + 0.25, door ? RIM - 0.3 : WALL - 0.25]; if (n.kind === "beam") return [0, RIM - 0.3]; if (n.kind === "seat") return [0, across ? RIM - 0.3 : SEAT - 0.24]; return [LANE[0] + 0.25, WALL - 0.25];
  }
  walls(m) {
    let r = Math.hypot(m.x, m.z), th = Math.atan2(m.x, m.z); const was = this.th ?? th, r0 = this.r ?? r, turn = turnTo(was, th); if (r > 3) { const c = Math.cos(turn), s = Math.sin(turn), { vx, vz } = m; m.vx = vx * c + vz * s; m.vz = vz * c - vx * s; } // holding one direction follows the wall around
    if (this.node.kind === "beam" && r > 0.3) { const b = this.beside(th, r), most = r < SEAT ? 9 : BEAM - 0.2; if (Math.abs(b) > most) { const l = Math.sqrt(Math.max(0, r * r - b * b)), k = Math.cos(turnTo(this.beam.a, th)) < 0 ? -1 : 1, [x, z] = polar(this.beam.a, l * k), q = clamp(b, -most, most); m.x = x + Math.cos(this.beam.a) * q; m.z = z - Math.sin(this.beam.a) * q; r = Math.hypot(m.x, m.z); th = Math.atan2(m.x, m.z); } }
    const [lo, hi] = this.sides(th, r); if (r < lo || r > hi) { r = r < lo ? Math.min(lo, Math.max(r, r0 + 0.05)) : Math.max(hi, Math.min(r, r0 - 0.05)); if (r < lo && r0 >= lo - 1e-6) r = lo; if (r > hi && r0 <= hi + 1e-6) r = hi; const x = Math.sin(th), z = Math.cos(th), out = m.vx * x + m.vz * z; m.vx -= out * x; m.vz -= out * z; }
    const idle = Math.hypot(this.input.x, this.input.z) < 0.12, kind = this.node.kind; if (m.on && (this.L.edge || this.held || idle || kind === "ledge" || kind === "ring")) { const [x, z] = polar(th, r), g = this.ground(x, z, m.y); if (!g || g.y < m.y - STEP) { th = was; r = clamp(r0, lo, hi); m.vx = m.vz = 0; m.pushed = m.on; if (!this.held && !idle && (!this.edged || this.t - this.edged > 6)) { this.edged = this.t; this.say("edge", { next: this.ahead?.kind }); } } }
    [m.x, m.z] = polar(th, r); this.th = th; this.r = r;
  }
  /** What comes after the place where she stands. */
  get ahead() { const j = this.main.indexOf(this.node); return j < 0 ? null : this.main[j + 1]; }
  /** If she is about to come down just beside something, she comes down on it. */
  help(dt) {
    const m = this.me, r = this.r || MID, s = Math.sin(this.th), c = Math.cos(this.th), along = m.vx * c - m.vz * s;
    if (m.glide && !this.input.to) for (const i of this.node.near) { const n = this.nodes[i], d = turnTo(this.th, n.a) * r, w = Math.sign(turnTo(this.node.a, n.a)); if (n.hw > 4 || !(n.hop || this.node.hop) || !this.solid(n) || w * along < 0 || m.y < n.y + 0.02) continue; const t = Math.max(0.1, (m.y - n.y) / SINK), most = Math.max(0, w * d + n.hw * r * 0.35) / t; if (w * along > most) { const k = (w * along - most) * w * (1 - Math.exp(-dt * 40)); m.vx -= c * k; m.vz += s * k; } return; } // Noor sets her down on the next plank, not behind it
    for (const n of this.nodes) { const h = m.y - n.y; if (n.hw > 4 || h < 0.02 || h > 1.6 || !(n.hop || n.ledge || n.kind === "ring") || !this.solid(n)) continue; const t = m.glide ? h / SINK : (m.vy + Math.sqrt(m.vy * m.vy + 2 * FALL * h)) / FALL; if (t > 0.8 || t < 0.02) continue; const d = turnTo(this.th, n.a) * r - along * t, half = n.hw * r; if (Math.abs(d) < half * 0.8 || Math.abs(d) > half + this.L.help) continue; const k = ((Math.abs(d) - half * 0.6) * Math.sign(d) / Math.max(t, 0.08)) * (1 - Math.exp(-dt * 16)); m.vx += c * k; m.vz -= s * k; return; }
  }

  // ---- Everything that waits for her to wait ----
  /** Which quiet steps can come from here, and how far along the way each of them is. */
  look() { const n = this.node, far = new Map([[n.i, 0]]), row = [n]; while (row.length) { const a = row.shift(), d = far.get(a.i); if (d >= this.L.reach || (a !== n && a.kind !== "step")) continue; for (const i of a.near) { const b = this.nodes[i]; if (far.has(i) || b.seen || b.kind !== "step" || (n.kind !== "step" && a === n && b.y < n.y) || (a.kind === "ring" && !this.linked(a, b))) continue; far.set(i, d + 1); row.push(b); } } this.far = far; this.farthest = Math.max(0, ...far.values()); this.hush = 0; this.new = 0; }
  /** True when everything that can come here has come. */
  get ready() { return this.hush > (this.farthest ? FIRST + this.farthest * this.L.pace + 0.45 : 0.2); }
  breathe(dt) {
    const m = this.me, i = this.input, quiet = m.on && !i.to && Math.hypot(i.x, i.z) < 0.12 && Math.hypot(m.vx, m.vz) < 0.3; this.quiet = quiet; if (quiet) { this.rush = 0; this.hush += dt; if (this.hush > 0.2 && this.solid(this.node)) { this.safeNode = this.node; this.safe = [m.x, m.y, m.z]; } } else { this.hush = 0; this.new = 0; this.rush += dt; }
    // the pool
    if (this.node.kind === "floor") { const was = this.still; this.still = clamp(this.still + (quiet ? dt / this.L.calm : -dt * (m.on ? 1.6 : 0.6))); if (this.still >= 1 && was < 1) for (const a of new Set(this.nodes.filter((n) => n.seen && !n.shown && Math.abs(turnTo(this.th, n.foot + UP * 0.2)) < 1.25).map((n) => n.foot))) { const way = this.nodes.filter((n) => n.seen && n.foot === a); way.forEach((n) => (n.shown = this.t)); this.stops++; this.say("found", { right: way[0].main, a }); } } else this.still = clamp(this.still + dt * 0.4);
    for (const n of this.nodes) {
      if (n.kind !== "step") continue; if (n.seen) { if (n.shown !== undefined && n.k < 1 && this.t - n.shown > 0.25 + n.n * 0.13) { if (!n.k) this.say("step", { i: n.i, n: n.n }); n.k = Math.min(1, n.k + dt / 0.6); } continue; }
      const d = this.far.get(n.i), was = n.k; if (quiet && d !== undefined) { if (this.hush > (d ? FIRST + (d - 1) * this.L.pace : 0)) n.k = Math.min(1, n.k + dt / 0.5); if (was <= SOLID && n.k > SOLID) { if (!this.new++) this.stops++; this.say("step", { i: n.i, n: n.n, d, quiet: true }); } } else if (quiet || this.rush > 0.35) { n.k = Math.max(0, n.k - dt / this.L.fade); if (was > SOLID && n.k <= SOLID) this.say("gone", { i: n.i, under: n === m.on }); }
    }
    this.rails(dt, quiet);
  }
  /** The platforms: one place on, each time that she stands still long enough. */
  rails(dt, quiet) {
    const n = this.node, m = this.me, part = n.kind === "ring" ? n.part : n.next === "rings" || n.next === "both" ? n.part : null;
    if (this.moving) { this.moving = Math.min(1, this.moving + dt / MOVE); const e = smooth(0, 1, this.moving); for (const r of this.rings) if (r.part === this.busy) { const to = place(r, r.beats + 1), a = r.a, y = r.y; [r.a, r.y] = r.at(r.from + (to - r.from) * e); if (m.on === r) { this.th += r.a - a; [m.x, m.z] = polar(this.th, this.r); m.a += r.a - a; m.y = r.y; this.safe = [m.x, m.y, m.z]; } if (this.moving >= 1) { r.beats++; r.slot = r.from = to; [r.a, r.y] = r.at(to); if (m.on === r) m.y = r.y; } void y; } if (this.moving >= 1) { this.moving = 0; this.look(); this.say("stop", { part: this.busy, meet: n.kind === "ring" && !!this.ahead && this.linked(n, this.ahead) }); } return; }
    if (part === null || !quiet) { this.wait = 0; return; } const more = n.kind === "ring" && n.slot === n.hi2 && this.ahead?.kind === "step" ? FIRST + this.farthest * this.L.pace + 1.2 : 0; this.wait += dt; if (this.wait > this.L.beat + more) { this.wait = 0; this.moving = 1e-6; this.busy = part; this.stops += n.kind === "ring" ? 0 : 1; this.say("turn", { part, on: n.kind === "ring" }); }
  }

  // ---- The thank-yous ----
  /** Three pictures. They come from her own bridge, as long as there are enough of them. */
  three(n) { const R = dice(this.seed, n, this.turn, 7), left = (l) => l.filter((p) => !this.picks.includes(p)), own = left(this.own); return shuffle(own.length >= 3 ? own : left(PICTURES), R).slice(0, 3); }
  show(dt) {
    const m = this.me, next = this.ahead, n = this.node, P = this.picks.length, key = m.on === n && !this.fly && next?.kind === "plank" && !next.made ? `plank ${P} ${this.turn}` : null; let o = this.offer; if (key && o?.key !== key && (!o || o.k <= 0.02)) o = this.offer = { key, k: 0, slot: next, pics: this.three(P), ask: "carry", like: (dice(this.seed, P, 5)() * 3) | 0 };
    if (!o) return; const want = o.key === key; o.k = clamp(o.k + (want ? dt / 0.7 : -dt / 0.5)); if (want && !o.said) { o.said = true; this.say("offer", { ask: o.ask }); } if (!want && o.k <= 0 && o.key !== key) this.offer = null; const q = (UP * turnTo(n.a, this.th)) / n.hw; this.mark = q < -0.3 ? 0 : q > 0.36 ? 2 : 1;
  }
  others() { if (!this.offer || this.offer.k < 0.5) return false; this.turn++; this.say("others"); return true; }
  choose(i) { const o = this.offer; if (!o || o.k < 0.55 || !o.pics[i]) return; const id = o.pics[i]; this.offer = null; o.slot.pic = id; this.fly = { id, i, o, slot: o.slot, t: 0 }; this.say("thanks", { id, n: this.picks.length + 1 }); }

  // ---- Where to go next, for Noor's hint and for the robot ----
  spot(n) { if (n.kind === "rim") return polar(this.beam.a, WALL + 0.8); if (n.kind === "beam") return polar(n.a, 4); if (n.kind === "seat") return [0, 0]; if (n.kind === "floor") return polar(this.L.foot - UP * 0.45, MID); return polar(n.a, MID); }
  /** The nodes from one to another. */
  path(a, b) { const from = new Map([[a.i, -1]]), row = [a.i]; while (row.length && !from.has(b.i)) { const q = row.shift(); for (const j of this.nodes[q].near) if (!from.has(j)) { from.set(j, q); row.push(j); } } const out = []; for (let i = b.i; i !== undefined && i >= 0; i = from.get(i)) out.unshift(this.nodes[i]); return out; }
  goal() {
    const n = this.node, o = this.offer, to = (q, more) => { const [x, z] = this.spot(q); return { x, y: q.y, z, node: q.i, ...more }; }; if (o?.k > 0.55) return to(o.slot, { pic: o.like, y: o.slot.y + 0.8 }); if (n.kind === "seat") return to(n, { id: "star" }); let j = this.main.indexOf(n); if (j < 0) return to(this.floor, { back: true });
    if (n.kind === "floor" && !this.solid(this.main[1])) return to(n, { wait: Math.abs(turnTo(this.th, this.L.foot + UP * 0.2)) < 0.95 }); const at = j; while (this.main[j + 1] && this.solid(this.main[j + 1]) && this.linked(this.main[j], this.main[j + 1]) && j - at < this.L.reach) { j++; if (this.main[j].kind !== "step") break; } return j === at ? to(this.main[at + 1], { wait: true }) : to(this.main[j]);
  }

  update(dt) {
    this.t += dt; const m = this.me, i = this.input;
    if (this.phase === "fall") { this.lift(dt); if (this.phase === "walk") { this.th = Math.atan2(m.x, m.z); this.r = Math.hypot(m.x, m.z); m.on = this.node = this.safeNode; this.look(); } }
    else if (this.phase === "walk") {
      if (this.offer?.k > 0.55) { if (i.pick !== undefined) this.choose(i.pick); else if (i.pressed) this.choose(this.mark); if (i.pressed) { i.pressed = false; i.jump = false; } } i.pick = undefined; if (Math.hypot(i.x, i.z) < 0.12 || i.pressed) this.held = false; this.move(dt);
      if (m.on && m.on !== this.node) { this.node = m.on; this.look(); if (m.on.end) this.say("end", { i: m.on.i }); if (m.on.ledge > this.reached) { this.reached = m.on.ledge; this.say("ledge", { n: m.on.ledge, next: m.on.next }); } } this.breathe(dt); if (m.on && !this.solid(m.on)) m.on = null;
      const low = Math.max(-99, ...this.nodes.filter((n) => n.firm && n.y < this.safe[1] - 0.2 && this.over(n, this.r, this.th)).map((n) => n.y)); if (m.y < Math.max(low - 0.5, this.safe[1] - 2.3)) this.catch();
      if (this.node.kind === "seat" && this.quiet) { if (!this.sat) { this.sat = true; this.say("sit"); } this.calm += dt; if (this.calm >= this.L.need) { this.phase = "awake"; this.say("awake"); } } else { if (this.calm > 1) this.say("moved"); this.calm = 0; }
    }
    if (this.phase !== "awake") this.show(dt); if (this.fly && (this.fly.t += dt / 1.25) >= 1) { const s = this.fly.slot; this.fly = null; this.grow(s, s.pic); this.say("plank", { i: s.plank }); } i.pressed = false;
  }
  /** Falling never hurts: a small cloud carries her back to where she last stood still, and that place waits for her. */
  catch() { const m = this.me, n = this.safeNode; this.say("fall", { x: m.x, y: m.y, z: m.z }); if (n.kind === "ring") { const [x, z] = polar(n.a, MID); this.safe = [x, n.y, z]; } this.phase = "fall"; this.fallT = 0; this.from = { x: m.x, z: m.z, y: m.y }; m.glide = false; m.on = null; this.input.to = null; if (n.kind === "step") n.k = 1; this.calm = 0; }
  touch(g, hard) { this.say("ground", { hard, i: g.i, plank: g.plank }); this.held = Math.hypot(this.input.x, this.input.z) > 0.12; }

  /** Walks to the place that was tapped, one piece of the way at a time, and jumps where the planks are apart. */
  aim(m, i) {
    const t = i.to, stop = { x: 0, z: 0 }, end = () => ((i.to = null), stop), th = this.th, r = this.r, s = Math.sin(th), c = Math.cos(th); t.time = (t.time || 0) + 1 / 60; if (t.time > 24) return end(); const goal = t.node !== undefined ? this.nodes[t.node] : this.ground(t.x, t.z, t.y ?? 99); if (!goal) return end(); t.node = goal.i;
    const go = (along, out) => { const l = Math.max(1, Math.hypot(along, out)); return { x: (c * along + s * out) / l, z: (-s * along + c * out) / l }; }, here = this.node;
    if (!m.on) { const n = t.hop ? this.nodes[t.hop] : here, d = n.hw > 4 ? 0 : turnTo(th, n.a) * r, far = Math.abs(d), h = Math.max(0, m.y - n.y), fall = (m.vy + Math.sqrt(Math.max(0, m.vy * m.vy + 2 * FALL * h))) / FALL, slow = (m.vy > 0 ? m.vy / FALL : 0) + (h + (m.vy > 0 ? (m.vy * m.vy) / (2 * FALL) : 0)) / SINK, hold = m.vy > 0 || far > RUN * fall + 0.05, time = hold && m.vy < 0.2 ? slow : fall, v = clamp(far / Math.max(0.12, time), 0, FLY) / (hold ? FLY : RUN); return { ...go(Math.sign(d) * v, clamp((MID - r) * 2, -0.4, 0.4)), hold, top: RUN }; }
    /** To an exact place on what she stands on. */
    const exact = (a, R) => { if (r < 2.2 || R < 2.2) { const [x, z] = polar(a, R), dx = x - m.x, dz = z - m.z, l = Math.hypot(dx, dz); if (l < 0.12) return null; const k = clamp(l * 3) / l; return { x: dx * k, z: dz * k }; } const d = turnTo(th, a) * r; if (here.kind === "floor" && Math.abs(d) > 1.6) return go(r < LANE[0] - 0.12 ? Math.sign(d) : 0, clamp((4.75 - r) * 3, -1, 1)); /* beside the pool, not over the first steps */ const out = R - r; return Math.abs(d) < 0.1 && Math.abs(out) < 0.12 ? null : go(clamp(d * 3, -1, 1), clamp(out * 3, -1, 1)); };
    if (here === goal) { if (m.pushed && t.time > 0.3) return end(); const wide = goal.hw > 4 && goal.kind !== "seat", [x, z] = wide || goal.ledge ? [t.x, t.z] : this.spot(goal), [lo, hi] = this.sides(th, r); return exact(goal.kind === "seat" ? th : Math.atan2(x, z), goal.kind === "seat" ? 0 : clamp(Math.hypot(x, z), lo, hi)) || end(); }
    const n = this.path(here, goal)[1]; if (!n) return end(); if (!this.solid(n) || !this.linked(here, n)) { this.say("soon"); return end(); } if (n.hop && n.kind === "step" && n.k < 0.5) return end();
    if (here.kind === "floor") { const foot = n.foot - UP * 0.3, d = turnTo(th, foot) * r; if (Math.abs(turnTo(n.a, th)) < 0.55 && UP * turnTo(n.a, th) < 0 && Math.abs(r - MID) < 0.4) return go(UP, clamp((MID - r) * 3, -0.6, 0.6)); return exact(foot, MID) || go(UP, 0); }
    if (here.kind === "seat") { const a = Math.abs(turnTo(th, this.beam.a)) > 1.57 && r > 0.5 ? this.beam.a + Math.PI : this.beam.a; return exact(a, 3) || stop; } if (n.kind === "seat") { return exact(th, 0) || go(0, -1); }
    if (here.kind === "beam") return exact(this.beam.a, WALL + 0.9) || go(0, 1); if (n.kind === "beam") { const a = Math.abs(turnTo(th, this.beam.a)) < Math.PI / 2 ? this.beam.a : this.beam.a + Math.PI, d = turnTo(th, a) * r; return Math.abs(d) > 0.25 ? go(clamp(d * 3, -1, 1), clamp((WALL + 0.9 - r) * 2, -1, 1)) : go(clamp(d * 3, -1, 1), -1); }
    if (n.kind === "rim") return go(clamp(turnTo(th, here.a) * r * 4, -1, 1), Math.abs(turnTo(th, here.a)) * r < 0.5 ? 1 : 0); if (here.kind === "rim") { const d = turnTo(th, n.a) * r; return Math.abs(d) > 0.4 ? go(clamp(d * 3, -1, 1), clamp((WALL + 0.9 - r) * 2, -1, 1)) : go(clamp(d * 3, -1, 1), -1); }
    const d = turnTo(th, n.kind === "floor" ? here.foot - UP * 0.5 : n.a) * r, lane = clamp((MID - r) * 3, -0.6, 0.6); if (n.hop || here.hop) { const edge = Math.abs(d) - n.hw * r; if (Math.abs(d) < 2.35 || edge < 1.4) { t.hop = n.i; return { ...go(Math.sign(d), lane), press: true, hold: true }; } } return go(Math.sign(d), lane);
  }
}
