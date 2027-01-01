// The digging bed, as you see it: soil, running water, stones, the wheel, flowers, ducks and the tree.
// The rules of the water are in dig.js. Here the two are joined, square by square.
import * as THREE from "three";
import { LampField, instanced, kitMaterial, LAYER, heightAt } from "../../game-kit/surfaces.js";
import { Shape, hash, mix, clamp, smooth, random, TAU } from "../../game-kit/shapes.js";
import { scatter, KINDS } from "../../game-kit/scatter.js";
import { streamMaterial } from "../../game-kit/stage.js";
import { COLORS as C, pot, crown, lantern } from "../../game-kit/things.js";
import { Plot, W, D, NX, NZ, N, CELL, DEEP, KIND, RING, POOL, REACH, at, place } from "./dig.js";
import { boulder, wall, spring, ring, mouth, gateDoor, gatePosts, wheel, wheelFrame, trough, flower, duck, tortoise, trowel, hedge, cypress, PETALS } from "./bits.js";
import { tree } from "./trees.js";

export const LOW = 0.46; // the bed stands this high above the paving
const V = (x, y, z) => new THREE.Vector3(x, y, z), UP = V(0, 1, 0);
export const toWorld = (x, z) => [x - W / 2, z - D / 2];

export class Bed {
  constructor(world) {
    this.w = world; this.group = new THREE.Group(); this.after = new THREE.Group(); this.group.visible = this.after.visible = false; world.stage.scene.add(this.group); world.stage.after.add(this.after); this.reach = 10.5; this.rich = world.rich;
    this.field = new LampField(-12, -10, 24, 20, this.rich ? 4 : 2.5); this.surround(); this.parts = []; this.made = {};
    // the soil and the water: one corner for every square of the plot
    const uv = new Float32Array(N * 2), index = new Uint16Array((NX - 1) * (NZ - 1) * 6); let k = 0; for (let j = 0; j < NZ - 1; j++) for (let i = 0; i < NX - 1; i++) { const a = j * NX + i; index.set([a, a + NX, a + NX + 1, a, a + NX + 1, a + 1], k); k += 6; }
    const g = (this.soil = new THREE.BufferGeometry()), attr = (n, s) => { const a = new THREE.BufferAttribute(new Float32Array(N * s), s); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(n, a); return a.array; }; this.P = attr("position", 3); this.Nn = attr("normal", 3); this.Co = attr("color", 3); this.M = attr("aM", 4); this.Xx = attr("aX", 2);
    for (let i = 0; i < N; i++) { const [x, z] = place(i), [X, Z] = toWorld(x, z); this.P[i * 3] = X; this.P[i * 3 + 2] = Z; uv[i * 2] = X; uv[i * 2 + 1] = Z; this.M[i * 4] = LAYER.earth; this.M[i * 4 + 2] = -1; this.Xx[i * 2] = 1; } g.setAttribute("uv", new THREE.BufferAttribute(uv, 2)); g.setIndex(new THREE.BufferAttribute(index, 1)); g.boundingSphere = new THREE.Sphere(V(0, 0.5, 0), 9);
    this.soilMesh = new THREE.Mesh(g, world.mat); this.soilMesh.receiveShadow = true; this.soilMesh.castShadow = this.rich; this.group.add(this.soilMesh);
    const h = (this.flow = new THREE.BufferGeometry()); h.setAttribute("position", new THREE.BufferAttribute((this.WP = new Float32Array(this.P)), 3).setUsage(THREE.DynamicDrawUsage)); h.setAttribute("aFlow", new THREE.BufferAttribute((this.WF = new Float32Array(N * 4)), 4).setUsage(THREE.DynamicDrawUsage)); h.setIndex(new THREE.BufferAttribute(index, 1)); h.boundingSphere = g.boundingSphere; this.waterMesh = new THREE.Mesh(h, streamMaterial(world.q)); this.waterMesh.renderOrder = 1; this.after.add(this.waterMesh); this.wet = new Float32Array(N);
    // grass that is dug away
    this.tuftCount = this.rich ? 5200 : 1100; this.tufts = instanced(KINDS.grass(), kitMaterial({ simple: true }, { bump: false, detail: false }), this.tuftCount); this.tufts.setColorAt(0, new THREE.Color("#fff")); this.tufts.receiveShadow = true; this.group.add(this.tufts);
    this.trowel = this.mesh(trowel().geometry()); this.trowel.visible = false; this.jaldi = this.mesh(this.keep("jaldi", tortoise)); this.jaldi.scale.setScalar(1.15); this.walk = 0; this.hintMesh = instanced(new THREE.SphereGeometry(0.075, 8, 6), new THREE.MeshBasicMaterial({ color: "#ffd66b", transparent: true, opacity: 0.95, fog: false }), 60); this.group.add(this.hintMesh); this.hintT = 9;
    this.drops = instanced(new THREE.BoxGeometry(this.rich ? 0.012 : 0.022, 0.42, 0.012), new THREE.MeshBasicMaterial({ color: "#d5e8ea", transparent: true, opacity: this.rich ? 0.34 : 0.45, fog: false }), this.rich ? 260 : 110); this.group.add(this.drops);
  }
  keep(id, make) { return (this.made[id] ||= make().geometry()); }
  mesh(g, shadow = true) { const m = new THREE.Mesh(g, this.w.mat); m.castShadow = shadow; m.receiveShadow = true; this.group.add(m); return m; }

  /** The courtyard around the bed. It stays the same. */
  surround() {
    const s = new Shape(), far = new Shape(), r = random(4), rich = this.rich; this.lampsHere = [];
    s.paint("flagstone", "#978a6e").floor(-13, -9, 13, 10, 0, rich ? 2 : 4); s.paint("brick", "#8a7a60").floor(-13, 5.2, 13, 6.9, 0.008, 4);
    // hedges behind, with a gap, and low walls with lanterns
    for (const [x, w] of [[-7.4, 8.2], [7.4, 8.2], [0, 5]]) hedge(s, x, 0, -7.5, w, x ? 1.7 : 1.15, 1, x + 9); for (const x of [-3, 3]) { s.paint("cutstone", "#c6b28c").box(x, 0, -7.4, 0.7, 2.1, 0.7, { bevel: 0.05, ao: 0.3 }); s.paint("plaster", C.lime).box(x, 2.1, -7.4, 0.86, 0.1, 0.86, { bevel: 0.03 }); lantern(s, x, 2.2, -7.4, 1.25, { hang: false }); this.lampsHere.push({ x, y: 2.45, z: -7.4, power: 0.9, reach: 5 }); }
    for (const [x, seed] of [[-10.6, 3], [10.6, 5]]) hedge(s, x, 0, -0.5, 1, 1.4, 12, seed); for (const [x, z] of [[-7.4, -5.5], [7.4, -5.5], [-7.4, 5.5], [7.4, 5.5], [0, -5.5]]) { s.paint("cutstone", "#c6b28c").turn(x, 0, z, [[0.2, 0], [0.2, 0.12], [0.11, 0.2], [0.09, 1.05], [0.17, 1.14], [0.17, 1.22], [0, 1.22]], 8, { hard: true }); lantern(s, x, 1.22, z, 1.15, { hang: false }); this.lampsHere.push({ x, y: 1.45, z, power: 1.1, reach: 8.5 }); }
    for (const [x, z, k, c, f] of [[-8.6, 4.4, 1.35, C.clay, "#e2604c"], [-8.9, 2.9, 1.05, "#2a6f7b", "#f3d27a"], [8.7, 4.2, 1.35, "#2a6f7b", "#e9843c"], [8.9, -3.6, 1.2, C.clay, "#f4ead2"], [-8.8, -4.2, 1.2, C.clay, "#e9843c"]]) { pot(s, x, z, k, c); crown(s, x, 0.62 * k, z, 0.42 * k, 0.32 * k, 46, "#4a7a3c", { size: 0.15, seed: x, fruit: { color: f, r: 0.07, every: 4, rose: true } }); }
    // farther away: trees and the evening hills
    for (const [x, z, h] of [[-11.6, -9.6, 5.4], [-9.2, -10.2, 4.6], [-5.4, -10.4, 5.2], [-1.6, -10.8, 4.4], [1.8, -10.8, 4.7], [5.6, -10.3, 5.3], [9.4, -10.1, 4.7], [11.8, -9.4, 5.5], [-13.4, -5, 5], [-13.8, 0, 4.6], [-13.3, 5, 5.2], [13.4, -4, 5]]) cypress(far, x, 0, z, h, x + z); far.paint("earth", "#8d8a58"); far.floor(-70, -90, 70, 40, -0.05, rich ? 5 : 8, (x, z) => { const k = Math.max(0, Math.hypot(x * 0.8, z) - 17); return -0.05 + smooth(0, 50, k) * (9 + 6 * Math.sin(x * 0.07 + 1) * Math.cos(z * 0.06)); });
    for (const m of [s, far]) this.mesh(m.geometry(), m === s);
    const MOSS = ["#6c8440", "#7d8f4a", "#5c7839", "#8a9450"], joint = (x, z) => heightAt("flagstone", x, z) < 0.22, out = (x, z) => Math.abs(x) > 6.5 || Math.abs(z) > 5;
    this.clumps = scatter([
      { kind: "moss", count: 9000, spot: (R) => { const x = R() * 20 - 10, z = R() * 15 - 7; return out(x, z) && joint(x, z) && !(z > 5.2 && z < 6.9) ? [x, -0.008, z, 0.36 + R() * 0.55, MOSS[(R() * 4) | 0]] : null; } },
      { kind: "grass", count: 3200, spot: (R) => { const edge = R(), x = edge < 0.6 ? R() * 20 - 10 : (R() < 0.5 ? -1 : 1) * (6.45 + R() * R() * 0.7), z = edge < 0.6 ? (R() < 0.5 ? -4.95 - R() * R() * 1.2 : 4.95 + R() * R() * 0.3) : R() * 11 - 5.5; return out(x, z) && joint(x, z) ? [x, 0, z, 0.5 + R() * 0.6, ["#7f8f45", "#6b7f3b", "#96984f"][(R() * 3) | 0]] : null; } },
      { kind: "petal", count: 900, spot: (R) => { const x = R() * 20 - 10, z = R() * 14 - 6.5; return out(x, z) ? [x, 0.01, z, 0.8 + R() * 0.7, PETALS[(R() * 4) | 0]] : null; } },
    ], this.w.q.scatter * 1.4 > 1 ? 1 : this.w.q.scatter * 1.4, r, { patch: 7 }); this.group.add(this.clumps);
  }

  /** The height of the ground, seen from the world. */
  high(X, Z) { const x = clamp(X + W / 2, 0.07, W - 0.07), z = clamp(Z + D / 2, 0.07, D - 0.07); return LOW + this.plot.ground[at(x, z)]; }

  /** Opens a digging place. id: which tree. step: 0, 1 or 2. saved: what was dug before. */
  open(map, id, step, saved) {
    for (const m of this.parts) { this.group.remove(m); if (m.own) m.geometry.dispose(); } this.parts = []; const add = (g, own = true, shadow = true) => { const m = this.mesh(g, shadow); m.own = own; this.parts.push(m); return m; };
    const p = (this.plot = new Plot(map)); this.id = id; this.step = step; if (saved) p.unpack(saved); const G = (x, z) => LOW + p.ground[at(x, z)], put = (x, z) => toWorld(x, z), s = new Shape();
    // the stone edge, which follows the ground
    s.paint("cutstone", "#b9a27c"); const edge = (ax, az, bx, bz) => { const n = Math.round(Math.hypot(bx - ax, bz - az) / 0.6); for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, x = mix(ax, bx, t), z = mix(az, bz, t), h = G(clamp(x, 0.1, W - 0.1), clamp(z, 0.1, D - 0.1)) + 0.07 + hash(i, ax + bz) * 0.03, [X, Z] = put(x, z), long = Math.hypot(bx - ax, bz - az) / n - 0.015; s.box(X, 0, Z, az === bz ? long : 0.36, h, az === bz ? 0.36 : long, { bevel: 0.035, ao: 0.35, skip: "Y" }); } }; edge(-0.3, -0.12, W + 0.3, -0.12); edge(-0.3, D + 0.12, W + 0.3, D + 0.12); edge(-0.12, 0, -0.12, D); edge(W + 0.12, 0, W + 0.12, D);
    const [sx, sz] = put(...map.s); this.turned = map.s[0] > map.t[0]; spring(s, sx, G(...map.s), sz, POOL, this.turned ? -Math.PI / 2 : Math.PI / 2); for (const [i, r] of p.roots.entries()) ring(s, ...put(r.x, r.z).flatMap((v, k) => (k ? [G(r.x, r.z), v] : [v])), i ? 0.72 : RING[1]);
    (map.rocks || []).forEach(([x, z, r], i) => { const [X, Z] = put(x, z); boulder(s, X, G(x, z) - 0.04, Z, r * 0.98, i * 2.3 + x); });
    for (const [ax, az, bx, bz] of map.walls || []) { const cut = (map.gates || []).filter((g) => (ax === bx ? Math.abs(g[0] - ax) < 0.3 : Math.abs(g[1] - az) < 0.3)).map((g) => (ax === bx ? g[1] : g[0])).sort((a, b) => a - b); let from = ax === bx ? az : ax; const to = ax === bx ? bz : bx; for (const c of [...cut, to + 0.75]) { const end = Math.min(to, c - 0.75); if (end > from + 0.1) { const a = put(...(ax === bx ? [ax, from] : [from, az])), b = put(...(ax === bx ? [ax, end] : [end, az])); wall(s, ...a, ...b, Math.min(G(ax, clamp(from, 0.1, D - 0.1)), G(bx, clamp(end, 0.1, D - 0.1))) - 0.12, 0.62); } from = c + 0.75; } }
    if (map.step) { const x = map.step[0], [X] = put(x, 0), low = G(x - 0.3, 4.5) - 0.42; wall(s, X, -D / 2 + 0.05, X, D / 2 - 0.05, low, G(x + 0.3, 4.5) - low - 0.02, 0.42); }
    this.gates = p.gates.map((g) => { const [X, Z] = put(g.x, g.z), y = G(g.x, g.z); gatePosts(s, X, y, Z); const m = add(this.keep("gate", gateDoor), false); m.position.set(X, y - 0.3, Z); return { g, m, y: y - 0.3 }; });
    if (map.tunnel) map.tunnel.forEach(([x, z], i) => { const o = map.tunnel[1 - i], [X, Z] = put(x, z); mouth(s, X, G(x, z), Z, o[0] > x ? -Math.PI / 2 : Math.PI / 2); });
    this.wheel = null; if (map.wheel) { const [a, b] = map.wheel, [X, Z] = put(...a), [X2, Z2] = put(...b), y = G(...a) + 0.42; wheelFrame(s, X, y - 0.05, Z); this.wheel = add(this.keep("wheel", wheel), false); this.wheel.position.set(X, y, Z); const A = [X + 0.34, y + 1.02, Z], B = [X2 - 0.12, G(...b) + 0.42, Z2]; trough(s, A, B, (x, z) => this.high(x, z)); this.pour = [A, B]; }
    add(s.geometry());
    this.flowers = p.flowers.map((f, i) => { const c = PETALS[(i + step * 2 + id.length) % PETALS.length], [X, Z] = put(f.x, f.z), shut = add(this.keep("shut", () => flower(false, c)), false), open = add(this.keep("open" + c, () => flower(true, c, c === "#f3d27a" ? C.clay : C.gold)), false); for (const m of [shut, open]) { m.position.set(X, G(f.x, f.z), Z); m.rotation.y = i * 2 + step; m.scale.setScalar(1.35); } shut.visible = !f.open; open.visible = f.open; return { f, shut, open, c, t: 9 }; });
    this.ducks = []; if (map.pond) { const [px, pz, r] = map.pond; for (let i = 0; i < 4; i++) { const m = add(this.keep(i ? "duckling" : "duck", () => duck(i > 0)), false); this.ducks.push({ m, x: px, z: pz, r: r * 0.5, i, y: G(px, pz) }); } }
    const t = p.roots[0], [X, Z] = put(t.x, t.z); this.treeAt = [X, G(t.x, t.z), Z]; this.tree = null; this.setTree(step === 0 ? 0 : step === 1 ? 1 : step === 2 ? 2 : "green"); if (map.share) { const [a, b] = put(...map.share); this.little = add(this.keep("rose1", () => tree("rose", 1)), false); this.little.position.set(a, G(...map.share), b); this.little.scale.setScalar(1.3); } else this.little = null;
    // new soil has grass on it
    const R = random(11 + step), c = new THREE.Color(), m = new THREE.Matrix4(), q = new THREE.Quaternion(); this.tuft = []; for (let tries = 0; this.tuft.length < this.tuftCount && tries < this.tuftCount * 30; tries++) { const x = 0.15 + R() * (W - 0.3), z = 0.15 + R() * (D - 0.3), i = at(x, z), thick = heightAt("plaster", x * 0.6 + step, z * 0.6); if (p.kind[i] !== KIND.SOIL || thick < 0.36 + R() * 0.26) continue; const n = this.tuft.length, [X, Z] = put(x, z), k = 0.5 + R() * 0.75; m.compose(V(X, G(x, z) - 0.02, Z), q.setFromAxisAngle(UP, R() * TAU), V(k, k * 0.85, k)); this.tufts.setMatrixAt(n, m); this.tufts.setColorAt(n, c.set(R() < 0.05 ? ["#fff3d6", "#f3d27a", "#f7e8e0"][(R() * 3) | 0] : ["#7fa045", "#6b8f3b", "#a3a950", "#86ad4a"][(R() * 4) | 0]).multiplyScalar(0.85 + R() * 0.4)); this.tuft.push({ i, m: m.clone(), gone: false }); } this.tufts.count = this.tuft.length; this.tufts.instanceColor.needsUpdate = true; this.tufts.instanceMatrix.needsUpdate = true;
    this.lamps = this.lampsHere.map((l) => ({ ...l })); this.mist = [[sx, G(...map.s) - 0.05, sz, 1.5, 1.7]]; this.wet2 = null; this.paintSoil(); this.drawWater(); this.hintT = 9; this.hintMesh.count = 0; this.trowel.visible = false; this.beat = 0; this.w.show(this);
  }
  setTree(look, pop) { if (this.tree) { this.group.remove(this.tree); this.parts = this.parts.filter((m) => m !== this.tree); this.tree.geometry.dispose(); this.tree = null; } if (!look) return; const m = this.mesh(tree(this.id, look).geometry()); m.own = true; this.parts.push(m); m.position.set(...this.treeAt); m.rotation.y = 0.7; this.tree = m; this.grown = pop ? 0 : 1; m.scale.setScalar(pop ? 0.01 : 1); m.userData.k = look === 1 ? 1.7 : look === 2 ? 1.25 : 1; if (!pop) m.scale.setScalar(m.userData.k); this.w.shade(); }

  /** One stroke, in world places. Returns how much soil moved. */
  dig(a, b, back) { const p = this.plot, n = p.dig(a[0] + W / 2, a[1] + D / 2, b[0] + W / 2, b[1] + D / 2, back); if (n) { const y = this.high(...b); if (this.w.rnd() < 0.6) this.w.burst(b[0], y + 0.05, b[1], back ? ["#8a6a44", "#7a5c3a"] : ["#6b4a2c", "#7a5836", "#54391f"], this.rich ? 4 : 2, { up: 1.5, out: 0.9, size: 0.9, fall: 6, long: 0.7 }); } return n; }
  hint(way) { this.dots = []; let left = 0; for (let k = 1; k < way.length; k++) { const [ax, az] = way[k - 1], [bx, bz] = way[k], l = Math.hypot(bx - ax, bz - az); if (l > 1) { left = 0; continue; } left += l; if (left > 0.34) { left = 0; this.dots.push(toWorld(bx, bz)); } } this.hintT = 0; }

  // ---- Drawing the soil and the water ----
  paintSoil() {
    const p = this.plot, { P, Nn, Co, M, Xx } = this, b = p.bed, low = (i) => LOW + (p.kind[i] === KIND.HARD ? p.ground[i] : b[i]), dry = [0.215, 0.122, 0.058], fresh = [0.135, 0.068, 0.03], wet = [0.06, 0.032, 0.016], stone = [0.4, 0.33, 0.225], green = [0.13, 0.185, 0.045];
    for (let i = 0; i < N; i++) P[i * 3 + 1] = low(i);
    for (let j = 0; j < NZ; j++) for (let x = 0, i = j * NX; x < NX; x++, i++) {
      const l = P[(x ? i - 1 : i) * 3 + 1], r = P[(x < NX - 1 ? i + 1 : i) * 3 + 1], u = P[(j ? i - NX : i) * 3 + 1], d = P[(j < NZ - 1 ? i + NX : i) * 3 + 1], nx = (l - r) / (2 * CELL), nz = (u - d) / (2 * CELL), n = 1 / Math.hypot(nx, 1, nz); Nn[i * 3] = nx * n; Nn[i * 3 + 1] = n; Nn[i * 3 + 2] = nz * n;
      const lined = p.kind[i] === KIND.LINED || p.kind[i] === KIND.SPRING || p.kind[i] === KIND.BASIN, deep = clamp(Math.max(p.dug[i], p.hollow[i]) / DEEP), w = p.damp[i], c = lined && p.kind[i] !== KIND.BASIN && p.dug[i] < 0.05 ? stone : fresh, k = smooth(0.02, 0.5, deep), mud = x > 1 && x < NX - 2 && j > 1 && j < NZ - 2 ? smooth(0.1, 0.8, Math.max(p.dug[i - 2], p.dug[i + 2], p.dug[i - 2 * NX], p.dug[i + 2 * NX], p.dug[i - NX - 1], p.dug[i + NX + 1], p.dug[i - NX + 1], p.dug[i + NX - 1]) / DEEP) : 0, g = (1 - mud * 0.92) * (1 - k) * smooth(0.36, 0.64, heightAt("plaster", x * 0.075 + this.step, j * 0.075)) * 0.85;
      for (let q = 0; q < 3; q++) { let v = mix(mix(dry[q], green[q], g), c[q], k); v = mix(v, c === stone ? stone[q] * 0.42 : wet[q], w * 0.8); Co[i * 3 + q] = v; } M[i * 4] = c === stone && k > 0.4 ? LAYER.cutstone : LAYER.earth; M[i * 4 + 2] = w > 0.05 ? mix(0.95, 0.32, w) : -1; Xx[i * 2] = 1 - 0.42 * clamp((l + r + u + d) / 4 - P[i * 3 + 1], 0, 0.12) / 0.12 - 0.22 * deep;
    }
    for (const n of ["position", "normal", "color", "aM", "aX"]) this.soil.attributes[n].needsUpdate = true;
    let cut = false; this.tuft?.forEach((t, n) => { const gone = p.dug[t.i] > 0.05 || p.dug[t.i + 1] > 0.12 || p.dug[t.i - 1] > 0.12 || p.dug[t.i + NX] > 0.12 || p.dug[t.i - NX] > 0.12 || p.water[t.i] > 0.06; if (gone !== t.gone) { t.gone = gone; cut = true; this.tufts.setMatrixAt(n, gone ? new THREE.Matrix4().makeScale(0, 0, 0) : t.m); } }); if (cut) this.tufts.instanceMatrix.needsUpdate = true;
  }
  drawWater() {
    const p = this.plot, w = p.water, b = p.bed, { WP, WF, wet } = this; for (let i = 0; i < N; i++) wet[i] = w[i] > 0.012 ? 1 : 0;
    for (let j = 0; j < NZ; j++) for (let x = 0, i = j * NX; x < NX; x++, i++) {
      let y, on, deep = w[i]; const vx = p.fx[i], vz = p.fz[i], h = Math.max(0.05, w[i]);
      if (wet[i]) { y = b[i] + w[i]; on = 1; } else { let n = 0, s = 0; for (const o of [x ? -1 : 0, x < NX - 1 ? 1 : 0, j ? -NX : 0, j < NZ - 1 ? NX : 0, x && j ? -NX - 1 : 0, x < NX - 1 && j ? -NX + 1 : 0, x && j < NZ - 1 ? NX - 1 : 0, x < NX - 1 && j < NZ - 1 ? NX + 1 : 0]) if (o && wet[i + o]) { n++; s += b[i + o] + w[i + o]; } if (n) { y = s / n; on = 0.5; deep = 0; } else { y = (p.kind[i] === KIND.HARD ? p.ground[i] : b[i]) - 0.3; on = 0; deep = 0; } }
      WP[i * 3 + 1] = LOW + y; const t = 0.35; WF[i * 4] += (clamp(vx / h, -2, 2) - WF[i * 4]) * t; WF[i * 4 + 1] += (clamp(vz / h, -2, 2) - WF[i * 4 + 1]) * t; WF[i * 4 + 2] = deep; WF[i * 4 + 3] = on;
    }
    this.flow.attributes.position.needsUpdate = this.flow.attributes.aFlow.needsUpdate = true;
  }

  tick(dt) {
    const p = this.plot, t = this.w.time, calm = this.calm; p.update(dt); this.beat = (this.beat || 0) + 1; const every = this.rich ? 1 : 2; if (this.beat % every === 0) this.drawWater();
    if (p.changed || (this.beat % (this.rich ? 8 : 14) === 0 && (this.soaked = !this.soaked || true))) { const dug = p.changed; p.changed = false; this.paintSoil(); if (dug && (this.rich || this.beat % 6 === 0)) this.w.shade(); }
    for (const g of this.gates) { const want = g.y + (g.g.open ? 0.86 : 0); if (Math.abs(g.m.position.y - want) > 0.004) { g.m.position.y += (want - g.m.position.y) * Math.min(1, dt * 7); this.w.shade(); } }
    if (this.wheel) { this.wheel.rotation.z -= p.turning * dt * 0.55; if (p.turning > 0.3 && this.beat % 3 === 0) { const [A, B] = this.pour, k = this.w.rnd(); this.w.burst(mix(A[0], B[0], k), mix(A[1], B[1], k) + 0.08, mix(A[2], B[2], k), ["#bfe6ea", "#e8f6f4"], 1, { up: 0.3, out: 0.15, size: 0.55, fall: 3, long: 0.45, wide: 0.05 }); this.w.burst(...B, ["#cfecee"], 1, { up: 0.2, out: 0.3, size: 0.6, fall: 5, long: 0.4, wide: 0.08 }); if (this.beat % 6 === 0) this.w.shade(); } }
    for (const f of this.flowers) { if (f.f.open && !f.open.visible) { f.open.visible = true; f.shut.visible = false; f.t = 0; } if (f.t < 1) { f.t += dt * 1.6; const k = clamp(f.t); f.open.scale.setScalar(1.35 * (smooth(0, 0.6, k) + Math.sin(k * 9) * 0.12 * (1 - k))); this.w.shade(); } }
    if (this.ducks.length) { const float = (this.floatT = p.afloat ? Math.min(1, (this.floatT || 0) + dt * 0.7) : 0); for (const d of this.ducks) { const a = t * 0.42 - d.i * 0.52, [X, Z] = toWorld(d.x + Math.cos(a) * d.r, d.z + Math.sin(a) * d.r), [SX, SZ] = toWorld(clamp(d.x + (d.r * 2.75 + 0.1) * Math.cos(2.3 + d.i * 0.3), 0.5, W - 0.5), clamp(d.z + (d.r * 2.75 + 0.1) * Math.sin(2.3 + d.i * 0.3), 0.5, D - 0.5)), k = smooth(0, 1, float), level = LOW + p.bed[at(d.x, d.z)] + p.water[at(d.x, d.z)]; d.m.position.set(mix(SX, X, k), mix(this.high(SX, SZ), level - 0.045, k) + (k > 0 && k < 1 ? Math.sin(k * Math.PI) * 0.5 : Math.sin(t * 2 + d.i) * 0.012 * k), mix(SZ, Z, k)); d.m.rotation.y = k > 0.5 ? -a - Math.PI / 2 : -2.6 + d.i * 0.2 + Math.sin(t * 0.8 + d.i) * 0.15; } if (this.beat % 5 === 0 && this.rich) this.w.shade(); }
    if (this.tree) { if (this.grown < 1) { this.grown = Math.min(1, this.grown + dt * 0.75); const k = this.grown, e = smooth(0, 0.75, k) + Math.sin(k * 10) * 0.07 * (1 - k); this.tree.scale.set(e * (1 + 0.1 * Math.sin(k * 12) * (1 - k)), e, e).multiplyScalar(this.tree.userData.k); this.w.shade(); } } if (this.little && p.roots[1]?.full && !this.little.big) { this.little.big = true; this.little.geometry = this.keep("rose3", () => tree("rose", "fruit")); this.little.scale.setScalar(0.9); this.w.shade(); }
    // rain, on the days of the rain dua. With less movement, only the water tells about it
    this.drops.count = 0; if (p.map.rain && !calm) { const m = new THREE.Matrix4(), n = (this.drops.count = this.drops.instanceMatrix.count); for (let i = 0; i < n; i++) { const fall = 7.5 - ((t * (6.5 + hash(i, 4) * 2) + hash(i, 7) * 7.5) % 7.5); this.drops.setMatrixAt(i, m.makeTranslation((hash(i) - 0.5) * 17, fall, (hash(i, 2) - 0.5) * 14 + 0.5)); } this.drops.instanceMatrix.needsUpdate = true; }
    // Jaldi walks along the front of the bed, very slowly, and never hurries
    if (!calm) { this.walk += dt * 0.055; const k = (this.walk % 26) / 13, back = k > 1, u = back ? 2 - k : k; this.jaldi.position.set(-6.4 + u * 12.8, 0.01, 6 + Math.sin(u * 9) * 0.25); this.jaldi.rotation.set(0, back ? Math.PI : 0, Math.sin(t * 3) * 0.02); } else this.jaldi.position.set(-3, 0.01, 6);
    if (this.hintT < 5) { this.hintT += dt; const m = new THREE.Matrix4(), q = new THREE.Quaternion(), n = Math.min(60, this.dots.length), e = 1 - smooth(4, 5, this.hintT); for (let i = 0; i < n; i++) { const [X, Z] = this.dots[i], k = clamp(this.hintT * 14 - i) * e * (0.8 + 0.35 * Math.sin(t * 6 - i * 0.6)); this.hintMesh.setMatrixAt(i, m.compose(V(X, this.high(X, Z) + 0.12, Z), q, V(k, k, k))); } this.hintMesh.count = n; this.hintMesh.instanceMatrix.needsUpdate = true; } else this.hintMesh.count = 0;
  }
  /** Where the camera belongs, so that the whole bed can be seen. On a tall screen the spring is at the top. */
  home() { const tall = this.w.tall, p = tall ? 0.5 : 0.62; const side = this.turned ? -1 : 1; return tall ? { x: 0.25 * side, y: 0.4, z: 0, a: (side * Math.PI) / 2, p, d: Math.min(34, this.w.far(4.3, 7.2)) } : { x: 0, y: 0.4, z: 0.15, a: 0, p, d: this.w.far(6.9, 5) }; }
  sun() { return [0, 0, 0]; }
}
export { REACH };
