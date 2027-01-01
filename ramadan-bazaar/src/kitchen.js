// The kitchen: cooking biryani by hand. This file is what it looks and sounds like. The rules are in cook.js.
import * as THREE from "three";
import { Biryani, STEPS, ONION, FIRST } from "./cook.js";
import { stove, leaf, lump, bowl, inside, ember, goatShape } from "./dishes.js";
import { PIECE, COLORS as C, lantern, planks } from "./pieces.js";
import { Market } from "./market.js";
import { grown, clearWay } from "./bazaar.js";
import { CROWD } from "./people.js";
import { W, D } from "./world.js";
import { COOK } from "./words.js";
import { instanced } from "../../game-kit/surfaces.js";
import { Shape, clamp, mix, smooth, hash, TAU } from "../../game-kit/shapes.js";

const V = (x, y, z) => new THREE.Vector3(x, y, z), K = (hex) => new THREE.Color(hex), UP = V(0, 1, 0);
const TOP = 0.92, POT = V(0, TOP + 0.17, 8.3), R = 0.585, LOW = POT.y + 0.17, FULL = POT.y + 0.3, BOARD = V(-1.55, TOP + 0.05, 8.62), LONG = 0.29, HIGH = 0.235;
const ORDER = [...FIRST, "rice"], HOME = { chicken: [-0.81, 9.42], yogurt: [-0.27, 9.5], spices: [0.27, 9.5], rice: [0.81, 9.42] }, CUPHOME = V(1.02, TOP, 8.95);
/** How the rice is heaped, r from 0 to 1. */
const heapAt = (r) => 0.115 * (1 - r * r) + 0.012 * Math.sin(r * 9);

// ---- Shapes that only the kitchen needs ----
/** Adds a triangle that faces the way its normal points. */
const tri = (s, p, n, uv, col) => { const [a, b, c] = p, u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], x = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], m = n[0], same = x[0] * m[0] + x[1] * m[1] + x[2] * m[2] > 0, id = p.map((q, i) => s.put(...q, ...n[i], ...uv[i], 1, -1, col?.[i])); same ? s.tri(...id) : s.tri(id[0], id[2], id[1]); };
const quad = (s, p, n, uv, col) => { const pick = (l, ...i) => l && i.map((k) => l[k]); tri(s, pick(p, 0, 1, 2), pick(n, 0, 1, 2), pick(uv, 0, 1, 2), pick(col, 0, 1, 2)); tri(s, pick(p, 0, 2, 3), pick(n, 0, 2, 3), pick(uv, 0, 2, 3), pick(col, 0, 2, 3)); };
/** A piece of half an onion, from a to b (-1 to 1), with its rings showing where it was cut. The middle of the piece is at 0. */
function onionPiece(a, b) {
  const s = new Shape(), n = Math.max(2, Math.round((b - a) * 9)), m = Shape.detail < 1 ? 12 : 30, mid = (a + b) / 2, rad = (u) => HIGH * Math.pow(Math.max(0, 1 - u * u), 0.6) + 0.004, line = K("#e3d6a2"), pale = K("#f4ecca"), lime = K("#dfe2ac"), root = K("#8e6230"); s.paint("smooth", "#f4ecca", { rough: 0.2 });
  const at = (u, j) => { const f = (Math.PI * j) / m, r = rad(u); return [(u - mid) * LONG, Math.sin(f) * r, Math.cos(f) * r]; }, nor = (u, j) => { const f = (Math.PI * j) / m; return [u * 0.9, Math.sin(f), Math.cos(f)]; }, tone = (u, j) => { const c = (j % 3 ? pale : line).clone().lerp(lime, smooth(0.35, 0.85, Math.abs(u)) * 0.75), e = Math.abs(u); return e > 0.88 ? c.lerp(root, clamp((e - 0.88) * 14)) : c; };
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const u = mix(a, b, i / n), v = mix(a, b, (i + 1) / n), q = [[u, j], [v, j], [v, j + 1], [u, j + 1]]; quad(s, q.map((k) => at(...k)), q.map((k) => nor(...k)), q.map(([x, y]) => [x * LONG, y * 0.05]), q.map((k) => tone(...k))); }
  const rings = 6, white = K("#fffbe9"), green = K("#c3cb86"); for (const [u, side] of [[a, -1], [b, 1]]) for (let r = 0; r < rings; r++) for (let j = 0; j < m; j++) { const R0 = rad(u), k = [[r / rings, j], [(r + 0.8) / rings, j], [(r + 0.8) / rings, j + 1], [r / rings, j + 1]], l = [[(r + 0.8) / rings, j], [(r + 1) / rings, j], [(r + 1) / rings, j + 1], [(r + 0.8) / rings, j + 1]], P = ([q, t]) => [(u - mid) * LONG, Math.sin((Math.PI * t) / m) * R0 * q, Math.cos((Math.PI * t) / m) * R0 * q]; for (const [set, c] of [[k, white], [l, green]]) quad(s, set.map(P), set.map(() => [side, 0.15, 0]), set.map(([q, t]) => [q * 0.3, t * 0.05]), set.map(() => c)); }
  return s.geometry();
}
const handi = (s) => { // the wide copper pot
  s.paint("brass", "#f0a878", { metal: 0.8, rough: 0.34 }).turn(0, 0, 0, [[0.46, 0], [0.62, 0.035], [0.69, 0.13], [0.695, 0.24], [0.66, 0.33], [0.72, 0.4], [0.73, 0.415], [0.69, 0.415], [0.63, 0.335]], 44); s.paint("brass", "#efe4c8", { metal: 0.7, rough: 0.4 }).turn(0, 0, 0, [[0.645, 0.36], [0.62, 0.3], [0.63, 0.16], [0.58, 0.07], [0, 0.05]], 40);
  s.paint("brass", "#e0a052", { metal: 1, rough: 0.22 }); for (let i = 0; i < 28; i++) { const a = (i / 28) * TAU; s.place(Math.cos(a) * 0.695, 0.215, Math.sin(a) * 0.695, () => s.plate(0, 0, 0, i % 2 ? [[0.03, 0], [0, 0.018], [-0.03, 0], [0, -0.018]] : [[0.016, 0], [0, 0.03], [-0.016, 0], [0, -0.03]], 0.004), { rx: Math.PI / 2, ry: Math.PI / 2 - a }); }
  for (const k of [-1, 1]) { s.rope([[k * 0.68, 0.25, -0.1], [k * 0.8, 0.3, -0.09], [k * 0.85, 0.32, 0], [k * 0.8, 0.3, 0.09], [k * 0.68, 0.25, 0.1]], 0.02, 8); }
};
const lidShape = (s) => {
  s.paint("brass", "#f0a878", { metal: 0.8, rough: 0.34 }).turn(0, 0, 0, [[0.71, 0], [0.745, 0.012], [0.735, 0.04], [0.64, 0.09], [0.45, 0.155], [0.2, 0.2], [0, 0.21]], 44); s.paint("brass", "#e0a052", { metal: 1, rough: 0.2 }).turn(0, 0.2, 0, [[0.07, 0], [0.04, 0.03], [0.055, 0.06], [0.075, 0.09], [0.05, 0.125], [0.014, 0.14], [0.022, 0.16], [0, 0.18]], 18);
  for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; s.place(Math.cos(a) * 0.6, 0.106, Math.sin(a) * 0.6, () => s.plate(0, 0, 0, [[0.05, 0], [0, 0.026], [-0.05, 0], [0, -0.026]], 0.004), { ry: -a, rz: -0.36 }); }
  // glowing coals on the lid, so the rice cooks from above too
  for (let i = 0; i < 26; i++) { const a = i * 2.4, q = 0.19 + 0.17 * hash(i), y = 0.2 - q * q * 0.34; if (i % 2) s.paint("smooth", "#ff6a1e", { glow: 3.4, rough: 0.9 }); else s.paint("earth", "#3a2c25"); s.box(Math.cos(a) * q, y - 0.012, Math.sin(a) * q, 0.058, 0.044, 0.05, { ry: i, rx: hash(i, 2) * 0.5, bevel: 0.012 }); }
};
const spiceBox = (s) => { // a round tin with seven little bowls
  s.paint("brass", "#c9923c", { metal: 1, rough: 0.28 }).turn(0, 0, 0, [[0.33, 0], [0.35, 0.02], [0.35, 0.12], [0.335, 0.12], [0.33, 0.03], [0, 0.025]], 30); const color = ["#c22f1a", "#e0a31e", "#8a5a2c", "#b98b3e", "#5f3a1e", "#d8682a", "#7a8a3a"]; for (let i = 0; i < 7; i++) { const a = (i / 6) * TAU, x = i < 6 ? Math.cos(a) * 0.215 : 0, z = i < 6 ? Math.sin(a) * 0.215 : 0; s.paint("brass", "#d6c9a8", { metal: 0.9, rough: 0.35 }).turn(x, 0.03, z, [[0.075, 0], [0.098, 0.07], [0.09, 0.07]], 14); s.paint("pile", color[i], { rough: 0.95 }).turn(x, 0.03, z, [[0.09, 0.05], [0.05, 0.078], [0, 0.092]], 14); }
};
const knife = (s) => { // the edge is at 0, and the handle comes toward the cook
  s.paint("brass", "#dfe5e3", { metal: 1, rough: 0.2 }); const e = [[0, 0, -0.42], [0, 0, 0.12], [0, 0.13, 0.12], [0, 0.13, -0.2], [0, 0.06, -0.36]], w = 0.008; for (const sd of [-1, 1]) for (let i = 1; i < 4; i++) tri(s, [e[0], e[i], e[i + 1]].map((p) => [sd * (p[1] ? w : 0.001), p[1], p[2]]), [0, 1, 2].map(() => [sd, 0.1, 0]), [[0, 0], [0.1, 0], [0.1, 0.1]]);
  s.box(0, 0.128, -0.04, w * 2, 0.008, 0.33, { bevel: 0 }); s.paint("plank", C.dark).box(0, 0.05, 0.25, 0.04, 0.07, 0.27, { bevel: 0.012 }); s.paint("brass", C.brass, { metal: 1 }); for (const z of [0.17, 0.25, 0.33]) s.box(0, 0.075, z, 0.046, 0.018, 0.018, { bevel: 0 });
};
const FOODIN = {
  chicken: (s) => { for (let i = 0; i < 6; i++) drumstick(s, Math.cos(i * 1.05) * 0.055, 0.14 + (i % 2) * 0.06, Math.sin(i * 1.05) * 0.055, { ry: -i * 1.05, rz: 0.2, k: 0.98, meat: i % 2 ? "#edbd9f" : "#e5aa8a" }); leaf(s, 0.02, 0.27, 0.02, 1.8, 1); leaf(s, 0, 0.27, 0, 1.6, 3); },
  yogurt: (s) => { inside(s, 0.2, 0.12, "#fdf8ea", 0.35); s.paint("skin", "#fffdf4", { rough: 0.35 }).rope(Array.from({ length: 12 }, (_, i) => { const a = i * 0.8, r = 0.13 - i * 0.01; return [Math.cos(a) * r, 0.137 + i * 0.002, Math.sin(a) * r]; }), 0.016, 5); },
  spices: (s) => { const c = ["#c22f1a", "#e0a31e", "#8a5a2c", "#d8682a"]; for (let i = 0; i < 4; i++) { const a = (i / 4) * TAU + 0.4; s.paint("pile", c[i], { rough: 0.95 }).turn(Math.cos(a) * 0.085, 0.09, Math.sin(a) * 0.085, [[0.1, 0], [0.055, 0.055], [0, 0.085]], 14); } s.paint("skin", "#5a2f16"); for (let i = 0; i < 3; i++) s.rope([[-0.06 + i * 0.05, 0.17, -0.05], [-0.02 + i * 0.05, 0.18, 0.06]], 0.011, 5); },
  rice: (s) => { inside(s, 0.235, 0.13, "#fff6e2", 0.6); s.paint("smooth", "#fffaf0", { rough: 0.45 }); for (let i = 0; i < 90; i++) { const a = i * 2.4, q = Math.sqrt((i + 0.4) / 90) * 0.21; s.box(Math.cos(a) * q, 0.133 + 0.03 * (1 - (q * q) / 0.05), Math.sin(a) * q, 0.036, 0.009, 0.01, { ry: i * 1.7, rz: (hash(i) - 0.5) * 0.7, bevel: 0 }); } },
};
/** A drumstick, lying on its side. */
const drumstick = (s, x, y, z, { k = 1, ry = 0, rz = 0, meat = "#e9b394" } = {}) => s.place(x, y, z, () => { s.place(0.03, 0, 0, () => { s.paint("skin", meat, { rough: 0.4 }).turn(0, 0, 0, [[0, -0.12], [0.056, -0.105], [0.084, -0.055], [0.08, 0], [0.052, 0.06], [0.026, 0.1], [0.017, 0.112]], 14); s.paint("smooth", "#fbf3de", { rough: 0.4 }).turn(0, 0, 0, [[0.014, 0.1], [0.013, 0.16], [0.026, 0.172], [0.024, 0.194], [0, 0.202]], 8); }, { rz: -Math.PI / 2 }); }, { k, ry, rz });
const VESSEL = { chicken: ["#2a6f7b", 0.23], yogurt: [C.cream, 0.23], spices: ["#b9693c", 0.21], rice: ["#1d7f5d", 0.27] };

export function makeKitchen(g) {
  const { $, el, sound } = g, world = () => g.world, people = () => g.people;
  let dish = null, group = null, ended = null, over = false, clock = 0, stepT = 0, busy = 0, idle = 0, cam = null, camTo = null, finger = null, held = "", start = null, helping = false, told = 0, saidT = 0, golden = 0, shake = 0, quietly = 0, warm = "", pressed = false;
  let onion = [], tools = {}, bowls = {}, strands, meat, oil, mound, grains, bits, drops, seal, garnish, lamp; const bitList = [], jobs = [];
  const m4 = new THREE.Matrix4(), q4 = new THREE.Quaternion(), e3 = new THREE.Euler(), v3 = V(0, 0, 0), s3 = V(1, 1, 1), tint = new THREE.Color(), lite = () => world().q.name === "low", tall = () => innerWidth < innerHeight;
  const later = (time, act) => jobs.push({ t: time, act });

  // ---- Setting the counter ----
  const make = (f) => { const s = new Shape(); f(s); return s.geometry(); };
  const mesh = (geo, p, k = 1) => { const m = new THREE.Mesh(geo, world().mat); m.position.copy(p); m.scale.setScalar(k); m.castShadow = m.receiveShadow = true; group.add(m); return m; };
  const many = (geo, n, cast = true) => { const m = instanced(geo, world().mat, n); m.setColorAt(0, tint.set("#fff")); m.castShadow = cast && !lite(); m.receiveShadow = true; group.add(m); return m; };
  function put(m, i, x, y, z, { rx = 0, ry = 0, rz = 0, k = 1, kx = k, ky = k, kz = k, c } = {}) { m.setMatrixAt(i, m4.compose(v3.set(x, y, z), q4.setFromEuler(e3.set(rx, ry, rz, "YXZ")), s3.set(kx, ky, kz))); if (c) m.setColorAt(i, c); }
  const shown = (m, n) => { m.count = n; m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; };

  function set() {
    group = new THREE.Group(); world().stage.scene.add(group); onion = []; bowls = {}; tools = {}; bitList.length = jobs.length = 0;
    mesh(make((s) => {
      s.paint("plank", C.pale); for (let i = 0; i < 9; i++) s.box(0, TOP - 0.07, 7.52 + (i + 0.5) * 0.3, 6.4, 0.07, 0.288, { bevel: 0.012 }); planks(s, 0, 0, 7.56, 6.3, TOP - 0.07, 0.05, 12, C.timber); s.paint("cloth", C.red).sheet((u, t) => [(u - 0.5) * 6, TOP - 0.02 - t * 0.55, 7.5 - 0.014 * Math.sin(u * 60)], 24, 3, {});
      s.paint("plank", C.dark); for (const k of [-1, 1]) s.box(k * 3.3, 0, 7.6, 0.1, 3.5, 0.1, { bevel: 0.012 });
      for (const [x, z] of [[-2.05, 7.82], [2.2, 7.8]]) lantern(s, x, TOP, z, 1.15, { hang: true });
      s.place(POT.x, TOP, POT.z, () => { stove(s, 0.68, 0.17); }); s.place(1.32, TOP, 7.92, () => spiceBox(s));
      // the board, a cloth under it, and what is still to be used
      s.paint("cloth", C.teal).sheet((u, t) => [BOARD.x + (u - 0.5) * 1.5, TOP + 0.012 + 0.006 * Math.sin(u * 23 + t * 9), BOARD.z + 0.04 + (t - 0.5) * 0.86], 14, 8, { two: false }); s.paint("cloth", C.gold); for (const t of [-0.36, 0.44]) s.box(BOARD.x, TOP + 0.014, BOARD.z + t, 1.5, 0.006, 0.035, { bevel: 0 }); planks(s, BOARD.x, TOP + 0.012, BOARD.z, 1.16, BOARD.y - TOP - 0.012, 0.66, 4, "#a87443");
      s.place(-2.3, TOP, 8.5, () => { s.paint("wicker", "#b98b4e").turn(0, 0, 0, [[0.2, 0], [0.29, 0.06], [0.31, 0.16], [0.29, 0.165], [0.24, 0.07]], 22); for (let i = 0; i < 6; i++) { const a = i * 1.05; s.paint("skin", i % 2 ? "#c98a3a" : "#b87430", { rough: 0.32 }).turn(Math.cos(a) * 0.14 * (i ? 1 : 0), 0.13 + (i ? 0 : 0.09), Math.sin(a) * 0.14 * (i ? 1 : 0), [[0, -0.09], [0.07, -0.07], [0.1, 0], [0.06, 0.065], [0.016, 0.1], [0.01, 0.14], [0, 0.145]], 14); } });
      s.place(BOARD.x - 0.62, TOP + 0.13, BOARD.z + 0.5, () => { s.paint("skin", "#c98a3a", { rough: 0.3 }).turn(0, 0, 0, [[0, -0.14], [0.1, -0.12], [0.17, -0.05], [0.185, 0.01], [0.178, 0.02]], 24); for (let i = 0; i < 18; i++) { const t = (k) => 0.178 * (1 - Math.floor(k / 2) / 9 - (k % 2 ? 0.085 : 0)); s.paint("smooth", i % 2 ? "#dfe0b0" : "#fdf8e2", { rough: 0.2 }).turn(0, 0.02 + i * 0.0003, 0, [[t(i), 0], [Math.max(0.004, t(i + 1)), 0.0002]], 26); } s.paint("smooth", "#fffbe9", { rough: 0.2 }).turn(0, 0.0245, 0, [[0.026, 0], [0, 0.001]], 12); }, { rx: 0.5, rz: 0.3, k: 0.82 });
      s.paint("skin", "#c98a3a", { rough: 0.35 }); for (const [x, z, a] of [[-0.44, -0.2, 0.4], [-0.5, 0.16, 2], [0.42, -0.24, 4]]) s.place(BOARD.x + x, BOARD.y + 0.006, BOARD.z + z, () => s.sheet((u, t) => [(u - 0.5) * 0.15, 0.035 * Math.sin(u * Math.PI) * Math.sin(t * Math.PI), (t - 0.5) * 0.11 * Math.sin(u * 2.6 + 0.3)], 6, 5, {}), { ry: a });
      s.place(2.25, TOP, 8.65, () => { s.paint("plaster", C.clay, { rough: 0.8 }).turn(0, 0, 0, [[0.1, 0], [0.16, 0.02], [0.18, 0.19], [0.2, 0.2], [0.2, 0.24], [0.17, 0.24]], 16); s.paint("earth", C.soil).turn(0, 0, 0, [[0.17, 0.2], [0, 0.21]], 12); for (let i = 0; i < 34; i++) { const a = i * 2.4, q = 0.17 * Math.sqrt(i / 34); leaf(s, Math.cos(a) * q, 0.24 + 0.17 * (1 - i / 34) + 0.05 * hash(i), Math.sin(a) * q, 1.9, a + 1.57, i % 3 ? "#4f8f3a" : "#6fae4a"); } });
      s.place(-0.98, TOP, 7.86, () => { s.paint("brass", C.brass, { metal: 1, rough: 0.3 }).turn(0, 0, 0, [[0.1, 0], [0.12, 0.02], [0.08, 0.05], [0.13, 0.12], [0.15, 0.24], [0.16, 0.25], [0.14, 0.25], [0.11, 0.14]], 18); s.rope([[-0.02, 0.12, 0], [0.12, 0.36, 0.05], [0.15, 0.42, 0.06]], (t) => 0.026 - 0.008 * Math.sin(t * 6), 8); });
    }), V(0, 0, 0));
    mesh(make(handi), POT); tools.lid = mesh(make(lidShape), V(1.86, TOP, 8.72)); tools.lid.rotation.y = 0.4; tools.knife = mesh(make(knife), V(BOARD.x + 0.5, BOARD.y + 0.02, BOARD.z + 0.06)); tools.knife.rotation.set(0, 0.25, Math.PI / 2 - 0.1);
    tools.spoon = mesh(make((s) => { s.paint("plank", "#b98550").rope([[0, 0.03, 0], [0.12, 0.3, 0.13], [0.27, 0.66, 0.3], [0.4, 0.98, 0.46]], (t) => 0.021 - t * 0.004, 8); s.place(0, 0.015, 0, () => s.turn(0, 0, 0, [[0, -0.03], [0.07, -0.02], [0.092, 0.012], [0.07, 0.03], [0, 0.018]], 14), { kx: 0.85, kz: 1.25, ky: 1, ry: 0.8 }); }), V(1.0, TOP + 0.02, 8.35)); tools.spoon.visible = false;
    tools.cup = mesh(make((s) => { s.paint("brass", "#d6a24a", { metal: 1, rough: 0.22 }).turn(0, 0, 0, [[0.06, 0], [0.09, 0.03], [0.1, 0.13], [0.115, 0.16], [0.095, 0.155], [0.085, 0.05]], 20); s.rope([[0.095, 0.12, 0], [0.16, 0.12, 0], [0.16, 0.05, 0], [0.09, 0.05, 0]], 0.012, 6); s.paint("smooth", "#ef9a1c", { rough: 0.12, glow: 0.12 }).turn(0, 0, 0, [[0.094, 0.13], [0, 0.132]], 18); s.paint("skin", "#c8391a"); for (let i = 0; i < 9; i++) s.box(Math.cos(i * 2.4) * 0.05, 0.133, Math.sin(i * 2.4) * 0.05, 0.034, 0.004, 0.005, { ry: i * 1.9, bevel: 0 }); }), CUPHOME);
    addPiece(-ONION, ONION); for (const w of ORDER) { const [color, r] = VESSEL[w], p = V(HOME[w][0], TOP, HOME[w][1]), b = new THREE.Group(); b.position.copy(p); group.add(b); const v = new THREE.Mesh(make((s) => { bowl(s, r, color, 0.62); s.paint("plaster", color, { rough: 0.5, ao: 0.8 }).turn(0, 0, 0, [[r * 0.84, r * 0.46], [r * 0.7, r * 0.2], [r * 0.45, r * 0.09], [0, r * 0.07]], 20); s.paint("smooth", color === C.cream ? C.teal : C.gold, { rough: 0.3 }).turn(0, 0, 0, [[r * 1.004, r * 0.56], [r * 1.012, r * 0.62], [r * 0.95, r * 0.625]], 22); }), world().mat), f = new THREE.Mesh(make(FOODIN[w]), world().mat); v.castShadow = f.castShadow = v.receiveShadow = f.receiveShadow = true; b.add(v, f); bowls[w] = { b, food: f, home: p, t: -1, from: p.clone(), full: true, r }; }
    // what is in the pot
    oil = many(make((s) => s.paint("smooth", "#ffffff", { rough: 0.12 }).turn(0, 0, 0, [[0.62, 0], [0.3, 0.004], [0, 0.005]], 40)), 1, false); const N = lite() ? 30 : 54; strands = many(make((s) => s.paint("skin", "#fff9e6", { rough: 0.35 }).rope(Array.from({ length: 9 }, (_, i) => { const a = (i / 8) * 3.6; return [Math.cos(a) * 0.1, 0.012 * Math.sin(a * 2), Math.sin(a) * 0.085]; }), (t) => 0.0135 * (0.45 + Math.sin(t * Math.PI) * 0.75), 6)), N + 18); strands.list = Array.from({ length: N }, (_, i) => ({ r: Math.sqrt((i + 0.5) / N) * 0.46, a: i * 2.4, y: hash(i, 2) * 0.035, ry: hash(i) * 6, rx: (hash(i, 5) - 0.5) * 0.7, rz: (hash(i, 6) - 0.5) * 0.7, k: 0.8 + hash(i, 3) * 0.5, tone: hash(i, 8) })); strands.show = 0;
    meat = many(make((s) => drumstick(s, 0, 0, 0)), 7); meat.list = Array.from({ length: 7 }, (_, i) => ({ r: i > 5 ? 0.03 : 0.33 + 0.05 * (i % 2), a: i * 1.05 + 0.3, ry: i > 5 ? 0.9 : -i * 1.05 + 0.6, k: 0.95 + hash(i) * 0.2, t: -1 })); meat.on = false;
    bits = many(make((s) => s.paint("skin", "#ffffff", { rough: 0.5 }).box(0, -0.5, 0, 1, 1, 1, { bevel: 0.25 })), 130); drops = many(make((s) => s.paint("smooth", "#ff9d1e", { rough: 0.1, glow: 0.35 }).turn(0, 0, 0, [[0, -0.02], [0.012, -0.008], [0.009, 0.01], [0, 0.03]], 7)), 22, false);
    // the rice: a mound that takes color, and loose grains on it
    const rs = 17, as = 44, s = new Shape(), white = K("#fbf0d6"); s.paint("skin", "#fbf0d6", { rough: 0.72 }); for (let i = 0; i <= rs; i++) for (let j = 0; j <= as; j++) { const r = i / rs, a = (j / as) * TAU, x = Math.cos(a) * r, z = Math.sin(a) * r, sl = (0.23 * r) / R; s.put(x * R * 1.02, heapAt(r) + 0.006 * Math.sin(a * 7 + r * 20) * r * (1 - r), z * R * 1.02, sl * Math.cos(a), 1, sl * Math.sin(a), x * R, z * R, 1, -1, white); } for (let i = 0; i < rs; i++) for (let j = 0; j < as; j++) { const k = i * (as + 1) + j; s.tri(k, k + as + 2, k + as + 1); s.tri(k, k + 1, k + as + 2); } mound = mesh(s.geometry(), V(POT.x, FULL - 0.1, POT.z)); mound.visible = false; mound.gold = new Float32Array((rs + 1) * (as + 1)); mound.places = Array.from({ length: mound.gold.length }, (_, k) => { const i = Math.floor(k / (as + 1)), a = ((k % (as + 1)) / as) * TAU; return [(Math.cos(a) * i) / rs, (Math.sin(a) * i) / rs]; });
    const G = lite() ? 340 : world().q.name === "high" ? 1150 : 800; grains = many(make((q) => q.paint("smooth", "#ffffff", { rough: 0.42 }).turn(0, 0, 0, [[0, -0.034], [0.0072, -0.018], [0.0082, 0.004], [0.0052, 0.023], [0, 0.032]], 6)), G, false); grains.list = Array.from({ length: G }, (_, i) => { const r = Math.sqrt((i + 0.5) / G) * 0.97, a = i * 2.39996, x = Math.cos(a) * r, z = Math.sin(a) * r; return { x, z, y: heapAt(r), at: hash(i, 7) * 1.5, rx: Math.PI / 2 + (hash(i) - 0.5) * 0.7, ry: hash(i, 4) * 6, gold: 0, most: hash(i, 11) < 0.24 ? 0.1 : hash(i, 11) < 0.55 ? 0.52 : 1, t: -1 }; }); grains.on = false;
    seal = mesh(make((q) => q.paint("skin", "#ecd9b0", { rough: 0.8 }).rope(Array.from({ length: 49 }, (_, i) => { const a = (i / 48) * TAU; return [Math.cos(a) * 0.725, 0.007 * Math.sin(a * 11), Math.sin(a) * 0.725]; }), 0.03, 7)), V(POT.x, POT.y + 0.418, POT.z)); seal.visible = false;
    garnish = mesh(make((q) => { for (let i = 0; i < 5; i++) { const a = i * 1.257 + 0.5, r = 0.27; drumstick(q, Math.cos(a) * r, heapAt(r / R) + 0.035, Math.sin(a) * r, { ry: -a + 0.35, rz: -0.14, k: 1.12, meat: i % 2 ? "#a86430" : "#b87236" }); } for (let i = 0; i < 16; i++) { const a = i * 2.4 + 1, r = 0.1 + 0.34 * hash(i, 2); leaf(q, Math.cos(a) * r, heapAt(r / R) + 0.035, Math.sin(a) * r, 1.7, a, i % 3 ? "#4f8f3a" : "#77b04c"); } for (let i = 0; i < 3; i++) { const a = i * 2.1 + 1.9, r = 0.45; q.paint("smooth", "#f7dc5a", { rough: 0.3 }).place(Math.cos(a) * r, heapAt(r / R) + 0.05, Math.sin(a) * r, () => q.turn(0, 0, 0, [[0.055, -0.008], [0.058, 0], [0.055, 0.008], [0.046, 0.009], [0, 0.009]], 14), { rx: 0.5, ry: a }); } }), V(POT.x, FULL, POT.z)); garnish.visible = false;
    const goat = mesh(goatShape().geometry(), V(2.55, 0, 6.75), 1.15); goat.rotation.y = Math.PI * 0.9; tools.goat = goat;
    lamp = { x: 0, y: 2.1, z: 9.1, power: 1.5, reach: 5, glow: 0, soft: true }; world().extra = [{ x: -2.05, y: TOP + 0.24, z: 7.82, power: 0.75, reach: 4.4 }, { x: 2.2, y: TOP + 0.24, z: 7.8, power: 0.75, reach: 4.4 }, { x: 0, y: TOP + 0.5, z: 8.3, power: 0.55, reach: 2.4, glow: 0, soft: true }, lamp];
    const market = new Market(clearWay(g.S.free[0].length > 5 ? g.S.free[0] : grown(Math.max(6, g.S.day)))); g.biscuit(market); world().arrange(market.items.filter((i) => { const [w] = PIECE[i.id].size, x = i.x + w / 2 - W / 2; return !(["over", "stand"].includes(PIECE[i.id].layer) && PIECE[i.id].lamps.length && Math.abs(x) < 1.3 + w / 2 && i.z > 2); })); // no post right behind the pot world().marks([]);
    people().clear(); people().park(); people().noor.visible = false; const who = [["child", -1.62, 6.8, 0.4], ["girl", 1.6, 6.72, -0.35], ["salma", -3.1, 6.3, 0.6]]; for (const [k, x, z, f] of who) people().add(k, x, z, f).stay = true; market.seats().filter((s) => s.item !== people().catSeat).slice(0, 7).forEach((s, i) => { const p = people().add(CROWD[(i * 3 + 1) % CROWD.length], s.x + 0.5 - W / 2, s.z + 0.5 - D / 2, 0); p.stay = true; p.sit = 1; p.y = s.y - 0.02; }); people().show();
  }
  function addPiece(a, b, x = ((a + b) / 2) * LONG) { const m = mesh(onionPiece(a, b), V(BOARD.x + x, BOARD.y, BOARD.z)); const p = { a, b, m, x }; onion.push(p); onion.sort((q, r) => q.a - r.a); return p; }

  // ---- The camera: each step has its own view, wide enough for any screen ----
  function view(step) {
    const T = tall(), F = {
      chop: [BOARD.x, TOP + 0.12, BOARD.z + 0.02, 1.5, 1.05, 47, -5], fry: [0, POT.y + 0.24, POT.z + 0.04, 1.7, 1.3, 46, 0], fill: [0, POT.y + 0.12, 8.8, 2.25, 1.75, 45, 0], saffron: [0, FULL + 0.05, POT.z + 0.02, 1.62, 1.28, 52, 0],
      lid: T ? [0, POT.y + 0.1, 8.8, 1.8, 2.2, 44, 0] : [0.86, POT.y + 0.12, 8.55, 3.4, 1.7, 38, 6], wait: [0, POT.y + 0.42, POT.z, 1.95, 1.25, 17, 0], done: [0, FULL + 0.06, POT.z, 1.6, 1.2, 38, -10],
    }[step], [x, y, z, w, h, pitch, yaw] = F, a = innerWidth / innerHeight, f = Math.tan((FOV * Math.PI) / 360), d = Math.max(h / 2 / f, w / 2 / (f * a)) + 0.45, p = (pitch * Math.PI) / 180, r = (yaw * Math.PI) / 180; return { x, y, z, d, p, r };
  }
  const FOV = 38;
  function aim(dt) {
    if (camTo !== dish.step) camTo = dish.step; const to = view(camTo); if (dish.step === "done" && !g.calm()) { to.r += Math.sin(clock * 0.25) * 0.14; to.d *= 1 - 0.07 * smooth(0, 3, stepT); } if (!cam) cam = { ...to }; const k = g.calm() ? 1 : 1 - Math.exp(-dt * 3.4); for (const n in to) cam[n] += (to[n] - cam[n]) * k;
    const w = world(), c = w.stage.cam, q = Math.cos(cam.p) * cam.d, j = shake > 0 && !g.calm() ? Math.sin(clock * 70) * 0.006 * shake : 0; c.position.set(cam.x + Math.sin(cam.r) * q + j, cam.y + Math.sin(cam.p) * cam.d, cam.z + Math.cos(cam.r) * q); c.lookAt(cam.x + j, cam.y, cam.z); w.center = { x: 0, z: 6 }; w.stage.focus = cam.d; w.stage.blur = g.calm() ? 0 : 0.5;
  }

  // ---- Fingers, mouse and keys ----
  /** Where a point of the screen is, at height y. */
  const spot = (x, y, h) => world().pick(x / innerWidth, y / innerHeight, h);
  const inPot = (p, h = LOW) => { const q = p && spot(p.x, p.y, h); return q ? [(q[0] - POT.x) / R, (q[1] - POT.z) / R] : [9, 9]; };
  function down(e) {
    sound.wake(); if (busy > 0 || over) return; finger = { x: e.clientX, y: e.clientY }; start = { ...finger, t: clock }; idle = 0; pressed = true; $("#touch").setPointerCapture?.(e.pointerId);
    if (dish.step === "fill") { const near = ORDER.filter((w) => bowls[w].full && bowls[w].t < 0).map((w) => { const [u, v] = world().screen(bowls[w].home.x, TOP + 0.12, bowls[w].home.z), [a] = world().screen(bowls[w].home.x + 0.27, TOP + 0.12, bowls[w].home.z); return [w, Math.hypot(u * innerWidth - e.clientX, v * innerHeight - e.clientY), Math.max(44, (a - u) * innerWidth * 1.25)]; }).filter(([, d, r]) => d < r).sort((a, b) => a[1] - b[1])[0]; if (near) { held = near[0]; sound.tap(); } }
    if (dish.step === "lid") held = "lid";
  }
  function move(e) { if (!pressed) return; finger = { x: e.clientX, y: e.clientY }; idle = 0; if (dish.step === "chop" && start && !start.used) { const d = Math.abs(finger.y - start.y); if (d > innerHeight * 0.07) chopAt((finger.x + start.x) / 2, (finger.y + start.y) / 2); } if (dish.step === "wait" && start && !start.used && start.y - finger.y > innerHeight * 0.09) { start.used = true; dish.lift(); drain(); } }
  function up() {
    if (!pressed) return; pressed = false; const tap = start && Math.hypot(finger.x - start.x, finger.y - start.y) < 14;
    if (dish.step === "chop" && start && !start.used && tap) chopAt(finger.x, finger.y); if (dish.step === "fry") dish.stir(null); if (dish.step === "wait" && tap && dish.ready) dish.lift(); else if (dish.step === "wait" && tap) say(COOK.wait.tap, 2);
    if (held && held !== "lid") { const [x, z] = inPot(finger, POT.y + 0.4), w = held; if (tap || Math.hypot(x, z) < 1.5) { if (!dish.add(w)) bowls[w].wob = 0.5; } } if (held === "lid" && dish.step === "lid") { const [x, z] = inPot(finger, POT.y + 0.42); if (tap || Math.hypot(x, z) < 1.1) dish.close(); } held = ""; start = null; if (dish.step !== "saffron") finger = null; drain();
  }
  function chopAt(px, py) { if (busy > 0) return; start && (start.used = true); const p = spot(px, py, BOARD.y + 0.12); if (!p) return; const x = p[0] - BOARD.x, i = onion.find((o) => Math.abs(x - o.x) < ((o.b - o.a) / 2) * LONG + 0.02) || (Math.abs(x) < LONG + 0.2 && onion.slice().sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x))[0]); if (!i) return; dish.cut((i.a + i.b) / 2 + (x - i.x) / LONG); drain(); }

  // ---- What happens ----
  function say(text, time = 0) { const t = $("#cookText span"); t.textContent = text; $("#status").textContent = text; g.voice(text); saidT = time; }
  function tell() { const s = COOK[dish.step]; if (!s) return; $("#cookText strong").textContent = s.title; say(s.text); $("#cookSteps").replaceChildren(...STEPS.slice(0, 6).map((k, i) => { const n = STEPS.indexOf(dish.step); return el("li", { className: i < n ? "on" : i === n ? "now" : "" }); })); $("#cookSteps").setAttribute("aria-label", COOK.of(Math.min(6, STEPS.indexOf(dish.step) + 1), 6)); const bar = { fry: COOK.golden, saffron: COOK.cup }[dish.step]; $("#cookBar").hidden = !bar; if (bar) $("#cookBar b").textContent = bar; }
  function drain() { for (const e of dish.news()) happened(e); }
  function happened(e) {
    if (e.type === "cut") {
      const o = onion.find((p) => e.x > p.a && e.x < p.b); if (!o) return; group.remove(o.m); o.m.geometry.dispose(); onion.splice(onion.indexOf(o), 1); addPiece(o.a, e.x, o.x - ((o.b - e.x) / 2) * LONG); addPiece(e.x, o.b, o.x + ((e.x - o.a) / 2) * LONG); tools.knife.cut = 0.24; tools.knife.at = o.x + (e.x - (o.a + o.b) / 2) * LONG; sound.chop(); if (dish.slices === 4) say(COOK.half, 1.6);
    }
    if (e.type === "step") {
      stepT = 0; idle = 0; told = 0; pressed = false; held = ""; start = null; $("#guide").classList.remove("on");
      if (e.step === "fry") { busy = 1.7; later(0.35, () => onion.forEach((o, i) => later(i * 0.07, () => { o.fly = 0; o.from = o.m.position.clone(); sound.tone(500 + i * 40, 0.05, 0.03); }))); later(1.05, () => { sound.hiss(3400, 0.5, 0.9, 0.22); splash(14, "#f2c469"); }); later(1.7, () => (tools.spoon.visible = true)); }
      if (e.step === "fill") { busy = 0.8; later(0.5, () => (tools.spoon.visible = false)); }
      if (e.step === "saffron") busy = 2.6; if (e.step === "lid") { busy = 0.7; sound.glad(); }
      if (e.step === "wait") { busy = 0.9; tools.lid.on = 0; tools.lid.from = tools.lid.position.clone(); later(0.55, () => { seal.visible = true; sound.tone(160, 0.25, 0.3, { to: 90, type: "triangle" }); sound.plate(); }); }
      if (e.step === "done") { $("#cookFoot").hidden = true; busy = 99; tools.lid.off = 0; seal.visible = false; garnish.visible = true; sound.hiss(2200, 0.4, 1.6, 0.3); later(0.25, () => sound.glad()); later(0.5, () => splash(26, "#f7d98a", true)); later(3.6, () => { over = true; ended?.(dish); }); }
      const wait = { fry: 0.9, saffron: 1.9, lid: 0.3 }[e.step] || 0; wait ? later(wait, () => tell()) : tell();
    }
    if (e.type === "splash") { splash(10, "#f2b84b"); sound.hiss(4200, 0.6, 0.4, 0.2); shake = 0.5; say(COOK.fast, 1.8); } if (e.type === "golden") { sound.ding(2); splash(8, "#ffd98a"); }
    if (e.type === "add") { const b = bowls[e.what]; b.t = 0; b.from = b.b.position.clone(); b.full = false; if (e.what !== "rice") later(1.9, () => { if (dish.step === "fill") say(COOK.left(FIRST.filter((f) => !dish.inside.includes(f)).length), 0); }); }
    if (e.type === "early") { sound.no(); say(COOK.early, 2.4); } if (e.type === "painted") sound.ding(1);
    if (e.type === "peek") { tools.lid.peek = 0.7; sound.hiss(3000, 0.5, 0.35, 0.16); later(0.45, () => sound.plate()); say(COOK.peek[(e.n - 1) % COOK.peek.length], 2.6); } if (e.type === "steam") { sound.hiss(5200, 1.2, 0.9, 0.14); say(COOK.ready); $("#cookText").classList.add("big"); }
  }
  /** Bits that jump out of the pot, or fall into it. */
  function splash(n, color, high) { const y = dish.inside.includes("rice") ? FULL + 0.1 : LOW; for (let i = 0; i < n; i++) { const a = Math.random() * TAU, r = Math.random() * 0.4; bitList.push({ from: V(POT.x + Math.cos(a) * r, y, POT.z + Math.sin(a) * r), to: V(POT.x + Math.cos(a) * (r + 0.18), y, POT.z + Math.sin(a) * (r + 0.18)), up: (high ? 0.5 : 0.18) + Math.random() * 0.25, t: 0, time: 0.5 + Math.random() * 0.4, k: 0.014 + Math.random() * 0.014, c: K(color) }); } }
  const BITS = { yogurt: ["#fffaf0"], spices: ["#c22f1a", "#e0a31e", "#8a5a2c", "#d8682a"] };

  // ---- Every frame ----
  const RAW = [1, 1, 1], GOLD = [0.84, 0.42, 0.1], DEEP = [0.42, 0.16, 0.035], rgb = (a, b, t) => tint.setRGB(mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t));
  const oilNow = K("#d79a35"), white = K("#ffffff"), WHITE = K("#fbf0d6"), YELLOW = K("#f5ae24"), ORANGE = K("#e8761a"), c2 = new THREE.Color(), dyed = (k, base) => (k < 0.5 ? c2.copy(base).lerp(YELLOW, k * 2) : c2.copy(YELLOW).lerp(ORANGE, k * 2 - 1));
  let swirl = 0, spoonAt = V(0.3, 0, 0), poured = 0, liftTo = 0;
  function tick(dt) {
    if (!dish) return; clock += dt; stepT += dt; busy = Math.max(0, busy - dt); idle += dt; shake = Math.max(0, shake - dt * 1.6); for (const j of [...jobs]) if ((j.t -= dt) <= 0) { jobs.splice(jobs.indexOf(j), 1); j.act(); } if (!dish) return;
    if (saidT > 0 && (saidT -= dt) <= 0 && COOK[dish.step] && !dish.ready) $("#cookText span").textContent = COOK[dish.step].text;
    dish.update(dt); let at = null; if (helping && !busy) { idle = 0; quietly -= dt; const one = !["fry", "saffron"].includes(dish.step); if (!one || quietly <= 0) { if (one) quietly = 0.55; const r = dish.help(dt); if (Array.isArray(r)) at = r; } }
    else if (pressed && finger && !busy) { if (dish.step === "fry") { at = inPot(finger); const r = Math.hypot(...at); if (r > 0.86) at = at.map((v) => (v / r) * 0.86); dish.stir(...at, dt); } if (dish.step === "saffron") { at = inPot(finger, FULL + 0.06); dish.pour(...at, dt); } }
    drain(); if (!dish) return; const step = dish.step, time = world().time;

    // the onion on the board, and on its way to the pot
    const mid = (onion.length - 1) / 2; onion.forEach((o, i) => { if (o.fly === undefined) { const fan = smooth(2, 6, onion.length), want = ((o.a + o.b) / 2) * LONG + (i - mid) * (0.012 + 0.046 * fan); o.x += (want - o.x) * Math.min(1, dt * 12); o.m.position.set(BOARD.x + o.x, BOARD.y, BOARD.z); o.lean = mix(o.lean || 0, -((i - mid) / Math.max(1, mid)) * 0.62 * fan, Math.min(1, dt * 9)); o.m.rotation.z = o.lean; o.m.position.y += Math.abs(Math.sin(o.lean)) * ((o.b - o.a) / 2) * LONG; } else { o.fly += dt / 0.6; const t = Math.min(1, o.fly); o.m.position.lerpVectors(o.from, v3.set(POT.x + (hash(o.a) - 0.5) * 0.5, LOW, POT.z + (hash(o.b) - 0.5) * 0.5), t); o.m.position.y += Math.sin(t * Math.PI) * 0.75; o.m.rotation.x += dt * 5; o.m.scale.setScalar(1 - 0.35 * t); } }); for (const o of onion.filter((p) => p.fly >= 1)) { group.remove(o.m); o.m.geometry.dispose(); onion.splice(onion.indexOf(o), 1); }
    const k = tools.knife; if (step === "chop") { k.cut = Math.max(0, (k.cut || 0) - dt); const p = pressed && finger ? spot(finger.x, finger.y, BOARD.y + 0.2) : null, x = k.cut > 0 ? k.at : p ? clamp(p[0] - BOARD.x, -0.5, 0.5) : k.at ?? 0.42, down = k.cut > 0 ? Math.sin((k.cut / 0.24) * Math.PI) : 0, rest = k.at === undefined && !p; if (!rest) { k.position.lerp(v3.set(BOARD.x + x, BOARD.y + mix(0.3, 0.004, down), BOARD.z + 0.04 + 0.1 * down), Math.min(1, dt * (k.cut > 0 ? 40 : 16))); k.rotation.set(mix(0.24, 0, down), 0, 0); } } else if (stepT > 0.3) { k.position.lerp(v3.set(BOARD.x + 0.1, BOARD.y + 0.014, BOARD.z + 0.16), Math.min(1, dt * 6)); k.rotation.set(0, mix(k.rotation.y, 1.2, Math.min(1, dt * 6)), mix(k.rotation.z, Math.PI / 2 - 0.05, Math.min(1, dt * 6))); }

    // stirring
    if (step === "fry" && at) { swirl += (dish.spin * 0.5 - swirl) * Math.min(1, dt * 5); spoonAt.lerp(v3.set(at[0] * R, 0, at[1] * R), Math.min(1, dt * 18)); } else swirl *= Math.exp(-dt * 1.6);
    if (tools.spoon.visible) { tools.spoon.position.set(POT.x + spoonAt.x, LOW + 0.012, POT.z + spoonAt.z); tools.spoon.rotation.y = -0.1 + spoonAt.x * 0.25; }
    golden += (dish.gold - golden) * Math.min(1, dt * 4); const pan = STEPS.indexOf(step) >= 1 && stepT + (step === "fry" ? 0 : 9) > 1.25; strands.show = clamp(strands.show + (pan ? dt * 2.4 : 0)); const wet = clamp((dish.inside.includes("yogurt") ? 0.4 : 0) + (dish.inside.includes("spices") ? 0.6 : 0));
    const under = mound.visible ? R * (0.4 + 0.6 * mound.k) - 0.03 : 0; let n = 0; if (!mound.visible || mound.k < 0.95) for (const s of strands.list) { if (s.r < under) continue; s.a += swirl * dt * (1.25 - s.r) + Math.sin(time * 5 + s.ry) * 0.0008; const x = Math.cos(s.a) * s.r, z = Math.sin(s.a) * s.r, d = Math.hypot(x - spoonAt.x, z - spoonAt.z), push = tools.spoon.visible && d < 0.17 ? (0.17 - d) * 0.5 : 0, G = clamp(golden * 1.12 - s.tone * 0.12); rgb(RAW, GOLD, smooth(0, 0.75, G)); if (G > 0.7) tint.lerp(c2.setRGB(...DEEP), (G - 0.7) * 1.5); if (wet) tint.lerp(c2.setRGB(0.62, 0.24, 0.07), wet * 0.7); put(strands, n++, POT.x + x + (x - spoonAt.x) * push * 2, LOW + 0.012 + s.y + push * 0.3, POT.z + z + (z - spoonAt.z) * push * 2, { rx: s.rx, ry: s.ry - s.a, rz: s.rz, k: s.k * strands.show * (1 - 0.18 * golden), c: tint }); }
    shown(strands, strands.show > 0 ? n : 0); const sauce = c2.copy(oilNow); if (dish.inside.includes("yogurt")) sauce.lerp(tint.set("#f3dcae"), 0.7); if (dish.inside.includes("spices")) sauce.lerp(tint.set("#b8481a"), 0.88); (oil.now ||= sauce.clone()).lerp(sauce, Math.min(1, dt * 1.4)); put(oil, 0, POT.x, LOW - 0.02 + (wet ? 0.035 * wet : 0), POT.z, { c: oil.now }); shown(oil, 1);
    // small bubbles, as long as the pot is hot and open
    if (pan && !mound.visible && Math.random() < dt * (lite() ? 8 : 22)) { const a = Math.random() * TAU, r = Math.random() * 0.5; bitList.push({ bubble: true, at: V(POT.x + Math.cos(a) * r, LOW + (wet ? 0.02 : -0.012), POT.z + Math.sin(a) * r), t: 0, time: 0.35 + Math.random() * 0.4, k: 0.018 + Math.random() * 0.03, c: oil.now.clone().lerp(white, 0.18) }); }

    // bowls: in the hand, over the pot, and back
    for (const w of ORDER) {
      const b = bowls[w], T = b.b; b.wob = Math.max(0, (b.wob || 0) - dt); if (b.t < 0) { let x = b.home.x, y = TOP, z = b.home.z; if (held === w && finger && Math.hypot(finger.x - start.x, finger.y - start.y) > 10) { const p = spot(finger.x, finger.y, TOP + 0.62); if (p) { x = clamp(p[0], -1.4, 1.4); z = clamp(p[1], 7.6, 9.8); y = TOP + 0.62; } } T.position.lerp(v3.set(x, y, z), Math.min(1, dt * 14)); T.rotation.z = b.wob ? Math.sin(b.wob * 40) * 0.12 : 0; continue; }
      b.t += dt; const side = b.home.x < 0 ? -1 : 1, over1 = smooth(0, 0.5, b.t), tip = smooth(0.45, 0.8, b.t) * (1 - smooth(1.75, 2.1, b.t)), back = smooth(1.85, 2.5, b.t), hover = v3.set(POT.x + side * 0.46, POT.y + 0.86, POT.z + 0.14); T.position.lerpVectors(b.from, hover, over1); T.position.y += Math.sin(over1 * Math.PI) * 0.12; if (back) T.position.lerp(tintless.copy(b.home), back); T.rotation.z = side * tip * 1.95; b.food.visible = b.t < 0.72;
      if (b.t > 0.7 && !b.out) { b.out = true; tipOut(w, side); }
    }
    // chicken
    if (meat.on) { meat.list.forEach((p, i) => { p.t += dt; const t = clamp((p.t - i * 0.06) / 0.42), x = Math.cos(p.a + swirl * 0.1) * p.r, z = Math.sin(p.a) * p.r, cooked = wet; tint.setRGB(1, 1, 1).lerp(c2.setRGB(0.56, 0.23, 0.085), cooked * smooth(0.3, 2.2, p.t)); put(meat, i, POT.x + mix(meat.side * 0.3, x, t), mix(POT.y + 0.85, LOW + 0.025, t * t) + Math.sin(time * 3 + i) * 0.004, POT.z + mix(0.1, z, t), { ry: p.ry + (1 - t) * 4, rx: (1 - t) * 3, k: t > 0 && !(mound.visible && p.r < R * (0.4 + 0.6 * mound.k) - 0.05) ? p.k : 0, c: tint }); }); shown(meat, mound.visible && mound.k > 0.9 ? 0 : 7); }

    // rice
    if (grains.on) { grains.t += dt; mound.k = smooth(0.2, 1.75, grains.t); mound.visible = mound.k > 0; mound.position.y = FULL - 0.13 * (1 - mound.k); mound.scale.set(0.4 + 0.6 * mound.k, 0.25 + 0.75 * mound.k, 0.4 + 0.6 * mound.k); if (grains.t < 2.6 || grains.dirty) { grains.dirty = false; grains.list.forEach((s, i) => { const t = clamp((grains.t - s.at) / 0.34); tint.copy(dyed(s.gold, white)); if (t <= 0) return put(grains, i, 0, -9, 0, { k: 0.001 }); put(grains, i, POT.x + mix(0.34, s.x * R, t) + (1 - t) * (hash(i, 3) - 0.5) * 0.1, mix(POT.y + 0.82, mound.position.y + s.y * mound.scale.y + 0.007, t * t), POT.z + mix(0.12, s.z * R, t) + (1 - t) * (hash(i, 9) - 0.5) * 0.1, { rx: s.rx + (1 - t) * 5, ry: s.ry, c: tint }); }); shown(grains, grains.list.length); } }
    // saffron
    const cup = tools.cup, pouring = step === "saffron" && at && !busy && Math.hypot(...at) < 1.12; poured = clamp(poured + (pouring ? dt * 7 : -dt * 7));
    if (step === "saffron" && !busy) { const p = at || (cup.last ||= [0.5, 0.2]); cup.last = [clamp(p[0], -1.2, 1.2), clamp(p[1], -1.2, 1.2)]; cup.position.lerp(v3.set(POT.x + cup.last[0] * R + 0.13, FULL + 0.42 + (1 - poured) * 0.1, POT.z + cup.last[1] * R - 0.02), Math.min(1, dt * 14)); cup.rotation.z = poured * 1.35; cup.rotation.y = 0; } else if (step !== "saffron") { cup.position.lerp(CUPHOME, Math.min(1, dt * 6)); cup.rotation.z *= Math.exp(-dt * 8); }
    if (pouring) { const [px, pz] = at, soak = (x, z) => { const d = Math.hypot(x - px, z - pz); return d < 0.38 ? dt * 6.6 * (1 - d / 0.4) : 0; }, col = mound.geometry.attributes.color; mound.places.forEach(([x, z], i) => { const a = soak(x, z); if (!a) return; mound.gold[i] = Math.min(0.42 + 0.3 * hash(i), mound.gold[i] + a); dyed(mound.gold[i], WHITE); col.setXYZ(i, c2.r, c2.g, c2.b); }); col.needsUpdate = true; for (const s of grains.list) { const a = soak(s.x, s.z); if (a) s.gold = Math.min(s.most, s.gold + a * (0.6 + hash(s.at) * 0.7)); } grains.dirty = true; quietly -= dt; if (!helping && quietly <= 0) { quietly = 0.5; sound.pour(0.5); } }
    let dn = 0; if (poured > 0.6 && at) for (let i = 0; i < 20; i++) { const t = (time * 3.2 + i / 20) % 1, w = 0.012 * (1 + t); put(drops, dn++, POT.x + at[0] * R + Math.sin(i * 7) * w + 0.035 * (1 - t), mix(cup.position.y + 0.02, FULL + 0.05, t * t), POT.z + at[1] * R + Math.cos(i * 5) * w, { k: 1.1 }); } shown(drops, dn);

    // the lid
    const L = tools.lid; if (step === "lid") { const home = tall() ? v3.set(0.1, TOP + 0.02, 9.42) : v3.set(1.86, TOP, 8.72); if (held === "lid" && finger && Math.hypot(finger.x - start.x, finger.y - start.y) > 10) { const p = spot(finger.x, finger.y, POT.y + 0.7); if (p) home.set(clamp(p[0], -1.5, 2.3), POT.y + 0.6, clamp(p[1], 7.6, 9.8)); } L.position.lerp(home, Math.min(1, dt * (busy ? 4 : 14))); }
    if (L.on !== undefined && step === "wait") { L.on += dt; const t = smooth(0, 0.55, L.on); L.peek = Math.max(0, (L.peek || 0) - dt); const peek = Math.sin(clamp(L.peek / 0.7) * Math.PI), rattle = dish.ready ? Math.max(0, Math.sin(time * 21)) * 0.006 * (0.5 + 0.5 * Math.sin(time * 3)) : 0; L.position.lerpVectors(L.from, v3.set(POT.x, POT.y + 0.412, POT.z), t); L.position.y += Math.sin(t * Math.PI) * 0.45 + peek * 0.16 + rattle; L.rotation.x = -peek * 0.22; L.rotation.z = rattle * 2.4; seal.scale.y = 1 - peek * 0.6; }
    if (step === "done") { L.off += dt; const t = smooth(0, 1.15, L.off); L.position.set(POT.x + t * 2.1, POT.y + 0.42 + Math.sin(t * 2.2) * 1.05, POT.z - t * 0.35); L.rotation.set(-t * 0.5, 0.4, -t * 0.55); L.visible = t < 0.99; garnish.scale.setScalar(smooth(0.35, 0.95, stepT) * (1 + 0.12 * Math.sin(clamp((stepT - 0.4) / 0.7) * Math.PI))); let i = 0; if (stepT > 0.45) for (; i < 16; i++) { const a = i * 2.4 + 0.6, r = 0.06 + 0.36 * hash(i, 5), t2 = clamp((stepT - 0.5 - i * 0.035) / 0.4); rgb(GOLD, DEEP, 0.5 + hash(i) * 0.45); put(strands, i, POT.x + Math.cos(a) * r, mix(FULL + 0.9, FULL + heapAt(r / R) + 0.035, t2 * t2), POT.z + Math.sin(a) * r, { ry: i * 2, rx: (hash(i, 2) - 0.5) * 0.6, k: t2 ? 0.95 : 0, c: tint }); } shown(strands, i); }

    // bits
    let bn = 0; for (const b of [...bitList]) { b.t += dt; const t = b.t / b.time; if (t >= 1 && !b.stay) { bitList.splice(bitList.indexOf(b), 1); continue; } if (t < 0 || bn >= 130) continue; if (b.bubble) { const s = Math.sin(t * Math.PI) * b.k; put(bits, bn++, b.at.x, b.at.y, b.at.z, { kx: s, ky: s * 0.7, kz: s, c: b.c }); continue; } const u = Math.min(1, t); v3.lerpVectors(b.from, b.to, b.drop ? u : u); const y = b.drop ? mix(b.from.y, b.to.y, u * u) : v3.y + Math.sin(u * Math.PI) * b.up, s = b.k * (b.spread ? 1 + u * b.spread : 1); put(bits, bn++, v3.x, y, v3.z, { rx: t * 6, ry: t * 5, k: s, c: b.c }); } shown(bits, bn);

    // the light goes from afternoon to dusk, as slowly as the cook
    const i = STEPS.indexOf(step), day = clamp((i + Math.min(1, stepT / 6)) / 5.2); golden === undefined || (day < 1 ? world().setSky("day", "sunset", 0.45 + 0.55 * day) : world().setSky("sunset", "night", 0.32 * smooth(0, 3, step === "done" ? stepT : 0)));
    steam(step); aim(dt); guide(); $("#cookBar i i").style.transform = `scaleX(${(step === "fry" ? dish.gold : dish.cup).toFixed(3)})`; $("#cookBar").classList.toggle("low", step === "saffron" && dish.cup < 0.25);
    sound.sizzle(over ? 0.5 : step === "fry" && stepT > 1 ? 1.6 + Math.abs(swirl) * 0.2 : step === "fill" ? 1.4 : ["saffron", "lid"].includes(step) ? 0.6 : step === "wait" ? 0.5 + dish.heat : 0); if (dish.ready && Math.random() < dt * 1.4) sound.hiss(5200, 1.2, 0.5, 0.06); tools.goat.rotation.x = Math.sin(time * 1.3) * 0.02; world().shade(true);
  }
  const tintless = V(0, 0, 0);
  function tipOut(w, side) {
    sound.hiss(3000, 0.5, 0.7, 0.22); const from = () => V(POT.x + side * 0.34 + (Math.random() - 0.5) * 0.1, POT.y + 0.8, POT.z + 0.12 + (Math.random() - 0.5) * 0.12), to = (r = 0.5) => { const a = Math.random() * TAU, q = Math.sqrt(Math.random()) * r; return V(POT.x + Math.cos(a) * q, LOW + 0.02, POT.z + Math.sin(a) * q); };
    if (w === "chicken") { meat.on = true; meat.side = side; meat.list.forEach((p) => (p.t = 0)); later(0.35, () => splash(10, "#f2c469")); } if (w === "rice") { grains.on = true; grains.t = 0; sound.pour(1.6); }
    for (const [i, c] of (BITS[w] ? Array.from({ length: w === "spices" ? 60 : 22 }, (_, k) => [k, K(BITS[w][k % BITS[w].length])]) : [])) bitList.push({ from: from(), to: to(), drop: true, t: -i * (w === "spices" ? 0.013 : 0.03), time: 0.42, k: w === "spices" ? 0.012 + Math.random() * 0.012 : 0.05 + Math.random() * 0.03, spread: w === "yogurt" ? 0.8 : 0, c });
  }
  function steam(step) { const key = step === "wait" ? (dish.ready ? "ready" : dish.heat > 0.55 ? "soon" : "shut") : step === "done" ? (stepT < 2.4 ? "burst" : "done") : ["fry", "fill"].includes(step) && stepT + (step === "fill" ? 9 : 0) > 1.3 ? "open" : step; if (key === warm) return; warm = key; world().steam.material.uniforms.uSteam.value = { ready: 2, burst: 1.5, soon: 1.5 }[key] || 1; const x = POT.x, z = POT.z, y = POT.y; world().warm = { open: [[x, LOW, z, 0.75, 0.85]], ready: [[x - 0.6, y + 0.4, z + 0.34, 0.95, 1.5], [x + 0.62, y + 0.4, z + 0.3, 0.95, 1.4], [x + 0.08, y + 0.4, z + 0.74, 0.8, 1.05]], soon: [[x + 0.62, y + 0.4, z + 0.3, 0.45, 0.55]], burst: [[x, FULL, z, 2.3, 2.3], [x - 0.3, FULL + 0.05, z + 0.1, 1.8, 1.9], [x + 0.35, FULL, z + 0.05, 1.8, 2]], done: [[x, FULL, z, 0.95, 1.15]], saffron: [[x, FULL, z, 0.6, 0.5]], lid: [[x, FULL, z, 0.7, 0.7]] }[key] || []; }

  /** After a quiet moment, a small light shows what to do with the finger. */
  function guide() {
    const b = $("#guide"), step = dish.step, wait = told ? 3.2 : 1.6, show = idle > wait && !busy && !over && step !== "done" && !(step === "wait" && !dish.ready); if (!show) { b.classList.remove("on"); return; } const t = ((clock * 0.62) % 1), P = (x, y, z) => world().screen(x, y, z); let p;
    if (step === "chop") { const o = onion.slice().sort((q, r) => r.b - r.a - (q.b - q.a))[0], x = BOARD.x + o.x + (o.b - o.a > 0.9 ? 0.25 : 0) * (o.b - o.a) * LONG * 0.5; p = P(x, BOARD.y + 0.2, BOARD.z + mix(-0.3, 0.32, smooth(0.1, 0.8, t))); } if (step === "fry") { const a = clock * 4; p = P(POT.x + Math.cos(a) * R * 0.6, LOW + 0.05, POT.z + Math.sin(a) * R * 0.6); }
    if (step === "fill") { const w = ORDER.find((f) => dish.may(f)); if (w) { const k = smooth(0.15, 0.8, t); p = P(mix(bowls[w].home.x, POT.x, k), mix(TOP + 0.2, POT.y + 0.5, k), mix(bowls[w].home.z, POT.z, k)); } } if (step === "saffron") { const a = clock * 2.6, r = 0.2 + 0.6 * (0.5 + 0.5 * Math.sin(clock * 0.7)); p = P(POT.x + Math.cos(a) * R * r, FULL + 0.06, POT.z + Math.sin(a) * R * r); }
    if (step === "lid") { const k = smooth(0.15, 0.8, t), L = tools.lid.position; p = P(mix(L.x, POT.x, k), mix(TOP + 0.2, POT.y + 0.5, k), mix(L.z, POT.z, k)); } if (step === "wait") p = P(POT.x, mix(POT.y + 0.5, POT.y + 1.15, smooth(0.1, 0.8, t)), POT.z); if (!p) return; b.style.transform = `translate(${(p[0] * innerWidth).toFixed(1)}px, ${(p[1] * innerHeight).toFixed(1)}px)`; b.style.opacity = ["fry", "saffron"].includes(step) ? 1 : Math.sin(clamp(t * 1.15) * Math.PI) > 0.2 ? 1 : 0; b.classList.add("on"); if (idle > wait + 4) told = 1;
  }

  // ---- Buttons ----
  const T = $("#touch"); T.addEventListener("pointerdown", down); T.addEventListener("pointermove", move); T.addEventListener("pointerup", up); T.addEventListener("pointercancel", up); const H = $("#cookHelp"); H.textContent = COOK.help; const on = (v) => (e) => { e.preventDefault?.(); sound.wake(); helping = v; quietly = 0; if (!v && dish?.step === "fry") dish.stir(null); }; H.addEventListener("pointerdown", on(true)); for (const n of ["pointerup", "pointerleave", "pointercancel"]) H.addEventListener(n, on(false)); H.addEventListener("contextmenu", (e) => e.preventDefault()); addEventListener("blur", () => (helping = false));

  return {
    start(done) { g.go("kitchen"); ended = done; dish = new Biryani(); over = false; clock = stepT = idle = told = golden = swirl = poured = shake = 0; busy = 0.5; cam = camTo = null; finger = start = null; pressed = helping = false; held = ""; warm = "-"; spoonAt.set(0.3, 0, 0.1); const w = world(); w.fov = FOV; w.up = 0; w.resize(innerWidth, innerHeight); set(); $("#cookText").classList.remove("big"); g.show("#kitchen"); w.lift(-innerHeight * 0.05); $("#cookFoot").hidden = false; sound.bed("day", 0.5); sound.bed("night", 0); sound.bed("people", 0.25); tell(); aim(1); },
    tick, close() { if (!dish) return; const w = world(); w.stage.scene.remove(group); group.traverse((m) => m.geometry?.dispose()); group = null; dish = null; jobs.length = 0; helping = false; sound.sizzle(0); w.fov = 0; w.warm = []; w.extra = null; w.stage.blur = 0; w.steam.material.uniforms.uSteam.value = 1; },
    resize() { if (!dish) return; world().lift(-innerHeight * 0.05); cam = null; aim(1); }, key(e, isDown) { if (e.key !== " " && e.key !== "Enter") return false; if (e.target?.closest?.("button") && e.target.id !== "cookHelp") return false; e.preventDefault(); if (!isDown || !e.repeat) on(isDown)(e); return true; },
    get dish() { return dish; }, get over() { return over; }, get busy() { return busy; }, set helping(v) { helping = v; },
  };
}
