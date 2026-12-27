// The 40 things a player can put in the market, in five trays.
//
//   layer   ground: lies on the paving   rug: on top of that   stand: stands in the way
//           top: sits on a stall or table   over: hangs above, so people can walk under it
//   size    how many squares wide and deep
//   slots   where food and small lamps can sit: [x, height, z]
//   lamps   where its light comes from: [x, height, z, power]
//   open    squares of a big piece that people can still walk through: [x, z]
import { Shape, star, egg, ball, stick, blend, hash, mix, smooth, TAU } from "../../game-kit/shapes.js";

const C = { sand: "#bda484", lime: "#d6c6a8", timber: "#7a4d2a", dark: "#4c2f1b", pale: "#b0834f", brass: "#d6a24a", emerald: "#1d7f5d", teal: "#1b6470", blue: "#274f7d", brick: "#a24a2f", cream: "#f0e2c2", gold: "#dd9a2c", red: "#a8352a", clay: "#b26a42", leaf: "#4d7a35", olive: "#74834e", glass: "#ffcf85", paper: "#ffe2ae", soil: "#4a3120", rope: "#a98a58", iron: "#33302c" };
/** Phones get simpler shapes. */
const lite = () => Shape.detail < 1;
const col = (hex) => new Shape().paint("smooth", hex).s.color;

// ---- Parts used by many pieces ----
export const lantern = (s, x, y, z, k = 1, { hang = true, glass = C.glass, lit = 5 } = {}) => s.place(x, y, z, () => {
  s.paint("brass", C.brass, { metal: 1 });
  s.turn(0, 0, 0, lite() ? [[0.13, 0], [0.13, 0.04], [0.1, 0.055]] : [[0.05, 0], [0.13, 0.01], [0.13, 0.04], [0.105, 0.055]], 8, { hard: true });
  s.turn(0, 0.3, 0, lite() ? [[0.115, 0], [0.145, 0.02], [0.085, 0.1], [0.02, 0.17], [0, 0.215]] : [[0.115, 0], [0.145, 0.012], [0.14, 0.03], [0.085, 0.1], [0.035, 0.15], [0.02, 0.17], [0.03, 0.19], [0, 0.215]], 8, { hard: true });
  for (let i = 0; i < 8; i += lite() ? 2 : 1) { const a = (i / 8) * TAU + TAU / 16; s.box(Math.cos(a) * 0.108, 0.045, Math.sin(a) * 0.108, 0.014, 0.265, 0.014, { bevel: 0, ry: -a, skip: "yY" }); }
  if (!lite()) for (const h of [0.12, 0.225]) s.turn(0, h, 0, [[0.112, 0], [0.112, 0.012]], 8, { hard: true });
  if (hang && !lite()) s.rope([[0, 0.5, 0], [0.028, 0.53, 0], [0, 0.56, 0], [-0.028, 0.53, 0], [0, 0.5, 0]], 0.007, 4);
  s.paint("smooth", glass, { glow: lit, rough: 0.3 }).turn(0, 0.05, 0, lite() ? [[0.095, 0], [0.095, 0.25]] : [[0.092, 0], [0.098, 0.125], [0.092, 0.25]], 8, { hard: true });
}, { k });

/** Awning cloth with stripes, a sag in the middle and a scalloped edge. */
const awning = (s, w, d, y, a, b, { drop = 0.34, front = 0.5, stripes = 8 } = {}) => {
  const A = col(a), B = col(b); s.paint("cloth", a);
  const n = stripes * 2, pick = (u) => (Math.floor(Math.min(0.999, u) * stripes) % 2 ? B : A);
  for (let i = 0; i < stripes; i++) {
    const u0 = i / stripes, u1 = (i + 1) / stripes, c = pick((i + 0.5) / stripes), X = (u) => (mix(u0, u1, u) - 0.5) * w;
    s.sheet((u, t) => { const sag = Math.sin(t * Math.PI) * 0.05 + Math.sin(mix(u0, u1, u) * Math.PI * 3) * 0.012; return [X(u), y - t * drop - sag, -d / 2 + t * (d / 2 + front)]; }, 2, 6, { color: () => c, sway: (u, t) => 0.15 * t });
    s.sheet((u, t) => { const k = Math.sin(u * Math.PI); return [X(u), y - drop - t * (0.09 + 0.075 * k), front + 0.012 + 0.02 * t]; }, 4, 2, { color: (u, t) => c, sway: (u, t) => 0.25 + 0.6 * t });
  }
  void n;
};
const planks = (s, x, y, z, w, h, d, n, color = C.timber, o = {}) => { s.paint("plank", color); for (let i = 0; i < n; i++) s.box(x - w / 2 + (w * (i + 0.5)) / n, y, z, w / n - 0.012, h * (0.985 + hash(i, w) * 0.03), d, { bevel: 0.008, ...o }); };
const crate = (s, x, z, k, ry, color = C.pale) => s.place(x, 0, z, () => { s.paint("plank", color); for (let j = 0; j < 3; j++) for (const sd of [-1, 1]) { s.box(0, 0.02 + j * 0.085, sd * 0.16, 0.42, 0.07, 0.018, { bevel: 0.005 }); s.box(sd * 0.2, 0.02 + j * 0.085, 0, 0.018, 0.07, 0.32, { bevel: 0.005 }); } s.paint("plank", C.dark).box(0, 0.015, 0, 0.4, 0.02, 0.31, { bevel: 0 }); }, { k, ry });
const heap = (s, x, y, z, r, n, make) => {
  if (Shape.detail < 1) n = Math.round(n * 0.6); for (let i = 0; i < n; i++) { const a = i * 2.4, q = Math.sqrt((i + 0.4) / n), h = (1 - q * q) * r * 0.62; make(x + Math.cos(a) * q * r, y + h, z + Math.sin(a) * q * r, i); } };
const pot = (s, x, z, k = 1, color = C.clay) => { s.paint("plaster", color, { rough: 0.8 }).turn(x, 0, z, [[0.13, 0], [0.2, 0.02], [0.235, 0.16], [0.225, 0.29], [0.25, 0.31], [0.25, 0.36], [0.215, 0.37], [0.2, 0.31]].map(([r, h]) => [r * k, h * k]), 14); s.paint("earth", C.soil).turn(x, 0, z, [[0.21 * k, 0.315 * k], [0, 0.33 * k]], 12); };
/** Leaves in a rounded crown: many small two-sided leaves around a dark soft core. */
const crown = (s, x, y, z, a, b, n, color, { size = 0.12, core = 0.66, seed = 1, sway = 0.7, fruit } = {}) => {
  n = Math.round(n * 1.7); if (Shape.detail < 1) { n = Math.round(n * 0.3); size *= 1.6; }
  const base = col(color), dark = base.clone().multiplyScalar(0.55), T = base.clone();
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
const cups = (s, x, y, z, n, r) => { s.paint("smooth", "#e9f3ef", { rough: 0.2 }); for (let i = 0; i < n; i++) { const a = (i / n) * TAU; s.turn(x + Math.cos(a) * r, y, z + Math.sin(a) * r, [[0.02, 0], [0.026, 0.05], [0.022, 0.05], [0.016, 0.01]], 7); } };
const tray = (s, r, h = 0.02) => s.paint("brass", C.brass, { metal: 1, rough: 0.3 }).turn(0, 0, 0, [[r * 0.85, 0], [r, h * 1.4], [r * 0.97, h * 1.7], [r * 0.8, h * 0.7], [0, h * 0.7]], 18);
const bowl = (s, x, y, z, r, color = C.cream) => s.paint("smooth", color, { rough: 0.35 }).turn(x, y, z, [[r * 0.45, 0], [r * 0.5, r * 0.1], [r * 0.95, r * 0.6], [r, r * 0.72], [r * 0.9, r * 0.66], [r * 0.3, r * 0.2], [0, r * 0.18]], 12);

// ---- The pieces ----
const P = [];
const piece = (tray, id, name, o, make) => P.push({ tray, id, name, size: [1, 1], layer: "stand", slots: [], lamps: [], open: [], tall: 1, ...o, make });

// Tray 1: paving and walls
piece("walls", "sandstone", "Sandstone paving", { layer: "ground", tall: 0.05 }, (s) => {
  for (const [x, z, w, d] of [[-0.25, -0.27, 0.48, 0.44], [0.25, -0.17, 0.48, 0.64], [-0.17, 0.23, 0.64, 0.52], [0.33, 0.33, 0.32, 0.32]]) s.paint("plaster", C.sand, { rough: 0.82 }).box(x, -0.02, z, w, 0.062 + hash(x, z) * 0.008, d, { bevel: 0.016, skip: "Y" });
});
piece("walls", "startile", "Star tiles", { layer: "ground", tall: 0.05 }, (s) => {
  s.paint("plaster", C.lime, { rough: 0.6 }).box(0, -0.02, 0, 0.985, 0.058, 0.985, { bevel: 0.01, skip: "Y" });
  if (lite()) { for (const x of [-0.25, 0.25]) for (const z of [-0.25, 0.25]) { s.paint("smooth", C.teal, { rough: 0.28 }).plate(x, 0.044, z, star(0.225, 0.166, 8, TAU / 16)); s.paint("smooth", C.gold, { rough: 0.3 }).plate(x, 0.05, z, star(0.12, 0.08, 4, TAU / 8)); } s.paint("smooth", C.emerald, { rough: 0.28 }).plate(0, 0.044, 0, [[0.12, 0], [0, 0.12], [-0.12, 0], [0, -0.12]]); return; }
  for (const x of [-0.25, 0.25]) for (const z of [-0.25, 0.25]) { s.paint("smooth", C.teal, { rough: 0.28 }).plate(x, 0.038, z, star(0.225, 0.166, 8, TAU / 16), 0.006); s.paint("smooth", C.cream, { rough: 0.32 }).plate(x, 0.044, z, star(0.125, 0.092, 8, TAU / 16), 0.004); s.paint("smooth", C.gold, { rough: 0.3 }).plate(x, 0.048, z, star(0.06, 0.045, 8, TAU / 16), 0.003); }
  s.paint("smooth", C.emerald, { rough: 0.28 }).plate(0, 0.038, 0, [[0.12, 0], [0, 0.12], [-0.12, 0], [0, -0.12]], 0.006);
  for (const [x, z] of [[-0.49, 0], [0.49, 0], [0, -0.49], [0, 0.49]]) s.plate(x, 0.038, z, x ? [[-Math.sign(x) * 0.115, 0], [0, 0.115], [0, -0.115]].sort((a, b) => Math.atan2(a[1], a[0]) - Math.atan2(b[1], b[0])) : [[0.115, 0], [0, -Math.sign(z) * 0.115], [-0.115, 0]].sort((a, b) => Math.atan2(a[1], a[0]) - Math.atan2(b[1], b[0])), 0.005);
});
piece("walls", "brickpath", "Brick path", { layer: "ground", tall: 0.05 }, (s) => {
  s.paint("earth", C.soil).box(0, -0.02, 0, 0.99, 0.045, 0.99, { bevel: 0, skip: "Y" });
  s.paint("plaster", C.brick, { rough: 0.85 }); const L = 0.5, w = 1 / 6;
  for (let j = 0; j < 6; j++) for (const [x, l] of j % 2 ? [[-0.25, L], [0.25, L]] : [[-0.375, L / 2], [0, L], [0.375, L / 2]]) s.box(x, -0.01, (j - 2.5) * w, l - 0.016, 0.055 + hash(j, x + 2) * 0.01, w - 0.016, { bevel: 0.009, skip: "Y" });
});
piece("walls", "deck", "Wooden floor", { layer: "ground", tall: 0.09 }, (s) => { planks(s, 0, 0.03, 0, 0.99, 0.045, 0.98, 6, C.pale); s.paint("plank", C.dark); for (const z of [-0.4, 0, 0.4]) s.box(0, -0.02, z, 0.97, 0.055, 0.07, { bevel: 0 }); });
piece("walls", "rug", "Woven rug", { layer: "rug", size: [2, 1], tall: 0.03 }, (s) => {
  const T = lite() ? 0 : 0.001, f = (x0, x1, z0, z1, c, y) => { s.paint("pile", c); s.sheet((u, t) => [mix(x0, x1, u), y + 0.004 * Math.sin(u * 9 + t * 5), mix(z1, z0, t)], 6, 3, { two: false }); };
  s.paint("pile", C.red).box(0, 0, 0, 1.8, 0.018, 0.86, { bevel: 0.006, skip: "yY" }); f(-0.9, 0.9, -0.43, 0.43, C.red, 0.018); f(-0.82, 0.82, -0.35, 0.35, "#132f45", 0.0235); f(-0.77, 0.77, -0.3, 0.3, C.red, 0.029);
  for (const x of [-0.5, 0, 0.5]) { s.paint("pile", C.gold).plate(x, 0.0345, 0, star(0.2, 0.14, 8), T); s.paint("pile", "#132f45").plate(x, 0.037, 0, star(0.12, 0.085, 8), T); s.paint("pile", C.cream).plate(x, 0.0395, 0, star(0.055, 0.04, 8), T); }
  s.paint("cloth", C.cream, { sway: 0.1 }); for (const sd of [-1, 1]) for (let i = 0; i < 17; i += lite() ? 2 : 1) s.box(sd * 0.935, 0.004, -0.4 + i * 0.05, 0.075, 0.008, lite() ? 0.03 : 0.017, { bevel: 0, skip: "Y" });
});
const coping = (s, w, y, d) => { s.paint("plaster", C.lime, { rough: 0.85 }); const n = Math.round(w / 0.5); for (let i = 0; i < n; i++) s.box(-w / 2 + ((i + 0.5) * w) / n, y, 0, w / n - 0.012, 0.09, d, { bevel: 0.02 }); };
piece("walls", "lowwall", "Low wall", { tall: 0.62 }, (s) => { s.paint("cutstone", C.sand).box(0, 0, 0, 1, 0.5, 0.3, { bevel: 0.015, ao: 0.4 }); coping(s, 1.02, 0.5, 0.38); });
piece("walls", "wall", "Window wall", { tall: 2.3 }, (s) => {
  s.paint("cutstone", C.sand); s.box(-0.38, 0, 0, 0.24, 2.1, 0.32, { bevel: 0.014, ao: 0.35 }); s.box(0.38, 0, 0, 0.24, 2.1, 0.32, { bevel: 0.014, ao: 0.35 }); s.box(0, 0, 0, 0.54, 0.85, 0.32, { bevel: 0.014, ao: 0.35 }); s.box(0, 1.62, 0, 0.54, 0.48, 0.32, { bevel: 0.014 });
  s.paint("plank", C.dark); s.box(0, 0.83, 0, 0.6, 0.05, 0.4, { bevel: 0.01 }); s.box(0, 1.58, 0, 0.6, 0.06, 0.38, { bevel: 0.01 });
  for (let i = 0; i < 6; i++) { s.box(-0.215 + i * 0.086, 0.86, 0, 0.018, 0.74, 0.03, { bevel: 0 }); s.box(0, 0.92 + i * 0.125, 0, 0.52, 0.018, 0.034, { bevel: 0 }); }
  coping(s, 1.04, 2.1, 0.4);
});
const archShape = (s, w, y, r, d, n = 16) => { // the stones of a pointed arch
  for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, side = t < 0.5 ? -1 : 1, k = side < 0 ? t * 2 : (1 - t) * 2, a = k * 1.32, R = r * 1.28, cx = side * (R - r), x = cx * -1 + side * Math.cos(a) * R * 1, h = Math.sin(a) * R; s.box(x * 1, y + h - 0.1, 0, 0.17, 0.215, d, { rz: side * (a - 0.06) * 1, bevel: 0.014 }); }
  void w;
};
piece("walls", "arch", "Archway", { size: [3, 1], tall: 3.1, open: [[1, 0]] }, (s) => {
  for (const x of [-1, 1]) { s.paint("cutstone", C.sand).box(x, 0, 0, 0.62, 1.72, 0.52, { bevel: 0.018, ao: 0.3 }); s.paint("plaster", C.lime).box(x, 1.72, 0, 0.72, 0.1, 0.6, { bevel: 0.02 }); s.box(x, 0, 0, 0.7, 0.16, 0.6, { bevel: 0.02 }); s.paint("cutstone", C.sand).box(x * 1.08, 1.82, 0, 0.46, 0.94, 0.46, { bevel: 0.014 }); }
  s.paint("plaster", C.lime); archShape(s, 3, 1.82, 0.74, 0.54);
  // the wall above the arch, filled in steps behind the arch stones
  s.paint("cutstone", C.sand); for (let i = 0; i < 9; i++) { const x = -0.8 + i * 0.2, a = Math.abs(x) / 0.86, h = 0.86 * Math.sqrt(Math.max(0, 1 - a ** 1.7)); s.box(x, 1.86 + h * 0.97, 0, 0.2, 0.9 - h * 0.97, 0.44, { bevel: 0 }); }
  coping(s, 2.66, 2.76, 0.6);
  for (let i = -2; i <= 2; i++) { s.paint("smooth", i % 2 ? C.emerald : C.teal, { rough: 0.3 }); s.place(i * 0.42, 2.98 - 0.12, 0, () => {}, {}); }
  s.paint("cutstone", C.sand); for (let i = -2; i <= 2; i++) s.box(i * 0.56, 2.85, 0, 0.26, 0.24, 0.4, { bevel: 0.03 });
});

// Tray 2: stalls and awnings
const stall = (a, b, front) => (s) => {
  s.paint("plank", C.dark); for (const x of [-0.94, 0.94]) { s.box(x, 0, -0.4, 0.075, 1.95, 0.075, { bevel: 0.01 }); s.box(x, 0, 0.36, 0.075, 1.68, 0.075, { bevel: 0.01 }); s.box(x, 1.5, -0.02, 0.05, 0.05, 0.8, { bevel: 0, rx: 0 }); }
  s.box(0, 1.92, -0.4, 1.95, 0.06, 0.06, { bevel: 0.01 }); s.box(0, 1.6, 0.36, 1.95, 0.05, 0.05, { bevel: 0.01 });
  planks(s, 0, 0, 0.3, 1.8, 0.72, 0.045, 9, C.timber, { ao: 0.45 }); s.paint("plank", C.timber).box(-0.9, 0, 0, 0.045, 0.72, 0.6, { bevel: 0.008, ao: 0.4 }).box(0.9, 0, 0, 0.045, 0.72, 0.6, { bevel: 0.008, ao: 0.4 });
  s.paint("plank", C.pale); for (let i = 0; i < 4; i++) s.box(0, 0.72, -0.24 + i * 0.17, 1.92, 0.05, 0.16, { bevel: 0.01 });
  s.paint("cloth", front, { sway: 0 }); s.sheet((u, t) => [(u - 0.5) * 1.5, 0.775 - t * 0.02 - (t > 0.35 ? (t - 0.35) * 0.72 : 0), 0.1 + Math.min(t, 0.35) * 0.76 + (t > 0.35 ? 0.012 * Math.sin(u * 22) : 0)], 20, 8, { sway: (u, t) => (t > 0.5 ? 0.15 * t : 0) });
  s.paint("cloth", C.gold); s.sheet((u, t) => [(u - 0.5) * 1.5, 0.335 - t * 0.05 + 0.012 * Math.sin(u * 60) * t, 0.372 + 0.012 * Math.sin(u * 22)], lite() ? 10 : 24, 1, { sway: () => 0.15 });
  awning(s, 2.06, 0.94, 2.0, a, b, { drop: 0.36, front: 0.56, stripes: 9 });
  crate(s, -0.62, -0.05, 0.9, 0.05); crate(s, 0.55, -0.05, 0.9, -0.08); lantern(s, 0.78, 1.22, 0.42, 0.62);
};
const stallSlots = [[-0.6, 0.78, -0.02], [0, 0.78, -0.02], [0.6, 0.78, -0.02]], stallLamp = [[0.78, 1.38, 0.42, 0.55]];
piece("stalls", "stallred", "Red stall", { size: [2, 1], slots: stallSlots, lamps: stallLamp, tall: 2.1 }, stall(C.red, C.cream, C.cream));
piece("stalls", "stallgreen", "Emerald stall", { size: [2, 1], slots: stallSlots, lamps: stallLamp, tall: 2.1 }, stall(C.emerald, C.cream, "#17465a"));
piece("stalls", "stallgold", "Golden stall", { size: [2, 1], slots: stallSlots, lamps: stallLamp, tall: 2.1 }, stall(C.gold, "#17465a", C.red));
const wheel = (s, x, z, r = 0.3) => s.place(x, r, z, () => { s.paint("plank", C.dark); for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; s.place(0, 0, 0, () => s.box(r - 0.03, -0.085 * (r / 0.3), 0, 0.055, 0.17 * (r / 0.3), 0.06, { bevel: 0.006 }), { rz: a }); } s.paint("plank", C.pale); for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; s.place(0, 0, 0, () => s.box(0, 0.03, 0, 0.026, r - 0.08, 0.026, { bevel: 0 }), { rz: a }); } s.paint("brass", C.iron, { metal: 0.8, rough: 0.5 }).box(0, -0.05, 0, 0.1, 0.1, 0.11, { bevel: 0.02 }); });
export const cartBody = (s) => {
  planks(s, 0, 0.42, 0, 1.5, 0.04, 0.72, 8, C.timber); s.paint("plank", C.dark); for (const z of [-0.35, 0.35]) s.box(0, 0.44, z, 1.5, 0.16, 0.035, { bevel: 0.008 }); s.box(-0.74, 0.44, 0, 0.035, 0.16, 0.7, { bevel: 0.008 }); s.box(0.74, 0.44, 0, 0.035, 0.16, 0.7, { bevel: 0.008 });
  for (const z of [-0.41, 0.41]) wheel(s, -0.18, z, 0.32);
};
piece("stalls", "cart", "Hand cart", { size: [2, 1], slots: [[-0.42, 0.46, 0], [0.3, 0.46, 0]], tall: 0.9 }, (s) => { cartBody(s); s.paint("plank", C.pale); for (const z of [-0.26, 0.26]) s.rope([[0.7, 0.43, z], [0.86, 0.46, z], [0.98, 0.52, z]], 0.024, 6); s.box(0.62, 0, -0.22, 0.05, 0.43, 0.05, { bevel: 0.006 }); s.box(0.62, 0, 0.22, 0.05, 0.43, 0.05, { bevel: 0.006 }); });
piece("stalls", "table", "Long table", { size: [2, 1], slots: [[-0.62, 0.47, 0], [0, 0.47, 0], [0.62, 0.47, 0]], tall: 0.5 }, (s) => {
  s.paint("plank", C.timber); for (let i = 0; i < 4; i++) s.box(0, 0.4, -0.24 + i * 0.16, 1.98, 0.045, 0.152, { bevel: 0.009 });
  s.paint("plank", C.dark); for (const x of [-0.78, 0.78]) { for (const z of [-0.22, 0.22]) s.box(x, 0, z, 0.075, 0.4, 0.075, { bevel: 0.01 }); s.box(x, 0.13, 0, 0.045, 0.05, 0.4, { bevel: 0 }); } s.box(0, 0.13, 0, 1.55, 0.05, 0.045, { bevel: 0 });
  s.paint("cloth", C.cream); s.sheet((u, t) => { const z = (t - 0.5) * 0.42; return [(u - 0.5) * 1.99, 0.449 + 0.002 * Math.sin(u * 30), -z]; }, 16, 2, { two: false }); s.paint("cloth", C.emerald); for (const z of [-0.17, 0.17]) s.sheet((u, t) => [(u - 0.5) * 1.99, 0.4515, z - (t - 0.5) * 0.03], 16, 1, { two: false });
});
piece("stalls", "bench", "Bench", { seats: [[0, 0.3, 0]], tall: 0.4 }, (s) => { s.paint("plank", C.pale); for (const z of [-0.13, 0, 0.13]) s.box(0, 0.3, z, 0.92, 0.04, 0.12, { bevel: 0.008 }); s.paint("plank", C.dark); for (const x of [-0.36, 0.36]) s.box(x, 0, 0, 0.06, 0.3, 0.36, { bevel: 0.01 }); s.box(0, 0.12, 0, 0.7, 0.04, 0.04, { bevel: 0 }); });
piece("stalls", "cushions", "Floor cushions", { seats: [[0, 0.16, 0]], tall: 0.3 }, (s) => {
  const pillow = (x, y, z, a, b, c, color, ry, rx = 0) => s.place(x, y, z, () => { s.paint("cloth", color).soft((X, Y, Z) => { const e = 3.2, k = (Math.abs(X / a) ** e + Math.abs(Z / c) ** e) ** (1 / e); return Math.hypot(Math.max(0, k - 0.72) * a * 1.15, Y / (b / 0.09) * 1) * 1 + Math.max(0, k - 1) * a - 0.088 * Math.sqrt(Math.max(0, 1.02 - k * k * 0.72)); }, [-a - 0.05, -b - 0.04, -c - 0.05], [a + 0.05, b + 0.04, c + 0.05], lite() ? 0.075 : 0.042); }, { ry, rx });
  pillow(0, 0.095, 0.05, 0.38, 0.09, 0.36, C.red, 0); pillow(-0.02, 0.3, -0.3, 0.3, 0.08, 0.2, C.gold, 0.05, 1.25); s.paint("cloth", C.cream); for (const x of [-0.36, 0.36]) for (const z of [-0.28, 0.38]) s.box(x, 0.06, z, 0.03, 0.05, 0.03, { bevel: 0.01 });
});
piece("stalls", "shade", "Shade cloth", { layer: "over", size: [2, 2], shade: true, tall: 2.3 }, (s) => {
  s.paint("plank", C.dark); for (const x of [-0.93, 0.93]) for (const z of [-0.93, 0.93]) { s.post(x, 0, z, 0.032, z < 0 ? 2.25 : 1.95, 7, 0.026); s.paint("brass", C.brass, { metal: 1 }).turn(x, z < 0 ? 2.25 : 1.95, z, [[0.035, 0], [0.045, 0.03], [0, 0.09]], 8); s.paint("plank", C.dark); }
  const A = col(C.cream), B = col(C.teal);
  s.paint("cloth", C.cream).sheet((u, t) => { const X = (u - 0.5) * 2, Z = (0.5 - t) * 2; return [X * 0.95, mix(1.93, 2.23, t) - 0.2 * (1 - X * X) * (1 - Z * Z) - 0.05 * (1 - X * X) - 0.05 * (1 - Z * Z), Z * 0.95]; }, 16, 16, { color: (u, t) => (Math.min(u, 1 - u, t, 1 - t) < 0.09 ? B : A), sway: (u, t) => 0.7 * Math.sin(u * 3.14) * Math.sin(t * 3.14) });
});

// Tray 3: food and drink. All of it sits on a stall, a cart or a table.
const food = (id, name, o, make) => piece("food", id, name, { layer: "top", tall: 0.25, food: true, ...o }, make);
food("dates", "Dates", { feeds: 4 }, (s) => { s.paint("wicker", "#b98b4e").turn(0, 0, 0, [[0.14, 0], [0.2, 0.03], [0.235, 0.1], [0.245, 0.11], [0.225, 0.11], [0.19, 0.05]], 16); s.paint("skin", "#2f1409").turn(0, 0, 0, [[0.2, 0.07], [0.12, 0.15], [0, 0.18]], 12); s.paint("skin", "#5b2712", { rough: 0.28 }); heap(s, 0, 0.082, 0, 0.2, lite() ? 40 : 58, (x, y, z, i) => s.place(x, y, z, () => s.turn(0, -0.03, 0, lite() ? [[0, 0], [0.022, 0.018], [0.019, 0.045], [0, 0.06]] : [[0, 0], [0.017, 0.012], [0.02, 0.03], [0.016, 0.05], [0, 0.06]], lite() ? 5 : 6), { rx: 1.3 + hash(i) * 0.5, ry: hash(i, 3) * 6 })); });
food("bread", "Bread", { feeds: 4 }, (s) => { s.paint("cloth", C.cream).sheet((u, t) => [(u - 0.5) * 0.5, 0.01 + 0.012 * Math.sin(u * 17) * Math.sin(t * 11), (0.5 - t) * 0.44], 10, 8, { two: false }); const top = col("#d19a52"), crust = col("#8a4c1c"); for (let i = 0; i < 6; i++) s.paint("skin", "#c98f4e", { rough: 0.8 }).place(hash(i, 1) * 0.06 - 0.03 + (i % 2 ? 0.03 : -0.03), 0.015 + i * 0.03, hash(i, 2) * 0.05 - 0.02, () => s.turn(0, 0, 0, [[0.12, 0], [0.185, 0.008], [0.195, 0.022], [0.17, 0.034], [0.08, 0.038], [0, 0.036]], 16), { ry: i, rx: 0.05 * (hash(i, 6) - 0.5) }); s.paint("skin", "#8a4c1c"); for (let i = 0; i < 9; i++) s.plate(Math.cos(i * 2.4) * 0.05 * Math.sqrt(i) + 0.02, 0.2045 - Math.sqrt(i) * 0.0012, Math.sin(i * 2.4) * 0.05 * Math.sqrt(i), star(0.018, 0.014, 4, i)); void top; void crust; });
food("soup", "Pot of soup", { feeds: 4, steam: [0, 0.3, 0, 0.5, 0.95], tall: 0.35 }, (s) => {
  s.paint("brass", "#c0703a", { metal: 1, rough: 0.36 }).turn(0, 0, 0, [[0.12, 0], [0.19, 0.03], [0.215, 0.12], [0.2, 0.21], [0.215, 0.23], [0.205, 0.235], [0.185, 0.215]], 18); for (const x of [-1, 1]) s.rope([[x * 0.205, 0.15, -0.05], [x * 0.255, 0.165, -0.03], [x * 0.255, 0.165, 0.03], [x * 0.205, 0.15, 0.05]], 0.011, 5);
  s.paint("smooth", "#c8671d", { rough: 0.16 }).turn(0, 0, 0, [[0.195, 0.19], [0, 0.194]], 16); s.paint("skin", "#5f8f3a"); for (let i = 0; i < 7; i++) s.plate(Math.cos(i * 2.4) * 0.06 * Math.sqrt(i), 0.197, Math.sin(i * 2.4) * 0.06 * Math.sqrt(i), star(0.016, 0.008, 3, i)); s.paint("plank", C.pale).rope([[0.05, 0.2, 0.02], [0.13, 0.3, 0.06], [0.2, 0.4, 0.09]], 0.011, 5); for (const [x, z] of [[-0.24, 0.17], [0.23, 0.19]]) bowl(s, x, 0, z, 0.075);
});
food("samosas", "Samosas", { feeds: 4 }, (s) => { tray(s, 0.24); s.paint("skin", "#cf8a34", { rough: 0.45 }); heap(s, 0, 0.03, 0, 0.17, 15, (x, y, z, i) => s.place(x, y, z, () => { const a = [[0.062, 0, 0.036], [-0.062, 0, 0.036], [0, 0, -0.072]], t = [0, 0.062, 0]; const F = (p, q, r) => { const ux = q[0] - p[0], uy = q[1] - p[1], uz = q[2] - p[2], vx = r[0] - p[0], vy = r[1] - p[1], vz = r[2] - p[2], nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; s.tri(s.put(...p, nx, ny, nz, p[0], p[2]), s.put(...q, nx, ny, nz, q[0], q[2]), s.put(...r, nx, ny, nz, r[0], r[2])); }; F(a[1], a[0], t); F(a[0], a[2], t); F(a[2], a[1], t); }, { ry: hash(i) * 6, rx: (hash(i, 2) - 0.5) * 0.7, k: 1.05 })); });
food("fruit", "Fruit", { feeds: 4 }, (s) => { s.paint("wicker", "#a87a42").turn(0, 0, 0, [[0.14, 0], [0.21, 0.04], [0.24, 0.1], [0.225, 0.105], [0.18, 0.05]], 16); const K = [["#d9822b", 0.05], ["#b3271e", 0.053], ["#d8b23a", 0.046], ["#7d9a34", 0.05]]; heap(s, 0, 0.09, 0, 0.17, 17, (x, y, z, i) => { const [c, r] = K[(i * 7) % 4]; s.paint("skin", c, { rough: 0.4 }).turn(x, y, z, [[0, -r], [r * 0.72, -r * 0.7], [r, 0], [r * 0.75, r * 0.66], [r * 0.2, r * 0.94], [0, r * 0.86]], 9); }); });
food("water", "Water and cups", { feeds: 4, tall: 0.42 }, (s) => { tray(s, 0.25); s.paint("smooth", "#2f8c9a", { rough: 0.16 }).turn(0, 0.02, 0, [[0.06, 0], [0.105, 0.03], [0.115, 0.12], [0.07, 0.21], [0.045, 0.27], [0.06, 0.31], [0.05, 0.305], [0.035, 0.27]], 14); s.rope([[0.06, 0.28, 0], [0.13, 0.27, 0], [0.14, 0.18, 0], [0.11, 0.12, 0]], 0.012, 6); cups(s, 0, 0.022, 0, 6, 0.19); });
food("tea", "Mint tea", { feeds: 4, steam: [0.02, 0.28, 0, 0.3, 0.6], tall: 0.36 }, (s) => { tray(s, 0.25); s.paint("brass", "#d9d2bf", { metal: 1, rough: 0.22 }).turn(0, 0.02, 0, [[0.06, 0], [0.11, 0.04], [0.115, 0.1], [0.07, 0.17], [0.055, 0.19], [0.06, 0.2], [0.035, 0.24], [0.012, 0.26], [0.018, 0.28], [0, 0.295]], 14); s.rope([[0.09, 0.07, 0], [0.16, 0.12, 0], [0.18, 0.2, 0], [0.2, 0.21, 0]], (t) => 0.02 - t * 0.009, 7); s.rope([[-0.07, 0.19, 0], [-0.15, 0.2, 0], [-0.16, 0.11, 0], [-0.105, 0.07, 0]], 0.011, 6); for (let i = 0; i < 5; i++) { const a = 0.6 + i * 1.02; s.paint("smooth", "#7a8f2c", { rough: 0.12 }).turn(Math.cos(a) * 0.19, 0.024, Math.sin(a) * 0.19, [[0.02, 0], [0.026, 0.035], [0, 0.036]], 7); s.paint("smooth", "#dfe9d8", { rough: 0.15 }).turn(Math.cos(a) * 0.19, 0.024, Math.sin(a) * 0.19, [[0.027, 0.033], [0.029, 0.052], [0.026, 0.052]], 7); } });
food("sweets", "Honey sweets", { feeds: 4 }, (s) => { tray(s, 0.24); const K = ["#c98a2e", "#8d9f3c", "#b5651d"]; for (let j = 0; j < 3; j++) for (let i = -3 + j; i <= 3 - j; i++) for (let k = -3 + j; k <= 3 - j; k++) { if (Math.hypot(i, k) * 0.055 > 0.18 - j * 0.045) continue; s.paint("skin", K[(i + k + j + 9) % 3], { rough: 0.26 }).box(i * 0.055, 0.02 + j * 0.032, k * 0.055, 0.045, 0.03, 0.045, { bevel: 0.006, ry: 0.78 * 0 }); } });

// Tray 4: lanterns and banners
const light = (id, name, o, make) => piece("lights", id, name, { light: true, ...o }, make);
light("fanous", "Big lantern", { lamps: [[0, 0.62, 0, 1.25]], tall: 1.35 }, (s) => {
  s.paint("cutstone", C.lime).box(0, 0, 0, 0.52, 0.16, 0.52, { bevel: 0.03, ao: 0.3 }); s.paint("brass", C.brass, { metal: 1 });
  s.turn(0, 0.16, 0, [[0.2, 0], [0.235, 0.02], [0.235, 0.07], [0.19, 0.1]], 8, { hard: true }); s.turn(0, 0.78, 0, [[0.2, 0], [0.265, 0.02], [0.25, 0.06], [0.16, 0.2], [0.07, 0.3], [0.04, 0.33], [0.055, 0.37], [0.02, 0.43], [0, 0.52]], 8, { hard: true });
  for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU, x = Math.cos(a) * 0.205, z = Math.sin(a) * 0.205; s.box(x, 0.25, z, 0.026, 0.54, 0.026, { bevel: 0, ry: -a }); }
  for (let i = 0; i < 8; i++) { const a = ((i + 0.5) / 8) * TAU, R = 0.196; s.place(Math.cos(a) * R, 0.52, Math.sin(a) * R, () => { const p = star(0.065, 0.045, lite() ? 4 : 8); for (let k = 0; k < p.length; k++) { const A = p[k], B = p[(k + 1) % p.length]; s.rope([[A[0], A[1], 0], [B[0], B[1], 0]], 0.0055, 3); } for (const y of [-0.19, 0.19]) s.box(0, y - 0.006, 0, 0.15, 0.012, 0.01, { bevel: 0 }); for (const sg of [-1, 1]) s.rope([[0, sg * 0.065, 0], [0, sg * 0.19, 0]], 0.0055, 3); }, { ry: Math.PI / 2 - a }); }
  for (let i = 0; i < 8; i++) { const a = ((i + 0.5) / 8) * TAU; s.paint("smooth", i % 2 ? "#ffcf85" : "#ffb765", { glow: 4, rough: 0.3 }).box(Math.cos(a) * 0.168, 0.26, Math.sin(a) * 0.168, 0.135, 0.52, 0.01, { ry: Math.PI / 2 - a, bevel: 0, skip: "yYZ" }); }
});
light("lamppost", "Lamp post", { lamps: [[-0.36, 1.86, 0, 0.9], [0.36, 1.86, 0, 0.9]], tall: 2.6 }, (s) => { s.paint("cutstone", C.lime).box(0, 0, 0, 0.34, 0.2, 0.34, { bevel: 0.03, ao: 0.3 }); s.paint("plank", C.dark).post(0, 0.2, 0, 0.05, 2.1, 8, 0.036); s.box(0, 2.2, 0, 0.86, 0.055, 0.055, { bevel: 0.012 }); for (const x of [-1, 1]) { s.rope([[0, 1.88, 0], [x * 0.12, 2.05, 0], [x * 0.3, 2.21, 0]], 0.018, 5); lantern(s, x * 0.36, 1.66, 0, 0.98); } s.paint("brass", C.brass, { metal: 1 }).turn(0, 2.28, 0, [[0.045, 0], [0.055, 0.03], [0.02, 0.09], [0, 0.17]], 8); });
light("tablelamp", "Table lantern", { layer: "top", lamps: [[0, 0.18, 0, 0.55]], tall: 0.36 }, (s) => lantern(s, 0, 0, 0, 0.95, { hang: false }));
const hanging = (make) => (s) => { // two slim poles with a rope between them
  s.paint("plank", C.dark); for (const x of [-1.42, 1.42]) { s.post(x, 0, 0, 0.03, 2.55, 7, 0.022); s.paint("brass", C.brass, { metal: 1 }).turn(x, 2.55, 0, [[0.03, 0], [0.042, 0.03], [0, 0.1]], 8); s.paint("plank", C.dark); }
  const y = (x) => 2.48 - 0.34 * (1 - (x / 1.42) ** 2); s.paint("cloth", C.rope, { sway: 0.4 }).rope(Array.from({ length: 13 }, (_, i) => { const x = -1.42 + (i / 12) * 2.84; return [x, y(x), 0]; }), 0.011, 4, () => 0.3); make(s, y);
};
light("stringlights", "String of lanterns", { layer: "over", size: [3, 1], lamps: [[-0.72, 1.85, 0, 0.62], [0, 1.75, 0, 0.62], [0.72, 1.85, 0, 0.62]], tall: 2.6 }, hanging((s, y) => { for (const x of [-1.08, -0.72, -0.36, 0, 0.36, 0.72, 1.08]) { const b = Math.round(x * 100) % 72 === 0; lantern(s, x, y(x) - (b ? 0.46 : 0.36), 0, b ? 0.82 : 0.6); } }));
const paperShape = (s, x, y, z, r, color, k) => { const c = col(color); s.paint("smooth", color, { glow: 2, rough: 0.9, sway: 0.5 }); // folded paper: ridges all the way around
  const line = k === 0 ? [[0.25, 0], [0.8, 0.35], [1, 0.8], [0.8, 1.25], [0.25, 1.6]] : k === 1 ? [[0.3, 0], [1, 0.55], [0.62, 0.8], [1, 1.05], [0.3, 1.6]] : [[0.12, 0], [0.95, 0.95], [0.3, 1.6]]; const seg = lite() ? 10 : 16;
  for (let i = 1; i < line.length; i++) for (let j = 0; j < seg; j++) { const p = (q, a) => { const R = line[q][0] * r * (a % 2 ? 1 : 0.82), t = (a / seg) * TAU; return [x + Math.cos(t) * R, y + line[q][1] * r, z + Math.sin(t) * R]; }, A = p(i - 1, j), B = p(i, j), D = p(i, j + 1), E = p(i - 1, j + 1), m = ((j + 0.5) / seg) * TAU, up = (line[i - 1][0] - line[i][0]) * 0.8, sh = j % 2 ? 1 : 0.72, cc = c.clone().multiplyScalar(sh), id = [A, B, D, E].map((q, n) => s.put(...q, Math.cos(m), up, Math.sin(m), n % 3 ? 0.1 : 0, n > 1 ? 0.1 : 0, 1, -1, cc)); s.tri(id[0], id[1], id[2]); s.tri(id[0], id[2], id[3]); }
  if (!lite()) s.paint("brass", C.brass, { metal: 1, sway: 0.5 }).turn(x, y + 1.58 * r, z, [[0.28 * r, 0], [0.28 * r, 0.02]], 8, { hard: true }); s.paint("cloth", C.gold, { sway: 0.9 }).rope([[x, y, z], [x, y - r * 0.5, z]], (t) => 0.004 + t * 0.012, 4);
};
light("paperlanterns", "Paper lanterns", { layer: "over", size: [3, 1], lamps: [[-0.8, 1.75, 0, 0.6], [0, 1.65, 0, 0.7], [0.8, 1.75, 0, 0.6]], paper: true, tall: 2.6 }, hanging((s, y) => {
  const K = ["#ffb347", "#f3d9a0", "#e2683a", "#3f9c86", "#f0a63c", "#cf4a35", "#f7e3b4", "#2f8f9c"]; for (let i = 0; i < 15; i += lite() && i % 4 === 2 ? 2 : 1) { const x = -1.2 + (i / 14) * 2.4, r = 0.1 + hash(i, 5) * 0.055, z = (hash(i, 8) - 0.5) * 0.7, drop = 0.18 + hash(i, 3) * 0.55, Y = y(x) - drop - 1.6 * r; s.paint("cloth", C.rope, { sway: 0.4 }).rope([[x, y(x), 0], [x, Y + 1.6 * r, z]], 0.004, 3); paperShape(s, x, Y, z, r, K[(i * 3) % 8], i % 3); }
}));
light("banner", "Cut-paper banners", { layer: "over", size: [3, 1], light: false, paper: true, tall: 2.6 }, hanging((s, y) => {
  const K = [C.gold, C.emerald, C.cream, C.red, C.teal]; for (let i = 0; i < 9; i++) { const x = -1.2 + i * 0.3, c = col(K[i % 5]), Y = y(x); s.paint("cloth", K[i % 5], { sway: 0.8 });
    const st = star(0.075, 0.053, 8), w = 0.125, cx = x, cy = Y - 0.19, outer = [[-w, 0], [-w, -0.13], [-w, -0.27], [-w * 0.55, -0.34], [0, -0.41], [w * 0.55, -0.34], [w, -0.27], [w, -0.13], [w, 0], [w * 0.6, 0], [w * 0.3, 0], [0, 0], [-w * 0.3, 0], [-w * 0.6, 0], [-w * 0.8, 0], [-w, 0]].map(([a, b]) => [a, b + 0.19]); // paper with a star cut out of it
    const ang = (p) => Math.atan2(p[1], p[0]), O = outer.sort((a, b) => ang(a) - ang(b)), S = st.map((p) => p).sort((a, b) => ang(a) - ang(b)); for (const sg of [1, -1]) for (let k = 0; k < 16; k++) { const n = (k + 1) % 16, q = [S[k], O[k], O[n], S[n]].map((p) => s.put(cx + p[0], cy + p[1], sg * 0.002, 0, 0, sg, p[0] * 2, p[1] * 2, 1, 0.4 + 1.4 * Math.max(0, -p[1] + 0.1), c)); if (sg > 0) { s.tri(q[0], q[1], q[2]); s.tri(q[0], q[2], q[3]); } else { s.tri(q[0], q[2], q[1]); s.tri(q[0], q[3], q[2]); } } }
}));
light("pennant", "Pennant", { light: false, tall: 2.5 }, (s) => { s.paint("cutstone", C.lime).box(0, 0, 0, 0.3, 0.16, 0.3, { bevel: 0.03, ao: 0.3 }); s.paint("plank", C.dark).post(0, 0.16, 0, 0.034, 2.25, 8, 0.022); s.paint("brass", C.brass, { metal: 1 }).turn(0, 2.4, 0, [[0.03, 0], [0.05, 0.04], [0, 0.13]], 8); const A = col(C.emerald), B = col(C.gold); s.paint("cloth", C.emerald).sheet((u, t) => [0.03 + u * 0.62, 2.3 - t * (0.95 - 0.18 * Math.abs(u * 2 - 1)) - u * 0.03, 0.05 * Math.sin(u * 7 + t * 2) * u], 10, 8, { color: (u, t) => (t < 0.09 || t > 0.9 || u > 0.92 ? B : A), sway: (u) => 1.4 * u }); });
light("moonlamp", "Crescent lamp", { lamps: [[0, 1.35, 0, 1.1]], tall: 1.9 }, (s) => {
  s.paint("cutstone", C.lime).box(0, 0, 0, 0.42, 0.14, 0.42, { bevel: 0.03, ao: 0.3 }); s.paint("brass", C.brass, { metal: 1 }).turn(0, 0.14, 0, [[0.12, 0], [0.1, 0.04], [0.035, 0.09], [0.028, 0.7]], 10);
  const O = [], N = 30; for (let i = 0; i <= N; i++) { const a = 0.62 + (i / N) * (TAU - 1.24); O.push([Math.cos(a) * 0.42, Math.sin(a) * 0.42, a]); } const inner = (i) => { const a = 0.86 + (i / N) * (TAU - 1.72); return [0.115 + Math.cos(a) * 0.315, Math.sin(a) * 0.315]; };
  s.place(0, 1.2, 0, () => { for (const [sg, sf, c, g] of [[1, "smooth", C.glass, 4], [-1, "smooth", C.glass, 4]]) { s.paint(sf, c, { glow: g, rough: 0.4 }); for (let i = 0; i < N; i++) { const q = [O[i], O[i + 1], inner(i + 1), inner(i)].map((p) => s.put(p[0], p[1], sg * 0.05, 0, 0, sg, p[0], p[1])); if (sg > 0) { s.tri(q[0], q[1], q[2]); s.tri(q[0], q[2], q[3]); } else { s.tri(q[0], q[2], q[1]); s.tri(q[0], q[3], q[2]); } } } s.paint("brass", C.brass, { metal: 1 }); if (!lite()) for (const z of [-0.05, 0.05]) { s.rope(O.map((p) => [p[0], p[1], z]), 0.02, 5); s.rope(O.map((_, i) => [...inner(i), z]), 0.016, 5); } s.rope(O.map((p) => [p[0], p[1], 0]), 0.045, 5); s.rope(O.map((_, i) => [...inner(i), 0]), 0.04, 5); }, { rz: 0.5 });
  s.paint("cloth", C.rope).rope([[0.1, 1.42, 0], [0.1, 1.33, 0]], 0.005, 3); lantern(s, 0.1, 1.02, 0, 0.55);
});

// Tray 5: plants and water
const plant = (id, name, o, make) => piece("plants", id, name, { tree: false, ...o }, make);
export const palmTree = (s, h = 3.1, lean = 0.22, seed = 1, fronds = 15) => {
  const X = (t) => lean * t * t; s.paint("plank", "#8a6a44"); const n = Math.round(h * (lite() ? 3 : 5.2)); for (let i = 0; i < n; i++) { const t = i / n, r = mix(0.125, 0.085, t); s.turn(X(t), t * h, 0, [[r * 0.86, 0], [r * 1.16, (h / n) * 0.8], [r * 0.9, h / n]], 9, { ao: 0.25 }); }
  const x = X(1), g = col("#5a7d34"), pale = col("#8b9a4a"); s.paint("skin", "#5a7d34", { rough: 0.6 });
  for (let i = 0; i < fronds; i++) { const a = i * 2.4 + seed, up = 0.75 - (i / fronds) * 1.15, L = 1.25 + hash(i, seed) * 0.35, ca = Math.cos(a), sa = Math.sin(a), at = (t) => { const d = t * L; return [x + ca * d * (1 - 0.12 * t), h + up * d - 0.62 * d * d * 0.85, sa * d * (1 - 0.12 * t)]; };
    s.paint("skin", "#7f8a45", { sway: 0.6 }).rope([0, 0.25, 0.5, 0.75, 1].map(at), (t) => 0.018 * (1 - t * 0.8), 3, (t) => t * 1.1); s.paint("skin", "#5a7d34", { rough: 0.55 });
    for (let k = 1; k < 13; k += Shape.detail < 1 ? 2 : 1) for (const sd of [-1, 1]) { const t = 0.12 + (k / 13) * 0.88, p = at(t), q = at(Math.min(1.05, t + 0.05)), l = 0.36 * Math.sin(Math.min(1, t * 1.3 + 0.15) * 2.6) + 0.06, fx = q[0] - p[0], fy = q[1] - p[1], fz = q[2] - p[2], fl = Math.hypot(fx, fy, fz), px = -sa * sd, pz = ca * sd, ex = p[0] + (px * 0.8 + (fx / fl) * 0.7) * l, ey = p[1] + (-0.32 + (fy / fl) * 0.7) * l, ez = p[2] + (pz * 0.8 + (fz / fl) * 0.7) * l, c = g.clone().lerp(pale, hash(i, k) * 0.6).multiplyScalar(0.75 + 0.4 * hash(k, i)), w = Shape.detail < 1 ? 0.045 : 0.026; const id = [[p[0] - (fx / fl) * w, p[1], p[2] - (fz / fl) * w], [p[0] + (fx / fl) * w, p[1] + 0.006, p[2] + (fz / fl) * w], [ex, ey, ez]].map((v, m) => s.put(...v, px * 0.3, 1, pz * 0.3, m * 0.1, m > 1 ? l : 0, 0.75 + 0.25 * t, t * (m > 1 ? 1.5 : 1.1), c)); s.tri(id[0], id[1], id[2]); s.tri(id[0], id[2], id[1]); } }
  s.paint("skin", "#a5561c", { sway: 0.2, rough: 0.4 }); for (let c = 0; c < 3; c++) { const a = c * 2.1 + seed; for (let i = 0; i < 14; i += lite() ? 3 : 1) s.turn(x + Math.cos(a) * (0.16 + hash(i, c) * 0.09), h - 0.16 - (i / 14) * 0.34, Math.sin(a) * (0.16 + hash(c, i) * 0.09), [[0, -0.032], [lite() ? 0.034 : 0.02, 0], [0, 0.03]], 5); }
};
plant("palm", "Date palm", { tree: true, shade: true, tall: 4 }, (s) => { s.paint("earth", C.soil).turn(0, 0, 0, [[0.4, 0.0], [0.34, 0.05], [0, 0.07]], 14); s.paint("cutstone", C.lime); for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; s.box(Math.cos(a) * 0.4, 0, Math.sin(a) * 0.4, 0.19, 0.1, 0.1, { ry: Math.PI / 2 - a, bevel: 0.02 }); } palmTree(s); });
plant("olive", "Olive tree", { tree: true, shade: true, tall: 2.6 }, (s) => {
  s.paint("cutstone", C.lime); for (const [x, z, w, d] of [[0, 0.43, 0.96, 0.1], [0, -0.43, 0.96, 0.1], [0.43, 0, 0.1, 0.76], [-0.43, 0, 0.1, 0.76]]) s.box(x, 0, z, w, 0.17, d, { bevel: 0.02, ao: 0.3 }); s.paint("earth", C.soil).box(0, 0, 0, 0.78, 0.12, 0.78, { bevel: 0, skip: "Y" });
  s.paint("plank", "#7d6a50").rope([[0, 0.08, 0], [0.05, 0.4, 0.02], [-0.03, 0.75, 0.05], [0.05, 1.1, 0]], (t) => 0.12 - t * 0.055, 8); for (const [a, h, b] of [[0.5, 0.75, 0.5], [2.6, 0.85, 0.42], [4.5, 0.95, 0.45]]) s.rope([[0, h, 0.03], [Math.cos(a) * b * 0.5, h + 0.3, Math.sin(a) * b * 0.5], [Math.cos(a) * b, h + 0.6, Math.sin(a) * b]], (t) => 0.055 - t * 0.03, 6);
  crown(s, 0.02, 1.72, 0, 0.62, 0.46, 260, "#7d8c58", { size: 0.17, seed: 3 }); crown(s, 0.38, 1.5, 0.22, 0.34, 0.27, 90, "#74834e", { size: 0.16, seed: 5 }); crown(s, -0.36, 1.58, 0.1, 0.36, 0.28, 90, "#86965f", { size: 0.16, seed: 8 });
});
plant("lemon", "Lemon tree", { tree: true, tall: 1.8 }, (s) => { pot(s, 0, 0, 1.15); s.paint("plank", "#7a5f3e").rope([[0, 0.35, 0], [0.02, 0.65, 0.01], [0, 0.95, 0]], (t) => 0.036 - t * 0.012, 6); crown(s, 0, 1.24, 0, 0.42, 0.42, 200, "#3f7a35", { size: 0.15, seed: 2, fruit: { every: 24, r: 0.045, color: "#f0c22e" } }); });
plant("jasmine", "Jasmine pot", { tall: 0.9 }, (s) => { pot(s, 0, 0, 1, "#2a6f7b"); crown(s, 0, 0.58, 0, 0.32, 0.27, 130, "#3c7038", { size: 0.12, seed: 6, fruit: { every: 8, r: 0.026, color: "#fff6df" } }); });
plant("herbs", "Herb box", { tall: 0.6 }, (s) => { planks(s, 0, 0, 0.2, 0.86, 0.28, 0.03, 4, C.pale); planks(s, 0, 0, -0.2, 0.86, 0.28, 0.03, 4, C.pale); s.paint("plank", C.pale).box(-0.43, 0, 0, 0.03, 0.28, 0.42, { bevel: 0.006 }).box(0.43, 0, 0, 0.03, 0.28, 0.42, { bevel: 0.006 }); s.paint("earth", C.soil).box(0, 0.05, 0, 0.84, 0.19, 0.38, { bevel: 0, skip: "Y" }); crown(s, -0.25, 0.36, 0, 0.17, 0.16, 60, "#5c9a3c", { size: 0.09, seed: 1 }); crown(s, 0.03, 0.4, 0.02, 0.17, 0.2, 64, "#3f7d3a", { size: 0.1, seed: 4 }); crown(s, 0.29, 0.34, 0, 0.15, 0.14, 50, "#86a35c", { size: 0.08, seed: 9 }); });
plant("rose", "Rose bush", { tall: 0.9 }, (s) => { s.paint("earth", C.soil).turn(0, 0, 0, [[0.4, 0], [0.32, 0.05], [0, 0.07]], 14); crown(s, 0, 0.42, 0, 0.4, 0.36, 170, "#3a6b33", { size: 0.13, seed: 11, fruit: { every: 13, r: 0.075, rose: true, color: "#c02f35" } }); });
export const POOL = { r: 1.12, y: 0.4, bottom: 0.06 };
plant("fountain", "Fountain", { size: [3, 3], water: true, tall: 1.5 }, (s) => {
  const oct = TAU / 16, R = 1.38;
  s.paint("plaster", C.lime, { rough: 0.75 }).turn(0, 0, 0, [[R + 0.06, 0], [R + 0.06, 0.08], [R, 0.1]], 8, { hard: true, from: oct, to: oct + TAU, ao: 0.3 }); s.paint("cutstone", C.sand).turn(0, 0, 0, [[R, 0.1], [R, 0.44]], 8, { hard: true, from: oct, to: oct + TAU, ao: 0.3 });
  for (let i = 0; i < 8; i++) { const a = ((i + 0.5) / 8) * TAU + oct, w = 2 * (R + 0.02) * Math.sin(TAU / 16), d = (R - 0.07) * Math.cos(TAU / 16); s.paint("plaster", C.lime, { rough: 0.62 }).box(Math.cos(a) * d, 0.44, Math.sin(a) * d, w, 0.09, 0.27, { ry: Math.PI / 2 - a, bevel: 0.025 }); const e = (R + 0.006) * Math.cos(TAU / 16); for (const k of lite() ? [0] : [-0.3, 0, 0.3]) s.place(Math.cos(a) * e - Math.sin(a) * k, 0.27, Math.sin(a) * e + Math.cos(a) * k, () => { s.paint("smooth", k ? C.teal : C.emerald, { rough: 0.25 }).plate(0, lite() ? 0.008 : 0, 0, star(lite() ? 0.13 : 0.105, lite() ? 0.095 : 0.075, 8, TAU / 16), lite() ? 0 : 0.008); s.paint("smooth", C.gold, { rough: 0.3 }).plate(0, 0.008, 0, star(0.04, 0.028, lite() ? 4 : 8), lite() ? 0 : 0.004); }, { rx: Math.PI / 2, ry: Math.PI / 2 - a }); }
  // the shallow bottom, with patterned tiles that show through the water
  s.paint("smooth", "#d9d2b4", { rough: 0.5 }).turn(0, 0, 0, [[POOL.r + 0.09, 0.44], [POOL.r + 0.07, 0.26], [POOL.r - 0.12, 0.16], [0.6, POOL.bottom + 0.02], [0, POOL.bottom]].map((p) => p), 24);
  for (const [r, n, k, c] of [[0.42, 8, 0.12, C.teal], [0.68, 12, 0.115, C.gold], [0.93, 16, 0.12, "#1f6f8b"]]) for (let i = 0; i < n; i++) { const a = ((i + (n % 3) * 0.5) / n) * TAU; s.paint("smooth", c, { rough: 0.35 }).plate(Math.cos(a) * r, POOL.bottom + 0.02 + smooth(0.55, 1.05, r) * 0.13, Math.sin(a) * r, star(k, k * 0.7, lite() ? 6 : 8, a), lite() ? 0 : 0.004); }
  s.paint("plaster", C.lime, { rough: 0.55 }).turn(0, 0, 0, [[0.2, 0.06], [0.2, 0.3], [0.13, 0.4], [0.1, 0.72], [0.14, 0.8], [0.36, 0.9], [0.5, 1.0], [0.52, 1.03], [0.48, 1.03], [0.3, 0.95], [0.08, 0.94], [0.07, 1.16], [0.11, 1.2], [0.05, 1.26], [0, 1.28]], 20);
});
plant("jars", "Water jars", { cups: true, tall: 0.9 }, (s) => { const jar = (x, z, k, c) => s.paint("plaster", c, { rough: 0.72 }).turn(x, 0.13, z, [[0.07, 0], [0.16, 0.08], [0.2, 0.22], [0.18, 0.36], [0.1, 0.46], [0.085, 0.5], [0.115, 0.55], [0.1, 0.55], [0.07, 0.5]].map(([r, h]) => [r * k, h * k]), 14); s.paint("plank", C.timber).box(0, 0.09, 0, 0.94, 0.045, 0.5, { bevel: 0.01 }); s.paint("plank", C.dark); for (const x of [-0.4, 0.4]) s.box(x, 0, 0, 0.07, 0.1, 0.46, { bevel: 0.008 }); jar(-0.26, -0.04, 0.95, C.clay); jar(0.17, -0.06, 1.08, "#c08552"); s.paint("plank", C.pale).turn(0.17, 0.72, -0.06, [[0.13, 0], [0.13, 0.02], [0, 0.03]], 12, { hard: true }); cups(s, 0.02, 0.137, 0.17, 3, 0.05); s.paint("smooth", "#e9f3ef", { rough: 0.2 }); for (const x of [-0.33, 0.33]) s.turn(x, 0.137, 0.19, [[0.026, 0], [0.034, 0.06], [0.028, 0.06], [0.02, 0.01]], 8); });

export const PIECES = P;
export const PIECE = Object.fromEntries(P.map((p) => [p.id, p]));
export const TRAYS = [["stalls", "Stalls"], ["food", "Food"], ["lights", "Lights"], ["walls", "Paving and walls"], ["plants", "Plants and water"]];
export { C as COLORS, planks, crate, awning, crown, pot, wheel, ball, stick, blend };
