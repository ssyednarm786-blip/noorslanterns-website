// Aksa, her little boat, Noor the winged lantern, the sleeping star, and the cloud that catches people.
// House rule: nobody has eyes or a mouth.
import * as THREE from "three";
import { Shape, ball, blend, clamp, egg, hash, mix, smooth, star, stick, TAU } from "../../game-kit/shapes.js";
import { instanced } from "../../game-kit/surfaces.js";
import { COLORS as C, col, lantern } from "../../game-kit/things.js";

const V = (x, y, z) => new THREE.Vector3(x, y, z), lite = () => Shape.detail < 1;
const LOOK = { dress: "#1d7480", hem: "#d9a441", scarf: "#d9721c", trim: "#f6e6c4", skin: "#a8714a", trousers: "#ecdcb8", shoes: "#6b3d21", bag: "#8a5230" };

/** She is 1.2 meters tall and looks along +z. */
function body() {
  const s = new Shape(), k = lite() ? 1.4 : 1, D = col(LOOK.dress), H = col(LOOK.hem), S = col(LOOK.scarf), T = col(LOOK.trim), dark = S.clone().multiplyScalar(0.66);
  // a dress to the knees, wider at the hem, with a gold band
  s.paint("cloth", LOOK.dress).soft((x, y, z) => { const t = clamp((y - 0.27) / 0.6), a = Math.atan2(z, x), r = mix(0.215, 0.105, smooth(0, 0.82, t)) + 0.013 * Math.sin(a * 8 + y * 3) * (1 - t); return blend(Math.max(Math.hypot(x, z / 0.88) - r, y - 0.83, 0.27 - y), stick(x, y, z, [-0.085, 0.8, 0], [0.085, 0.8, 0], 0.062), 0.06); }, [-0.27, 0.22, -0.25], [0.27, 0.92, 0.25], 0.034 * k, { color: (x, y) => (y < 0.325 ? H : D), ao: (x, y) => mix(0.72, 1, smooth(0.27, 0.6, y)) });
  // belt, bag and strap
  s.paint("cloth", LOOK.bag); s.rope(Array.from({ length: 13 }, (_, i) => { const a = (i / 12) * TAU; return [Math.cos(a) * 0.135, 0.585 + 0.02 * Math.sin(a), Math.sin(a) * 0.122]; }), 0.014, 4); s.rope([[0.1, 0.84, 0.03], [0.02, 0.74, 0.125], [-0.1, 0.6, 0.125], [-0.17, 0.5, 0.04]], 0.013, 4); s.rope([[0.1, 0.84, -0.03], [0.02, 0.74, -0.12], [-0.1, 0.6, -0.125], [-0.17, 0.5, -0.04]], 0.013, 4); s.box(-0.2, 0.38, 0, 0.075, 0.15, 0.17, { bevel: 0.022 }); s.paint("brass", C.brass, { metal: 1 }).turn(-0.241, 0.46, 0, [[0, -0.018], [0.016, 0], [0, 0.018]], 6);
  // head: the scarf covers the hair and lies around the shoulders like a small cape, with a pale edge
  s.paint("skin", LOOK.skin, { rough: 0.75 }).soft((x, y, z) => egg(x, y - 1.015, z - 0.018, 0.103, 0.122, 0.108), [-0.13, 0.86, -0.12], [0.13, 1.17, 0.15], 0.034 * k);
  s.paint("cloth", LOOK.scarf).soft((x, y, z) => { const a = Math.atan2(z, x), low = 0.655 - 0.05 * smooth(-0.03, -0.17, z), hood = egg(x, y - 1.035, z + 0.012, 0.137, 0.148, 0.14), t = clamp((y - low) / 0.27), cape = Math.max(Math.hypot(x / 1.08, z / 0.92) - mix(0.212, 0.08, t ** 1.25) - 0.008 * Math.sin(a * 9) * (1 - t), low - y, y - low - 0.3); return Math.max(blend(hood, cape, 0.05), -egg(x, y - 1.014, z - 0.135, 0.079, 0.1, 0.09)); }, [-0.27, 0.56, -0.25], [0.27, 1.22, 0.25], 0.03 * k, { color: (x, y, z) => { const low = 0.655 - 0.05 * smooth(-0.03, -0.17, z); return y < low + 0.045 ? T : S.clone().lerp(dark, 0.6 * smooth(0.45, 0.95, Math.abs(Math.sin(Math.atan2(z, x) * 4.5))) * smooth(0.95, 0.75, y)); }, rough: () => 0.95 });
  return s.geometry();
}
/** One arm, hanging from the shoulder at 0, 0, 0. */
function arm() { const s = new Shape(); s.paint("cloth", LOOK.dress).soft((x, y, z) => stick(x, y, z, [0, 0, 0], [0, -0.25, 0.012], 0.044, 0.058), [-0.08, -0.32, -0.08], [0.08, 0.06, 0.09], 0.03 * (lite() ? 1.4 : 1), { color: (x, y) => col(y < -0.245 ? LOOK.hem : LOOK.dress) }); s.paint("skin", LOOK.skin, { rough: 0.75 }).turn(0, -0.365, 0.014, [[0, 0], [0.03, 0.02], [0.034, 0.05], [0.024, 0.1]], 7); return s.geometry(); }
function leg() { const s = new Shape(); s.paint("cloth", LOOK.trousers).turn(0, -0.3, 0, [[0.041, 0.04], [0.05, 0.1], [0.062, 0.32]], 9); s.paint("skin", LOOK.shoes, { rough: 0.5 }).soft((x, y, z) => Math.max(egg(x, y + 0.305, z - 0.032, 0.05, 0.05, 0.098), -0.345 - y), [-0.07, -0.37, -0.09], [0.07, -0.24, 0.15], 0.028 * (lite() ? 1.4 : 1)); return s.geometry(); }

export function boatShape() {
  const s = new Shape(), L = 1.42, W = 0.56, hull = (u, t, k = 1) => { const z = (u - 0.5) * 2 * L, e = Math.abs(u - 0.5) * 2, w = W * k * (1 - e ** 2.6), a = (t - 0.5) * 2, rise = 0.3 + 0.42 * e ** 3.2; return [Math.sin(a * 1.45) / Math.sin(1.45) * w, -0.16 + (0.16 + rise) * Math.abs(a) ** 2.1, z]; };
  s.paint("plank", "#8b5a30").sheet((u, t) => hull(u, t), 22, 12, { ao: (u, t, sg) => (sg > 0 ? 0.62 + 0.38 * Math.abs(t - 0.5) * 2 : 1), color: (u, t) => col(Math.abs(t - 0.5) > 0.4 ? "#1c6b74" : Math.abs(Math.sin(t * 19)) < 0.16 ? "#6d4323" : "#8b5a30") });
  for (const t of [0, 1]) s.paint("plank", "#d2a35a").rope(Array.from({ length: 19 }, (_, i) => hull(i / 18, t)), 0.034, 6);
  s.paint("plank", "#a97340"); for (const z of [-0.62, 0.05, 0.7]) s.box(0, 0.1, z, (W * (1 - Math.abs(z / L) ** 2.6 * 0.94) - 0.05) * 1.86, 0.045, 0.24, { bevel: 0.012 });
  s.paint("pile", C.red).sheet((u, t) => [(u - 0.5) * 0.62, 0.152, 0.05 + (0.5 - t) * 0.25], 2, 2, { two: false, color: (u) => col(Math.abs(u - 0.5) > 0.36 ? C.gold : C.red) });
  // the bow curls up and carries the lantern, the stern has a brass star
  s.paint("plank", "#a97340"); for (const k of [-1, 1]) s.rope([[0, -0.19, k * 1.3], [0, -0.1, k * 1.42], [0, 0.25, k * 1.435], [0, 0.72, k * 1.43]], 0.042, 7);
  s.paint("plank", "#d2a35a").rope([[0, 0.5, 1.36], [0, 0.72, 1.52], [0, 0.98, 1.54], [0, 1.12, 1.42], [0, 1.09, 1.3]], (t) => 0.05 - t * 0.022, 7); s.rope([[0, 0.5, -1.36], [0, 0.66, -1.5], [0, 0.78, -1.5]], (t) => 0.05 - t * 0.02, 7); lantern(s, 0, 0.62, 1.29, 0.82, { lit: 7 });
  s.paint("brass", C.brass, { metal: 1 }); s.place(0, 0.5, -1.42, () => s.plate(0, 0, 0, star(0.12, 0.085, 8), 0.02), { rx: -Math.PI / 2 }); for (const k of [-1, 1]) s.turn(k * 0.53, 0.42, 0.3, [[0.03, 0], [0.03, 0.05], [0.012, 0.06], [0.012, 0.12]], 6); return s;
}
export function oarShape() { const s = new Shape(); s.paint("plank", "#c79a5c").rope([[-0.32, 0, 0], [0.5, 0, 0], [1.0, 0, 0]], 0.021, 6); s.sheet((u, t) => [0.95 + u * 0.42, (t - 0.5) * 0.17 * Math.sin(Math.min(1, 0.25 + u) * 1.57), 0.012 * Math.sin(u * 3)], 4, 2); return s; }

/** Noor. When Aksa glides, she holds on to him. He says he does not mind. */
export function noorShapes() { const b = new Shape(); lantern(b, 0, -0.2, 0, 0.92, { lit: 8 }); const w = new Shape(); w.paint("smooth", "#ffe9bd", { glow: 1, rough: 0.6 }); for (let i = 0; i < 3; i++) w.sheet((u, t) => { const l = 0.4 - i * 0.085, a = 0.62 - i * 0.46, W = 0.085 * Math.sin(Math.min(1, u * 1.1 + 0.1) * Math.PI); return [0.07 + Math.cos(a) * l * u, 0.03 + Math.sin(a) * l * u + (t - 0.5) * W * 1.5, -0.02 - 0.03 * i * u + 0.03 * Math.sin(u * 3)]; }, 6, 2); return { body: b, wing: w }; }

/** The sleeping star: brass, with eight long points and eight short ones, and a warm heart. */
export function starShape(R = 0.72) {
  const s = new Shape(), ring = Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * TAU + Math.PI / 2, r = i % 2 ? R * 0.46 : i % 4 ? R * 0.8 : R; return [Math.cos(a) * r, Math.sin(a) * r]; }), gold = col("#ffcf73"), pale = col("#ffe2a2"); s.paint("brass", "#ffcf73", { metal: 0.55, rough: 0.35, glow: 5 });
  const a = V(0, 0, 0), b = V(0, 0, 0), n = V(0, 0, 0); for (const k of [1, -1]) for (let i = 0; i < 16; i++) { const p = ring[i], q = ring[(i + 1) % 16], pts = k > 0 ? [[0, 0, 0.17], [...p, 0], [...q, 0]] : [[0, 0, -0.17], [...q, 0], [...p, 0]]; a.set(...pts[1]).sub(V(...pts[0])); b.set(...pts[2]).sub(V(...pts[0])); n.copy(a).cross(b).normalize(); const id = pts.map((v, j) => s.put(...v, n.x, n.y, n.z, v[0], v[1], 1, -1, (i % 2 ? gold : pale).clone().multiplyScalar(j ? 0.8 : 1))); s.tri(...id); }
  return s;
}
export function puff(seed = 1, wide = 1) { const s = new Shape(), n = 6, b = Array.from({ length: n }, (_, i) => [(hash(i, seed) - 0.5) * 1.1 * wide, hash(i, seed + 4) * 0.18, (hash(i, seed + 8) - 0.5) * 0.7, 0.2 + hash(i, seed + 2) * 0.14]); s.paint("smooth", "#e6f1ea", { rough: 1, glow: 0 }).soft((x, y, z) => { let d = 9; for (const p of b) d = blend(d, ball(x - p[0], y - p[1], z - p[2], p[3]), 0.14); return d; }, [-1.05 * wide, -0.4, -0.75], [1.05 * wide, 0.6, 0.75], 0.085, { ao: (x, y) => mix(0.72, 1, smooth(-0.3, 0.3, y)) }); return s; }

export class Explorer {
  constructor(world, group, afloat = true) {
    this.w = world; const mat = world.mat, mesh = (g, to) => { const m = new THREE.Mesh(g, mat); m.castShadow = world.rich; m.receiveShadow = true; to.add(m); return m; };
    this.her = new THREE.Group(); this.lean = new THREE.Group(); this.her.add(this.lean); mesh(body(), this.lean); const A = arm(), L = leg(); this.arms = [-1, 1].map((k) => { const m = mesh(A, this.lean); m.position.set(k * 0.106, 0.788, 0); return m; }); this.legs = [-1, 1].map((k) => { const m = mesh(L, this.lean); m.position.set(k * 0.062, 0.345, 0); return m; });
    this.boat = new THREE.Group(); mesh(boatShape().geometry(), this.boat); const O = oarShape().geometry(); this.oars = [-1, 1].map((k) => { const g = new THREE.Group(); g.position.set(k * 0.53, 0.54, 0.3); const m = mesh(O, g); if (k < 0) m.rotation.y = Math.PI; this.boat.add(g); return g; });
    const N = noorShapes(); this.noor = new THREE.Group(); mesh(N.body.geometry(), this.noor); const wg = N.wing.geometry(); this.wings = [1, -1].map((k) => { const m = mesh(wg, this.noor); m.scale.x = k; return m; }); this.noorAt = V(1, 1.6, 26); this.noorTo = null;
    this.cloud = mesh(puff(3).geometry(), group); this.cloud.visible = false; this.cloud.castShadow = false; group.add(this.her, this.noor); if (afloat) group.add(this.boat); this.phase = 0; this.dt = 0;
  }
  /** Everything that moves by itself, from the state of the rules. */
  tick(dt, lake, t, calm) {
    const m = lake.me, b = lake.boat || { x: 0, z: 0, a: 0, v: 0, row: 0 }, rowing = lake.phase === "boat" || lake.phase === "dock", bob = Math.sin(t * 1.3) * 0.025, H = this.her;
    this.boat.position.set(b.x, 0.03 + bob + b.v * 0.012, b.z); this.boat.rotation.set(-b.v * 0.018 + Math.sin(t * 1.1) * 0.012, b.a, Math.sin(t * 0.9) * 0.02, "YXZ"); const st = Math.sin(b.row * 2.2), up = Math.cos(b.row * 2.2), go = rowing ? clamp((b.push || 0) * 1.4) : 0; this.stroke = mix(this.stroke || 0, go, 1 - Math.exp(-dt * 5)); this.oars.forEach((o, i) => { const k = i ? 1 : -1; o.rotation.set(0, k * st * 0.5 * this.stroke, k * (-0.34 + Math.max(0, up) * 0.36 * this.stroke), "YXZ"); });
    if (rowing) { H.position.set(b.x - Math.sin(b.a) * 0.22, this.boat.position.y - 0.13, b.z - Math.cos(b.a) * 0.22); H.rotation.set(this.boat.rotation.x, b.a, this.boat.rotation.z, "YXZ"); this.lean.rotation.set(0.1 - st * 0.17 * this.stroke, 0, 0); this.lean.position.y = 0; this.legs.forEach((l) => l.rotation.set(-1.38, 0, 0)); this.arms.forEach((a, i) => a.rotation.set(-0.95 + st * 0.35 * this.stroke, 0, (i ? 1 : -1) * 0.34)); }
    else {
      const v = Math.hypot(m.vx, m.vz), run = m.on ? clamp(v / 3.4) : 0, sit = lake.calm > 0.5 || (lake.phase === "awake" && !lake.ang); this.phase += dt * (4 + v * 3.1); this.sit = mix(this.sit || 0, sit ? 1 : 0, 1 - Math.exp(-dt * 5)); this.gl = mix(this.gl || 0, m.glide ? 1 : 0, 1 - Math.exp(-dt * 11)); const s = Math.sin(this.phase), S = this.sit, G = this.gl, air = m.on ? 0 : 1, fall = lake.phase === "fall";
      H.position.set(m.x, m.y - S * 0.27 + (fall ? 0.02 : 0), m.z); H.rotation.set(0, m.a, 0); this.lean.rotation.set(run * 0.13 + G * 0.2, 0, G * Math.sin(t * 2.4) * 0.07); this.lean.position.y = Math.abs(Math.cos(this.phase)) * 0.035 * run;
      this.legs.forEach((l, i) => { const k = i ? 1 : -1; l.rotation.set(mix(mix(k * s * 0.85 * run + air * (k * 0.35 - 0.1), 0.35 + k * 0.12 * Math.sin(t * 3), G), -1.45, S), 0, k * S * 0.12); }); this.arms.forEach((a, i) => { const k = i ? 1 : -1; a.rotation.set(mix(mix(-k * s * 0.75 * run - air * 0.5, -2.95, G), -0.55, S), 0, mix(k * (0.13 + air * 0.55 * (1 - G)), k * -0.1, Math.max(G, S))); });
      if (this.on && !m.on) this.squash = 0.06; if (!this.on && m.on) this.squash = -0.1; this.on = !!m.on; this.squash = (this.squash || 0) * Math.exp(-dt * 9); H.scale.set(1 - this.squash * 0.6, 1 + this.squash, 1 - this.squash * 0.6);
      this.cloud.visible = fall; if (fall) { this.cloud.position.set(m.x, m.y - 0.24, m.z); this.cloud.rotation.y = m.a; const k = smooth(0, 0.15, lake.fallT) * smooth(1.02, 0.93, lake.fallT); this.cloud.scale.setScalar(0.72 * Math.max(0.01, k)); }
    }
    // Noor flies beside her, goes ahead to show the way, and carries her when she glides
    const p = H.position, a = H.rotation.y, to = this.noorTo, side = rowing ? 1.3 : 0.74, want = m.glide && !rowing ? V(p.x, p.y + 1.46, p.z) : to ? V(to.x, to.y + 0.95 + Math.sin(t * 5) * 0.1, to.z) : V(p.x + Math.cos(a) * side - Math.sin(a) * 0.25, p.y + (rowing ? 1.62 : 1.36) + Math.sin(t * 2.1) * 0.07, p.z - Math.sin(a) * side - Math.cos(a) * 0.25); const N = this.noorAt, d = N.distanceTo(want); N.lerp(want, 1 - Math.exp(-dt * (m.glide && !rowing ? 26 : to ? 4 : 5))); this.noor.position.copy(N); this.noor.rotation.set(0, a, clamp((want.x - N.x) * -0.3, -0.3, 0.3)); const beat = m.glide && !rowing ? 24 : 9 + Math.min(12, d * 5); this.flap = (this.flap || 0) + dt * beat; this.wings.forEach((g, i) => (g.rotation.z = (i ? -1 : 1) * (Math.sin(this.flap) * 0.5 + 0.12)));
    void calm;
  }
}
export { V, C, lantern, instanced };
