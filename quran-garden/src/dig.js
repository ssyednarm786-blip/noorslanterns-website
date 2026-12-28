// The digging game: soil you can dig, and water that really flows. No pictures here, so a robot can test it.
//
// The plot is 12 by 9 steps, in small squares. Every square has a height, and every square can hold water. Water runs
// from the spring, always looks for lower ground, fills hollows, and soaks away on dry soil. When the ring around the
// tree has drunk enough, the tree grows. Nobody can lose: the spring never runs out, and soil can always be put back.
export const W = 12, D = 9, CELL = 0.125, NX = W / CELL, NZ = D / CELL, N = NX * NZ;
export const DEEP = 0.34, REACH = 0.37; // how deep and how wide one stroke of the trowel is
const SOIL = 0, HARD = 1, LINED = 2, SPRING = 3, BASIN = 4;
export const KIND = { SOIL, HARD, LINED, SPRING, BASIN };
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ease = (t) => t * t * (3 - 2 * t);
const noise = (x, z) => Math.sin(x * 2.1 + 1.3) * Math.cos(z * 1.7 + 0.4) * 0.5 + Math.sin(x * 4.7 - z * 3.9) * 0.3 + Math.sin(x * 9.1 + z * 7.3) * 0.2;
/** How far a place is from a line. */
export const toLine = (x, z, ax, az, bx, bz) => { const dx = bx - ax, dz = bz - az, l = dx * dx + dz * dz, t = l ? clamp(((x - ax) * dx + (z - az) * dz) / l) : 0; return Math.hypot(x - ax - dx * t, z - az - dz * t); };
export const at = (x, z) => clamp(Math.floor(x / CELL), 0, NX - 1) + clamp(Math.floor(z / CELL), 0, NZ - 1) * NX;
export const place = (i) => [((i % NX) + 0.5) * CELL, (Math.floor(i / NX) + 0.5) * CELL];

const FAST = 3, DT = 0.02, PULL = 14, DRAG = 0.1, POUR = 1.2, THIRST = 1;
export const RING = [0.4, 0.98], POOL = 0.62;

export class Plot {
  constructor(map) {
    this.map = map; this.ground = new Float32Array(N); this.kind = new Uint8Array(N); this.hollow = new Float32Array(N); this.dug = new Float32Array(N); this.bed = new Float32Array(N); this.water = new Float32Array(N); this.damp = new Float32Array(N);
    this.fx = new Float32Array(N); this.fz = new Float32Array(N); this.scale = new Float32Array(N); this.t = 0; this.changed = true; this.events = [];
    const { s, t, share } = map, slope = map.slope ?? 0.6, rise = s[0] < t[0] ? 1 : -1;
    for (let i = 0; i < N; i++) {
      const [x, z] = place(i); let g = slope * (rise > 0 ? 1 - x / W : x / W) + noise(x, z) * 0.014;
      for (const [hx, hz, r, h] of map.hills || []) g += h * ease(clamp(1 - Math.hypot(x - hx, z - hz) / r));
      if (map.step) g += map.step[1] * (x > map.step[0] ? 1 : 0);
      this.ground[i] = g;
    }
    const mark = (test, kind, deep = 0) => { for (let i = 0; i < N; i++) { const [x, z] = place(i), k = test(x, z); if (!k) continue; this.kind[i] = kind; this.hollow[i] = deep * (k === true ? 1 : k); } };
    const bowl = (cx, cz, r, soft = 0.3) => (x, z) => { const d = Math.hypot(x - cx, z - cz); return d < r ? ease(clamp((r - d) / soft)) || 1e-4 : 0; };
    if (map.pond) mark(bowl(...map.pond, 0.5), LINED, 0.42);
    for (const line of map.old || []) for (let k = 1; k < line.length; k++) mark((x, z) => { const d = toLine(x, z, ...line[k - 1], ...line[k]); return d < 0.3 ? Math.max(ease(clamp((0.3 - d) / 0.12)), 0.01) : 0; }, LINED, DEEP);
    // where two old stones meet, keep the deeper one
    for (const line of map.old || []) for (let i = 0; i < N; i++) { const [x, z] = place(i); let d = 9; for (let k = 1; k < line.length; k++) d = Math.min(d, toLine(x, z, ...line[k - 1], ...line[k])); if (d < 0.3) { this.kind[i] = LINED; this.hollow[i] = Math.max(ease(clamp((0.3 - d) / 0.12)), 0.01) * DEEP; } }
    for (const [x0, z0, r] of map.rocks || []) mark((x, z) => Math.hypot(x - x0, z - z0) < r * (0.93 + 0.07 * Math.sin(Math.atan2(z - z0, x - x0) * 3 + x0)), HARD);
    for (const [ax, az, bx, bz] of map.walls || []) mark((x, z) => toLine(x, z, ax, az, bx, bz) < 0.2, HARD);
    if (map.step) mark((x) => Math.abs(x - map.step[0]) < 0.2, HARD);
    for (const p of [...(map.tunnel || []), ...(map.wheel || [])]) mark(bowl(...p, 0.42, 0.12), LINED, DEEP + 0.03);
    this.gates = (map.gates || []).map(([x, z]) => ({ x, z, open: false, cells: [] })); for (const g of this.gates) for (let i = 0; i < N; i++) { const [x, z] = place(i); if (Math.abs(x - g.x) < 0.24 && Math.abs(z - g.z) < 0.52) { this.kind[i] = HARD; g.cells.push(i); } }
    this.roots = [t, ...(share ? [share] : [])].map(([x, z], n) => { const r = n ? [0.28, 0.72] : RING; mark((X, Z) => { const d = Math.hypot(X - x, Z - z); return d < r[1] && d > r[0] ? ease(clamp(Math.min(r[1] - d, d - r[0]) / 0.14)) || 1e-4 : 0; }, BASIN, 0.37); mark((X, Z) => Math.hypot(X - x, Z - z) <= r[0], HARD); const cells = []; for (let i = 0; i < N; i++) { const [X, Z] = place(i), d = Math.hypot(X - x, Z - z); if (d < r[1] && d > r[0]) cells.push(i); } return { x, z, cells, need: n ? 0.45 : THIRST, drunk: 0, full: false }; });
    mark(bowl(s[0], s[1], POOL, 0.16), SPRING, 0.38); this.springCells = []; for (let i = 0; i < N; i++) if (this.kind[i] === SPRING && this.hollow[i] > 0.3) this.springCells.push(i);
    this.level = this.ground[at(...s)] - 0.045; // the spring never rises above its own edge
    this.flowers = (map.f || []).map(([x, z]) => ({ x, z, open: false, cells: this.near(x, z, 0.52) }));
    if (map.pond) this.pondCells = this.near(...map.pond.slice(0, 2), map.pond[2] * 0.6); this.afloat = false; this.turning = 0; this.done = false;
    this.shape();
  }
  near(x, z, r) { const c = []; for (let i = 0; i < N; i++) { const [X, Z] = place(i); if (Math.hypot(X - x, Z - z) < r) c.push(i); } return c; }

  /** The floor under the water: the ground, minus what is hollow or dug. Hard things stand up out of it. */
  shape() { for (let i = 0; i < N; i++) this.bed[i] = this.floor(i); this.changed = true; }
  floor(i) { return this.kind[i] === HARD ? this.ground[i] + 0.6 : this.ground[i] - Math.max(this.hollow[i], this.dug[i]); }

  /** One stroke of the trowel, from one place to the next. Returns how many squares changed. */
  dig(ax, az, bx = ax, bz = az, back = false) {
    const R = REACH, i0 = clamp(Math.floor((Math.min(ax, bx) - R) / CELL), 1, NX - 2), i1 = clamp(Math.ceil((Math.max(ax, bx) + R) / CELL), 1, NX - 2), j0 = clamp(Math.floor((Math.min(az, bz) - R) / CELL), 1, NZ - 2), j1 = clamp(Math.ceil((Math.max(az, bz) + R) / CELL), 1, NZ - 2); let n = 0;
    for (let j = j0; j <= j1; j++) for (let k = i0; k <= i1; k++) {
      const i = j * NX + k; if (this.kind[i] === HARD || this.kind[i] === SPRING || this.kind[i] === BASIN) continue; const d = toLine((k + 0.5) * CELL, (j + 0.5) * CELL, ax, az, bx, bz); if (d > R) continue; const deep = DEEP * ease(clamp((R - d) / (R * 0.62)));
      const was = this.dug[i], now = back ? Math.min(was, DEEP - deep < 0.03 ? 0 : DEEP - deep) : Math.max(was, deep); if (Math.abs(now - was) < 0.002) continue; this.dug[i] = now; const b = this.floor(i); if (back) this.water[i] = Math.max(0, this.water[i] - (b - this.bed[i])); this.bed[i] = b; n++;
    }
    if (n) this.changed = true; return n;
  }
  /** Opens or closes the little gate nearest to a place. */
  gate(x, z, reach = 0.9) { const g = this.gates.find((g) => Math.hypot(g.x - x, g.z - z) < reach); if (!g) return null; g.open = !g.open; for (const i of g.cells) { this.kind[i] = g.open ? LINED : HARD; this.hollow[i] = g.open ? DEEP : 0; this.bed[i] = this.floor(i); if (!g.open) this.water[i] = 0; } this.changed = true; return g; }

  update(dt) { this.t += dt; this.owed = Math.min(8, (this.owed || 0) + (dt * FAST) / DT); const n = Math.floor(this.owed); this.owed -= n; for (let k = 0; k < n; k++) this.flow(DT); this.look(dt); }
  flow(dt) {
    const { water: w, bed: b, fx, fz, scale } = this, k = dt / CELL;
    // the spring fills up to its edge, never over it
    { let room = POUR * dt; const each = room / (this.springCells.length * CELL * CELL); for (const i of this.springCells) { const want = this.level - b[i] - w[i]; if (want > 0) w[i] += Math.min(want, each * 1.6); } }
    for (let j = 0; j < NZ; j++) for (let x = 0, i = j * NX; x < NX; x++, i++) {
      if (x < NX - 1) { const a = b[i] + w[i], c = b[i + 1] + w[i + 1], h = Math.max(a, c) - Math.max(b[i], b[i + 1]); fx[i] = h > 1e-4 ? (fx[i] + PULL * h * dt * ((a - c) / CELL)) / (1 + (dt * DRAG) / h) : 0; }
      if (j < NZ - 1) { const a = b[i] + w[i], c = b[i + NX] + w[i + NX], h = Math.max(a, c) - Math.max(b[i], b[i + NX]); fz[i] = h > 1e-4 ? (fz[i] + PULL * h * dt * ((a - c) / CELL)) / (1 + (dt * DRAG) / h) : 0; }
    }
    if (this.map.rain) for (let i = 0; i < N; i++) if ((this.kind[i] === LINED || (this.kind[i] === SOIL && this.dug[i] > 0.12)) && w[i] < 0.12) w[i] += dt * 0.006; // rain, only in hollows
    // nothing can give away more water than it has
    for (let j = 0; j < NZ; j++) for (let x = 0, i = j * NX; x < NX; x++, i++) { const out = Math.max(0, fx[i]) + Math.max(0, fz[i]) + (x ? Math.max(0, -fx[i - 1]) : 0) + (j ? Math.max(0, -fz[i - NX]) : 0); scale[i] = out * k > w[i] ? w[i] / (out * k) : 1; }
    for (let j = 0; j < NZ; j++) for (let x = 0, i = j * NX; x < NX; x++, i++) { if (x < NX - 1 && fx[i]) fx[i] *= fx[i] > 0 ? scale[i] : scale[i + 1]; if (j < NZ - 1 && fz[i]) fz[i] *= fz[i] > 0 ? scale[i] : scale[i + NX]; }
    for (let j = 0; j < NZ; j++) for (let x = 0, i = j * NX; x < NX; x++, i++) {
      let v = w[i] + k * ((x ? fx[i - 1] : 0) - fx[i] + (j ? fz[i - NX] : 0) - fz[i]); if (v > 0 && this.kind[i] === SOIL) v -= dt * (this.dug[i] > 0.12 ? 0.0025 : 0.055); w[i] = v > 1e-5 ? v : 0;
    }
    const lift = (A, B, up) => { const a = at(...A), c = at(...B), H = (i) => b[i] + w[i]; let q = up ? (w[a] > 0.05 ? 0.9 : 0) : clamp((H(a) - H(c)) * 7, -1.2, 1.2); const from = q > 0 ? a : c, to = q > 0 ? c : a; q = Math.min(Math.abs(q) * dt, w[from] * 0.4 * 9 * CELL * CELL); if (q <= 0) return 0; const spread = (i, s) => { for (const o of [-NX - 1, -NX, -NX + 1, -1, 0, 1, NX - 1, NX, NX + 1]) w[i + o] = Math.max(0, w[i + o] + (s * q) / (9 * CELL * CELL)); }; spread(from, -1); spread(to, 1); return q / dt; };
    if (this.map.tunnel) this.through = lift(...this.map.tunnel, false); if (this.map.wheel) { const q = lift(...this.map.wheel, true); this.turning += (q * 5 - this.turning) * Math.min(1, dt * 3); }
    for (const r of this.roots) if (!r.full) { let got = 0; for (const i of r.cells) { const q = Math.min(w[i], 0.3 * dt); w[i] -= q; got += q * CELL * CELL; } r.drunk += got; if (r.drunk >= r.need) { r.full = true; this.events.push(["full", r]); } } else for (const i of r.cells) if (w[i] > 0.2) w[i] -= (w[i] - 0.2) * Math.min(1, dt * 9); // a full tree keeps sipping, so its ring never floods
  }
  /** What the water has reached, for flowers, ducks and the wet look of the soil. */
  look(dt) {
    const w = this.water, wet = (cells, deep = 0.02) => { let n = 0; for (const i of cells) if (w[i] > deep) n++; return n; };
    for (const f of this.flowers) if (!f.open && wet(f.cells) > 4) { f.open = true; this.events.push(["flower", f]); }
    if (this.pondCells && !this.afloat && wet(this.pondCells, 0.16) > this.pondCells.length * 0.8) { this.afloat = true; this.events.push(["pond"]); }
    if (!this.done && this.roots.every((r) => r.full)) { this.done = true; this.events.push(["done"]); }
    const p = this.damp; for (let i = 0; i < N; i++) { if (w[i] > 0.006) p[i] = Math.min(1, p[i] + dt * 3); else if (p[i] > 0) p[i] = Math.max(0, p[i] - dt * 0.05); }
    for (let j = 1; j < NZ - 1; j++) for (let x = 1, i = j * NX + 1; x < NX - 1; x++, i++) if (p[i] < 0.75) { const m = Math.max(p[i - 1], p[i + 1], p[i - NX], p[i + NX]) - 0.24; if (m > p[i]) p[i] += (m - p[i]) * Math.min(1, dt * 1.6); }
  }

  /** A way the water could go, for Noor's hint and for the robot: a list of places from the spring to a tree. */
  way(root = this.roots[0], from = [this.map.s]) {
    const S = 0.25, nx = W / S, nz = D / S, n = nx * nz, cost = new Float32Array(n).fill(1e9), back = new Int32Array(n).fill(-1), open = [], shut = new Uint8Array(n), id = (x, z) => clamp(Math.floor(x / S), 0, nx - 1) + clamp(Math.floor(z / S), 0, nz - 1) * nx, mid = (i) => [((i % nx) + 0.5) * S, (Math.floor(i / nx) + 0.5) * S];
    const goal = id(root.x, root.z), hard = (x, z) => { let k = 0; for (let a = -2; a <= 2; a++) for (let c = -2; c <= 2; c++) { const X = x + a * 0.11, Z = z + c * 0.11; if (X < 0.2 || Z < 0.2 || X > W - 0.2 || Z > D - 0.2) return 3; const i = at(X, Z); if (this.kind[i] === HARD && !this.gates.some((g) => g.cells.includes(i))) k++; } return k > 5 ? 3 : k > 0 ? 1 : 0; };
    const H = Array.from({ length: n }, (_, i) => hard(...mid(i))), G = Array.from({ length: n }, (_, i) => this.ground[at(...mid(i))]); const others = this.roots.filter((r) => r !== root), kept = (x, z) => others.some((r, k) => Math.hypot(x - r.x, z - r.z) < (r === this.roots[0] ? 1.2 : 0.95)); for (const s of from) if (!kept(...s)) { cost[id(...s)] = 0; open.push(id(...s)); }
    const jumps = [...(this.map.tunnel ? [this.map.tunnel, [...this.map.tunnel].reverse()] : []), ...(this.map.wheel ? [this.map.wheel] : [])].map(([a, b]) => [id(...a), id(...b)]);
    while (open.length) {
      let b = 0; for (let k = 1; k < open.length; k++) if (cost[open[k]] < cost[open[b]]) b = k; const i = open.splice(b, 1)[0]; if (shut[i]) continue; shut[i] = 1; const [x, z] = mid(i); if (Math.hypot(x - root.x, z - root.z) < 0.85) { const p = []; for (let k = i; k >= 0; k = back[k]) p.push(k); return p.reverse().map(mid); } void goal;
      const go = (j, c) => { if (cost[i] + c < cost[j]) { cost[j] = cost[i] + c; back[j] = i; open.push(j); } };
      for (const [a, c] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) { const X = (i % nx) + a, Z = Math.floor(i / nx) + c; if (X < 0 || Z < 0 || X >= nx || Z >= nz) continue; const j = X + Z * nx; if (H[j] > 2) continue; if (kept(...mid(j))) continue; go(j, Math.hypot(a, c) * (1 + H[j] * 1.2) + 60 * Math.max(0, G[j] - G[i] - 0.004)); }
      for (const [a, b2] of jumps) if (a === i) go(b2, 1);
    }
    return null;
  }
  /** The way the water really went, from the spring to the tree. The camera follows it. */
  route() {
    const back = new Int32Array(N).fill(-2), q = [at(...this.map.s)], w = this.water, r = this.roots[0], t = this.map.tunnel?.map((p) => at(...p)), wh = this.map.wheel?.map((p) => at(...p)); back[q[0]] = -1;
    for (let h = 0; h < q.length; h++) { const i = q[h], [x, z] = place(i); if (Math.hypot(x - r.x, z - r.z) < RING[1] - 0.1) { const p = []; for (let k = i; k >= 0; k = back[k]) p.push(place(k)); return p.reverse(); } const list = [i + 1, i - 1, i + NX, i - NX]; for (const pair of [t, wh]) if (pair) { const k = pair.findIndex((c) => c === i); if (k >= 0) list.push(pair[1 - k]); } for (const j of list) if (j >= 0 && j < N && back[j] === -2 && (w[j] > 0.02 || this.kind[j] === SPRING)) { back[j] = i; q.push(j); } }
    return [this.map.s, [r.x, r.z]];
  }

  // ---- Saving: which squares are dug, four at a time ----
  pack() { let s = ""; for (let j = 0; j < NZ; j += 2) for (let x = 0; x < NX; x += 12) { let v = 0; for (let k = 0; k < 6; k++) if (this.dug[(j + 1) * NX + x + k * 2 + 1] > DEEP * 0.45) v |= 1 << k; s += String.fromCharCode(48 + v); } return s + "." + this.gates.map((g) => (g.open ? 1 : 0)).join("") + "." + this.flowers.map((f) => (f.open ? 1 : 0)).join(""); }
  unpack(text) {
    const [s, gates = "", flowers = ""] = String(text).split("."); if (s.length !== (NZ / 2) * (NX / 12)) return; let n = 0; const raw = new Float32Array(N);
    for (let j = 0; j < NZ; j += 2) for (let x = 0; x < NX; x += 12) { const v = s.charCodeAt(n++) - 48; for (let k = 0; k < 6; k++) if ((v >> k) & 1) for (const o of [0, 1, NX, NX + 1]) raw[j * NX + x + k * 2 + o] = 1; }
    for (let j = 2; j < NZ - 2; j++) for (let x = 2; x < NX - 2; x++) { const i = j * NX + x; if (this.kind[i] !== SOIL && this.kind[i] !== LINED) continue; let v = 0; for (let a = -2; a <= 2; a++) for (let c = -2; c <= 2; c++) v += raw[i + a + c * NX]; this.dug[i] = DEEP * ease(clamp((v / 25) * 1.7)); }
    [...gates].forEach((c, k) => c === "1" && this.gates[k] && !this.gates[k].open && this.gate(this.gates[k].x, this.gates[k].z)); [...flowers].forEach((c, k) => { if (this.flowers[k]) this.flowers[k].open = c === "1"; }); this.shape();
  }
}
