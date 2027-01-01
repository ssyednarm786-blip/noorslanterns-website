// Light, sky, camera, lamps, mist and petals. The garden (garden.js) and the digging bed (bed.js) are two places in it,
// and only one of them is shown at a time.
import * as THREE from "three";
import { Stage, reflections, grade, sky, steamMaterial, steamGeometry, glowMaterial } from "../../game-kit/stage.js";
import { kitMaterial, instanced, shared } from "../../game-kit/surfaces.js";
import { Shape, clamp, mix, smooth, random } from "../../game-kit/shapes.js";
import { KINDS } from "../../game-kit/scatter.js";
import { makeSky } from "../../game-kit/sky.js";

/** The four times of day, one for each terrace: morning, golden afternoon, sunset and night. */
export const SKIES = {
  morning: { key: "#ffe2b4", power: 3.3, dir: [-0.62, 0.66, 0.42], fill: "#c4dcd8", under: "#7d7d58", soft: 0.72, top: "#4a93a6", low: "#f0e3bf", sun: "#ffe6b4", env: 0.52, light: 1.06, lit: 0.1, glow: 0.1, fog: "#d9dcc0", from: 60, to: 190, at: [-1, 0.42, -0.42], night: 0 },
  gold: { key: "#ffcc85", power: 3.7, dir: [-0.7, 0.5, 0.44], fill: "#bcd0c8", under: "#8a7048", soft: 0.58, top: "#3f8593", low: "#f2d49c", sun: "#ffcf86", env: 0.48, light: 1.06, lit: 0.25, glow: 0.2, fog: "#dcc794", from: 55, to: 185, at: [-0.95, 0.2, -0.6], night: 0 },
  sunset: { key: "#ff9f52", power: 2.7, dir: [-0.8, 0.36, 0.42], fill: "#94b4b4", under: "#75603f", soft: 0.8, top: "#24606f", low: "#f0ae66", sun: "#ffb566", env: 0.5, light: 1.24, lit: 0.62, glow: 0.6, fog: "#c99a6a", from: 48, to: 175, at: [-0.8, 0.05, -0.75], night: 0.12 },
  night: { key: "#9ac0dc", power: 1.25, dir: [-0.5, 0.7, 0.48], fill: "#5f98a8", under: "#3a4a42", soft: 0.86, top: "#0a2431", low: "#1f4f5c", sun: "#7fa8b8", env: 0.55, light: 1.42, lit: 1, glow: 1, fog: "#1b414b", from: 42, to: 165, at: [-0.8, -0.05, -0.75], night: 1 },
};
export const TIMES = ["morning", "gold", "sunset", "night"];
const V = (x, y, z) => new THREE.Vector3(x, y, z), UP = V(0, 1, 0);

export class World {
  constructor(canvas, quality) {
    this.stage = new Stage(canvas, quality); this.q = this.stage.q; const { scene, after, r } = this.stage;
    this.rich = this.q.name !== "low"; Shape.detail = this.rich ? 1 : 0.55; shared.uHot.value = this.q.post ? 1 : 0.42;
    this.mat = kitMaterial({}, { detail: this.q.name === "high" }); this.sky = makeSky(); this.sky.userData.tN.value = shared.uNoise.value; scene.add(this.sky); scene.fog = new THREE.Fog("#d9dcc0", 60, 190);
    this.shine = Object.fromEntries(Object.entries(SKIES).map(([k, h]) => [k, reflections(r, { top: new THREE.Color(h.top).lerp(new THREE.Color("#d8c8a4"), 0.45), middle: h.low, low: h.under, sun: h.key, power: h.power * 1.1 })]));
    const many = (g, m, n, order) => { const k = new THREE.InstancedMesh(g, m, n); k.count = 0; k.frustumCulled = false; k.renderOrder = order; after.add(k); return k; };
    this.steam = many(steamGeometry(this.q), steamMaterial(this.q), 24, 3);
    const quad = new THREE.PlaneGeometry(1, 1); quad.setAttribute("iLit", new THREE.InstancedBufferAttribute(new Float32Array(260).fill(1), 1)); quad.setAttribute("iTint", new THREE.InstancedBufferAttribute(new Float32Array(780), 3)); this.glow = many(quad, glowMaterial(this.q), 260, 4);
    // petals, crumbs of soil and drops: small things that fly for a moment
    this.bitsMesh = instanced(KINDS.petal(), kitMaterial({ simple: true, side: THREE.DoubleSide }, { bump: false, detail: false }), 150); this.bitsMesh.setColorAt(0, new THREE.Color("#fff")); scene.add(this.bitsMesh); this.bits = []; this.rnd = random(9);
    this.view = { x: 0, y: 0, z: 0, a: 0, p: 0.8, d: 20 }; this.want = { ...this.view }; this.ray = new THREE.Raycaster(); this.time = 0; this.place = null; this.lamps = []; this.mist = []; this.setSky("morning", "morning", 0);
  }

  /** Any two times of day, mixed. */
  setSky(from, to, t) {
    const s = this.stage, a = SKIES[from], b = SKIES[to], c = (n) => new THREE.Color(a[n]).lerp(new THREE.Color(b[n]), t), f = (n) => mix(a[n], b[n], t), h = f("glow"); this.now = [from, to, t];
    s.key.color.copy(c("key")); s.key.intensity = f("power"); this.dir = V(...a.dir).lerp(V(...b.dir), t).normalize(); s.fill.color.copy(c("fill")); s.fill.groundColor.copy(c("under")); s.fill.intensity = f("soft") * 1.15;
    s.scene.environment = this.shine[t < 0.5 ? from : to]; s.scene.environmentIntensity = f("env") * (from === to ? 1 : 0.72 + 0.56 * Math.abs(t - 0.5));
    const u = this.sky.userData; u.top.value.copy(c("top")); u.low.value.copy(c("low")); u.sun.value.copy(c("sun")); u.dir.value.set(...a.at).lerp(V(...b.at), t); u.night.value = f("night"); this.dark = f("night");
    s.scene.fog.color.copy(c("fog")); s.scene.fog.near = f("from"); s.scene.fog.far = f("to"); grade.kExposure.value = f("light") * 0.94 * (this.q.post ? 1 : 1 - 0.1 * h);
    shared.uLit.value = f("lit"); shared.uGlow.value = h; sky.uSky.value.copy(c("fill")).multiplyScalar(f("soft") * 1.1); sky.uKey.value.copy(c("key")).multiplyScalar(f("power") * 0.7); sky.uKeyDir.value.copy(this.dir); s.bloom = mix(0.6, 1.05, h); this.shade();
  }
  /** Between the four times of day: 0 is morning, 3 is night. */
  setHour(h) { h = clamp(h, 0, 3); if (this.hour !== undefined && Math.abs(h - this.hour) < 0.004) return; const i = Math.min(2, Math.floor(h)); this.setSky(TIMES[i], TIMES[i + 1], h - i); this.hour = h; }
  shade() { this.stage.r.shadowMap.needsUpdate = true; }

  /** Shows the garden or the bed. A place has: group, after, field, lamps, mist, steps and reach (how far shadows go). */
  show(place) {
    if (this.place) { this.place.group.visible = false; this.place.after.visible = false; } this.place = place; place.group.visible = place.after.visible = true; this.bits = []; this.keyAt = null;
    shared.uLamp.value = place.field.map; shared.uOil.value = place.field.oilMap; shared.uLampBox.value.set(place.field.x, place.field.z, place.field.w, place.field.d); shared.uSteps.value.set(...(place.steps || [0, 1, 0, 0]));
    const c = this.stage.key.shadow.camera, k = place.reach; c.left = -k; c.right = k; c.top = k * 0.9; c.bottom = -k * 0.9; c.updateProjectionMatrix(); this.light(); this.shade();
  }
  /** Lamps, their glow and the mist, after something changed. */
  light() {
    const p = this.place, m = new THREE.Matrix4(), q = new THREE.Quaternion(), g = this.glow; this.lamps = p.lamps; this.mist = p.mist; p.field.light(p.lamps); p.field.shine(p.wet || []);
    p.lamps.slice(0, 260).forEach((l, i) => { g.setMatrixAt(i, m.compose(V(l.x, l.y, l.z), q, V(1, 1, 1).multiplyScalar((l.size || 1.25) * Math.sqrt(l.power)))); g.geometry.attributes.iTint.setXYZ(i, 1, 0.62, 0.26); g.geometry.attributes.iLit.setX(i, l.glow ?? 1); }); g.count = Math.min(260, p.lamps.length); g.instanceMatrix.needsUpdate = true; g.geometry.attributes.iTint.needsUpdate = g.geometry.attributes.iLit.needsUpdate = true;
  }

  /** Throws some petals, crumbs or drops into the air. */
  burst(x, y, z, colors, n, { up = 1.6, out = 1.1, size = 1, fall = 2.4, long = 1.5, wide = 0.2 } = {}) { const r = this.rnd; for (let i = 0; i < n && this.bits.length < 150; i++) { const a = r() * 6.283, k = out * (0.3 + r() * 0.7); this.bits.push({ x: x + (r() - 0.5) * wide * 2, y: y + (r() - 0.5) * wide, z: z + (r() - 0.5) * wide * 2, vx: Math.cos(a) * k, vy: up * (0.5 + r() * 0.8), vz: Math.sin(a) * k, t: 0, long: long * (0.6 + r() * 0.7), size: size * (0.7 + r() * 0.7), spin: r() * 6, fall, low: y - 3, color: new THREE.Color(colors[(r() * colors.length) | 0]) }); } }
  fly(dt) {
    const b = this.bitsMesh, m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(); this.bits = this.bits.filter((p) => (p.t += dt) < p.long); this.bits.forEach((p, i) => { p.vy -= p.fall * dt; const drag = Math.exp(-dt * 1.4); p.vx *= drag; p.vz *= drag; p.vy = Math.max(p.vy, -p.fall * 0.6); p.x += p.vx * dt + Math.sin(p.t * 5 + p.spin) * 0.2 * dt; p.y = Math.max(p.low, p.y + p.vy * dt); p.z += p.vz * dt; b.setMatrixAt(i, m.compose(V(p.x, p.y, p.z), q.setFromEuler(e.set(p.spin + p.t * 3, p.spin * 2 + p.t * 2, p.t * 4)), V(1, 1, 1).multiplyScalar(p.size * 2.2 * smooth(0, 0.12, p.t) * smooth(p.long, p.long * 0.7, p.t)))); b.setColorAt(i, p.color); });
    b.count = this.bits.length; if (b.count) { b.instanceMatrix.needsUpdate = true; b.instanceColor.needsUpdate = true; }
  }

  lift(px) { this.up = px; const { cam, w, h } = this.stage; if (px) cam.setViewOffset(w, h, 0, px, w, h); else cam.clearViewOffset(); }
  resize(w, h) { this.stage.size(w, h, this.ratio); this.tall = w < h; this.stage.cam.fov = w < h ? 46 : w / h < 1.3 ? 36 : 30; this.lift(this.up || 0); this.stage.cam.updateProjectionMatrix(); }
  /** How far away the camera has to be to see this much, in steps to the left and right and up and down. */
  far(wide, high) { const t = Math.tan((this.stage.cam.fov * Math.PI) / 360), k = this.stage.w / this.stage.h; return Math.max(wide / (t * k), high / t); }
  aim(u, v) { this.ray.setFromCamera(new THREE.Vector2(u * 2 - 1, 1 - v * 2), this.stage.cam); return this.ray.ray; }
  /** From a point on the screen (0 to 1) to the ground. height(x, z) says how high the ground is there. */
  pick(u, v, height) { const r = this.aim(u, v); let y = height(0, 0), x = 0, z = 0; for (let i = 0; i < 6; i++) { const t = (y - r.origin.y) / r.direction.y; if (!(t > 0)) return null; x = r.origin.x + r.direction.x * t; z = r.origin.z + r.direction.z * t; y = mix(y, height(x, z), 0.8); } return [x, z]; }
  screen(x, y, z) { const p = V(x, y, z).project(this.stage.cam); return [(p.x + 1) / 2, (1 - p.y) / 2, p.z]; }
  look(px, py, pz, x, y, z) { const c = this.stage.cam; c.position.set(px, py, pz); c.lookAt(x, y, z); this.center = V(x, y, z); this.stage.focus = Math.hypot(px - x, py - y, pz - z); }

  frame(dt) {
    this.time += dt; shared.uTime.value = this.time; this.sky.userData.t.value = this.time; const s = this.stage, v = this.view, w = this.want;
    if (this.path) this.path(dt); else { const k = 1 - Math.exp(-dt * (this.speed || 5)); for (const n in v) v[n] += ((w[n] ?? v[n]) - v[n]) * k; const c = Math.cos(v.p), r = Math.sin(v.p) * v.d; this.look(v.x + Math.sin(v.a) * r, v.y + c * v.d, v.z + Math.cos(v.a) * r, v.x, v.y, v.z); }
    this.sky.position.copy(s.cam.position); const c = this.center, at = this.place.sun ? V(...this.place.sun(c)) : V(0, 0, 0); if (!this.keyAt || this.keyAt.distanceTo(at) > 0.1 || this.keyDir.distanceTo(this.dir) > 0.002) { this.keyAt = at; this.keyDir = this.dir; s.key.target.position.copy(at); s.key.target.updateMatrixWorld(); this.shade(); } s.key.position.copy(at).addScaledVector(this.dir, 42);
    s.lend(this.lamps.filter((l) => !l.soft), c, shared.uLit.value * 4.4);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), near = this.mist.map((a) => [a, (a[0] - c.x) ** 2 + (a[2] - c.z) ** 2]).sort((a, b) => a[1] - b[1]).slice(0, this.q.steam); near.sort((a, b) => a[0][2] - b[0][2]).forEach(([a], i) => this.steam.setMatrixAt(i, m.compose(V(a[0], a[1] + a[4] / 2, a[2]), q, V(a[3], a[4], a[3])))); this.steam.count = near.length; this.steam.instanceMatrix.needsUpdate = true;
    this.fly(dt); s.draw();
  }
}
export { V, UP, clamp };
