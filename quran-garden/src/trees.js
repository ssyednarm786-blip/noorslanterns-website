// The trees. Every surah has its own kind of tree, and every tree has these looks:
//   1 sprout   2 young tree   then a full tree: "bare", "blossom", "green" and "fruit"
import { Shape, hash, mix, star, TAU } from "../../game-kit/shapes.js";
import { COLORS as C, crown, palmTree } from "../../game-kit/things.js";

// leaf: color and size.  crown: how wide and how high each cloud of leaves is.  tall: height of the trunk.
const T = {
  date: { palm: true, name: "date palm" },
  pomegranate: { name: "pomegranate", leaf: "#4f7d34", size: 0.13, crown: [0.66, 0.5], tall: 1.15, bark: "#7d6248", blossom: "#e2602c", fruit: { color: "#b8322a", r: 0.085, every: 17 } },
  olive: { name: "olive", leaf: "#7d8f63", size: 0.12, crown: [0.72, 0.5], tall: 1.05, thick: 1.5, twist: 0.2, bark: "#7a6c58", blossom: "#f1ead0", fruit: { color: "#3c4a26", r: 0.042, every: 7 } },
  orange: { name: "orange", leaf: "#2f6b36", size: 0.14, crown: [0.7, 0.62], tall: 1.1, bark: "#6d5440", blossom: "#fff6e2", fruit: { color: "#ee8a1f", r: 0.085, every: 13 } },
  apricot: { name: "apricot", leaf: "#5e8a3a", size: 0.15, crown: [0.76, 0.52], tall: 1.2, bark: "#6a4a38", blossom: "#fbe3d6", fruit: { color: "#f0a53c", r: 0.066, every: 11 } },
  almond: { name: "almond", leaf: "#6d8f4a", size: 0.14, crown: [0.78, 0.5], tall: 1.25, bark: "#5a4436", blossom: "#fbd9d2", fruit: { color: "#b9a06a", r: 0.05, every: 9 } },
  lemon: { name: "lemon", leaf: "#3c7a3a", size: 0.14, crown: [0.66, 0.58], tall: 1.05, bark: "#75604a", blossom: "#fffbee", fruit: { color: "#f2d23a", r: 0.07, every: 13 } },
  fig: { name: "fig", leaf: "#4a7f3c", size: 0.22, crown: [0.84, 0.52], tall: 0.95, thick: 1.3, bark: "#8d8272", blossom: "#a9c46a", fruit: { color: "#7d8f3a", r: 0.066, every: 11 } },
  apple: { name: "apple", leaf: "#4d8638", size: 0.14, crown: [0.74, 0.56], tall: 1.15, bark: "#66503c", blossom: "#fdeae2", fruit: { color: "#c8322a", r: 0.076, every: 13 } },
  pear: { name: "pear", leaf: "#5b8b3c", size: 0.13, crown: [0.6, 0.72], tall: 1.3, bark: "#5f4c3c", blossom: "#fffaf0", fruit: { color: "#c9c04a", r: 0.07, every: 13 } },
  quince: { name: "quince", leaf: "#6a8a50", size: 0.15, crown: [0.72, 0.52], tall: 1.05, bark: "#6b5848", blossom: "#fbe6dc", fruit: { color: "#e6c33a", r: 0.084, every: 15 } },
  peach: { name: "peach", leaf: "#5a8c3e", size: 0.16, crown: [0.74, 0.52], tall: 1.1, bark: "#6f4e3c", blossom: "#f7bfae", fruit: { color: "#ec8a5a", r: 0.076, every: 12 } },
  rose: { name: "rose bush", bush: true, leaf: "#3f7436", size: 0.11, crown: [0.5, 0.42], tall: 0.3, bark: "#5c4a38", blossom: "#e8604e" },
};
/** Which tree grows for which surah or dua. */
export const GROWS = { "al-fatihah": "olive", "an-nas": "pomegranate", "al-falaq": "almond", "al-ikhlas": "date", "al-masad": "apricot", "an-nasr": "orange", "al-kafirun": "pear", "al-kawthar": "peach", "al-maun": "fig", quraysh: "quince", "al-fil": "apple", "al-asr": "lemon" };
export const kindOf = (id) => T[GROWS[id]] || T.rose;

const sprout = (s, k) => { s.paint("skin", "#7da04a", { sway: 0.5, rough: 0.6 }).rope([[0, 0, 0], [0.015, 0.16, 0], [0.03, 0.34, 0.01]], (t) => 0.018 - t * 0.008, 5, (t) => t * 0.5); const leaf = k.palm ? "#6f8f3e" : k.leaf; for (let i = 0; i < 6; i++) { const a = i * 2.4 + 0.4, y = 0.13 + i * 0.045, l = 0.25 - i * 0.02; s.paint("skin", leaf, { sway: 0.8, rough: 0.55 }).sheet((u, t) => { const w = Math.sin(Math.min(1, t * 1.05) * Math.PI) * 0.06 * (u - 0.5) * 2, d = t * l; return [0.02 + Math.cos(a) * d - Math.sin(a) * w, y + d * 0.75 - d * d * 1.5 + Math.abs(u - 0.5) * 0.02, Math.sin(a) * d + Math.cos(a) * w]; }, 3, 5); } };

/** Little flowers on the outside of a cloud of leaves. */
function flowers(s, x, y, z, a, b, n, color, r) { if (Shape.detail < 1) n = Math.round(n * 0.45); const pts = star(r, r * 0.42, 5); s.paint("smooth", color, { sway: 0.7, rough: 0.7 }); for (let i = 0; i < n; i++) { const h = 1 - (1.7 * (i + 0.5)) / n, w = i * 2.39996 + x * 3, q = Math.sqrt(Math.max(0, 1 - h * h)), X = Math.cos(w) * q, Z = Math.sin(w) * q, k = 0.86 + hash(i, x) * 0.22, m = 0.75 + hash(i, 5) * 0.6; s.place(x + X * a * k, y + h * b * k, z + Z * a * k, () => { s.plate(0, 0.012, 0, pts); }, { ry: Math.atan2(X, Z), rx: Math.acos(Math.max(-1, Math.min(1, h * 0.8 + 0.2))), k: m }); } }

/** look: 1, 2, "bare", "blossom", "green" or "fruit". */
export function tree(id, look) {
  const k = kindOf(id), s = new Shape(), seed = [...id].reduce((n, c) => n + c.charCodeAt(0), 0) % 17;
  if (look === 1) { sprout(s, k); return s; }
  const young = look === 2;
  if (k.palm) { palmTree(s, young ? 0.95 : 2.55, young ? 0.05 : 0.26, seed, young ? 8 : 15); return s; }
  const tall = (young ? 0.72 : 1) * k.tall, r = (young ? 0.045 : 0.115) * (k.thick || 1), n = young ? 2 : k.bush ? 3 : 5, tw = k.twist || 0.08, tops = [];
  const X = (t) => Math.sin(t * 2.6 + seed) * tw * tall * t, Z = (t) => Math.cos(t * 2.1 + seed) * tw * tall * t;
  s.paint("plank", k.bark, { rough: 0.92 }).rope([0, 0.12, 0.35, 0.6, 0.85, 1].map((t) => [X(t), t * tall - 0.03, Z(t)]), (t) => r * (t < 0.1 ? 1.7 : 1.12 - t * 0.35), 9);
  for (let i = 0; i < n; i++) { const a = (i / n) * TAU + seed, up = i === n - 1 && n > 2 ? 1.05 : 0.42 + hash(i, seed) * 0.3, out = i === n - 1 && n > 2 ? 0.08 : young ? 0.2 : 0.62, p = [X(1) + Math.cos(a) * out, tall + up * (young ? 0.45 : 0.78), Z(1) + Math.sin(a) * out]; tops.push(p); s.rope([[X(0.92), tall * 0.92, Z(0.92)], [mix(X(1), p[0], 0.45), mix(tall, p[1], 0.35), mix(Z(1), p[2], 0.45)], p], (t) => r * (0.72 - t * 0.5), 6); if (!young) for (let q = 0; q < 3; q++) { const b = a + (q - 1) * 1.1, l = 0.42; s.rope([p, [p[0] + Math.cos(b) * l * 0.5, p[1] + 0.16, p[2] + Math.sin(b) * l * 0.5], [p[0] + Math.cos(b) * l, p[1] + 0.24 + q * 0.05, p[2] + Math.sin(b) * l]], (t) => r * 0.26 * (1 - t * 0.7), 4); } }
  if (look === "bare") return s;
  const few = Shape.detail < 1 ? 0.7 : 1, [a, b] = k.crown, pale = "#" + [1, 3, 5].map((i) => Math.round((parseInt(k.leaf.slice(i, i + 2), 16) + parseInt(k.blossom.slice(i, i + 2), 16) * 0.9) / 1.9).toString(16).padStart(2, "0")).join(""), light = look === "blossom", size = (young ? 0.78 : 1) * k.size;
  tops.forEach(([x, y, z], i) => { const m = (young ? 0.52 : 1) * (0.9 + hash(i, seed) * 0.24), A = a * m, B = b * m; crown(s, x * 1.12, y + B * 0.35, z * 1.12, A, B, few * (young ? 40 : light ? 56 : 80), light ? pale : k.leaf, { size: size * (light ? 1.0 : 1.36), core: light ? 0.46 : 0.5, shade: 0.72, seed: i + seed, fruit: look === "fruit" ? k.fruit : undefined }); if (light) flowers(s, x * 1.12, y + B * 0.35, z * 1.12, A, B, 100, k.blossom, 0.06); if (k.bush && look === "fruit") flowers(s, x * 1.12, y + B * 0.35, z * 1.12, A, B, 16, k.blossom, 0.11); });
  return s;
}

/** The four old plane trees that hold the treetop walk: a great trunk and wide branches, 7 steps high. */
export function plane(seed, rich) {
  const s = new Shape(), H = 5.2, tops = []; s.paint("plank", "#93866f", { rough: 0.95 }).rope([0, 0.08, 0.3, 0.6, 1].map((t) => [Math.sin(t * 2 + seed) * 0.28 * t, t * H - 0.05, Math.cos(t * 1.7 + seed) * 0.28 * t]), (t) => (t < 0.05 ? 0.72 : 0.46 - t * 0.17), 11);
  for (let i = 0; i < 6; i++) { const a = i * 1.05 + seed, up = 0.5 + hash(i, seed) * 1.1, p = [Math.cos(a) * 1.85, H + up, Math.sin(a) * 1.85]; tops.push(p); s.rope([[0, H * 0.82, 0], [p[0] * 0.42, H + up * 0.25, p[2] * 0.42], p], (t) => 0.23 - t * 0.17, 7); } tops.push([0, H + 1.9, 0]); s.rope([[0, H * 0.9, 0], [0.1, H + 1, 0], [0, H + 1.9, 0]], (t) => 0.24 - t * 0.17, 6);
  tops.forEach(([x, y, z], i) => crown(s, x, y + 0.42, z, 1.32 + hash(i, seed) * 0.3, 0.86, rich ? 130 : 56, i % 2 ? "#5d8038" : "#527633", { size: rich ? 0.235 : 0.38, core: 0.64, shade: 0.7, seed: i + seed * 3, sway: 0.5 })); return s;
}
export { C };
