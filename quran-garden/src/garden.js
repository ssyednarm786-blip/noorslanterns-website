// The whole garden: four terraces up a hillside, a spring house at the top, and water that zigzags down past every bed.
// When every tree is grown, a walk opens among the treetops.
import * as THREE from "three";
import { LampField, instanced, heightAt, kitMaterial } from "../../game-kit/surfaces.js";
import { Shape, hash, mix, clamp, smooth, random, star, TAU } from "../../game-kit/shapes.js";
import { scatter } from "../../game-kit/scatter.js";
import { streamMaterial } from "../../game-kit/stage.js";
import { COLORS as C, pot, crown, lantern, palmTree } from "../../game-kit/things.js";
import { hedge, cypress, ring, flower, butterfly, tortoise, duck, noor, wall, PETALS } from "./bits.js";
import { tree, plane } from "./trees.js";

export const DEEPTH = 9, RISE = 1.7, WIDE = 9.4; // how deep, how high and how wide (each way) a terrace is
export const front = (t) => 5 - t * DEEPTH, up = (t) => t * RISE, side = (t) => (t % 2 ? 1 : -1); // side: where its water goes down
/** Where the beds are: three big ones for surahs, two small ones behind for duas. */
export const bedAt = (t, k, dua) => (dua ? [(k ? 1 : -1) * 2.35, up(t), front(t) - 6.5] : [(k - 1) * 4.7, up(t), front(t) - 3.9]);
const PLANE = (t) => [side(t) * 7.5, up(t), front(t) - 6.9], HIGH = 4.15; // the plane trees, and how high their platforms are
const V = (x, y, z) => new THREE.Vector3(x, y, z), UP = V(0, 1, 0);

export class Garden {
  constructor(world) {
    this.w = world; this.group = new THREE.Group(); this.after = new THREE.Group(); this.group.visible = this.after.visible = false; world.stage.scene.add(this.group); world.stage.after.add(this.after); this.rich = world.rich; this.reach = 13.5; this.steps = [front(1) + 0.001, DEEPTH, RISE, 3];
    this.field = new LampField(-12, -34, 24, 50, this.rich ? 3 : 2); this.base = []; this.lamps = []; this.mist = []; this.wet = []; this.cache = {}; this.trees = {};
    for (let t = 0; t < 4; t++) this.terrace(t); this.outside(); this.waters(); this.walk();
    this.flowerMesh = PETALS.map((c) => { const m = instanced(flower(true, c, c === "#f3d27a" ? C.clay : C.gold).geometry(), world.mat, 60); m.castShadow = this.rich; this.group.add(m); return m; }); if (!this.rich) { const was = Shape.detail; Shape.detail = 0.3; this.farFlowers = PETALS.map((c) => { const m = instanced(flower(true, c, C.gold).geometry(), world.mat, 60); this.group.add(m); return m; }); Shape.detail = was; } // on a phone, simpler flowers on the terraces farther away
    const L = new Shape(); if (this.rich) lantern(L, 0, -0.5, 0, 1, { lit: 6 }); else L.paint("brass", C.brass, { metal: 1 }).turn(0, -0.5, 0, [[0.13, 0], [0.1, 0.05]], 5, { hard: true }).turn(0, -0.2, 0, [[0.145, 0], [0.02, 0.2]], 5, { hard: true }).paint("smooth", C.glass, { glow: 6, rough: 0.3 }).turn(0, -0.45, 0, [[0.1, 0], [0.1, 0.25]], 5, { hard: true }); this.hung = instanced(L.geometry(), world.mat, 140); this.group.add(this.hung);
    this.flies = [PETALS[0], PETALS[1], "#f7f0dc"].map((c) => { const m = instanced(butterfly(c).geometry(), kitMaterial({ simple: true }, { bump: false, detail: false }), 14); this.group.add(m); return m; }); this.fly = 0;
    this.jaldi = this.mesh(tortoise().geometry()); this.jaldi.scale.setScalar(1.25); this.ducks = [0, 1, 2, 3].map((i) => this.mesh(duck(i > 0).geometry()));
    const n = noor(); this.noor = new THREE.Group(); this.noor.add(new THREE.Mesh(n.body.geometry(), world.mat)); this.wings = [1, -1].map((k) => { const m = new THREE.Mesh(n.wing.geometry(), world.mat); m.position.set(k * 0.06, 0.12, -0.04); m.scale.x = k; this.noor.add(m); return m; }); this.group.add(this.noor); this.noorAt = V(-3, 2.6, 3); this.noor.position.copy(this.noorAt); this.t = 0;
  }
  mesh(g, shadow = true) { const m = new THREE.Mesh(g, this.w.mat); m.castShadow = shadow; m.receiveShadow = true; this.group.add(m); return m; }
  lamp(s, x, y, z, k = 1, power = 0.8, reach = 4.6) { lantern(s, x, y, z, k, { hang: false }); this.base.push({ x, y: y + 0.24 * k, z, power, reach }); }

  terrace(t) {
    const s = new Shape(), y = up(t), zf = front(t), zb = zf - DEEPTH, rich = this.rich, r = side(t), green = "#5f7a35";
    s.paint("earth", green).floor(-WIDE, zb, WIDE, zf - 2.55, y, rich ? 1 : 4); for (let i = 0; i < s.C.length; i += 3) { const k = 0.8 + 0.4 * heightAt("plaster", s.P[i] * 0.33, s.P[i + 2] * 0.33); s.C[i] *= k; s.C[i + 1] *= k; s.C[i + 2] *= k; }
    s.paint("flagstone", "#a2937a").floor(-WIDE, zf - 2.6, WIDE, zf - 1.3, y + 0.012, rich ? 1.5 : 3); s.paint("earth", green).floor(-WIDE, zf - 1.3, WIDE, zf, y, rich ? 1.2 : 3);
    // the front wall, with a pale top and niches for small lights
    if (t) { s.paint("cutstone", "#b9a27c"); const gap = [r * 7.9 - 0.5, r * 7.9 + 0.5].sort((a, b) => a - b), gap2 = [r * 6.35 - 0.75, r * 6.35 + 0.75].sort((a, b) => a - b), cuts = [gap, gap2].sort((a, b) => a[0] - b[0]); let from = -WIDE; for (const [a, b] of [...cuts, [WIDE, WIDE]]) { if (a - from > 0.05) { s.paint("cutstone", "#b9a27c").box((from + a) / 2, y - RISE - 0.05, zf - 0.2, a - from, RISE + 0.06, 0.45, { bevel: 0.02, ao: 0.45, skip: "Y" }); s.paint("cutstone", "#cbb88f"); const n = Math.max(1, Math.round((a - from) / 0.8)); for (let i = 0; i < n; i++) s.box(from + ((i + 0.5) * (a - from)) / n, y + 0.005, zf - 0.17, (a - from) / n - 0.025, 0.11, 0.62, { bevel: 0.03 }); } from = b; }
      for (const x of [-4.7, 0, 4.7].filter((x) => Math.abs(x - r * 6.35) > 1.2)) { s.paint("cutstone", "#8f7c5e").box(x, y - 1.15, zf + 0.005, 0.5, 0.62, 0.05, { bevel: 0 }); s.paint("smooth", "#3a2d1c").box(x, y - 1.1, zf + 0.025, 0.38, 0.5, 0.03, { bevel: 0 }); lantern(s, x, y - 1.1, zf + 0.12, 0.72, { hang: false }); this.base.push({ x, y: y - 0.95, z: zf + 0.2, power: 0.5, reach: 3.4, size: 1 }); }
      // steps, and beside them the slanted stone the water runs down
      const n = 7; s.paint("cutstone", "#c0ab82"); for (let i = 0; i < n; i++) { const h = RISE * (1 - (i + 1) / (n + 1)) , z = zf - 0.02 + (i + 0.5) * 0.31; s.box(r * 6.35, y - RISE, z, 1.42, h, 0.33, { bevel: 0.025, ao: 0.3, skip: "Y" }); } for (const k of [-0.8, 0.8]) s.box(r * 6.35 + k, y - RISE, zf + 0.12, 0.2, RISE + 0.28, 0.42, { bevel: 0.03 });
      s.paint("cutstone", "#a99572").sheet((u, v) => [r * 7.9 + (u - 0.5) * 1.02, y - 0.06 - v * (RISE - 0.1) + 0.03 * Math.abs(Math.sin(v * 22)), zf - 0.3 + v * 1.5], 4, rich ? 40 : 14, { two: false }); for (const k of [-1, 1]) s.paint("cutstone", "#c6b28c").sheet((u, v) => [r * 7.9 + k * (0.5 + u * 0.16), y + 0.08 - v * (RISE - 0.02), zf - 0.32 + v * 1.52], 1, 6), s.sheet((u, v) => [r * 7.9 + k * 0.66, y + 0.08 - v * (RISE - 0.02) - u * 1.2 * (1 - v * 0.8), zf - 0.32 + v * 1.52], 1, 6); this.basin(s, r * 7.9, y - RISE, zf + 1.75, 0.74); this.mist.push([r * 7.9, y - RISE + 0.05, zf + 1.5, 1.7, 1.7]); this.wet.push({ x: r * 7.9, z: zf + 1.8, r: 2 }); }
    // stone edges of the little stream
    s.paint("cutstone", "#c0ab82"); for (const [a, b] of this.stream(t)) { const along = a[0] !== b[0], l = along ? Math.abs(b[0] - a[0]) : Math.abs(b[1] - a[1]), n = Math.round(l / (rich ? 0.62 : 1.3)); s.paint("cutstone", "#6d705c").box((a[0] + b[0]) / 2, y - 0.04, (a[1] + b[1]) / 2, along ? l + 0.46 : 0.5, 0.055, along ? 0.5 : l + 0.46, { bevel: 0, skip: "YxXzZ" }); s.paint("cutstone", "#c0ab82"); for (let i = 0; i < n; i++) for (const k of [-1, 1]) { const m = (i + 0.5) / n, x = mix(a[0], b[0], m) + (along ? 0 : k * 0.33), z = mix(a[1], b[1], m) + (along ? k * 0.33 : 0); if (this.crossing(t, x, z)) continue; s.box(x, y - 0.03, z, along ? l / n - 0.02 : 0.15, 0.14 + hash(i, k) * 0.02, along ? 0.15 : l / n - 0.02, { bevel: 0.03 }); } }
    // beds
    for (let k = 0; k < 3; k++) { const [x, Y, z] = bedAt(t, k); ring(s, x, Y, z, 1.12); s.paint("earth", "#5b3c22").turn(x, Y - 0.02, z, [[1.16, 0], [1.08, 0.06], [0.5, 0.13], [0, 0.15]], 20); } for (let k = 0; k < 2; k++) { const [x, Y, z] = bedAt(t, k, true); ring(s, x, Y, z, 0.78); s.paint("earth", "#5b3c22").turn(x, Y - 0.02, z, [[0.82, 0], [0.74, 0.05], [0, 0.11]], 16); }
    // lanterns on posts, pots, and hedges on both sides
    for (const x of [-2.35, 2.35, -7, 7].filter((x) => !(t < 3 && Math.abs(x - side(t + 1) * 7) < 0.1))) { s.paint("cutstone", "#c6b28c").turn(x, y, zf - 2.95, [[0.17, 0], [0.17, 0.1], [0.09, 0.17], [0.075, 0.92], [0.15, 1], [0.15, 1.08], [0, 1.08]], 8, { hard: true }); this.lamp(s, x, y + 1.08, zf - 2.95, 1.05, 0.8, 5); }
    for (const [x, z, k, c, f] of [[-8.7, zf - 3.4, 1.15, C.clay, "#e2604c"], [8.7, zf - 3.4, 1.15, "#2a6f7b", "#f3d27a"], [r * -3.9, zb + 0.75, 1.1, C.clay, "#e9843c"], [r * -5.1, zb + 0.7, 0.9, "#2a6f7b", "#f4ead2"]]) s.place(0, y, 0, () => { pot(s, x, z, k, c); crown(s, x, 0.62 * k, z, 0.4 * k, 0.32 * k, rich ? 44 : 18, "#4a7a3c", { size: 0.15, seed: x, fruit: { color: f, r: 0.07, every: 4, rose: true } }); });
    for (const k of [-1, 1]) { hedge(s, k * (WIDE + 0.45), y, (zf + zb) / 2, 0.9, 1.15, DEEPTH - 0.05, t * 3 + k + 5); }
    // the spring house at the top
    if (t === 3) this.house(s, 0, y, zb + 1.7);
    this.mesh(s.geometry());
  }
  basin(s, x, y, z, r) { s.paint("cutstone", "#c6b28c"); const n = this.rich ? 16 : 10; for (let i = 0; i < n; i++) { const a = (i / n) * TAU; s.box(x + Math.cos(a) * r, y - 0.05, z + Math.sin(a) * r, (TAU * r) / n - 0.012, 0.24, 0.16, { ry: Math.PI / 2 - a, bevel: 0.03 }); } s.paint("cutstone", "#5f6a58").turn(x, y - 0.02, z, [[r, 0.03], [0, 0.03]], n); }
  /** The way of the little stream on one terrace, as straight pieces: [x, z] to [x, z]. */
  stream(t) { const zf = front(t), zb = zf - DEEPTH, a = side(t + 1) * 7.9, b = side(t) * 7.9, z = zf - 0.95, p = [...(t === 3 ? [[0, zb + 3.1], [a, zb + 3.1]] : [[a, zb + 2.4]]), [a, z], [b, z], ...(t ? [[b, zf - 0.25]] : [])]; return p.slice(1).map((q, i) => [p[i], q]); }
  crossing(t, x, z) { const p = this.stream(t).flatMap(([a, b]) => [a, b]); return p.some(([a, b]) => Math.hypot(x - a, z - b) < 0.3); }

  house(s, x, y, z) {
    s.paint("cutstone", "#c6b28c").turn(x, y, z, [[2.05, 0], [2.05, 0.16], [1.8, 0.17], [1.8, 0.32], [0, 0.32]], 8, { hard: true, from: TAU / 16, to: TAU + TAU / 16 }); const R = 1.45, H = 2.15;
    for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU + TAU / 16, X = x + Math.cos(a) * R, Z = z + Math.sin(a) * R; s.paint("plaster", C.lime).turn(X, y + 0.32, Z, [[0.13, 0], [0.13, 0.12], [0.085, 0.2], [0.075, H - 0.3], [0.14, H - 0.14], [0.14, H]], 8, { hard: true }); }
    s.paint("cutstone", "#cbb78f").turn(x, y + 0.32 + H, z, [[1.24, 0], [1.72, 0], [1.72, 0.34], [1.86, 0.4], [1.86, 0.5], [1.3, 0.56]], 8, { hard: true, from: TAU / 16, to: TAU + TAU / 16 }); s.paint("smooth", C.teal, { rough: 0.3 }); for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; s.place(x + Math.cos(a) * 1.6, y + 0.49 + H, z + Math.sin(a) * 1.6, () => s.place(0, 0, 0, () => s.plate(0, 0, 0, star(0.13, 0.09, 8), 0.02), { rx: Math.PI / 2 }), { ry: Math.PI / 2 - a }); }
    s.paint("smooth", "#2f8f88", { rough: 0.32 }).turn(x, y + 0.85 + H, z, [[1.3, 0], [1.36, 0.28], [1.24, 0.7], [0.92, 1.1], [0.46, 1.4], [0.1, 1.56], [0, 1.6]], this.rich ? 28 : 14); s.paint("brass", C.brass, { metal: 1 }).turn(x, y + 2.42 + H, z, [[0.06, 0], [0.11, 0.1], [0.03, 0.2], [0.02, 0.5]], 8); s.place(x, y + 3.12 + H, z, () => s.rope(Array.from({ length: 11 }, (_, i) => { const a = 0.75 + (i / 10) * (TAU - 1.5); return [-Math.cos(a) * 0.17, Math.sin(a) * 0.17, 0]; }), (t) => 0.038 * Math.sin(t * Math.PI) + 0.006, 5), { rz: -Math.PI / 2 });
    lantern(s, x, y + 1.75, z, 1.7); this.base.push({ x, y: y + 2.1, z, power: 1.5, reach: 6.5, size: 1.6 }); this.basin(s, x, y + 0.3, z, 0.82); this.basin(s, x, y, z + 1.4 + 0.6, 0.5); this.mist.push([x, y + 0.45, z, 1.6, 1.7]);
  }

  /** The garden wall behind, the gate hedge in front, and the land around. */
  outside() {
    const s = new Shape(), far = new Shape(), rich = this.rich, y3 = up(3), zb = front(3) - DEEPTH; wall(s, -WIDE - 0.9, zb - 0.3, WIDE + 0.9, zb - 0.3, y3, 2.1, 0.5);
    s.paint("flagstone", "#a2937a").floor(-1.3, 5, 1.3, 15, 0.012, 2.5); s.paint("earth", "#5f7a35").floor(-14, 5, 14, 17, -0.004, rich ? 2 : 5);
    for (const k of [-1, 1]) { hedge(s, k * 5.55, 0, 8.6, 8.8, 2.3, 1.3, k + 20); s.paint("cutstone", "#c6b28c").box(k * 0.92, 0, 8.6, 0.3, 2.35, 1.1, { bevel: 0.05, ao: 0.3 }); this.lamp(s, k * 0.92, 2.42, 8.6, 1.1, 0.7, 4.2); hedge(s, k * 5.6, 0, 12.6, 8, 2.5, 1.2, k + 30); s.paint("cutstone", "#c6b28c").box(k * 9.9, 0, 6.8, 0.6, 1.6, 0.6, { bevel: 0.05 }); }
    // land, far trees and hills. The hillside climbs with the terraces.
    const land = (x, z) => { const slope = clamp((5 - z) / 36) * RISE * 4 - 0.25, k = Math.max(0, Math.hypot(x * 0.9, (z + 12) * 0.85) - 24), edge = smooth(9.4, 13, Math.abs(x)); return (Math.abs(x) < WIDE + 1.2 && z > zb - 1 && z < 17 ? -4 : 0) + slope - 0.12 + smooth(0, 60, k) * (6.5 + 5 * Math.sin(x * 0.06 + 1) * Math.cos(z * 0.05)) + edge * Math.sin(x * 0.4) * Math.cos(z * 0.37) * 0.2; }; const n0 = far.P.length; far.paint("earth", "#8a8f55").floor(-120, -130, 120, 60, 0, rich ? 3 : 9, land); const a = new THREE.Color("#7d8a4a"), b = new THREE.Color("#a3955f"); for (let i = n0; i < far.P.length; i += 3) { const c = a.clone().lerp(b, smooth(0.35, 0.7, Math.sin(far.P[i] * 0.12) * Math.cos(far.P[i + 2] * 0.15) * 0.5 + 0.5)); far.C[i] = c.r; far.C[i + 1] = c.g; far.C[i + 2] = c.b; }
    for (let i = 0; i < (rich ? 13 : 6); i++) for (const k of [-1, 1]) { const z = 3.5 - i * (rich ? 3.05 : 6.6) + hash(i, k) * 0.8, x = k * (11.3 + hash(i, k + 2) * 1.2); cypress(far, x, Math.max(-0.2, land(x, z)) - 0.1, z, 4.4 + hash(i, k + 5) * 1.7, i + k); } for (let i = 0; i < (rich ? 9 : 5); i++) { const x = (i / (rich ? 8 : 4) - 0.5) * 21, z = zb - 2.6 - hash(i) * 1.3; cypress(far, x, land(x, z) - 0.1, z, 5 + hash(i, 5) * 1.8, i); }
    const palm = new Shape(), was = Shape.detail; Shape.detail = 0.55; palmTree(palm, 4, 0.5, 2, rich ? 12 : 8); Shape.detail = was; for (const [x, z, k] of [[-16, -3, 1.2], [-17.4, -5, 1], [16.5, -9, 1.25], [17.6, -7, 1], [-18, -20, 1.3], [19, -24, 1.3], [-15.8, 7, 1.1], [16, 5, 1.15]]) far.add(palm, x, land(x, z), z, { ry: hash(x) * 6, k });
    // a small village on the hill, far away
    const v = (x, z, w, h, d) => { const y = land(x, z); far.paint("plaster", ["#d9c7a4", "#cbb48e", "#c4ab86"][Math.abs(x | 0) % 3]).box(x, y - 1, z, w, h + 1, d, { bevel: 0 }); far.paint("smooth", "#ffbe6b", { glow: 3 + hash(x) * 0.8 }); for (const k of [-0.25, 0.25]) far.box(x + k * w, y + h * 0.5, z + d / 2, 0.35, 0.5, 0.04, { bevel: 0 }); }; for (const [x, z, w, h, d] of [[-30, -60, 5, 3.4, 4], [-24.5, -62, 4, 4.4, 4], [-36, -58, 4.4, 2.8, 4], [-20, -64, 4.6, 3.2, 4], [28, -58, 5, 3.6, 4], [33.5, -56, 4.2, 3, 4]]) v(x, z, w, h, d); { const x = -27, z = -66, y = land(x, z); far.paint("plaster", "#e2d3b2").box(x, y - 1, z, 5, 5.2, 5, { bevel: 0 }); far.paint("smooth", "#2f8f88", { rough: 0.35 }).turn(x, y + 4.2, z, [[2.2, 0], [2.3, 0.6], [1.8, 1.6], [0.8, 2.4], [0, 2.7]], 14); far.paint("plaster", "#e2d3b2").turn(x + 4, y - 1, z, [[0.7, 0], [0.55, 9], [0.9, 9.2], [0.9, 9.5], [0.5, 9.6], [0.45, 11], [0, 12.4]], 8); }
    this.mesh(s.geometry()); this.mesh(far.geometry(), false);
    // the four old plane trees
    for (let t = 0; t < 4; t++) { const [x, y, z] = PLANE(t), m = this.mesh(plane(t * 2 + 1, rich).geometry()); m.position.set(x, y, z); }
    // moss, grass and petals: 32,600 clumps on a computer
    const r = random(6), busy = (x, z, t) => { const zf = front(t); if (z > zf - 1.35 && z < zf - 0.55) return true; if (Math.abs(Math.abs(x) - 7.9) < 0.45) return true; for (let k = 0; k < 3; k++) { const [a, , c] = bedAt(t, k); if (Math.hypot(x - a, z - c) < 1.3) return true; } for (let k = 0; k < 2; k++) { const [a, , c] = bedAt(t, k, true); if (Math.hypot(x - a, z - c) < 0.95) return true; } if (t === 3 && Math.hypot(x, z - zb - 1.7) < 2.2) return true; return t < 3 && z < zf - DEEPTH + 2.4 && Math.abs(x - side(t + 1) * 7) < 1.8; };
    const on = (R, lawn) => { const t = (R() * 4) | 0, zf = front(t), x = (R() * 2 - 1) * (WIDE - 0.1), z = lawn ? (R() < 0.12 ? zf - 0.5 + R() * 0.1 : zf - 2.6 - R() * (DEEPTH - 2.7)) : zf - 2.6 + R() * 1.3; return busy(x, z, t) ? null : [x, up(t), z, t]; }, MOSS = ["#6c8440", "#7d8f4a", "#5c7839", "#8a9450"];
    this.clumps = scatter([
      { kind: "grass", count: 21000, spot: (R) => { const p = on(R, true); return p && heightAt("plaster", p[0] * 0.7, p[2] * 0.7) > 0.3 + R() * 0.25 ? [p[0], p[1] - 0.01, p[2], 0.55 + R() * 0.75, ["#7fa045", "#6b8f3b", "#a3a950", "#86ad4a"][(R() * 4) | 0]] : null; } },
      { kind: "moss", count: 7600, spot: (R) => { const p = on(R, false); return p && heightAt("flagstone", p[0], p[2]) < 0.24 ? [p[0], p[1], p[2], 0.34 + R() * 0.5, MOSS[(R() * 4) | 0]] : null; } },
      { kind: "petal", count: 4000, spot: (R) => { const p = on(R, R() < 0.7); return p ? [p[0], p[1] + 0.02, p[2], 0.8 + R() * 0.8, PETALS[(R() * 4) | 0]] : null; } },
    ], rich ? this.w.q.scatter : 0.13, r, { patch: 9 }); this.group.add(this.clumps);
  }

  /** All the water in one piece: the streams, the slanted stones, the basins and the pond at the bottom. */
  waters() {
    const P = [], F = [], I = [], quad = (pts, vx, vz, deep) => { const b = P.length / 3; for (const p of pts) { P.push(...p); F.push(vx, vz, deep, 1); } I.push(b, b + 1, b + 2, b, b + 2, b + 3); }, disc = (x, y, z, r, deep) => { const b = P.length / 3; P.push(x, y, z); F.push(0, 0, deep, 1); for (let i = 0; i <= 18; i++) { const a = (i / 18) * TAU; P.push(x + Math.cos(a) * r, y, z + Math.sin(a) * r); F.push(-Math.sin(a) * 0.35, Math.cos(a) * 0.35, deep, 1); if (i) I.push(b, b + i + 1, b + i); } };
    for (let t = 0; t < 4; t++) { const y = up(t) + 0.055; for (const [a, b] of this.stream(t)) { const dx = Math.sign(b[0] - a[0]), dz = Math.sign(b[1] - a[1]), h = 0.25; if (dx) { const x0 = Math.min(a[0], b[0]) - h, x1 = Math.max(a[0], b[0]) + h, z = a[1]; quad([[x0, y, z + h], [x1, y, z + h], [x1, y, z - h], [x0, y, z - h]], dx * 0.8, 0, 0.12); } else { const z0 = Math.min(a[1], b[1]) + h, z1 = Math.max(a[1], b[1]) - (b[1] === front(t) - 0.95 ? h : 0), x = a[0]; quad([[x - h, y, z1], [x + h, y, z1], [x + h, y, z0], [x - h, y, z0]], 0, dz * 0.8, 0.12); } }
      if (t) { const x = side(t) * 7.9, zf = front(t); for (let i = 0; i < 6; i++) { const a = i / 6, b = (i + 1) / 6, Y = (v) => up(t) + 0.03 - v * (RISE - 0.1), Z = (v) => zf - 0.3 + v * 1.5; quad([[x - 0.48, Y(b), Z(b)], [x + 0.48, Y(b), Z(b)], [x + 0.48, Y(a), Z(a)], [x - 0.48, Y(a), Z(a)]], 0, 2, 0.08); } disc(x, up(t - 1) + 0.12, zf + 1.75, 0.68, 0.2); } }
    disc(0, up(3) + 0.12, front(3) - DEEPTH + 3.7, 0.44, 0.2); disc(0, up(3) + 0.42, front(3) - DEEPTH + 1.7, 0.76, 0.2); const s = new Shape(); this.pond = [side(0) * 7.4, 0, 2.0]; void s;
    const p = new Shape(); this.basin(p, this.pond[0] - 0.1, 0, 3.0, 1.5); this.mesh(p.geometry()); disc(this.pond[0] - 0.1, 0.13, 3.0, 1.44, 0.24);
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("aFlow", new THREE.Float32BufferAttribute(F, 4)); g.setIndex(I); g.computeBoundingSphere(); const m = new THREE.Mesh(g, streamMaterial(this.w.q)); m.material.side = THREE.DoubleSide; m.renderOrder = 1; this.after.add(m);
  }

  /** Bridges with lanterns and small reading places between the four plane trees. Hidden until the garden is whole. */
  walk() {
    const s = new Shape(), lamps = [], rich = this.rich; this.spots = [];
    for (let t = 0; t < 4; t++) { const [x, y, z] = PLANE(t), Y = y + HIGH; this.spots.push([x, Y, z]); s.paint("plank", "#8a6238").turn(x, Y - 0.12, z, [[1.72, 0], [1.76, 0.12], [0.3, 0.12]], 10, { hard: true }); s.paint("plank", C.dark); for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU + 0.2; s.box(x + Math.cos(a) * 1.64, Y, z + Math.sin(a) * 1.64, 0.07, 0.62, 0.07, { bevel: 0.01 }); s.rope([[x + Math.cos(a) * 1.64, Y + 0.58, z + Math.sin(a) * 1.64], [x + Math.cos(a + 0.314) * 1.62, Y + 0.52, z + Math.sin(a + 0.314) * 1.62], [x + Math.cos(a + 0.628) * 1.64, Y + 0.58, z + Math.sin(a + 0.628) * 1.64]], 0.025, 4); if (i % 2) s.rope([[x + Math.cos(a) * 1.5, Y - 0.1, z + Math.sin(a) * 1.5], [x + Math.cos(a) * 0.4, Y - 1.3, z + Math.sin(a) * 0.4]], 0.06, 5); }
      // cushions and a book stand
      s.paint("pile", "#b9602a").sheet((u, v) => [x + 0.95 + (u - 0.5) * 0.9, Y + 0.02, z + 0.5 + (0.5 - v) * 1.3], 2, 2, { two: false }); for (const [a, c] of [[0.35, C.gold], [0.85, C.teal]]) s.paint("cloth", c).turn(x + Math.cos(a) * 1.2, Y + 0.02, z + Math.sin(a) * 1.2, [[0.2, 0], [0.25, 0.06], [0.2, 0.13], [0, 0.15]], 10); s.paint("plank", "#7a4d2a"); for (const k of [-1, 1]) s.box(x + 0.78, Y + 0.04, z + 0.95, 0.3, 0.32, 0.03, { rx: k * 0.6, bevel: 0.005 });
      for (const a of [2.4, 3.9, 5.2]) { lantern(s, x + Math.cos(a) * 1.64, Y + 0.62, z + Math.sin(a) * 1.64, 0.85, { hang: false }); lamps.push({ x: x + Math.cos(a) * 1.64, y: Y + 0.8, z: z + Math.sin(a) * 1.64, power: 0.55, reach: 3.5, soft: true }); }
      for (let i = 0; i < 17; i += rich ? 1 : 2) { const a = i * 0.42 + t, h = (i / 17) * HIGH; s.paint("plank", "#8a6238"); s.place(x, y + h, z, () => s.box(0.86, 0, 0, 0.72, 0.06, 0.26, { bevel: 0.01 }), { ry: -a }); } }
    for (let t = 0; t < 3; t++) { const [a, b] = [this.spots[t], this.spots[t + 1]], d = [b[0] - a[0], b[2] - a[2]], l = Math.hypot(...d), ux = d[0] / l, uz = d[1] / l, A = [a[0] + ux * 1.65, a[1], a[2] + uz * 1.65], B = [b[0] - ux * 1.65, b[1], b[2] - uz * 1.65], L = l - 3.3, n = Math.round(L / (rich ? 0.3 : 0.5)), at = (k, o = 0, h = 0) => [mix(A[0], B[0], k) - uz * o, mix(A[1], B[1], k) - Math.sin(k * Math.PI) * 1.05 + h, mix(A[2], B[2], k) + ux * o]; for (let i = 0; i < n; i++) { const k = (i + 0.5) / n, p = at(k); s.paint("plank", hash(i, t) > 0.5 ? "#8a6238" : "#7a5530").box(p[0], p[1] - 0.05, p[2], L / n - 0.04, 0.05, 0.86, { ry: -Math.atan2(uz, ux), bevel: 0.008 }); } const ks = Array.from({ length: 25 }, (_, i) => i / 24); s.paint("cloth", C.rope); for (const o of [-0.43, 0.43]) { s.rope(ks.map((k) => at(k, o, 0.72 - Math.sin(k * Math.PI) * 0.06)), 0.028, 4); for (let i = 1; i < 24; i += rich ? 1 : 2) s.rope([at(i / 24, o, 0), at(i / 24, o, 0.66)], 0.011, 3); } for (let i = 1; i < 8; i++) { const p = at(i / 8, i % 2 ? 0.46 : -0.46, 0.2); lantern(s, p[0], p[1], p[2], 0.8); lamps.push({ x: p[0], y: p[1] + 0.2, z: p[2], power: 0.6, reach: 3.6, soft: true }); } }
    this.walkMesh = this.mesh(s.geometry()); this.walkMesh.visible = false; this.walkLamps = lamps;
  }

  /** Shows what has grown. state: { looks: {id: look}, places: {id: [x, y, z, terrace, size]}, flowers: [[x, y, z, color, terrace]], hung: [[x, y, z]], walk, at }.
   *  A phone draws the trees of every other terrace than `at` with fewer leaves. */
  arrange(state) {
    this.state = state; for (const id in this.trees) if (!state.looks[id]) this.setTree(id, null); for (const id in state.looks) this.setTree(id, state.looks[id], state.places[id]);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), sets = [this.flowerMesh, this.farFlowers || []].map((list) => list.map((mesh) => ({ mesh, n: 0 }))); for (const [x, y, z, c, t] of state.flowers) { const o = sets[this.farFlowers && t !== state.at && t !== state.at - 1 ? 1 : 0][c % PETALS.length], i = o.n++; if (i < 60) o.mesh.setMatrixAt(i, m.compose(V(x, y, z), q.setFromAxisAngle(UP, x * 7), V(0.85, 0.85, 0.85))); } for (const o of sets.flat()) { o.mesh.count = Math.min(60, o.n); o.mesh.instanceMatrix.needsUpdate = true; }
    state.hung.slice(0, 140).forEach(([x, y, z], i) => this.hung.setMatrixAt(i, m.compose(V(x, y, z), q.identity(), V(0.62, 0.62, 0.62)))); this.hung.count = Math.min(140, state.hung.length); this.hung.instanceMatrix.needsUpdate = true; this.fly = Math.min(42, Math.ceil(state.flowers.length / 2.2)); this.walkMesh.visible = !!state.walk;
    this.lamps = [...this.base, ...state.hung.map(([x, y, z]) => ({ x, y: y - 0.2, z, power: 0.32, reach: 2.4, size: 1, soft: true })), ...(state.walk ? this.walkLamps : [])].map((l) => ({ ...l })); if (this.w.place === this) { this.w.light(); this.w.shade(); }
  }
  setTree(id, look, at, pop) { const was = this.trees[id], far = !this.rich && !pop && at && at[3] !== this.state.at; if (was?.look === look && was.far === far && !pop) return; if (was) this.group.remove(was.m); if (!look) { delete this.trees[id]; return; } const g = (this.cache[id + look + (far ? "far" : "")] ||= tree(id, look, far).geometry()), m = this.mesh(g); m.position.set(at[0], at[1] + 0.1, at[2]); m.rotation.y = at[0] * 1.7; const k = (look === 1 ? 1.5 : look === 2 ? 1.2 : 1.12) * at[4]; m.scale.setScalar(k); this.trees[id] = { m, look, k, far, at, t: pop ? 0 : 1 }; this.w.shade(); }

  tick(dt, view) {
    this.t += dt; const t = this.t, calm = this.calm, m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
    for (const id in this.trees) { const o = this.trees[id]; if (o.t < 1) { o.t = Math.min(1, o.t + dt * 1.3); const k = smooth(0, 0.6, o.t) * 0.35 + 0.65 + Math.sin(o.t * 11) * 0.06 * (1 - o.t); o.m.scale.set(o.k * (2 - k * 1), o.k * k, o.k * (2 - k * 1)).multiplyScalar(mix(0.8, 1, o.t)); this.w.shade(); } }
    // butterflies: one for every two flowers that drank
    const per = [0, 0, 0]; for (let i = 0; i < this.fly; i++) { const k = i % 3, f = this.state.flowers[(i * 2) % Math.max(1, this.state.flowers.length)] || [0, 0, 0], a = t * (0.35 + hash(i) * 0.3) + i * 2, r = 0.7 + hash(i, 3) * 1.3, x = f[0] + Math.sin(a) * r + Math.sin(a * 2.7) * 0.3, y = f[1] + 0.8 + Math.sin(a * 1.9 + i) * 0.35 + hash(i, 5) * 0.8, z = f[2] + Math.cos(a * 1.1) * r; const flap = calm ? 0.8 : 0.35 + 0.65 * Math.abs(Math.sin(t * 9 + i * 2)); this.flies[k].setMatrixAt(per[k]++, m.compose(V(x, y, z), q.setFromEuler(e.set(0.25, a + 1.6, 0)), V(flap * 1.25, 1.25, 1.25))); } this.flies.forEach((f, k) => { f.count = per[k]; f.instanceMatrix.needsUpdate = true; });
    // Jaldi, the ducks and Noor
    const u = calm ? 0.3 : (t * 0.012) % 2, k = u > 1 ? 2 - u : u; this.jaldi.position.set(-5.6 + k * 11, 0.02, front(0) - 1.95 + Math.sin(k * 9) * 0.2); this.jaldi.rotation.set(0, u > 1 ? Math.PI : 0, Math.sin(t * 3) * 0.02);
    this.ducks.forEach((d, i) => { const a = (calm ? 0 : t * 0.3) - i * 0.42; d.position.set(this.pond[0] - 0.1 + Math.cos(a) * 0.78, 0.09 + Math.sin(t * 2 + i) * 0.01, 3.0 + Math.sin(a) * 0.78); d.rotation.y = -a - Math.PI / 2; });
    const want = V(view.x + (this.w.tall ? -2.1 : -3.6), view.y + 1.9 + Math.sin(t * 1.3) * 0.12, view.z + 3.1); this.noorAt.lerp(want, 1 - Math.exp(-dt * 1.4)); this.noor.position.copy(this.noorAt); this.noor.rotation.y = 0.35 + Math.sin(t * 0.7) * 0.25; this.wings.forEach((w, i) => { w.rotation.z = (i ? -1 : 1) * (calm ? 0.2 : Math.sin(t * 11) * 0.5); });
  }
  /** Where the camera belongs, to see terrace t. */
  home(t) { const tall = this.w.tall, top = t === 3; return { x: 0, y: up(t) + (tall ? (top ? 2.6 : 3.1) : top ? 2.25 : 1.35), z: front(t) - (tall ? 5.4 : 3.9), a: 0, p: tall ? (top ? 1.27 : 1.0) : top ? 1.26 : 1.12, d: Math.min(40, tall ? this.w.far(5.9, 3) : this.w.far(8.7, 4.3)) }; }
  sun(c) { const z = Math.round(clamp(c.z, front(3) - 5, 6) / 3) * 3, t = clamp(Math.ceil((front(1) - z) / DEEPTH), 0, 3); return [0, up(t), z]; }
}
export { PLANE, HIGH };
