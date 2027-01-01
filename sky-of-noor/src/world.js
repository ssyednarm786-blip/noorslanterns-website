// Light, camera, waves and the lake's mirror. The things in the world are in scene.js.
import * as THREE from "three";
import { Stage, reflections, grade, sky, steamMaterial, steamGeometry, glowMaterial } from "../../game-kit/stage.js";
import { kitMaterial, instanced, shared } from "../../game-kit/surfaces.js";
import { Shape, clamp, mix, random, smooth } from "../../game-kit/shapes.js";
import { Mirror, lakeUniforms, makeNightSky, night } from "./water.js";
import { Ripples } from "./ripples.js";
import { Scene } from "./scene.js";

/** Three hours of one night: the last gold of the evening, deep night, and the moment the star wakes. */
export const HOURS = {
  dusk: { key: "#ffd79c", power: 2.25, fill: "#7fb4bd", under: "#4f5a4c", soft: 0.78, top: "#07263a", mid: "#13495a", low: "#5d9a98", glow: "#f0a850", bright: 0.8, env: 0.5, light: 1.08, fog: "#6c9d99" },
  night: { key: "#ffe3b4", power: 1.65, fill: "#5f9fb0", under: "#35463f", soft: 0.72, top: "#041422", mid: "#0b3445", low: "#2f6f79", glow: "#c98a40", bright: 1.1, env: 0.46, light: 1.18, fog: "#3f7880" },
  awake: { key: "#ffdc9c", power: 2.3, fill: "#7dbcc2", under: "#5b5a42", soft: 0.85, top: "#062036", mid: "#12485a", low: "#5fa39d", glow: "#ffc066", bright: 1.7, env: 0.56, light: 1.18, fog: "#73a59c" },
};
const V = (x, y, z) => new THREE.Vector3(x, y, z), MOST = 90, FREE = 14;

export class World {
  constructor(canvas, quality) {
    this.stage = new Stage(canvas, quality); this.q = this.stage.q; const { scene, after, r, cam } = this.stage; this.rich = this.q.name !== "low"; Shape.detail = this.rich ? 1 : 0.55; shared.uHot.value = this.q.post ? 1 : 0.42; cam.layers.enable(2); cam.near = 0.5;
    this.mat = kitMaterial({}, { detail: this.q.name === "high" });
    // Walls and columns that come too close to the camera fade away in a fine pattern, so they never hide the player.
    this.near = { value: 0 }; this.thin = kitMaterial({}, { detail: this.q.name === "high" }); const made = this.thin.onBeforeCompile; this.thin.onBeforeCompile = (s) => { made(s); s.uniforms.uNear = this.near; s.fragmentShader = s.fragmentShader.replace("void main() {", "uniform float uNear;\nvoid main() {\n{ float k=smoothstep(uNear*.68,uNear,length(vViewPosition)); if(uNear>0.&&k<fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))))) discard; }"); }; this.thin.customProgramCacheKey = () => "kit-thin"; this.dome = makeNightSky(); scene.add(this.dome); scene.fog = new THREE.Fog("#6c9d99", 30, 175);
    this.shine = Object.fromEntries(Object.entries(HOURS).map(([k, h]) => [k, reflections(r, { top: new THREE.Color(h.mid).lerp(new THREE.Color("#9fb7a8"), 0.35), middle: h.low, low: h.under, sun: h.key, power: h.power * 1.3 })]));
    const many = (g, m, n, order) => { const k = new THREE.InstancedMesh(g, m, n); k.count = 0; k.frustumCulled = false; k.renderOrder = order; after.add(k); return k; };
    this.steam = many(steamGeometry(this.q), steamMaterial(this.q), 12, 4); const quad = new THREE.PlaneGeometry(1, 1); quad.setAttribute("iLit", new THREE.InstancedBufferAttribute(new Float32Array(MOST).fill(1), 1)); quad.setAttribute("iTint", new THREE.InstancedBufferAttribute(new Float32Array(MOST * 3).fill(1), 3)); this.glow = many(quad, glowMaterial(this.q), MOST, 5);
    const chip = new Shape(); chip.paint("smooth", "#ffffff", { glow: 1 }); { const p = [[-0.026, 0, 0], [0, 0, -0.02], [0.03, 0, 0], [0, 0, 0.02]].map((v) => chip.put(...v, 0, 1, 0, v[0], v[2])); chip.tri(p[0], p[2], p[1]); chip.tri(p[0], p[3], p[2]); } this.bitsMesh = instanced(chip.geometry(), kitMaterial({ simple: true, side: THREE.DoubleSide }, { bump: false, detail: false }), 150); this.bitsMesh.setColorAt(0, new THREE.Color("#fff")); scene.add(this.bitsMesh); this.bits = []; this.rnd = random(9);
    this.dir = V(-0.52, 0.72, 0.46).normalize(); this.waves = new Ripples(this.rich ? 128 : 96, this.rich ? 0.26 : 0.34); lakeUniforms.uWave.value = this.waves.map; this.mirror = new Mirror(this.stage); lakeUniforms.uMirror.value = this.mirror.target.texture; lakeUniforms.uMirrorM.value = this.mirror.matrix;
    this.time = 0; this.pos = V(0, 5, 40); this.eye = V(0, 0, 0); this.ray = new THREE.Raycaster(); this.wake = -1; this.places = {}; this.use("lake", (w) => new Scene(w)); const c = this.stage.key.shadow.camera, k = 11; c.left = -k; c.right = k; c.top = k; c.bottom = -k; c.updateProjectionMatrix(); this.setHour(0);
  }
  /** Shows one place, and builds it the first time. */
  use(id, make) { if (this.scene === this.places[id] && this.scene) return this.scene; if (this.scene) this.scene.group.visible = this.scene.after.visible = false; const S = (this.scene = this.places[id] ||= make(this)); S.group.visible = S.after.visible = true; this.stage.scene.fog.near = S.fog[0]; this.stage.scene.fog.far = S.fog[1]; this.yaw = 0; this.keyAt = null; this.bits = []; this.lights(true); if (this.hour !== undefined) { const h = this.hour; this.hour = undefined; this.setHour(h); } return S; }
  /** 0 is dusk, 1 is night, 2 is the moment the star wakes. */
  setHour(h) {
    if (this.hour !== undefined && Math.abs(h - this.hour) < 0.003) return; this.hour = h; const names = ["dusk", "night", "awake"], i = Math.min(1, Math.floor(h)), t = h - i, a = HOURS[names[i]], b = HOURS[names[i + 1]], c = (n) => new THREE.Color(a[n]).lerp(new THREE.Color(b[n]), t), f = (n) => mix(a[n], b[n], t), s = this.stage;
    s.key.color.copy(c("key")); s.key.intensity = f("power"); s.fill.color.copy(c("fill")); s.fill.groundColor.copy(c("under")); s.fill.intensity = f("soft") * 1.15; s.scene.environment = this.shine[names[t < 0.5 ? i : i + 1]]; s.scene.environmentIntensity = f("env"); s.scene.fog.color.copy(c("fog")); grade.kExposure.value = f("light");
    for (const n of ["top", "mid", "low", "glow"]) night[n].value.copy(c(n)); night.bright.value = f("bright"); this.scene.lakeMesh.material.uniforms.uFog.value.copy(c("fog")).multiplyScalar(0.8); sky.uSky.value.copy(c("fill")).multiplyScalar(f("soft")); sky.uKey.value.copy(c("key")).multiplyScalar(f("power") * 0.6); sky.uKeyDir.value.set(0.42, 0.46, -0.79).normalize(); s.bloom = 1;
  }
  /** After more lamps were lit: how much light falls where. */
  lights(now) {
    const S = this.scene, list = S.lamps; if (!now && list.length === this.count) return; this.count = list.length; shared.uLamp.value = S.field.map; shared.uOil.value = S.field.oilMap; shared.uLampBox.value.set(S.field.x, S.field.z, S.field.w, S.field.d); S.field.light(S.high ? list.filter((l) => l.y < 4) : list); const g = this.glow, q = new THREE.Quaternion(), m = new THREE.Matrix4(); this.lamps = list; list.slice(0, MOST - FREE).forEach((l, i) => { const o = i + FREE; g.setMatrixAt(o, m.compose(V(l.x, l.y, l.z), q, V(1, 1, 1).multiplyScalar(l.size * Math.sqrt(l.power) * 1.25))); g.geometry.attributes.iTint.setXYZ(o, 1, 0.62, 0.26); g.geometry.attributes.iLit.setX(o, 1); }); g.count = FREE + Math.min(MOST - FREE, list.length);
  }
  burst(x, y, z, colors, n, { up = 1.6, out = 1.1, size = 1, fall = 2.4, long = 1.5, wide = 0.2 } = {}) { const r = this.rnd; for (let i = 0; i < n && this.bits.length < 150; i++) { const a = r() * 6.283, k = out * (0.3 + r() * 0.7); this.bits.push({ x: x + (r() - 0.5) * wide * 2, y: y + (r() - 0.5) * wide, z: z + (r() - 0.5) * wide * 2, vx: Math.cos(a) * k, vy: up * (0.5 + r() * 0.8), vz: Math.sin(a) * k, t: 0, long: long * (0.6 + r() * 0.7), size: size * (0.7 + r() * 0.7), spin: r() * 6, fall, color: new THREE.Color(colors[(r() * colors.length) | 0]) }); } }
  fly(dt) { const b = this.bitsMesh, m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(); this.bits = this.bits.filter((p) => (p.t += dt) < p.long); this.bits.forEach((p, i) => { p.vy -= p.fall * dt; const drag = Math.exp(-dt * 1.4); p.vx *= drag; p.vz *= drag; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; b.setMatrixAt(i, m.compose(V(p.x, p.y, p.z), q.setFromEuler(e.set(p.spin + p.t * 3, p.spin * 2 + p.t * 2, p.t * 4)), V(1, 1, 1).multiplyScalar(p.size * 2.2 * smooth(0, 0.12, p.t) * smooth(p.long, p.long * 0.7, p.t)))); b.setColorAt(i, p.color); }); b.count = this.bits.length; if (b.count) b.instanceMatrix.needsUpdate = b.instanceColor.needsUpdate = true; }

  resize(w, h) { this.stage.size(w, h, this.ratio); this.tall = w < h; this.broad = w < h ? Math.min(1, Math.max(0, (w / h - 0.5) / 0.3)) : 0; this.mirror.size(); this.stage.cam.fov = w < h ? 60 : w / h < 1.3 ? 50 : 42; this.stage.cam.updateProjectionMatrix(); }
  look(px, py, pz, x, y, z) { const c = this.stage.cam; c.position.set(px, py, pz); c.lookAt(x, y, z); this.pos.set(px, py, pz); this.eye.set(x, y, z); this.stage.focus = Math.hypot(px - x, py - y, pz - z); }
  /** Follows the boat, or her. */
  follow(lake, dt, now) {
    if (this.scene.camera) return this.scene.camera(this, lake, dt, now);
    const b = lake.boat, m = lake.me, boat = lake.phase === "boat" || lake.phase === "dock", tall = this.tall ? 1.28 : 1, high = m.on ? m.y : mix(this.level ?? m.y, m.y, clamp((this.level ?? 0) - m.y + 0.2)); this.level = mix(this.level ?? m.y, high, now ? 1 : 1 - Math.exp(-dt * 3.2)); const glide = m.glide && !boat ? 1 : 0; this.wide = mix(this.wide || 0, glide, 1 - Math.exp(-dt * 1.6)); const w = this.wide, sit = lake.phase === "walk" && lake.calm > 0.6 ? 1 : 0; this.close = mix(this.close || 0, sit, 1 - Math.exp(-dt * 0.8)); const c = this.close;
    const to = boat ? [b.x * 0.72, 3.9 * tall, b.z + 8.8 * tall, b.x * 0.84, 0.75, b.z - 3.4] : [m.x * 0.8 + c * 1.9, this.level + mix(2.95, 3.5, w) * tall - c * 1.2, m.z + mix(6.2, 7.6, w) * tall - c * 0.9, m.x * 0.88 - c * 0.2, this.level + 0.62 + c * 0.45, m.z - mix(2.6, 3.6, w) + c * 0.6], k = now ? 1 : 1 - Math.exp(-dt * 4.2), a = this.pos, e = this.eye; this.look(mix(a.x, to[0], k), mix(a.y, to[1], k), mix(a.z, to[2], k), mix(e.x, to[3], k), mix(e.y, to[4], k), mix(e.z, to[5], k));
  }
  /** The place in the world under a point on the screen (0 to 1): the top of something solid, or the water. */
  pick(u, v, lake) { this.ray.setFromCamera(new THREE.Vector2(u * 2 - 1, 1 - v * 2), this.stage.cam); const { origin: o, direction: d } = this.ray.ray; if (this.scene.pick) return this.scene.pick(o, d, lake); let best = null; const at = (y) => { const t = (y - o.y) / d.y; return t > 0 ? [o.x + d.x * t, o.z + d.z * t, t] : null; }; for (const s of lake.solids) { if (s.post || (s.stone !== undefined && !s.found && lake.still < 0.3)) continue; const p = at(s.top); if (p && (!best || p[2] < best.t) && lake.constructor.in(s, p[0], p[1], s.stone !== undefined ? 0.45 : 0)) best = { x: s.stone !== undefined ? s.x : p[0], z: s.stone !== undefined ? s.z : p[1], y: s.top, t: p[2], solid: s }; } if (best) return best; const p = at(0); return p && { x: p[0], z: p[1], y: 0, t: p[2] }; }
  screen(x, y, z) { const p = V(x, y, z).project(this.stage.cam); return [(p.x + 1) / 2, (1 - p.y) / 2, p.z]; }

  frame(dt, lake) {
    this.time += dt; shared.uTime.value = this.time; const s = this.stage, S = this.scene, c = this.eye; S.tick(dt, lake, this.time, this.calm); shared.uGlow.value = S.glow; shared.uSteps.value.set(...(S.deck || [0, 1, 0, 0])); this.lights();
    this.near.value = this.fade ? s.focus * 0.8 : 0; const g = this.glow, q = new THREE.Quaternion(), m = new THREE.Matrix4(); for (let i = 0; i < FREE; i++) { const d = S.dots[i]; g.setMatrixAt(i, m.compose(d ? V(d[0], d[1], d[2]) : V(0, -9, 0), q, V(1, 1, 1).multiplyScalar(d ? d[3] : 0.01))); g.geometry.attributes.iTint.setXYZ(i, 1, 0.7, 0.34); g.geometry.attributes.iLit.setX(i, d ? d[4] : 0); } g.instanceMatrix.needsUpdate = g.geometry.attributes.iTint.needsUpdate = g.geometry.attributes.iLit.needsUpdate = true;
    this.dome.position.copy(s.cam.position); const at = V(Math.round(c.x), S.high ? Math.round(c.y) : 0, Math.round(c.z)), sun = this.dir.clone(); if (S.high) sun.applyAxisAngle(V(0, 1, 0), this.yaw || 0); /* around the tower the big lamp turns with the camera, as in a photographer's studio */ s.key.target.position.copy(at); s.key.target.updateMatrixWorld(); s.key.position.copy(at).addScaledVector(sun, 40); if (this.rich || S.high || !this.keyAt || this.keyAt.distanceTo(at) > 2) { this.keyAt = at; s.r.shadowMap.needsUpdate = true; }
    s.lend([...S.moving, ...this.lamps.filter((l) => !l.soft && (!S.high || Math.abs(l.y - c.y) < 4.5))], c, 4.2); shared.uLit.value = 1;
    const near = S.mist.map((a) => [a, (a[0] - s.cam.position.x) ** 2 + (a[2] - s.cam.position.z + 8) ** 2]).sort((a, b) => a[1] - b[1]).slice(0, this.q.steam); near.sort((a, b) => a[0][2] - b[0][2]).forEach(([a], i) => this.steam.setMatrixAt(i, m.compose(V(a[0], a[1] + a[4] / 2, a[2]), q, V(a[3], a[4], a[3])))); this.steam.count = near.length; this.steam.instanceMatrix.needsUpdate = true;
    if (this.wake >= 0) this.wake += dt; lakeUniforms.uWakeUp.value.set(0, -49.9, this.wake, this.wake >= 0 ? smooth(7.5, 2.5, this.wake) : 0); this.waves.update(dt); lakeUniforms.uWaveBox.value.set(...this.waves.box); this.fly(dt); if (S.mirrored) this.mirror.draw([this.bitsMesh]); else this.mirror.stats = { calls: 0, triangles: 0 }; s.draw();
  }
}
export { V, clamp };
