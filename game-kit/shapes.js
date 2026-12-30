// Shapes made in code. A Shape collects walls, posts, cloth, bread... into one mesh, so one thing is one draw call.
//
// Every corner carries what the surface shader needs (see surfaces.js):
//   uv     place on the surface, in world units, so bricks are the same size everywhere
//   color  the color of the thing
//   aM     which surface, how metallic, how rough, how much it glows
//   aX     how shaded it is by what is around it (1 = open), and how much it moves in the wind
import * as THREE from "three";
import { LAYER } from "./surfaces.js";

export const hash = (x, y = 0, z = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return s - Math.floor(s); };
export const mix = (a, b, t) => a + (b - a) * t;
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const random = (seed) => () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

const v = new THREE.Vector3(), n = new THREE.Vector3(), e = new THREE.Euler(), q = new THREE.Quaternion(), one = new THREE.Vector3(1, 1, 1), at = new THREE.Vector3();
const TAU = Math.PI * 2;

export class Shape {
  /** 1 on computers. Phones use less: fewer sides, fewer leaves, plain edges on small parts. */
  static detail = 1;
  constructor() {
    this.P = []; this.N = []; this.U = []; this.C = []; this.M = []; this.X = []; this.I = [];
    this.m = new THREE.Matrix4(); this.nm = new THREE.Matrix3(); this.stack = []; this.seed = 1;
    this.paint("smooth", "#ffffff");
  }

  /** The surface for what comes next. */
  paint(surface, color, { metal = 0, rough = -1, glow = 0, sway = 0, ao = 1 } = {}) {
    if (!(surface in LAYER)) throw new Error("No surface called " + surface);
    this.s = { layer: LAYER[surface], color: new THREE.Color(color), metal, rough, glow, sway, ao };
    return this;
  }

  /** Everything made inside `make` is moved, turned and sized together. */
  place(x, y, z, make, { ry = 0, rx = 0, rz = 0, k = 1, kx = k, ky = k, kz = k } = {}) {
    this.stack.push(this.m.clone());
    this.m.multiply(new THREE.Matrix4().compose(at.set(x, y, z), q.setFromEuler(e.set(rx, ry, rz, "YXZ")), one.clone().set(kx, ky, kz)));
    this.nm.getNormalMatrix(this.m);
    make(this);
    this.m = this.stack.pop(); this.nm.getNormalMatrix(this.m);
    return this;
  }

  put(x, y, z, nx, ny, nz, u, w, ao = 1, sway = -1, color) {
    const s = this.s, c = color || s.color;
    v.set(x, y, z).applyMatrix4(this.m); this.P.push(v.x, v.y, v.z);
    n.set(nx, ny, nz).applyMatrix3(this.nm).normalize(); this.N.push(n.x, n.y, n.z);
    this.U.push(u, w); this.C.push(c.r, c.g, c.b);
    this.M.push(s.layer, s.metal, s.rough, s.glow); this.X.push(ao * s.ao, sway < 0 ? s.sway : sway);
    return this.P.length / 3 - 1;
  }
  tri(a, b, c) { this.I.push(a, b, c); }

  /** A box standing at y, with worn, light-catching edges. */
  box(x, y, z, w, h, d, { bevel = Math.min(w, h, d) * 0.12, ry = 0, rx = 0, rz = 0, ao = 0, skip = "" } = {}) {
    if (ry || rx || rz) return this.place(x, y, z, (s) => s.box(0, 0, 0, w, h, d, { bevel, ao, skip }), { ry, rx, rz });
    const b = Shape.detail < 1 && Math.min(w, h, d) < 0.13 ? 0 : Math.min(bevel, w / 2.01, h / 2.01, d / 2.01), X = w / 2, Z = d / 2, o = this.seed++, ou = hash(o) * 3, ov = hash(o, 3) * 3;
    const grain = this.s.layer === LAYER.plank; // wood grain runs along the longest side
    // ao: how much darker the foot of the box is
    const face = (pts, nor, uvs) => { if (grain) { const du = Math.max(...uvs.map((k) => k[0])) - Math.min(...uvs.map((k) => k[0])), dv = Math.max(...uvs.map((k) => k[1])) - Math.min(...uvs.map((k) => k[1])); if (du > dv) uvs = uvs.map((k) => [k[1], k[0]]); } const id = pts.map((p, i) => this.put(x + p[0], y + p[1], z + p[2], ...nor, uvs[i][0] + ou, uvs[i][1] + ov, 1 - ao * (1 - p[1] / h))); this.tri(id[0], id[1], id[2]); if (id[3] !== undefined) this.tri(id[0], id[2], id[3]); };
    const F = [
      ["z", [[-X + b, b, Z], [X - b, b, Z], [X - b, h - b, Z], [-X + b, h - b, Z]], [0, 0, 1], (p) => [p[0], p[1]]],
      ["Z", [[X - b, b, -Z], [-X + b, b, -Z], [-X + b, h - b, -Z], [X - b, h - b, -Z]], [0, 0, -1], (p) => [-p[0], p[1]]],
      ["x", [[X, b, Z - b], [X, b, -Z + b], [X, h - b, -Z + b], [X, h - b, Z - b]], [1, 0, 0], (p) => [-p[2], p[1]]],
      ["X", [[-X, b, -Z + b], [-X, b, Z - b], [-X, h - b, Z - b], [-X, h - b, -Z + b]], [-1, 0, 0], (p) => [p[2], p[1]]],
      ["y", [[-X + b, h, Z - b], [X - b, h, Z - b], [X - b, h, -Z + b], [-X + b, h, -Z + b]], [0, 1, 0], (p) => [p[0], -p[2]]],
      ["Y", [[-X + b, 0, -Z + b], [X - b, 0, -Z + b], [X - b, 0, Z - b], [-X + b, 0, Z - b]], [0, -1, 0], (p) => [p[0], p[2]]],
    ];
    for (const [id, pts, nor, uv] of F) if (!skip.includes(id)) face(pts, nor, pts.map(uv));
    if (b <= 0) return this;
    const r = Math.SQRT1_2, t = 1 / Math.sqrt(3), low = !skip.includes("Y");
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      // upright edges
      const p = [[sx * X, b, sz * (Z - b)], [sx * (X - b), b, sz * Z], [sx * (X - b), h - b, sz * Z], [sx * X, h - b, sz * (Z - b)]];
      if (sx * sz < 0) p.reverse();
      face(p, [sx * r, 0, sz * r], p.map((c) => [c[0] + c[2], c[1]]));
      // corners
      for (const top of low ? [0, 1] : [1]) {
        const yy = top ? h : 0, yi = top ? h - b : b, sy = top ? 1 : -1;
        const c = [[sx * X, yi, sz * (Z - b)], [sx * (X - b), yy, sz * (Z - b)], [sx * (X - b), yi, sz * Z]];
        if (sx * sz * sy < 0) c.reverse();
        face(c, [sx * t, sy * t, sz * t], c.map((k) => [k[0], k[2]]));
      }
    }
    for (const top of low ? [0, 1] : [1]) {
      const yy = top ? h : 0, yi = top ? h - b : b, sy = top ? 1 : -1;
      for (const s of [-1, 1]) {
        let p = [[-X + b, yi, s * Z], [X - b, yi, s * Z], [X - b, yy, s * (Z - b)], [-X + b, yy, s * (Z - b)]];
        if (s * sy < 0) p.reverse();
        face(p, [0, sy * r, s * r], p.map((c) => [c[0], c[1] + c[2]]));
        p = [[s * X, yi, Z - b], [s * X, yi, -Z + b], [s * (X - b), yy, -Z + b], [s * (X - b), yy, Z - b]];
        if (s * sy < 0) p.reverse();
        face(p, [s * r, sy * r, 0], p.map((c) => [c[2], c[1] + c[0]]));
      }
    }
    return this;
  }

  /** Turned things: pots, posts, domes, bowls. `line` is a list of [radius, height], from the bottom up. */
  turn(x, y, z, line, seg = 12, { from = 0, to = TAU, hard = false, ribs = 0, ao = 0 } = {}) {
    if (Shape.detail < 1 && seg > 6) seg = seg % 8 === 0 && seg < 17 ? 8 : Math.max(6, Math.round(seg * Shape.detail));
    const rows = [], top = Math.max(...line.map((p) => p[1])) || 1; let len = 0;
    const slope = line.map((p, i) => { const a = line[Math.max(0, i - 1)], b = line[Math.min(line.length - 1, i + 1)]; const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return [dy / l, -dx / l]; });
    const ring = (i, nr) => { const [r, h] = line[i], row = []; for (let k = 0; k <= seg; k++) { const a = from + ((to - from) * k) / seg, rr = r * (1 + ribs * Math.cos(a * 8)); row.push(this.put(x + Math.cos(a) * rr, y + h, z + Math.sin(a) * rr, Math.cos(a) * nr[0], nr[1], Math.sin(a) * nr[0], a * Math.max(r, 0.08), len, 1 - ao * (1 - h / top))); } return row; };
    for (let i = 0; i < line.length; i++) {
      if (i) len += Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]);
      if (!hard) rows.push(ring(i, slope[i]));
    }
    const join = (A, B) => { for (let k = 0; k < seg; k++) { this.tri(A[k], B[k], B[k + 1]); this.tri(A[k], B[k + 1], A[k + 1]); } };
    if (hard) { len = 0; for (let i = 1; i < line.length; i++) { const dx = line[i][0] - line[i - 1][0], dy = line[i][1] - line[i - 1][1], l = Math.hypot(dx, dy) || 1, nr = [dy / l, -dx / l], A = ring(i - 1, nr); len += l; join(A, ring(i, nr)); } }
    else for (let i = 1; i < rows.length; i++) join(rows[i - 1], rows[i]);
    return this;
  }
  post(x, y, z, r, h, seg = 8, r2 = r) { return this.turn(x, y, z, [[r, 0], [r2, h], [0, h]], seg, { hard: true }); }

  /** A flat many-sided plate, like a star or a leaf. Points go around, seen from above, as [x, z]. */
  plate(x, y, z, pts, h = 0) {
    const c = this.put(x, y + h, z, 0, 1, 0, 0, 0), top = pts.map((p) => this.put(x + p[0], y + h, z + p[1], 0, 1, 0, p[0], p[1]));
    for (let i = 0; i < pts.length; i++) this.tri(c, top[(i + 1) % pts.length], top[i]);
    if (h) for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1, nx = dz / l, nz = -dx / l;
      const id = [this.put(x + a[0], y, z + a[1], nx, 0, nz, 0, 0), this.put(x + b[0], y, z + b[1], nx, 0, nz, l, 0), this.put(x + b[0], y + h, z + b[1], nx, 0, nz, l, h), this.put(x + a[0], y + h, z + a[1], nx, 0, nz, 0, h)];
      this.tri(id[0], id[2], id[1]); this.tri(id[0], id[3], id[2]);
    }
    return this;
  }

  /** Level ground. The surface lies the same way everywhere, so two floors side by side match. */
  floor(x0, z0, x1, z1, y = 0, n = 1, height) {
    const nx = Math.max(1, Math.round((x1 - x0) / n)), nz = Math.max(1, Math.round((z1 - z0) / n)), id = [], H = height || (() => y);
    for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) { const x = x0 + ((x1 - x0) * i) / nx, z = z0 + ((z1 - z0) * j) / nz, g = 0.2, a = height ? H(x + g, z) - H(x - g, z) : 0, b = height ? H(x, z + g) - H(x, z - g) : 0, l = Math.hypot(a, 2 * g, b); id.push(this.put(x, H(x, z), z, -a / l, (2 * g) / l, -b / l, x, z)); }
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const k = j * (nx + 1) + i; this.tri(id[k], id[k + nx + 1], id[k + nx + 2]); this.tri(id[k], id[k + nx + 2], id[k + 1]); }
    return this;
  }

  /** Cloth, awnings, leaves: f(s, t) gives the place, with s and t from 0 to 1. Seen from both sides. */
  sheet(f, ns = 8, nt = 4, { color, sway, two = true, ao } = {}) {
    if (Shape.detail < 1) { ns = Math.max(1, Math.round(ns * Shape.detail)); nt = Math.max(1, Math.round(nt * Shape.detail)); }
    const a = new THREE.Vector3(), b = new THREE.Vector3(), d = new THREE.Vector3(), g = 1e-3, P = (s, t, o) => o.set(...f(s, t));
    const side = (sg) => {
      const id = []; let run = [0, 0];
      for (let j = 0; j <= nt; j++) for (let i = 0; i <= ns; i++) {
        const s = i / ns, t = j / nt; P(s, t, a);
        P(Math.min(1, s + g), t, b); P(Math.max(0, s - g), t, d); const du = b.clone().sub(d), lu = du.length() / (Math.min(1, s + g) - Math.max(0, s - g));
        P(s, Math.min(1, t + g), b); P(s, Math.max(0, t - g), d); const dv = b.clone().sub(d), lv = dv.length() / (Math.min(1, t + g) - Math.max(0, t - g));
        const nn = du.cross(dv); if (nn.lengthSq() < 1e-14) nn.set(0, 1, 0); nn.normalize().multiplyScalar(sg);
        run = [s * lu, t * lv];
        id.push(this.put(a.x + nn.x * 0.004, a.y + nn.y * 0.004, a.z + nn.z * 0.004, nn.x, nn.y, nn.z, run[0], run[1], ao ? ao(s, t, sg) : 1, sway ? sway(s, t) : -1, color && color(s, t)));
      }
      for (let j = 0; j < nt; j++) for (let i = 0; i < ns; i++) { const k = j * (ns + 1) + i, A = id[k], B = id[k + 1], C = id[k + ns + 2], D = id[k + ns + 1]; if (sg > 0) { this.tri(A, B, C); this.tri(A, C, D); } else { this.tri(A, C, B); this.tri(A, D, C); } }
    };
    side(1); if (two) side(-1);
    return this;
  }

  /** Rope, branches, handles: a tube along points. */
  rope(pts, r, seg = 5, sway) {
    if (Shape.detail < 1) seg = seg > 5 ? 5 : 3;
    const c = pts.map((p) => (p.isVector3 ? p : new THREE.Vector3(...p))), rad = typeof r === "function" ? r : () => r, rows = []; let len = 0;
    const up = new THREE.Vector3(0, 1, 0), t = new THREE.Vector3(), a = new THREE.Vector3(1, 0, 0), b = new THREE.Vector3();
    for (let i = 0; i < c.length; i++) {
      t.copy(c[Math.min(c.length - 1, i + 1)]).sub(c[Math.max(0, i - 1)]).normalize();
      if (!i) { a.copy(Math.abs(t.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : up).cross(t).normalize(); } else a.addScaledVector(t, -a.dot(t)).normalize();
      b.copy(t).cross(a); if (i) len += c[i].distanceTo(c[i - 1]);
      const k = i / (c.length - 1), R = rad(k), row = [];
      for (let j = 0; j <= seg; j++) { const w = (j / seg) * TAU, x = Math.cos(w), y = Math.sin(w), nx = a.x * x + b.x * y, ny = a.y * x + b.y * y, nz = a.z * x + b.z * y; row.push(this.put(c[i].x + nx * R, c[i].y + ny * R, c[i].z + nz * R, nx, ny, nz, (j / seg) * R * TAU, len, 1, sway ? sway(k) : -1)); }
      rows.push(row);
    }
    for (let i = 1; i < rows.length; i++) for (let j = 0; j < seg; j++) { const [A, B] = [rows[i - 1], rows[i]]; this.tri(A[j], A[j + 1], B[j + 1]); this.tri(A[j], B[j + 1], B[j]); }
    return this;
  }

  /** Soft round things. f(x, y, z) is below 0 inside. Made of little cubes smoothed together (surface nets). */
  soft(f, lo, hi, step, { color, ao, uv = 1, rough } = {}) {
    if (Shape.detail < 1) step *= 1.3;
    const nx = Math.ceil((hi[0] - lo[0]) / step) + 1, ny = Math.ceil((hi[1] - lo[1]) / step) + 1, nz = Math.ceil((hi[2] - lo[2]) / step) + 1;
    const G = new Float32Array(nx * ny * nz), k = (i, j, l) => i + nx * (j + ny * l), id = new Int32Array(nx * ny * nz).fill(-1);
    for (let l = 0; l < nz; l++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) G[k(i, j, l)] = f(lo[0] + i * step, lo[1] + j * step, lo[2] + l * step);
    const g = step * 0.3, was = this.s.rough;
    for (let l = 0; l < nz - 1; l++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
      let c = 0, sx = 0, sy = 0, sz = 0, inside = 0;
      for (let b = 0; b < 8; b++) if (G[k(i + (b & 1), j + ((b >> 1) & 1), l + (b >> 2))] < 0) inside++;
      if (!inside || inside === 8) continue;
      for (const [a, b] of EDGES) { const A = G[k(i + (a & 1), j + ((a >> 1) & 1), l + (a >> 2))], B = G[k(i + (b & 1), j + ((b >> 1) & 1), l + (b >> 2))]; if (A < 0 === B < 0) continue; const t = A / (A - B); c++; sx += mix(a & 1, b & 1, t); sy += mix((a >> 1) & 1, (b >> 1) & 1, t); sz += mix(a >> 2, b >> 2, t); }
      const x = lo[0] + (i + sx / c) * step, y = lo[1] + (j + sy / c) * step, z = lo[2] + (l + sz / c) * step;
      let dx = f(x + g, y, z) - f(x - g, y, z), dy = f(x, y + g, z) - f(x, y - g, z), dz = f(x, y, z + g) - f(x, y, z - g); const L = Math.hypot(dx, dy, dz) || 1; dx /= L; dy /= L; dz /= L;
      const flat = Math.abs(dy) > 0.6;
      if (rough) this.s.rough = rough(x, y, z);
      id[k(i, j, l)] = this.put(x, y, z, dx, dy, dz, (flat ? x : Math.abs(dx) > Math.abs(dz) ? z : x) * uv, (flat ? z : y) * uv, ao ? ao(x, y, z, dx, dy, dz) : 1, -1, color && color(x, y, z, dx, dy, dz));
    }
    this.s.rough = was;
    const quad = (a, b, c, d, turn) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; if (turn) { this.tri(a, b, c); this.tri(a, c, d); } else { this.tri(a, c, b); this.tri(a, d, c); } };
    for (let l = 1; l < nz - 1; l++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
      const A = G[k(i, j, l)] < 0;
      if (A !== G[k(i + 1, j, l)] < 0) quad(id[k(i, j - 1, l - 1)], id[k(i, j, l - 1)], id[k(i, j, l)], id[k(i, j - 1, l)], A);
      if (A !== G[k(i, j + 1, l)] < 0) quad(id[k(i - 1, j, l - 1)], id[k(i - 1, j, l)], id[k(i, j, l)], id[k(i, j, l - 1)], A);
      if (A !== G[k(i, j, l + 1)] < 0) quad(id[k(i - 1, j - 1, l)], id[k(i, j - 1, l)], id[k(i, j, l)], id[k(i - 1, j, l)], A);
    }
    return this;
  }

  /** Puts another finished shape in, as many times as you like. */
  add(shape, x = 0, y = 0, z = 0, o = {}) {
    return this.place(x, y, z, () => {
      const base = this.P.length / 3, k = shape.P.length / 3, nm = this.nm;
      for (let i = 0; i < k; i++) {
        v.set(shape.P[i * 3], shape.P[i * 3 + 1], shape.P[i * 3 + 2]).applyMatrix4(this.m); this.P.push(v.x, v.y, v.z);
        n.set(shape.N[i * 3], shape.N[i * 3 + 1], shape.N[i * 3 + 2]).applyMatrix3(nm).normalize(); this.N.push(n.x, n.y, n.z);
      }
      const t = o.tint ? new THREE.Color(o.tint) : null;
      for (let i = 0; i < k; i++) { this.U.push(shape.U[i * 2] + (o.shift || 0), shape.U[i * 2 + 1]); this.C.push(shape.C[i * 3] * (t ? t.r : 1), shape.C[i * 3 + 1] * (t ? t.g : 1), shape.C[i * 3 + 2] * (t ? t.b : 1)); this.M.push(shape.M[i * 4], shape.M[i * 4 + 1], shape.M[i * 4 + 2], shape.M[i * 4 + 3]); this.X.push(shape.X[i * 2], shape.X[i * 2 + 1]); }
      for (const i of shape.I) this.I.push(i + base);
    }, o);
  }

  get triangles() { return this.I.length / 3; }
  geometry() {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(this.P, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(this.N, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(this.U, 2));
    g.setAttribute("color", new THREE.Float32BufferAttribute(this.C, 3));
    g.setAttribute("aM", new THREE.Float32BufferAttribute(this.M, 4));
    g.setAttribute("aX", new THREE.Float32BufferAttribute(this.X, 2));
    g.setIndex(this.I); g.computeBoundingSphere(); g.computeBoundingBox();
    return g;
  }
}
const EDGES = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];

// ---- Building blocks for soft shapes ----
export const ball = (x, y, z, r) => Math.hypot(x, y, z) - r;
export const egg = (x, y, z, a, b, c) => { const k = Math.hypot(x / a, y / b, z / c); return (k - 1) * Math.min(a, b, c) * (k < 1 ? 1 : 0.85); };
export const stick = (x, y, z, a, b, r, r2 = r) => { const px = x - a[0], py = y - a[1], pz = z - a[2], dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], t = clamp((px * dx + py * dy + pz * dz) / (dx * dx + dy * dy + dz * dz)); return Math.hypot(px - dx * t, py - dy * t, pz - dz * t) - mix(r, r2, t); };
export const blend = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * 0.25; };
/** An eight-pointed star, as points for `plate`. */
export const star = (R, r = R * 0.72, points = 8, turn = 0) => Array.from({ length: points * 2 }, (_, i) => { const a = turn + (i / (points * 2)) * TAU, k = i % 2 ? r : R; return [Math.cos(a) * k, Math.sin(a) * k]; });
export { TAU };
