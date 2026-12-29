// The rules of Mirror Lake: the boat, the sparks, running, jumping, gliding, and water that has to go still.
// Nothing here draws anything, so `npm test` can play every level from start to finish.
//
// Forward is toward smaller z. The lake lies at y = 0. All sizes are in meters.

export const LEVELS = {
  easy: {
    calm: 1.3, gentle: 2.3, push: 0.5, need: 3, size: 0.74, help: 0.65, sparks: [[5.2, 20.4], [-4.9, 14.6], [3.2, 8.6]],
    stones: [[0.8, -18.4], [-0.9, -20.0], [-2.4, -21.9], [-1.2, -24.0], [0.9, -25.2], [1.5, -27.5]], fish: [],
  },
  medium: {
    calm: 1.9, gentle: 1.8, push: 0.85, need: 4, size: 0.66, help: 0.45, sparks: [[5.2, 20.4], [-4.9, 14.6], [3.2, 8.6], [-8.6, 18.4]],
    stones: [[-1.2, -18.6], [-3.2, -20.0], [-3.6, -22.6], [-0.3, -23.6], [2.0, -24.4], [3.4, -26.4], [1.4, -28.1]], fish: [[1.7, -20.4, 1.0], [-1.9, -26.4, 0.9]],
  },
  tricky: {
    calm: 2.6, gentle: 1.4, push: 1.15, need: 5, size: 0.6, help: 0.28, sparks: [[5.2, 20.4], [-4.9, 14.6], [3.2, 8.6], [-8.6, 18.4], [9.0, 12.4]],
    stones: [[1.6, -18.5], [3.9, -19.6], [4.4, -22.1], [1.1, -22.9], [-1.2, -22.2], [-3.4, -23.4], [-4.2, -26.8], [-1.8, -27.6], [0.4, -26.4]], fish: [[-1.6, -19.2, 0.9], [1.8, -20.9, 0.7], [2.9, -25.6, 1.1], [-1.4, -24.9, 0.8]],
  },
};
export const HARD = Object.keys(LEVELS);

/** The islands and everything on them that can be stood on. base: where it starts, if it does not start at the ground. */
export const ISLANDS = { harbor: { x: 0, z: -3.2, r: 3.3 }, arches: { x: 0, z: -14.2, r: 2.7 }, lookout: { x: 0, z: -32.5, r: 3.1 }, star: { x: 0, z: -49, r: 3.1 } };
const TOP = 0.5;
export const BLOCKS = [
  { id: "jetty", x: 1.3, z: 1.1, w: 1.15, d: 2.7, top: 0.5 },
  { id: "h1", x: -1.8, z: -3.7, w: 1.35, d: 1.3, top: 1.25 }, { id: "h2", x: -1.45, z: -5.15, w: 1.45, d: 1.4, top: 2.0 }, { id: "h3", x: 0.45, z: -5.95, w: 2.3, d: 1.45, top: 2.75 },
  { id: "t1", x: 1.6, z: -31.5, w: 1.3, d: 1.25, top: 1.25 }, { id: "t2", x: 0.1, z: -32.5, w: 1.35, d: 1.25, top: 2.0 }, { id: "t3", x: -1.4, z: -33.4, w: 1.35, d: 1.25, top: 2.75 }, { id: "t4", x: 0.15, z: -34.3, w: 1.4, d: 1.2, top: 3.5 }, { id: "t5", x: 0, z: -35.6, w: 2.5, d: 1.4, top: 4.2 },
];
export const POSTS = [[-1.95, -12.7], [-1.95, -15.7], [1.95, -12.7], [1.95, -15.7]]; // the old arches, too tall to climb
export const TRUNKS = [[2.35, -4.75], [-2.15, -31.0]], COLUMNS = [186, 218, 250, 290, 322, 354].map((d) => { const a = (d * Math.PI) / 180; return [Math.cos(a) * 2.72, -49 + Math.sin(a) * 2.72]; }); // a tree on two islands, and the columns around the star
export const ROCKS = [[-4.6, 19.8, 1.05], [5.0, 15.4, 1.25], [-0.9, 12.2, 0.85], [-7.6, 9.6, 1.15], [6.8, 7.0, 0.95]];
export const RINGS = [[0.5, 5.35, -38.7], [-0.5, 4.35, -41.3], [0.2, 3.35, -43.8]], RING = 1.35;
export const STAR = { x: 0, z: -49.9, r: 0.95, top: 1.05 };
export const DOCK = [0.2, 1.7], START = [0, 26.5], SHORE = { x: 0, z: 14.8, rx: 12.6, rz: 14.4 };

const RUN = 3.4, FLY = 3.8, UP = 5.7, FALL = 14, SINK = 1.5, STEP = 0.32, WIDE = 0.22;
/** How far a jump goes on level ground, without and with gliding. */
export const REACH = { jump: 2.75, glide: 4.2 };
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); }, turnTo = (a, b) => { let d = (b - a) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return d; };

export class Lake {
  constructor(level = "easy", from = "boat") {
    this.level = level; this.L = LEVELS[level]; this.events = []; this.t = 0; this.stir = 0; this.calm = 0; this.rings = RINGS.map(() => false);
    this.stones = this.L.stones.map(([x, z], i) => ({ x, z, r: this.L.size, top: 0.28, stone: i, found: false }));
    this.solids = [...Object.entries(ISLANDS).map(([id, o]) => ({ ...o, id, top: TOP, island: id })), ...BLOCKS, ...POSTS.map(([x, z]) => ({ x, z, r: 0.24, top: 3.4, post: true })), ...TRUNKS.map(([x, z]) => ({ x, z, r: 0.16, top: 2.6, post: true })), ...COLUMNS.map(([x, z]) => ({ x, z, r: 0.17, top: 3, post: true })), { ...STAR, id: "bowl" }, ...this.stones];
    this.sparks = this.L.sparks.map(([x, z], i) => ({ x, z, hx: x, hz: z, vx: 0, vz: 0, lit: false, i }));
    this.fish = this.L.fish.map(([x, z, r], i) => ({ x, z, cx: x, cz: z, r, i }));
    this.boat = { x: START[0], z: START[1], a: Math.PI, v: 0, row: 0 }; this.me = { x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, a: Math.PI, on: null, glide: false, air: 0 };
    this.input = { x: 0, z: 0, jump: false, to: null }; this.phase = "boat"; this.reached = "boat";
    if (from !== "boat") { this.sparks.forEach((s) => (s.lit = true)); this.boat.x = DOCK[0]; this.boat.z = DOCK[1]; this.land(from); }
  }
  say(type, more = {}) { this.events.push({ type, ...more }); }
  /** Puts the player on an island. Used after docking, and to carry on later. */
  land(id) { const p = { harbor: [1.3, 0.2], arches: [0, -12.6], lookout: [0, -30.4], star: [0, -46.8] }[id], m = this.me; Object.assign(m, { x: p[0], z: p[1], y: TOP, vx: 0, vy: 0, vz: 0, a: Math.PI, air: 0, glide: false }); m.on = this.ground(m.x, m.z, m.y); this.safe = [m.x, m.y, m.z]; this.phase = "walk"; if (this.reached !== id) { this.reached = id; this.say("island", { id }); } }

  // ---- The ground ----
  static in(s, x, z, pad = 0) { return s.r ? Math.hypot(x - s.x, z - s.z) <= s.r + pad : Math.abs(x - s.x) <= s.w / 2 + pad && Math.abs(z - s.z) <= s.d / 2 + pad; }
  /** The highest thing under a place, no higher than one step above y. */
  ground(x, z, y) { let best = null; for (const s of this.solids) if (s.top <= y + STEP && (!best || s.top > best.top) && Lake.in(s, x, z, s.stone !== undefined ? 0.1 : 0.04)) best = s; return best; }
  /** Things taller than one step push the player out. */
  walls(m) {
    for (const s of this.solids) {
      if (s.top <= m.y + STEP || !Lake.in(s, m.x, m.z, WIDE)) continue;
      if (s.r) { const dx = m.x - s.x, dz = m.z - s.z, d = Math.hypot(dx, dz) || 1; m.x = s.x + (dx / d) * (s.r + WIDE); m.z = s.z + (dz / d) * (s.r + WIDE); }
      else { const px = s.w / 2 + WIDE - Math.abs(m.x - s.x), pz = s.d / 2 + WIDE - Math.abs(m.z - s.z); if (px < pz) { m.x += px * (Math.sign(m.x - s.x) || 1); m.vx = 0; } else { m.z += pz * (Math.sign(m.z - s.z) || 1); m.vz = 0; } }
      m.pushed = s;
    }
  }

  // ---- What the still water shows ----
  /** 1 when the lake is a mirror, 0 when it is stirred up. */
  get still() { return smooth(0.45, 0.12, this.stir); }
  /** The stones that nobody has stood on yet, and the fish that look like them. k is how clearly each one shows. */
  echoes() { const m = this.me, near = (o) => (this.phase === "boat" ? 0 : smooth(6.4, 4.4, Math.hypot(o.x - m.x, o.z - m.z))) * this.still; return [...this.stones.filter((s) => !s.found).map((s) => ({ x: s.x, z: s.z, r: s.r, k: near(s) })), ...this.fish.map((f) => ({ x: f.x, z: f.z, r: this.L.size, k: near(f), fish: true, a: f.a }))]; }

  // ---- Where to go next, for Noor's hint and for the robot ----
  goal() {
    if (this.phase === "boat") { const b = this.boat, s = this.sparks.filter((k) => !k.lit).sort((p, q) => Math.hypot(p.x - b.x, p.z - b.z) - Math.hypot(q.x - b.x, q.z - b.z))[0]; return s ? { x: s.x, y: 0.2, z: s.z, spark: s.i } : { x: DOCK[0], y: 0.5, z: DOCK[1], dock: true }; }
    const m = this.me, at = m.on, B = (id) => { const b = BLOCKS.find((k) => k.id === id); return { x: b.x, y: b.top, z: b.z, id }; }, I = (id, dz = 0) => ({ x: ISLANDS[id].x, y: TOP, z: ISLANDS[id].z + dz, id });
    if (m.z > -10) { const up = ["h1", "h2", "h3"], i = up.indexOf(at?.id); if (i < 0) return m.z > -0.4 ? { x: 1.0, y: TOP, z: -1.5, id: "harbor" } : m.x > -1 && m.z < -4.2 ? { x: -0.6, y: TOP, z: -2.4, id: "harbor" } : B("h1"); return i < 2 ? B(up[i + 1]) : I("arches", 1.4); }
    if (m.z > -29.3) { const i = at?.stone ?? -1, n = this.stones[i + 1]; if (i < 0) { if (Math.abs(m.x) > 1.3 && m.z > -16) return { x: 0, y: TOP, z: -14.3, id: "arches" }; return { x: n.x, y: n.top, z: n.z, stone: 0 }; } return n ? { x: n.x, y: n.top, z: n.z, stone: i + 1 } : I("lookout", 2.3); }
    if (m.z > -45.8) { const up = ["t1", "t2", "t3", "t4", "t5"], i = up.indexOf(at?.id); if (i < 0) return m.z < -31.6 || (m.x < 0.4 && m.z < -31) ? { x: 0.4, y: TOP, z: -30.3, id: "lookout" } : B("t1"); return i < 4 ? B(up[i + 1]) : I("star", 1.9); }
    return { x: 0, y: TOP, z: -47.9, id: "star" };
  }

  update(dt) {
    this.t += dt; const P = this.phase; this.stirTo = 0;
    if (P === "boat") this.row(dt); else if (P === "dock") this.docking(dt); else if (P === "walk") this.walk(dt); else if (P === "fall") this.lift(dt);
    this.swim(dt); if (this.stirTo > this.stir) this.stir += (this.stirTo - this.stir) * Math.min(1, dt * 7); else this.stir = Math.max(0, this.stir - dt / this.L.calm);
    this.input.pressed = false;
  }

  // ---- The boat ----
  row(dt) {
    const b = this.boat, i = this.input; let x = i.x, z = i.z;
    if (i.to) { const dx = i.to.x - b.x, dz = i.to.z - b.z, d = Math.hypot(dx, dz); if (d < 0.7) i.to = null; else { const k = clamp(d / 4.5, 0.32, 1); x = (dx / d) * k; z = (dz / d) * k; } }
    const want = Math.min(1, Math.hypot(x, z)); let push = 0;
    if (want > 0.05) { const t = turnTo(b.a, Math.atan2(x, z)); b.a += clamp(t, -2.1 * dt, 2.1 * dt) * (0.45 + 0.55 * want); push = want * Math.max(0, Math.cos(t)); if (Math.cos(t) < -0.4) b.v *= Math.exp(-dt * 1.8); }
    b.v += (push * 3.3 - b.v) * (1 - Math.exp(-dt * (push > 0.05 ? 0.95 : 0.75))); b.push = push; b.row += dt * (0.5 + push * 2.6) * (push > 0.05 ? 1 : 0); b.x += Math.sin(b.a) * b.v * dt; b.z += Math.cos(b.a) * b.v * dt;
    // rocks, the islands and the clouds around the lake turn the boat away softly
    const soft = (cx, cz, r) => { const dx = b.x - cx, dz = b.z - cz, d = Math.hypot(dx, dz); if (d < r && d > 1e-4) { b.x = cx + (dx / d) * r; b.z = cz + (dz / d) * r; if (b.v > 0.6) this.say("bump"); b.v *= 0.55; } };
    for (const [rx, rz, r] of ROCKS) soft(rx, rz, r + 0.72); soft(0, -3.2, 5.0); if (Math.abs(b.x - 1.3) < 1.35 && b.z < 3.2) { b.z = Math.max(b.z, 3.2); b.v *= 0.9; }
    const ex = (b.x - SHORE.x) / SHORE.rx, ez = (b.z - SHORE.z) / SHORE.rz, e = Math.hypot(ex, ez); if (e > 1) { b.x = SHORE.x + (ex / e) * SHORE.rx; b.z = SHORE.z + (ez / e) * SHORE.rz; b.v *= Math.exp(-dt * 3); if (!this.edged || this.t - this.edged > 6) { this.edged = this.t; this.say("edge"); } }
    this.stirTo = clamp((b.v - 0.6) / 2.3);
    let left = 0;
    for (const s of this.sparks) {
      if (s.lit) continue; const dx = s.x - b.x, dz = s.z - b.z, d = Math.hypot(dx, dz) || 1, ahead = (dx * Math.sin(b.a) + dz * Math.cos(b.a)) / d;
      if (d < 3.4 && b.v > this.L.gentle && ahead > -0.2) { const k = (b.v - this.L.gentle * 0.75) * this.L.push * (1.4 - d / 3.4) * 5 * dt; s.vx += (dx / d) * k; s.vz += (dz / d) * k; if (d < 2.2 && !s.fled) { s.fled = true; this.say("flee", { i: s.i }); } }
      s.vx += (s.hx - s.x) * 0.35 * dt; s.vz += (s.hz - s.z) * 0.35 * dt; const f = Math.exp(-dt * 1.1); s.vx *= f; s.vz *= f; s.x += s.vx * dt; s.z += s.vz * dt;
      for (const [rx, rz, r] of ROCKS) { const ax = s.x - rx, az = s.z - rz, q = Math.hypot(ax, az); if (q < r + 0.4) { s.x = rx + (ax / q) * (r + 0.4); s.z = rz + (az / q) * (r + 0.4); } }
      const sx = (s.x - SHORE.x) / (SHORE.rx - 0.8), sz = (s.z - SHORE.z) / (SHORE.rz - 0.8), se = Math.hypot(sx, sz); if (se > 1) { s.x = SHORE.x + (sx / se) * (SHORE.rx - 0.8); s.z = SHORE.z + (sz / se) * (SHORE.rz - 0.8); }
      if (d < 1.2 && b.v <= this.L.gentle + 0.6) { s.lit = true; this.say("spark", { i: s.i, left: this.sparks.filter((k) => !k.lit).length }); } else left++;
    }
    if (!left && !this.lampLit) { this.lampLit = true; this.say("harbor"); }
    const far = Math.hypot(b.x - DOCK[0], b.z - DOCK[1]); if (far < 2.6) { if (!left) { this.phase = "dock"; this.dockT = 0; this.from = { x: b.x, z: b.z, a: b.a }; i.to = null; this.say("dock"); } else if (!this.asked || this.t - this.asked > 7) { this.asked = this.t; this.say("asleep", { left }); } }
  }
  docking(dt) { const k = smooth(0, 1, (this.dockT += dt / 1.5)), b = this.boat, f = this.from; b.x = f.x + (DOCK[0] - f.x) * k; b.z = f.z + (DOCK[1] - f.z) * k; b.a = f.a + turnTo(f.a, Math.PI) * k; b.v = (1 - k) * 0.8; this.stirTo = b.v * 0.3; if (this.dockT >= 1) { b.v = 0; this.land("harbor"); } }

  // ---- On foot ----
  walk(dt) {
    const m = this.me, i = this.input; let x = i.x, z = i.z, hold = i.jump, press = i.pressed, top = RUN; if (Math.hypot(x, z) > 0.12 || press) i.to = null; else x = z = 0;
    if (i.to) { const a = this.aim(m, i); x = a.x; z = a.z; hold = a.hold; press = a.press; top = a.top ?? top; }
    const l = Math.hypot(x, z); if (l > 1) { x /= l; z /= l; }
    this.early = press ? 0.13 : Math.max(0, (this.early || 0) - dt); m.air = m.on ? 0 : m.air + dt; if (m.on) this.late = 0.11; else this.late = Math.max(0, (this.late || 0) - dt);
    if (this.early > 0 && this.late > 0) { m.vy = UP; m.on = null; this.early = this.late = 0; m.hop = true; this.say("jump"); }
    m.glide = !m.on && hold && m.vy < 0.2; const fast = m.glide ? FLY : top, k = 1 - Math.exp(-dt * (m.on ? 13 : 4.5)); m.vx += (x * fast - m.vx) * k; m.vz += (z * fast - m.vz) * k; if (Math.hypot(x, z) > 0.1) m.a += turnTo(m.a, Math.atan2(x, z)) * (1 - Math.exp(-dt * 12));
    if (!m.on && m.vy < 1.5) this.kind(dt);
    const was = m.y, oz = m.z; m.x += m.vx * dt; m.z += m.vz * dt; m.pushed = null; this.walls(m);
    if (!m.on) { m.vy -= FALL * dt * (m.vy > 0 && !hold ? 1.45 : 1); if (m.glide) m.vy = Math.max(m.vy, -SINK); m.y += m.vy * dt; }
    const g = this.ground(m.x, m.z, Math.max(was, m.y) - (m.on ? 0 : STEP - 0.02));
    if (m.on) { if (g && g.top > m.y - STEP) { m.y = g.top; m.on = g; } else { m.on = null; m.vy = 0; } }
    else if (g && m.vy <= 0 && m.y <= g.top) { m.y = g.top; const hard = -m.vy; m.vy = 0; m.on = g; m.glide = false; this.touch(g, hard); }
    const moving = Math.hypot(m.vx, m.vz); if (m.on?.stone !== undefined && moving > 0.5) this.stirTo = Math.max(this.stirTo, Math.min(0.7, moving * 0.25));
    if (m.on) { const s = m.on; if (s.stone !== undefined) this.safe = [s.x, s.top, s.z]; else if (Lake.in(s, m.x, m.z, -0.3)) this.safe = [m.x, m.y, m.z]; }
    RINGS.forEach(([rx, ry, rz], n) => { if (!this.rings[n] && oz > rz && m.z <= rz && Math.hypot(m.x - rx, m.y + 0.6 - ry) < RING + 0.25) { this.rings[n] = true; m.vy = Math.max(m.vy, 1.7); this.say("ring", { n }); } });
    if (m.y < -0.25) { this.stir = 1; this.say("splash", { x: m.x, z: m.z, fish: this.fish.find((f) => Math.hypot(f.x - m.x, f.z - m.z) < 1.3)?.i }); this.phase = "fall"; this.fallT = 0; this.from = { x: m.x, z: m.z, y: -0.2 }; m.glide = false; i.to = null; return; }
    // the sleeping star wakes when somebody sits with it quietly
    if (m.on?.id === "star" && Math.hypot(m.x - STAR.x, m.z - STAR.z) < 2.9) { if (moving < 0.15) { this.calm += dt; if (!this.sat) { this.sat = true; this.say("sit"); } if (this.calm >= this.L.need) { this.phase = "awake"; this.say("awake"); } } else { if (this.calm > 1) this.say("moved"); this.calm = 0; } } else this.calm = 0;
  }
  /** If she is about to land just beside a stone, she lands on it. Easy helps more than tricky. */
  kind(dt) {
    const m = this.me, h = m.y - 0.28; if (h < 0.02) return; const t = m.glide ? h / SINK : (m.vy + Math.sqrt(m.vy * m.vy + 2 * FALL * h)) / FALL; if (t > 0.75 || t < 0.02) return; const px = m.x + m.vx * t, pz = m.z + m.vz * t;
    for (const s of this.stones) { const dx = s.x - px, dz = s.z - pz, d = Math.hypot(dx, dz); if (d < s.r * 0.7 || d > s.r + this.L.help) continue; const k = ((d - s.r * 0.55) / d / Math.max(t, 0.08)) * (1 - Math.exp(-dt * 16)); m.vx += dx * k; m.vz += dz * k; return; }
  }
  touch(g, hard) {
    if (g.stone !== undefined) { this.stir = 1; const fresh = !g.found; g.found = true; this.say("stone", { i: g.stone, fresh, x: g.x, z: g.z }); }
    else { this.stirTo = Math.max(this.stirTo, 0.15); this.say("ground", { hard }); if (g.island && g.island !== this.reached && Object.keys(ISLANDS).indexOf(g.island) > Object.keys(ISLANDS).indexOf(this.reached)) { this.reached = g.island; this.say("island", { id: g.island }); } }
  }
  /** Walks, jumps and glides to the place that was tapped. */
  aim(m, i) {
    const t = i.to, dx = t.x - m.x, dz = t.z - m.z, d = Math.hypot(dx, dz), ux = dx / (d || 1), uz = dz / (d || 1), top = this.ground(t.x, t.z, t.y ?? 9)?.top ?? 0; t.time = (t.time || 0) + 1 / 60;
    if (m.on) {
      if (d < 0.14 || (d < 0.5 && m.pushed) || t.time > 9) { i.to = null; return { x: 0, z: 0 }; }
      const ahead = this.ground(m.x + ux * 0.34, m.z + uz * 0.34, m.y), wall = this.solids.find((s) => s.top > m.y + STEP && Lake.in(s, m.x + ux * 0.62, m.z + uz * 0.62, 0.12)), slow = clamp(d / 0.5, 0.3, 1);
      if (wall && !Lake.in(wall, t.x, t.z, 0.2) && m.pushed) return { x: ux * 0.4 - uz * 0.8, z: uz * 0.4 + ux * 0.8 }; // around it
      if (wall && wall.top - m.y < 1.1 && Lake.in(wall, t.x, t.z, 0.2)) return { x: ux, z: uz, press: true, hold: true };
      if (!ahead || ahead.top < m.y - STEP) { const high = m.y - top, reach = REACH.glide + Math.max(0, high) * 2.5; if (d > reach + 0.5) { i.to = null; this.say("far"); return { x: 0, z: 0 }; } return { x: ux, z: uz, press: true, hold: true }; }
      return { x: ux * slow, z: uz * slow };
    }
    const h = Math.max(0, m.y - top), fall = (m.vy + Math.sqrt(Math.max(0, m.vy * m.vy + 2 * FALL * h))) / FALL, slowFall = (m.vy > 0 ? m.vy / FALL : 0) + (h + (m.vy > 0 ? (m.vy * m.vy) / (2 * FALL) : 0)) / SINK, hold = m.vy > 0 || d > RUN * fall + 0.05, time = hold && m.vy < 0.2 ? slowFall : fall, v = clamp(d / Math.max(0.12, time), 0, FLY);
    return { x: ux * (v / (hold ? FLY : RUN)), z: uz * (v / (hold ? FLY : RUN)), hold, top: RUN };
  }
  /** A small cloud brings the player back to the last safe place. */
  lift(dt) { const m = this.me, f = this.from, s = this.safe, k = smooth(0.12, 1, (this.fallT += dt / 1.7)); m.x = f.x + (s[0] - f.x) * k; m.z = f.z + (s[2] - f.z) * k; m.y = f.y + (s[1] - f.y) * k + Math.sin(k * Math.PI) * 1.3 + 0.16 * (1 - k); m.vx = m.vy = m.vz = 0; if (this.fallT >= 1) { m.y = s[1]; m.x = s[0]; m.z = s[2]; m.on = this.ground(m.x, m.z, m.y); m.air = 0; this.phase = "walk"; this.say("back"); } }
  swim() { for (const f of this.fish) { const t = this.t * 0.42 + f.i * 2.3, x = f.cx + Math.cos(t) * f.r, z = f.cz + Math.sin(t * 1.4) * f.r * 0.6; f.a = Math.atan2(x - f.x, z - f.z); f.x = x; f.z = z; } }
}
