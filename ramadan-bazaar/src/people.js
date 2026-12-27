// The neighbors, the donkey, Biscuit the cat, and Noor the little winged lantern.
// House rule: nobody has eyes or a mouth, people and animals alike.
import * as THREE from "three";
import { Shape, blend, egg, ball, stick, hash, mix, smooth, clamp, TAU } from "../../game-kit/shapes.js";
import { instanced } from "../../game-kit/surfaces.js";
import { lantern, cartBody, crate, PIECE, COLORS as C } from "./pieces.js";

const col = (h) => new THREE.Color(h), V = (x, y, z) => new THREE.Vector3(x, y, z), UP = V(0, 1, 0);

/** One person. `sit` folds the legs. Colors: robe, over-robe or shawl, head covering, skin. */
function person({ robe, over, head, skin, wrap = "turban", tall = 1, wide = 1, staff = false }, sit) {
  const s = new Shape(), big = Shape.detail < 1 ? 1.35 : 1, R = col(robe), O = col(over), H = col(head), K = col(skin), h = sit ? 0.34 : 0.86, hs = 0.052 * big; // h: height of the hips
  const cone = (x, y, z) => { const t = clamp(y / (h + 0.5)), a = Math.atan2(z, x), r = (mix(0.27, 0.165, smooth(0, 0.85, t)) + 0.014 * Math.sin(a * 7 + y * 2) * (1 - t)) * wide; return Math.max(Math.hypot(x, z / 0.82) - r, y - (h + 0.5), 0.015 - y); };
  const legs = (x, y, z) => blend(egg(x, y - 0.12, z - 0.14, 0.4 * wide, 0.13, 0.25), egg(x, y - 0.17, z + 0.02, 0.25, 0.17, 0.24), 0.12);
  const body = (x, y, z) => { let d = sit ? blend(legs(x, y, z), stick(x, y, z / 0.85, [0, 0.2, 0], [0, h + 0.36, 0], 0.17 * wide, 0.15), 0.12) : cone(x, y, z); d = blend(d, stick(x, y, z, [-0.13 * wide, h + 0.43, 0], [0.13 * wide, h + 0.43, 0], 0.085), 0.1); return d; };
  const hand = [0.09, h + (sit ? 0.05 : 0.17), 0.21], arms = (x, y, z) => { const X = Math.abs(x); return blend(stick(X, y, z, [0.19 * wide, h + 0.41, 0], [0.265 * wide, h + 0.2, 0.05], 0.068, 0.072), stick(X, y, z, [0.265 * wide, h + 0.2, 0.05], hand, 0.075, 0.07), 0.05); };
  s.paint("cloth", robe).soft((x, y, z) => blend(body(x, y, z), arms(x, y, z), 0.04), [-0.46, -0.03, -0.42], [0.46, h + 0.56, 0.46], hs, { color: (x, y, z) => { const front = z > 0 && y > (sit ? 0.3 : 0.03) ? 1 - smooth(0.045, 0.085, Math.abs(x)) : 0, low = sit ? 1 - smooth(0.24, 0.3, y) : 1 - smooth(0.09, 0.14, y); return O.clone().lerp(R, Math.max(front, low)); }, ao: (x, y) => mix(0.7, 1, smooth(0, 0.4, y)) });
  s.paint("skin", skin, { rough: 0.75 }); for (const k of [-1, 1]) s.turn(k * 0.055, hand[1] - 0.035, hand[2] + 0.035, [[0, 0], [0.034, 0.015], [0.036, 0.04], [0, 0.065]], 7);
  const y0 = h + 0.665, face = (x, y, z) => egg(x, y - y0, z - 0.012, 0.092, 0.122, 0.1);
  s.soft((x, y, z) => blend(face(x, y, z), stick(x, y, z, [0, h + 0.48, 0], [0, y0 - 0.05, 0], 0.045), 0.04), [-0.12, h + 0.45, -0.13], [0.12, y0 + 0.15, 0.14], 0.034 * (big > 1 ? 1.2 : 1), { color: () => K });
  if (wrap === "turban") { s.paint("cloth", head); for (let i = 0; i < 4; i++) s.place(0, y0 + 0.055 + i * 0.026, -0.01, () => s.rope(Array.from({ length: big > 1 ? 9 : 13 }, (_, k) => { const a = (k / (big > 1 ? 8 : 12)) * TAU, r = 0.104 - Math.abs(i - 1) * 0.012; return [Math.cos(a) * r, 0.012 * Math.sin(a * 2 + i), Math.sin(a) * r]; }), 0.028, 6), { rx: 0.16 * (i % 2 ? 1 : -1), ry: i }); s.turn(0, y0 + 0.09, -0.01, [[0.1, 0], [0.07, 0.07], [0, 0.09]], 10); }
  else if (wrap === "kufi") s.paint("cloth", head).turn(0, y0 + 0.035, -0.008, [[0.103, 0], [0.106, 0.05], [0.088, 0.1], [0.04, 0.115], [0, 0.116]], 14);
  else { // a scarf that covers the hair and falls over the shoulders
    s.paint("cloth", head).soft((x, y, z) => { const hood = egg(x, y - y0 - 0.012, z + 0.022, 0.128, 0.152, 0.132), cape = stick(x, y, z * 1.05, [0, h + 0.36, -0.01], [0, y0 - 0.05, -0.015], 0.215 * wide, 0.1); return Math.max(blend(hood, cape, 0.09), -egg(x, y - y0 + 0.002, z - 0.135, 0.072, 0.096, 0.09)); }, [-0.26, h + 0.12, -0.26], [0.26, y0 + 0.18, 0.24], 0.042 * (big > 1 ? 1.25 : 1), { color: () => H }); }
  if (staff) s.paint("plank", C.pale).rope([[0.27, 0, 0.18], [0.255, 0.6, 0.16], [0.26, 1.15, 0.14], [0.3, 1.24, 0.13], [0.36, 1.2, 0.13]], 0.016, 6);
  const g = s.geometry(); g.scale(tall, tall, tall); return g;
}

const KINDS = [
  { id: "salma", wrap: "scarf", robe: "#e9d9b8", over: "#1f6d62", head: "#e2b355", skin: "#a9744a" },
  { id: "tariq", wrap: "turban", robe: "#efe6d2", over: "#24506c", head: "#efe6d2", skin: "#8a5a38" },
  { id: "karim", wrap: "kufi", robe: "#efe2c6", over: "#a4502f", head: "#f4ead4", skin: "#b07f55", wide: 1.12 },
  { id: "huda", wrap: "scarf", robe: "#d9c39c", over: "#6d5a3a", head: "#f0e6d0", skin: "#9c6a44", tall: 0.93, staff: true },
  { id: "hamza", wrap: "turban", robe: "#e6dcc6", over: "#5c6b3c", head: "#c9a04a", skin: "#7d4f31", tall: 0.95, staff: true },
  { id: "child", wrap: "kufi", robe: "#e7b04a", over: "#2b8076", head: "#e9e0cb", skin: "#a87449", tall: 0.68 },
  { id: "nadia", wrap: "scarf", robe: "#f0dcae", over: "#a8352f", head: "#f2e3c4", skin: "#c0885c" },
  { id: "bakr", wrap: "kufi", robe: "#d8ccb0", over: "#3f5a4c", head: "#2b4b46", skin: "#5f3b25" },
  { id: "amna", wrap: "scarf", robe: "#c9d8c4", over: "#d08a2c", head: "#1f5f6b", skin: "#8c5b3a", tall: 0.97 },
  { id: "girl", wrap: "scarf", robe: "#f3d9a4", over: "#c8503a", head: "#f0b64c", skin: "#b57e52", tall: 0.66 },
  { id: "muezzin", wrap: "turban", robe: "#f7f1e2", over: "#f4ecd8", head: "#fffaf0", skin: "#94623e", tall: 1.04 },
  { id: "traveler", wrap: "turban", robe: "#cbb489", over: "#7a4a2c", head: "#b5472f", skin: "#76492d" },
];
export const NEIGHBORS = KINDS.map((k) => k.id), ELDERS = ["huda", "hamza"], CROWD = NEIGHBORS.filter((k) => !["huda", "hamza", "muezzin"].includes(k));

export function donkeyShape() {
  const s = new Shape(), grey = col("#8b7f73"), pale = col("#d8cdb8"), dark = col("#4a4038");
  const body = (x, y, z) => { let d = egg(x, y - 0.78, z, 0.47, 0.235, 0.2); d = blend(d, egg(x - 0.34, y - 0.8, z, 0.2, 0.22, 0.175), 0.12); d = blend(d, egg(x + 0.36, y - 0.8, z, 0.19, 0.22, 0.18), 0.12); d = blend(d, stick(x, y, z, [0.42, 0.88, 0], [0.7, 1.2, 0], 0.145, 0.105), 0.14); d = blend(d, stick(x, y, z, [0.72, 1.24, 0], [0.98, 1.05, 0], 0.112, 0.074), 0.07); d = blend(d, egg(x - 0.985, y - 1.03, z, 0.082, 0.078, 0.074), 0.05); const Z = Math.abs(z); d = blend(d, stick(x, y, Z, [0.68, 1.3, 0.055], [0.62, 1.55, 0.125], 0.055, 0.03), 0.035); d = blend(d, stick(x, y, z, [-0.5, 0.86, 0], [-0.6, 0.55, 0], 0.03, 0.03), 0.05); return d; };
  s.paint("skin", "#8b7f73", { rough: 0.95 }).soft(body, [-0.75, 0.4, -0.3], [1.15, 1.7, 0.3], 0.058, { color: (x, y, z) => (x > 0.92 || (y < 0.66 && Math.abs(x) < 0.4) ? pale : (x > 0.38 && x < 0.74 && Math.abs(z) < 0.035 && y > 1.0) || x < -0.57 ? dark : grey) });
  s.paint("pile", C.red).sheet((u, t) => { const a = (t - 0.5) * 2.7; return [(u - 0.5) * 0.52, 0.785 + Math.cos(a) * 0.25, -Math.sin(a) * 0.222 * (1 + 0.12 * Math.abs(t - 0.5))]; }, 4, 12, { color: (u) => (Math.abs(u - 0.5) > 0.38 ? col(C.gold) : Math.abs(u - 0.5) < 0.07 ? col(C.cream) : col(C.red)) });
  s.paint("cloth", C.rope); for (const z of [-0.2, 0.2]) s.rope([[0.42, 0.88, z * 0.9], [0, 0.78, z * 1.28], [-0.62, 0.66, z * 1.5], [-1.15, 0.52, z * 1.4]], 0.014, 4); s.rope(Array.from({ length: 11 }, (_, i) => { const a = (i / 10) * TAU; return [0.47 + Math.sin(a) * 0.1, 0.94 + Math.sin(a) * 0.17, Math.cos(a) * 0.175]; }), 0.026, 5);
  const leg = new Shape(); leg.paint("skin", "#8b7f73", { rough: 0.95 }).turn(0, -0.66, 0, [[0.052, 0], [0.054, 0.05], [0.036, 0.09], [0.034, 0.26], [0.048, 0.34], [0.05, 0.42], [0.078, 0.58], [0.05, 0.68], [0, 0.7]], 8); for (let i = 0; i < leg.C.length; i += 3) if (leg.P[i + 1] < -0.57) { leg.C[i] = dark.r; leg.C[i + 1] = dark.g; leg.C[i + 2] = dark.b; }
  return { body: s, leg };
}

/** Biscuit, the shop cat, asleep as usual. */
export function catShape() {
  const s = new Shape(), a = col("#e8923a"), b = col("#c4691c"), w = col("#fff0d2");
  s.paint("skin", "#e8923a", { rough: 0.95 }).soft((x, y, z) => { let d = egg(x, y - 0.1, z, 0.2, 0.115, 0.155); d = blend(d, egg(x - 0.12, y - 0.1, z - 0.1, 0.085, 0.078, 0.08), 0.04); const X = x - 0.12, Z = z - 0.1; for (const [ex, ez] of [[-0.045, -0.035], [0.05, -0.02]]) d = blend(d, stick(x, y, z, [0.12 + ex, 0.15, 0.1 + ez], [0.12 + ex * 1.25, 0.2, 0.1 + ez * 1.3], 0.026, 0.008), 0.02); void X; void Z; for (let i = 0; i < 6; i++) { const t0 = 2.7 + i * 0.42, t1 = t0 + 0.42; d = blend(d, stick(x, y, z, [Math.cos(t0) * 0.2, 0.05, Math.sin(t0) * 0.165], [Math.cos(t1) * 0.2, 0.05, Math.sin(t1) * 0.165], 0.036, 0.034), 0.02); } return d; }, [-0.28, -0.02, -0.25], [0.28, 0.25, 0.25], 0.026, { color: (x, y, z) => (Math.hypot(x - 0.17, y - 0.075, z - 0.15) < 0.055 ? w : Math.sin(x * 46) > 0.55 && y > 0.12 ? b : a), ao: (x, y) => mix(0.6, 1, smooth(0, 0.1, y)) });
  s.paint("cloth", "#0f8a5f"); for (const k of [-1, 1]) s.place(0.06, 0.085, 0.165, () => s.turn(k * 0.03, 0, 0, [[0, -0.022], [0.026, -0.018], [0.026, 0.018], [0, 0.022]], 6), {}); return s;
}

/** Noor: a small brass lantern with pale wings. */
export function noorShapes() { const body = new Shape(); lantern(body, 0, -0.22, 0, 1.05, { lit: 5 }); const wing = (k) => { const s = new Shape(); s.paint("cloth", "#d8c79c", { glow: 1 }); for (let i = 0; i < 4; i++) s.sheet((u, t) => { const l = 0.36 - i * 0.055, a = 0.75 - i * 0.42, w = 0.075 * Math.sin(Math.min(1, u * 1.15 + 0.08) * Math.PI); return [k * (0.1 + Math.cos(a) * l * u), 0.02 + Math.sin(a) * l * u + (t - 0.5) * w * 1.4, -0.03 - 0.03 * i * u + 0.03 * Math.sin(u * 3)]; }, 6, 2); return s; }; return { body, left: wing(-1), right: wing(1) }; }

export class People {
  constructor(world) {
    this.world = world; const { scene } = world.stage, mat = world.mat; this.list = []; this.meshes = []; const small = world.q.name === "low";
    if (small) { const s = new Shape(); s.turn(0, 0, 0, [[0.27, 0], [0.2, 0.7], [0.24, 1.28], [0.1, 1.42], [0.13, 1.62], [0, 1.72]], 6); this.shadows = new THREE.InstancedMesh(s.geometry(), new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }), 60); this.shadows.castShadow = true; this.shadows.count = 0; this.shadows.frustumCulled = false; scene.add(this.shadows); } // on phones a simple shape casts everybody's shadow
    KINDS.forEach((k, i) => { for (const sit of [0, 1]) { const m = instanced(person(k, sit), mat, 8); m.castShadow = !small; m.receiveShadow = true; scene.add(m); (this.meshes[i] ||= [])[sit] = m; } });
    const d = donkeyShape(); this.donkey = new THREE.Group(); const body = new THREE.Mesh(d.body.geometry(), mat); this.legs = [[0.36, 0.1], [0.36, -0.1], [-0.36, 0.1], [-0.36, -0.1]].map(([x, z]) => { const l = new THREE.Mesh(d.leg.geometry(), mat); l.position.set(x, 0.66, z); this.donkey.add(l); return l; }); this.donkey.add(body);
    const cart = new Shape(); cartBody(cart); cart.paint("plank", C.pale); for (const z of [-0.3, 0.3]) cart.rope([[0.7, 0.45, z], [1.2, 0.5, z], [1.75, 0.62, z * 0.9]], 0.026, 6); const load = (id, x, y, z, k) => { const f = new Shape(); PIECE[id].make(f); cart.add(f, x, y, z, { k }); }; cart.place(0, 0.46, 0, () => crate(cart, -0.42, 0.02, 0.9, 0.1)); load("fruit", -0.42, 0.66, 0.02, 0.95); load("dates", 0.05, 0.46, 0.12, 1.1); load("bread", 0.45, 0.46, -0.05, 1); load("dates", 0, 0.46, -0.2, 0.9); this.cart = new THREE.Mesh(cart.geometry(), mat);
    this.cat = new THREE.Mesh(catShape().geometry(), mat); const n = noorShapes(); this.noor = new THREE.Group(); this.noor.add(new THREE.Mesh(n.body.geometry(), mat), (this.left = new THREE.Mesh(n.left.geometry(), mat)), (this.right = new THREE.Mesh(n.right.geometry(), mat)));
    for (const g of [this.donkey, this.cart, this.cat, this.noor]) { g.traverse((m) => { m.castShadow = m.receiveShadow = !!m.isMesh; }); scene.add(g); g.visible = false; } this.noorAt = V(0, 1.6, 2); this.noorTo = this.noorAt.clone();
  }
  /** Adds a neighbor. kind is a name from KINDS or a number. */
  add(kind, x, z, face = 0) { const k = typeof kind === "number" ? kind % KINDS.length : NEIGHBORS.indexOf(kind), p = { k, x, z, y: 0, face, sit: 0, speed: 1.25 + hash(this.list.length, k) * 0.35, path: null, phase: hash(k, this.list.length) * 6, wait: 0 }; this.list.push(p); return p; }
  clear() { this.list = []; this.show(); }
  /** Sends somebody along a list of places. */
  walk(p, path, then) { p.path = path.slice(); p.then = then; p.sit = 0; p.y = 0; }

  update(dt) {
    let moved = false; for (const p of this.list) {
      if (p.wait > 0) { p.wait -= dt; continue; } if (!p.path) continue; moved = true; const t = p.path[0]; if (!t) { p.path = null; p.then?.(p); continue; }
      const dx = t[0] - p.x, dz = t[1] - p.z, d = Math.hypot(dx, dz), step = p.speed * dt; if (d <= step) { p.x = t[0]; p.z = t[1]; p.path.shift(); if (!p.path.length) { p.path = null; p.then?.(p); } } else { p.x += (dx / d) * step; p.z += (dz / d) * step; const a = Math.atan2(dx, dz); let e = a - p.face; e = Math.atan2(Math.sin(e), Math.cos(e)); p.face += e * Math.min(1, dt * 8); } p.phase += dt * 7.5 * p.speed; }
    this.show(moved); this.moved = moved; const time = this.world.time;
    if (this.noor.visible) { this.noorAt.lerp(this.noorTo, 1 - Math.exp(-dt * 2.4)); this.noor.position.copy(this.noorAt); this.noor.position.y += Math.sin(time * 1.9) * 0.07; const f = Math.sin(time * 13) * 0.42 + 0.1; this.left.rotation.y = f; this.right.rotation.y = -f; this.noor.rotation.y = this.world.view.a + Math.sin(time * 0.7) * 0.25; }
    return moved;
  }
  show(moved = true) {
    const n = this.meshes.map(() => [0, 0]), m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), breathe = this.world.time; let all = 0;
    // phones leave out the people beside the picture, and the farthest ones in a very big crowd
    let list = this.list; if (this.shadows && list.length > 12) { const cam = this.world.stage.cam, v = V(0, 0, 0); list = list.filter((p) => Math.abs(v.set(p.x, 1, p.z).project(cam).x) < 1.2); if (list.length > 20) list = list.slice().sort((a, b) => b.z - a.z).slice(0, 20); }
    for (const p of list) { const s = p.sit ? 1 : 0, mesh = this.meshes[p.k][s], i = n[p.k][s]++; if (i >= 8) continue; const walking = p.path && !(p.wait > 0), b = walking ? Math.abs(Math.sin(p.phase)) * 0.035 : Math.sin(breathe * 1.6 + p.phase) * 0.004; e.set(walking ? 0.05 : 0, p.face, walking ? Math.sin(p.phase) * 0.045 : 0, "YXZ"); mesh.setMatrixAt(i, m.compose(V(p.x, p.y + b, p.z), q.setFromEuler(e), V(1, 1, 1))); if (this.shadows && all < 60) { const t = KINDS[p.k].tall || 1; this.shadows.setMatrixAt(all++, m.compose(V(p.x, p.y, p.z), q, V(s ? 1.5 : 1, t * (s ? 0.68 : 1), s ? 1.3 : 1))); } } if (this.shadows) { this.shadows.count = all; this.shadows.instanceMatrix.needsUpdate = true; }
    this.meshes.forEach((k, a) => k.forEach((mesh, s) => { mesh.count = n[a][s]; mesh.instanceMatrix.needsUpdate = true; })); if (moved) this.world.shade(true);
  }
  /** The farm cart: t is how far it has walked, in steps. */
  drive(x, y, z, face, t) { this.donkey.visible = this.cart.visible = true; const c = Math.cos(face), s = Math.sin(face); this.donkey.position.set(x, y + Math.abs(Math.sin(t * 2)) * 0.012, z); this.donkey.rotation.y = face; this.cart.position.set(x - c * 1.72, y, z + s * 1.72); this.cart.rotation.y = face; this.cart.rotation.z = Math.sin(t * 3.1) * 0.008; this.legs.forEach((l, i) => { l.rotation.z = Math.sin(t * 2 + (i === 0 || i === 3 ? 0 : Math.PI)) * 0.38; }); this.world.shade(true); }
  park() { this.donkey.visible = this.cart.visible = false; this.world.shade(); }
}
export { ball };
