// Things that more than one game needs: lanterns, pots, leaves and palms. Made in code, as everything else.
// (Ramadan Bazaar keeps its own copy in its pieces.js.)
import { Shape, egg, hash, mix, smooth, TAU } from "./shapes.js";

export const COLORS = { sand: "#bda484", lime: "#d6c6a8", timber: "#7a4d2a", dark: "#4c2f1b", pale: "#b0834f", brass: "#d6a24a", emerald: "#1d7f5d", teal: "#1b6470", blue: "#274f7d", brick: "#a24a2f", cream: "#f0e2c2", gold: "#dd9a2c", red: "#a8352a", clay: "#b26a42", leaf: "#4d7a35", olive: "#74834e", glass: "#ffcf85", soil: "#4a3120", rope: "#a98a58", iron: "#33302c" };
const C = COLORS, lite = () => Shape.detail < 1;
export const col = (hex) => new Shape().paint("smooth", hex).s.color;

export const lantern = (s, x, y, z, k = 1, { hang = true, glass = C.glass, lit = 5 } = {}) => s.place(x, y, z, () => {
  s.paint("brass", C.brass, { metal: 1 });
  s.turn(0, 0, 0, lite() ? [[0.13, 0], [0.13, 0.04], [0.1, 0.055]] : [[0.05, 0], [0.13, 0.01], [0.13, 0.04], [0.105, 0.055]], 8, { hard: true });
  s.turn(0, 0.3, 0, lite() ? [[0.115, 0], [0.145, 0.02], [0.085, 0.1], [0.02, 0.17], [0, 0.215]] : [[0.115, 0], [0.145, 0.012], [0.14, 0.03], [0.085, 0.1], [0.035, 0.15], [0.02, 0.17], [0.03, 0.19], [0, 0.215]], 8, { hard: true });
  for (let i = 0; i < 8; i += lite() ? 2 : 1) { const a = (i / 8) * TAU + TAU / 16; s.box(Math.cos(a) * 0.108, 0.045, Math.sin(a) * 0.108, 0.014, 0.265, 0.014, { bevel: 0, ry: -a, skip: "yY" }); }
  if (!lite()) for (const h of [0.12, 0.225]) s.turn(0, h, 0, [[0.112, 0], [0.112, 0.012]], 8, { hard: true });
  if (hang && !lite()) s.rope([[0, 0.5, 0], [0.028, 0.53, 0], [0, 0.56, 0], [-0.028, 0.53, 0], [0, 0.5, 0]], 0.007, 4);
  s.paint("smooth", glass, { glow: lit, rough: 0.3 }).turn(0, 0.05, 0, lite() ? [[0.095, 0], [0.095, 0.25]] : [[0.092, 0], [0.098, 0.125], [0.092, 0.25]], 8, { hard: true });
}, { k });

export const pot = (s, x, z, k = 1, color = C.clay) => { s.paint("plaster", color, { rough: 0.8 }).turn(x, 0, z, [[0.13, 0], [0.2, 0.02], [0.235, 0.16], [0.225, 0.29], [0.25, 0.31], [0.25, 0.36], [0.215, 0.37], [0.2, 0.31]].map(([r, h]) => [r * k, h * k]), 14); s.paint("earth", C.soil).turn(x, 0, z, [[0.21 * k, 0.315 * k], [0, 0.33 * k]], 12); };

/** Leaves in a rounded crown: many small two-sided leaves around a dark soft core. */
export const crown = (s, x, y, z, a, b, n, color, { size = 0.12, core = 0.66, seed = 1, sway = 0.7, fruit, shade = 0.55 } = {}) => {
  n = Math.round(n * 1.7); if (Shape.detail < 1) { n = Math.round(n * 0.3); size *= 1.6; }
  const base = col(color), dark = base.clone().multiplyScalar(shade), T = base.clone();
  s.paint("skin", color, { sway: sway * 0.6, ao: 0.6, rough: 0.95 }).soft((X, Y, Z) => egg(X - x, Y - y, Z - z, a * core, b * core, a * core) + a * 0.12 * Math.sin(X * 9 + seed) * Math.sin(Y * 8) * Math.sin(Z * 9), [x - a, y - b, z - a], [x + a, y + b, z + a], a * 0.3, { color: () => dark });
  s.paint("skin", color, { sway, rough: 0.62 });
  for (let i = 0; i < n; i++) {
    const h = 1 - (2 * (i + 0.5)) / n, w = i * 2.39996 + seed, r = Math.sqrt(1 - h * h), k = 0.7 + hash(i, seed) * 0.4, dx = Math.cos(w) * r, dz = Math.sin(w) * r, px = x + dx * a * k, py = y + h * b * k, pz = z + dz * a * k, l = size * (0.7 + hash(i, 4) * 0.6), t = hash(i, 9) * TAU;
    T.copy(base).multiplyScalar((0.5 + 0.34 * (h * 0.5 + 0.5) + hash(i, 2) * 0.34) * smooth(0.55, 1.05, k + 0.12));
    const ux = Math.cos(t) * 0.8, uy = 0.35 + hash(i, 6) * 0.5, uz = Math.sin(t) * 0.8, c = T, o = 0.62 + 0.38 * smooth(-0.6, 0.6, h);
    const id = [[0, 0], [-0.32, 0.45], [0, 1], [0.32, 0.45]].map(([p, q]) => s.put(px + (ux * q + -uz * p) * l, py + (uy * q - 0.12 * Math.abs(p)) * l, pz + (uz * q + ux * p) * l, dx + ux * 0.3, h + 0.45, dz + uz * 0.3, p, q, o, -1, c));
    s.tri(id[0], id[1], id[2]); s.tri(id[0], id[2], id[3]); s.tri(id[0], id[2], id[1]); s.tri(id[0], id[3], id[2]);
    if (fruit && i % fruit.every === 0) { s.paint("skin", fruit.color, { sway: sway * 0.6, rough: 0.45 }); if (fruit.rose) { const K = col(fruit.color); for (let q = 0; q < 3; q++) { s.s.color = K.clone().multiplyScalar(0.7 + q * 0.3); s.place(px, py + q * fruit.r * 0.22, pz, () => s.turn(0, 0, 0, [[fruit.r * 0.3, 0], [fruit.r * (1.05 - q * 0.28), fruit.r * 0.55], [fruit.r * (0.75 - q * 0.24), fruit.r * 0.42], [0, fruit.r * 0.3]], 7), { rx: dz * 0.6, rz: -dx * 0.6, ry: q }); } } else s.turn(px, py - 0.03, pz, [[0, -fruit.r], [fruit.r * 0.8, -fruit.r * 0.6], [fruit.r, 0], [fruit.r * 0.75, fruit.r * 0.65], [0, fruit.r]], 6); s.paint("skin", color, { sway, rough: 0.62 }); }
  }
};

export const palmTree = (s, h = 3.1, lean = 0.22, seed = 1, fronds = 15) => {
  const X = (t) => lean * t * t; s.paint("plank", "#8a6a44"); const n = Math.round(h * (lite() ? 3 : 5.2)); for (let i = 0; i < n; i++) { const t = i / n, r = mix(0.125, 0.085, t); s.turn(X(t), t * h, 0, [[r * 0.86, 0], [r * 1.16, (h / n) * 0.8], [r * 0.9, h / n]], 9, { ao: 0.25 }); }
  const x = X(1), g = col("#5a7d34"), pale = col("#8b9a4a"); s.paint("skin", "#5a7d34", { rough: 0.6 });
  for (let i = 0; i < fronds; i++) { const a = i * 2.4 + seed, up = 0.75 - (i / fronds) * 1.15, L = 1.25 + hash(i, seed) * 0.35, ca = Math.cos(a), sa = Math.sin(a), at = (t) => { const d = t * L; return [x + ca * d * (1 - 0.12 * t), h + up * d - 0.62 * d * d * 0.85, sa * d * (1 - 0.12 * t)]; };
    s.paint("skin", "#7f8a45", { sway: 0.6 }).rope([0, 0.25, 0.5, 0.75, 1].map(at), (t) => 0.018 * (1 - t * 0.8), 3, (t) => t * 1.1); s.paint("skin", "#5a7d34", { rough: 0.55 });
    for (let k = 1; k < 13; k += Shape.detail < 1 ? 2 : 1) for (const sd of [-1, 1]) { const t = 0.12 + (k / 13) * 0.88, p = at(t), q = at(Math.min(1.05, t + 0.05)), l = 0.36 * Math.sin(Math.min(1, t * 1.3 + 0.15) * 2.6) + 0.06, fx = q[0] - p[0], fy = q[1] - p[1], fz = q[2] - p[2], fl = Math.hypot(fx, fy, fz), px = -sa * sd, pz = ca * sd, ex = p[0] + (px * 0.8 + (fx / fl) * 0.7) * l, ey = p[1] + (-0.32 + (fy / fl) * 0.7) * l, ez = p[2] + (pz * 0.8 + (fz / fl) * 0.7) * l, c = g.clone().lerp(pale, hash(i, k) * 0.6).multiplyScalar(0.75 + 0.4 * hash(k, i)), w = Shape.detail < 1 ? 0.045 : 0.026; const id = [[p[0] - (fx / fl) * w, p[1], p[2] - (fz / fl) * w], [p[0] + (fx / fl) * w, p[1] + 0.006, p[2] + (fz / fl) * w], [ex, ey, ez]].map((v, m) => s.put(...v, px * 0.3, 1, pz * 0.3, m * 0.1, m > 1 ? l : 0, 0.75 + 0.25 * t, t * (m > 1 ? 1.5 : 1.1), c)); s.tri(id[0], id[1], id[2]); s.tri(id[0], id[2], id[1]); } }
  s.paint("skin", "#a5561c", { sway: 0.2, rough: 0.4 }); for (let c = 0; c < 3; c++) { const a = c * 2.1 + seed; for (let i = 0; i < 14; i += lite() ? 3 : 1) s.turn(x + Math.cos(a) * (0.16 + hash(i, c) * 0.09), h - 0.16 - (i / 14) * 0.34, Math.sin(a) * (0.16 + hash(c, i) * 0.09), [[0, -0.032], [lite() ? 0.034 : 0.02, 0], [0, 0.03]], 5); }
};
