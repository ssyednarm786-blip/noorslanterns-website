// The rules of the Ring House: a long glide you steer, an old door that will not be rushed, and three brass rings that turn
// with you on them. Nothing here draws anything.
//
// The hall is round, with its center at 0, 0. A place on it is an angle and a distance: angle 0 looks to the door (larger z).
// Every ring has 12 places, like a clock. A ring star turns the ring it is on by 1, and other rings by 2 or 3, always the same.
import { Walker, clamp, smooth, turnTo } from "./walker.js";

export const SLOTS = 12, SLOT = (Math.PI * 2) / SLOTS;
/** Doors in the fences, as places on their ring. Ai is the inner fence of ring A, Bo the outer fence of ring B, and so on. */
export const LEVELS = {
  easy: { need: 2.0, course: { r: 2.3, amp: 3.4, sway: 0 }, doors: { Ao: [0, 4, 8], Ai: [3, 11], Bo: [3, 6], Bi: [4, 6], Co: [0, 3], Ci: [2, 6] }, start: [3, 9, 11], stars: [[0, 2, [1, 2, 0]], [0, 6, [1, 2, 0]], [0, 10, [1, 2, 0]], [1, 0, [0, 1, 2]], [1, 9, [0, 1, 2]], [2, 9, [0, 0, 1]]] },
  medium: { need: 2.6, course: { r: 1.95, amp: 3.6, sway: 0 }, doors: { Ao: [0, 4, 8], Ai: [11], Bo: [0, 6], Bi: [4], Co: [6, 9], Ci: [5] }, start: [1, 11, 8], stars: [[0, 2, [1, 2, 3]], [0, 6, [1, 2, 3]], [1, 2, [0, 1, 2]], [1, 9, [0, 1, 2]], [2, 1, [0, 0, 1]]] },
  tricky: { need: 3.2, course: { r: 1.7, amp: 4.6, sway: 1.1 }, doors: { Ao: [0, 4, 8], Ai: [1, 10], Bo: [7, 9], Bi: [1], Co: [2, 6], Ci: [0] }, start: [1, 6, 4], stars: [[0, 3, [1, 2, 3]], [0, 6, [-1, -2, -3]], [1, 4, [0, 1, 2]], [1, 11, [0, -1, -2]]] },
};
export const HARD = Object.keys(LEVELS);
/** Where the rings begin and end, and how high they are. Every ring is a small step lower than the one outside it. */
export const RING = [{ id: "outer", in: 6.6, out: 8.9, top: 1.0 }, { id: "middle", in: 4.3, out: 6.25, top: 0.75 }, { id: "inner", in: 2.1, out: 3.95, top: 0.5 }], HEART = { r: 1.85, top: 0.75, bowl: 0.62 }, WALL = 16.6;
const EDGE = [6.42, 4.12, 1.97], HALF = 0.66, MID = RING.map((r) => (r.in + r.out) / 2);
export const TERRACE = { x: 0, z: 20.75, w: 9, d: 8.5, top: 1.0 }, BRIDGE = { x: 0, z: 12.75, w: 2.1, d: 7.9, top: 1.0 }, MAT = { x: 0, z: 18.6, r: 0.95 };
export const START = [0, 0, 150], SKY = { n: 8, z: 137, gap: 15 };
const polar = (a, r) => [Math.sin(a) * r, Math.cos(a) * r], mod = (n) => ((n % SLOTS) + SLOTS) % SLOTS, GLIDE = 5.6, DROP = 1.9, LIFT = 4.6;

/** The rings of light in the sky. Their heights come from a practice flight, so that a calm player can catch every one. */
export function course({ r, amp, sway }) {
  const side = [0.45, -0.7, 1, -0.55, -1, 0.75, 0.1, -0.35], list = side.map((k, i) => ({ x: k * amp, z: SKY.z - i * SKY.gap, y: 0, r, sway: i > 1 ? sway : 0, i })); let y = 0, vy = 0, z = START[2], n = 0; const dt = 1 / 60;
  while (z > 27) { vy += (-DROP - vy) * (1 - Math.exp(-1.6 * dt)); y += vy * dt; z -= GLIDE * dt; if (n < list.length && z <= list[n].z) { list[n++].y = y + 0.6; vy = LIFT; } } for (const g of list) g.y += 4.2 - y; return { list, from: 4.2 - y };
}

export class RingHouse extends Walker {
  constructor(level = "easy", from = "sky", saved) {
    super(); this.level = level; this.L = LEVELS[level]; this.s = [...(saved?.s || this.L.start)]; this.ang = this.s.map((n) => n * SLOT); this.door = 0; this.wait = 0; this.auto = 1.2; this.charge = 0; this.count = 0; this.beats = 0; this.beat = 0; this.seen = {};
    const c = course(this.L.course); this.sky = c.list.map((g) => ({ ...g, hit: false, x0: g.x })); this.solids = [{ ...TERRACE, id: "terrace" }, { ...BRIDGE, id: "bridge" }, { x: 0, z: 0, r: HEART.bowl, top: 1.7, id: "bowl", post: true }];
    this.stars = this.L.stars.map(([ring, slot, t], i) => ({ ring, slot, t, i })); this.floor = [...RING.map((r, i) => ({ id: r.id, top: r.top, ring: i })), { id: "heart", top: HEART.top }]; this.phase = "fly"; this.reached = "sky"; Object.assign(this.me, { x: START[0], y: c.from, z: START[2], vz: -GLIDE, glide: true });
    if (from !== "sky") this.land(from, saved); this.look();
  }
  land(id, saved) { const m = this.me; this.phase = "walk"; this.reached = id; if (id !== "terrace") this.door = this.opened = 1; Object.assign(m, { vx: 0, vy: 0, vz: 0, a: Math.PI, glide: false, air: 0 }, id === "terrace" ? { x: 0, y: 1, z: 21.5 } : saved?.me ? { x: saved.me[0], z: saved.me[1], y: 1 } : { x: 0, y: 1, z: 11.6 }); m.on = this.ground(m.x, m.z, 1.2); m.y = m.on?.top ?? 1; this.region = this.where(m.x, m.z); }

  // ---- The hall ----
  /** 0 is outside the rings, 1 to 3 are the rings from the outside in, and 4 is the heart. */
  where(x, z) { const r = Math.hypot(x, z); return r > 8.98 ? 0 : r > EDGE[0] ? 1 : r > EDGE[1] ? 2 : r > EDGE[2] ? 3 : 4; }
  ground(x, z, y) { const n = this.where(x, z), f = n ? this.floor[n - 1] : super.ground(x, z, y); return f && f.top <= y + 0.33 ? f : null; }
  /** Every fence: how far out it is, how it is turned, and where its doors are. */
  fences() { const D = this.L.doors, a = this.ang; return [[8.9, a[0], D.Ao, HALF], [RING[0].in, a[0], D.Ai, HALF], [RING[1].out, a[1], D.Bo, HALF], [RING[1].in, a[1], D.Bi, HALF], [RING[2].out, a[2], D.Co, HALF], [RING[2].in, a[2], D.Ci, 0.58], [HEART.r, 0, [0], 0.58]]; }
  walls(m) {
    if (m.z > 8.98 && Math.abs(m.x) < 6 && m.z > 8) { // the terrace, the door and the bridge have railings
      if (m.z > WALL + 0.3 && !(Math.abs(m.x) < 0.95 && this.door > 0.85)) { m.z = Math.max(m.z, WALL + 0.62); m.x = clamp(m.x, -4.2, 4.2); m.z = Math.min(m.z, 24.7); } else if (m.z <= WALL + 0.62) m.x = clamp(m.x, -0.8, 0.8); else { m.x = clamp(m.x, -4.2, 4.2); m.z = Math.min(m.z, 24.7); }
    }
    let r = Math.hypot(m.x, m.z); if (r > 10) return; const was = this.r0 ?? r; let th = Math.atan2(m.x, m.z); m.pushed = null;
    for (const [F, a, doors, half] of this.fences()) {
      const side = Math.sign(was - F) || 1; if (Math.abs(r - F) > WIDE_FENCE && Math.sign(r - F) === side) continue; let best = 9; for (const k of doors) { const d = turnTo(a + k * SLOT, th); if (Math.abs(d) < Math.abs(best)) best = d; } const off = best * F; // how far beside the nearest door
      if (Math.abs(off) < half - 0.1) { if (Math.abs(off) > half - 0.3) th -= Math.sign(off) * 0.02 / F; continue; } r = F + side * WIDE_FENCE; m.pushed = { fence: F }; if (Math.abs(off) < half + 0.45) th -= (Math.sign(off) * 0.028) / F; // a small help into the door
    }
    if (r < HEART.bowl + 0.24) r = HEART.bowl + 0.24; [m.x, m.z] = polar(th, r); this.r0 = r;
  }
  /** The doors that line up now: from region n to region n + 1, at a place around the hall. */
  gates() { const D = this.L.doors, s = this.s, out = [], pair = (n, p, a, q, b) => { for (const i of p) for (const j of q) if (mod(i + a) === mod(j + b)) out.push({ n, slot: mod(i + a), id: `${n}:${i}:${j}` }); }; pair(0, [0], 0, D.Ao, s[0]); pair(1, D.Ai, s[0], D.Bo, s[1]); pair(2, D.Bi, s[1], D.Co, s[2]); pair(3, D.Ci, s[2], [0], 0); return out; }
  starAt(k) { return polar(this.ang[k.ring] + k.slot * SLOT, MID[k.ring]); }
  turn(t, why) { this.turning = { t: 0, by: t, from: [...this.ang] }; this.say("turn", { by: t, why, n: this.count }); }
  look() { const now = this.gates(), before = this.open || []; this.open = now; for (const g of now) if (!before.some((b) => b.id === g.id)) this.say("open", g); this.plan = null; }

  /** The shortest way to the heart from here, found by trying everything. Gives the first thing to do. */
  solve() {
    const key = this.region + ":" + this.s.map(mod).join(); if (this.plan?.key === key) return this.plan; const keep = this.s, first = { region: this.region, s: this.s.map(mod), step: null }, seen = new Set([key]); let row = [first], found = null, turns = 0;
    while (row.length && !found) { const next = []; const doors = [...row]; for (const q of doors) { if (q.region === 4) { found = q; break; } this.s = q.s; for (const g of this.gates()) for (const [from, to] of [[g.n, g.n + 1], [g.n + 1, g.n]]) if (q.region === from && to > 0) { const k = to + ":" + q.s.join(); if (!seen.has(k)) { seen.add(k); doors.push({ region: to, s: q.s, step: q.step || { gate: g, to } }); } } } if (!found) for (const q of doors) for (const st of this.stars) if (st.ring === q.region - 1) { const s = q.s.map((v, i) => mod(v + st.t[i])), k = q.region + ":" + s.join(); if (!seen.has(k)) { seen.add(k); next.push({ region: q.region, s, step: q.step || { star: st } }); } } if (!found) turns++; row = next; }
    this.s = keep; return (this.plan = { key, ...(found?.step || {}), turns, solved: !!found });
  }
  goal() {
    const m = this.me; if (this.phase === "fly") { const g = this.sky.find((k) => k.z < m.z - 0.5); return g ? { x: g.x, y: g.y - 0.6, z: g.z, sky: g.i } : { x: 0, y: 1, z: 21 }; }
    if (this.region === 4) return { x: 0, y: HEART.top, z: 1.25, id: "heart" }; if (this.region === 0) { if (!this.opened) return { x: MAT.x, y: 1, z: MAT.z, id: "mat" }; const g = this.open.find((k) => k.n === 0); return g && !this.turning ? { x: 0, y: 1, z: 8.1, gate: g, to: 1 } : { x: 0, y: 1, z: 9.75, id: "wait" }; }
    const p = this.solve(); if (p.gate) { const deep = p.to === 4 ? 1.3 : MID[p.to - 1], [x, z] = polar(p.gate.slot * SLOT, deep); return { x, y: p.to === 4 ? HEART.top : RING[p.to - 1].top, z, gate: p.gate, to: p.to }; } if (p.star) { const [x, z] = this.starAt(p.star); return { x, y: RING[p.star.ring].top, z, star: p.star.i }; } return { x: 0, y: 1, z: 7.7 };
  }

  update(dt) {
    this.t += dt; this.stirTo = 0; for (const g of this.sky) if (g.sway) g.x = g.x0 + Math.sin(this.t * 0.8 + g.i * 1.3) * g.sway;
    if (this.phase === "fly") this.fly(dt); else if (this.phase === "walk") { this.spin(dt); this.r0 = Math.hypot(this.me.x, this.me.z); this.move(dt); const was = this.region; this.region = this.where(this.me.x, this.me.z); if (was !== this.region) { this.charge = this.count = 0; this.plan = null; const id = ["bridge", "outer", "middle", "inner", "heart"][this.region]; if (!this.seen[id]) { this.seen[id] = true; this.say("place", { id }); } this.reached = this.region ? id : this.reached === "terrace" ? "terrace" : "bridge"; this.say("region", { id }); } this.act(dt); }
    this.stir += (this.stirTo - this.stir) * Math.min(1, dt * (this.stirTo > this.stir ? 6 : 0.9)); this.input.pressed = false;
  }
  // ---- The long glide ----
  fly(dt) {
    const m = this.me, i = this.input; let x = i.x, u = -i.z; if (i.to) { x = clamp((i.to.x - m.x) * 0.7, -1, 1); u = clamp((i.to.y - m.y) * 0.6, -1, 1); } const near = m.z < 35, sink = DROP - u * 1.8, speed = GLIDE - u * 0.7, k = 1 - Math.exp(-dt * 2.6);
    m.vx += ((near ? clamp(-m.x * 0.9, -2.5, 2.5) : x * 4.8) - m.vx) * k; m.vz += (-speed - m.vz) * k; if (near) { const left = Math.max(0.12, (m.z - 21.6) / speed), want = clamp((1.0 - m.y) / left, -4.2, 4.5); m.vy += (want - m.vy) * (1 - Math.exp(-dt * 4)); } else m.vy += (-sink - m.vy) * (1 - Math.exp(-1.6 * dt));
    const z0 = m.z; m.x = clamp(m.x + m.vx * dt, -9, 9); m.y += m.vy * dt; m.z += m.vz * dt; m.a = Math.PI - clamp(m.vx * 0.09, -0.5, 0.5); m.glide = true; m.air += dt;
    for (const g of this.sky) if (z0 > g.z && m.z <= g.z) { const d = Math.hypot(m.x - g.x, m.y + 0.6 - g.y); if (d < g.r + 0.3) { g.hit = true; m.vy = LIFT; this.say("ring", { n: g.i, x: g.x, y: g.y, z: g.z }); } else this.say("miss", { n: g.i }); }
    const low = this.under(m.z); if (!near && m.y < low) { // the clouds throw her toward the next ring
      const g = this.sky.find((k) => k.z < m.z - 5) || { y: 6, z: 27 }, t = (m.z - g.z) / GLIDE, e = (1 - Math.exp(-1.6 * t)) / 1.6; m.y = low; m.vy = clamp((g.y - 0.6 - low + DROP * t) / e - DROP, 4, 12); this.say("bounce", { x: m.x, y: m.y, z: m.z }); }
    if (m.z < 24.6 && m.y <= 1.02 + Math.max(0, m.z - 23) * 0.1) { m.y = 1; m.vy = 0; m.vz *= 0.5; m.on = this.ground(m.x, m.z, 1.3); m.glide = false; i.to = null; this.phase = "walk"; this.region = 0; this.reached = "terrace"; this.say("landed"); this.say("place", { id: "terrace" }); }
  }
  /** The clouds under the glide. They are soft, and whoever sinks into them bounces. */
  under(z) { const s = this.sky; let y = s[0].y; for (let i = 0; i < s.length; i++) if (z < s[i].z) y = s[i].y; const i = clamp(Math.floor((SKY.z - z) / SKY.gap), 0, s.length - 1), j = Math.min(s.length - 1, i + 1), k = clamp((SKY.z - i * SKY.gap - z) / SKY.gap); return s[i].y + (s[j].y - s[i].y) * k - 5.4; }

  // ---- The door, the turning and the heart ----
  spin(dt) {
    const T = this.turning; if (!T) return; const was = [...this.ang]; T.t = Math.min(1, T.t + dt / 1.05); const k = smooth(0, 1, T.t); this.ang = T.from.map((a, i) => a + T.by[i] * SLOT * k); this.stirTo = 0.5;
    const m = this.me, n = this.region - 1; if (n >= 0 && n < 3) { const d = this.ang[n] - was[n], c = Math.cos(d), s = Math.sin(d), { x, z, vx, vz } = m; m.x = x * c + z * s; m.z = z * c - x * s; m.vx = vx * c + vz * s; m.vz = vz * c - vx * s; m.a += d; if (this.input.to && !this.input.to.gate) { const t = this.input.to; [t.x, t.z] = [t.x * c + t.z * s, t.z * c - t.x * s]; } }
    if (T.t >= 1) { this.s = this.s.map((v, i) => v + T.by[i]); this.ang = this.s.map((v) => v * SLOT); this.turning = null; this.charge = Math.min(this.charge, -0.5); this.say("settle"); this.look(); }
  }
  act(dt) {
    const m = this.me, still = Math.hypot(m.vx, m.vz) < 0.25;
    if (this.region === 0) {
      if (!this.opened) { const on = Math.hypot(m.x - MAT.x, m.z - MAT.z) < MAT.r && m.on; const was = Math.floor((this.wait / this.L.need) * 3); this.wait = clamp(this.wait + (on && still ? dt : -dt * 1.5), 0, this.L.need); const now = Math.floor((this.wait / this.L.need) * 3); if (now > was) this.say("lamp", { n: now }); if (on && still && !this.hush) { this.hush = true; this.say("hush"); } if (this.wait >= this.L.need) { this.opened = true; this.say("door"); } return; }
      if (this.door < 1) { this.door = Math.min(1, this.door + dt / 1.8); return; }
      // while somebody waits on the bridge, the rings show how they turn: 1 for the outer, 2 for the middle, 3 for the inner
      if (this.turning || m.z > 15.5) return; const lined = this.open.some((g) => g.n === 0); this.auto -= dt; if (lined && m.z < 11.4 && this.auto < 1) { this.auto = Math.max(this.auto, m.z < 10.4 ? 0.6 : this.auto); if (m.z < 10.4) return; } if (this.auto <= 0) { this.auto = 0.95; this.count = 0; this.turn(this.L.stars[0][2], "self"); if (this.gatesAfter(this.L.stars[0][2])) this.auto = 3.4; } return;
    }
    if (this.region === 4) { this.beat += dt; if (!this.turning && this.beat > 1.35) { this.beat = 0; this.beats++; if (this.beats > 3) { this.phase = "awake"; m.vx = m.vz = 0; this.say("awake"); return; } this.say("beat", { n: this.beats }); this.turn([1, 2, 3], "heart"); } return; }
    const on = m.on && this.stars.find((k) => k.ring === this.region - 1 && Math.hypot(...this.starAt(k).map((v, i) => v - (i ? m.z : m.x))) < 0.6); this.standing = on || null;
    if (!on) { this.charge = this.turning ? this.charge : 0; if (!this.turning) this.count = 0; return; } if (this.turning) return; if (this.input.to || Math.hypot(this.input.x, this.input.z) > 0.2) { this.charge = Math.min(this.charge, 0.1); return; } // she is on her way somewhere
    this.charge += dt; if (this.charge > 0.38) { this.charge = 0; this.count++; this.turn(on.t, "star"); }
  }
  gatesAfter(t) { const s = this.s; this.s = s.map((v, i) => v + t[i]); const yes = this.gates().some((g) => g.n === 0); this.s = s; return yes; }

  /** Walks to the place that was tapped: around the ring, never through a fence. */
  aim(m, i) {
    const t = i.to, r = Math.hypot(m.x, m.z), th = Math.atan2(m.x, m.z), R = Math.hypot(t.x, t.z), to = this.where(t.x, t.z), me = this.region; if (me === 0 && to === 0) return super.aim(m, i); t.time = (t.time || 0) + 1 / 60; const stop = { x: 0, z: 0 }; if (t.time > 14) { i.to = null; return stop; }
    let aimR = R, aimA = Math.atan2(t.x, t.z), gate = null; if (to !== me) { const inward = to > me, n = inward ? me : me - 1; gate = this.turning ? null : t.gate && t.gate.n === n && this.open.some((g) => g.id === t.gate.id) ? t.gate : this.open.filter((g) => g.n === n).sort((p, q) => Math.abs(turnTo(th, p.slot * SLOT)) - Math.abs(turnTo(th, q.slot * SLOT)))[0]; if (!gate) { if (this.turning) return stop; i.to = null; this.say("shut"); return stop; } aimA = gate.slot * SLOT; const next = me + (inward ? 1 : -1); aimR = next === 4 ? 1.3 : next === 0 ? 10 : MID[next - 1]; }
    const d = turnTo(th, aimA), arc = d * r; if (!gate && Math.abs(arc) < 0.12 && Math.abs(R - r) < 0.12) { i.to = null; return stop; }
    const hold = me === 0 ? r : me === 4 ? clamp(R, 0.95, 1.55) : MID[me - 1], lined = Math.abs(arc) < (gate ? 0.12 : 0.9), rad = clamp(((lined ? aimR : hold) - r) * 3, -1, 1), tan = clamp(arc * 2.4, -1, 1); let x = Math.sin(th) * rad + Math.cos(th) * tan, z = Math.cos(th) * rad - Math.sin(th) * tan; const l = Math.hypot(x, z); if (l > 1) { x /= l; z /= l; } return { x, z };
  }
}
const WIDE_FENCE = 0.24;
