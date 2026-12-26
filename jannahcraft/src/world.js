import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

const GEO = new RoundedBoxGeometry(1, 1, 1, 1, 0.07);
const PLAIN = new THREE.BoxGeometry(1, 1, 1);
const mats = new Map();
const mat = (c, em) => {
  const k = c + (em ? "e" + em : "");
  if (!mats.has(k)) mats.set(k, em ? new THREE.MeshBasicMaterial({ color: c, fog: false }) : new THREE.MeshLambertMaterial({ color: c }));
  return mats.get(k);
};
export const block = (x, y, z, sx, sy, sz, c, em) => {
  const m = new THREE.Mesh(sx < 0.12 || sy < 0.12 || sz < 0.12 ? PLAIN : GEO, mat(c, em));
  m.position.set(x, y, z); m.scale.set(sx, sy, sz); m.castShadow = !em; m.receiveShadow = !em;
  return m;
};
const rnd = (a, b = 0) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
const softTex = (() => {
  const c = document.createElement("canvas"); c.width = c.height = 128;
  const g = c.getContext("2d"), r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.35, "rgba(255,255,255,.45)"); r.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = r; g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
})();
const glow = (size, color, o = 0.8) => {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: softTex, color, transparent: true, opacity: o, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
  s.scale.setScalar(size); return s;
};

// ---- people. House rule: nobody has a face. ----
export function person(o = {}) {
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body);
  const { robe = "#6b4a8a", trim = "#e0b45c", hat = "kufi", hatC = "#f2e6cc", skin = "#b98255", belt, size = 1, staff, cloak } = o;
  body.add(block(0, 0.42, 0, 0.52, 0.72, 0.38, robe), block(0, 0.1, 0, 0.6, 0.18, 0.46, robe), block(0, 0.21, 0.005, 0.61, 0.05, 0.47, trim));
  if (belt) body.add(block(0, 0.5, 0, 0.55, 0.09, 0.41, belt));
  if (cloak) body.add(block(0, 0.45, -0.21, 0.58, 0.78, 0.1, cloak));
  const L = new THREE.Group(), R = new THREE.Group();
  L.position.set(-0.33, 0.7, 0); R.position.set(0.33, 0.7, 0);
  for (const a of [L, R]) a.add(block(0, -0.2, 0, 0.16, 0.44, 0.2, robe), block(0, -0.45, 0, 0.14, 0.13, 0.15, skin));
  body.add(L, R);
  const head = new THREE.Group(); head.position.y = 0.98; body.add(head);
  head.add(block(0, 0, 0, 0.42, 0.4, 0.38, skin));
  if (hat === "kufi") head.add(block(0, 0.2, 0, 0.45, 0.16, 0.41, hatC), block(0, 0.14, 0, 0.47, 0.05, 0.43, trim));
  if (hat === "turban") head.add(block(0, 0.2, 0, 0.52, 0.16, 0.48, hatC), block(0, 0.32, 0, 0.4, 0.12, 0.36, hatC));
  if (hat === "hijab") head.add(block(0, 0.13, -0.03, 0.5, 0.26, 0.45, hatC), block(0, -0.04, -0.14, 0.52, 0.5, 0.2, hatC), block(-0.23, -0.06, 0.02, 0.08, 0.42, 0.36, hatC), block(0.23, -0.06, 0.02, 0.08, 0.42, 0.36, hatC), block(0, -0.24, 0.05, 0.52, 0.14, 0.42, hatC));
  if (hat === "hood") head.add(block(0, 0.14, -0.04, 0.52, 0.24, 0.48, hatC), block(0, -0.02, -0.18, 0.52, 0.46, 0.14, hatC), block(-0.24, 0, -0.02, 0.07, 0.36, 0.42, hatC), block(0.24, 0, -0.02, 0.07, 0.36, 0.42, hatC));
  if (o.beard) head.add(block(0, -0.2, 0.1, 0.36, 0.2, 0.22, o.beard));
  if (staff) R.add(block(0.02, -0.25, 0.14, 0.06, 1.2, 0.06, "#7a5230"));
  g.scale.setScalar(size);
  g.userData = { L, R, head, body, t: Math.random() * 9, walk: 0, sad: !!o.sad };
  return g;
}
export function moveLimbs(g, dt, speed) {
  const u = g.userData; u.t += dt * (speed ? 9 : 1.6); u.walk += ((speed ? 1 : 0) - u.walk) * Math.min(1, dt * 10);
  const s = Math.sin(u.t);
  u.L.rotation.x = s * 0.7 * u.walk + (u.lift ? -1.3 : 0); u.R.rotation.x = -s * 0.7 * u.walk + (u.hold ? -0.9 : u.lift ? -1.3 : 0);
  u.body.position.y = Math.abs(Math.cos(u.t)) * 0.06 * u.walk; u.body.rotation.z = s * 0.03 * u.walk;
  u.head.rotation.x += ((u.sad ? 0.35 : 0) - u.head.rotation.x) * Math.min(1, dt * 3);
  if (!speed) u.body.scale.y = 1 + s * 0.008;
}
export function lanternMesh(k = 1, lit = true) {
  const g = new THREE.Group(), b = "#b98a3e";
  g.add(block(0, 0, 0, 0.26, 0.05, 0.26, b), block(0, 0.34, 0, 0.26, 0.05, 0.26, b), block(0, 0.41, 0, 0.14, 0.09, 0.14, b));
  for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) g.add(block(x * 0.11, 0.17, z * 0.11, 0.03, 0.32, 0.03, b));
  const core = block(0, 0.17, 0, 0.18, 0.26, 0.18, "#ffe3a0", 1), off = block(0, 0.17, 0, 0.18, 0.26, 0.18, "#394a5a"), h = glow(1.5, "#ffc864", 0.7);
  h.position.y = 0.18; g.add(core, off, h); g.scale.setScalar(k);
  g.userData.set = (v) => { core.visible = h.visible = v; off.visible = !v; }; g.userData.set(lit);
  return g;
}
export function noorMesh() {
  const g = lanternMesh(0.9), wing = (s) => { const w = new THREE.Group(); w.position.set(s * 0.14, 0.24, 0); w.add(block(s * 0.16, 0.05, 0, 0.3, 0.05, 0.2, "#fff2cf", 1), block(s * 0.3, 0.09, 0, 0.18, 0.04, 0.13, "#ffe3a0", 1)); g.add(w); return w; };
  g.userData.wings = [wing(-1), wing(1)]; return g;
}

export class World {
  constructor(canvas) {
    this.r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
    this.r.shadowMap.enabled = true; this.r.shadowMap.type = THREE.PCFSoftShadowMap;
    this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(34, 1, 0.5, 90);
    this.hemi = new THREE.HemisphereLight("#8fa8d8", "#2a2438", 0.7);
    this.moon = new THREE.DirectionalLight("#a9c0ff", 0.8); this.moon.castShadow = true;
    this.moon.shadow.mapSize.set(1024, 1024); const c = this.moon.shadow.camera; c.left = c.bottom = -13; c.right = c.top = 13; c.far = 50; this.moon.shadow.bias = -0.002; this.moon.shadow.normalBias = 0.03;
    this.scene.add(this.hemi, this.moon, this.moon.target);
    this.pool = Array.from({ length: 5 }, () => { const l = new THREE.PointLight("#ffbf66", 0, 7, 1.4); this.scene.add(l); return l; });
    this.lamp = new THREE.PointLight("#ffb765", 20, 12, 1.15); this.scene.add(this.lamp);
    this.halo = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.MeshBasicMaterial({ map: softTex, color: "#ffb84d", transparent: true, opacity: 0.32, depthWrite: false, blending: THREE.AdditiveBlending }));
    this.halo.rotation.x = -Math.PI / 2; this.halo.position.y = 0.09; this.scene.add(this.halo);
    this.ray = new THREE.Raycaster(); this.focus = new THREE.Vector3(); this.zoom = 1; this.t = 0; this.radius = 5; this.radiusNow = 5; this.sparks = [];
    this.root = new THREE.Group(); this.scene.add(this.root);
    this.hero = null; this.follow = null; this.shift = 0; this.clear();
  }
  resize(w, h) {
    this.w = w; this.h = h; this.r.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); this.r.setSize(w, h, false);
    this.cam.aspect = w / h; this.dist = w / h < 0.8 ? 21 : w / h < 1.2 ? 18.5 : 16.5; this.cam.updateProjectionMatrix();
  }
  clear() {
    this.scene.remove(this.root);
    this.root.traverse((o) => { if (o.isInstancedMesh) o.dispose(); }); this.root = new THREE.Group(); this.scene.add(this.root);
    this.lights = []; this.mist = {}; this.anim = []; this.sparks = []; this.ents = []; this.water = null;
  }
  build(map, th) {
    this.clear(); this.th = th; this.H = map.length; this.W = Math.max(...map.map((r) => r.length));
    this.map = map.map((r) => r.padEnd(this.W, " ").split("")); this.pass = []; this.top = [];
    this.scene.fog = new THREE.Fog(th.fog, this.dist + 5, this.dist + 26);
    this.hemi.color.set(th.amb[0]); this.hemi.groundColor.set(th.amb[1]); this.hemi.intensity = th.amb[2];
    this.moon.color.set(th.moon[0]); this.moon.intensity = th.moon[1];
    const B = [], E = [], W = [], add = (...a) => B.push(a), c = (hex, x, z, k = 0.06) => { const q = new THREE.Color(hex), v = 1 + (rnd(x, z) - 0.5) * 2 * k; return q.multiplyScalar(v); };
    const at = (x, z) => (this.map[z] || [])[x] ?? " ";
    for (let z = 0; z < this.H; z++) { this.pass.push([]);
      for (let x = 0; x < this.W; x++) {
        const t = at(x, z), n = rnd(x + 3, z + 9); let ok = true;
        if (t === " ") { this.pass[z].push(false); continue; }
        if (t === "~") { W.push([x, z]); add(x, -1.1, z, 1, 0.8, 1, c(th.deep || "#24506a", x, z)); this.pass[z].push(false); continue; }
        const g = t === "," ? th.path : t === "=" ? "#8a5f38" : (x + z) % 2 ? th.ground[0] : th.ground[1];
        const y = t === "=" ? 0 : n * 0.05 - 0.05;
        if (t === "=") { add(x, -0.06, z, 0.94, 0.12, 1, c(g, x, z, 0.12)); }
        else {
          add(x, y - 0.5, z, 1, 1, 1, c(g, x, z));
          const edge = at(x, z + 1) === " " || at(x + 1, z) === " " || at(x - 1, z) === " ";
          if (edge) { add(x, -1.5, z, 0.98, 1, 0.98, c(th.under, x, z, 0.12)); if (n > 0.35) add(x, -2.4, z, 0.8, 1, 0.8, c(th.under, z, x, 0.16)); }
        }
        if (t === "T") { ok = false; const h = 0.7 + n * 0.5; add(x, h / 2, z, 0.28, h, 0.28, c(th.trunk, x, z)); add(x, h + 0.35, z, 1.05, 0.75, 1.05, c(th.leaf, x, z, 0.14)); add(x + 0.08, h + 0.95, z - 0.04, 0.72, 0.6, 0.72, c(th.leaf, z, x, 0.2)); }
        if (t === "P") { ok = false; const h = 1.9 + n * 0.6; for (let i = 0; i < 4; i++) add(x + i * 0.04, h * (i + 0.5) / 4, z, 0.24 - i * 0.02, h / 4 + 0.03, 0.24 - i * 0.02, c(th.trunk, x + i, z, 0.1)); for (let i = 0; i < 6; i++) { const a = i * 1.047 + n * 3; B.push([x + 0.14 + Math.cos(a) * 0.48, h + 0.05, z + Math.sin(a) * 0.48, 0.95, 0.09, 0.28, c(th.leaf, x + i, z, 0.18), -a, -0.35]); } }
        if (t === "b") { ok = false; add(x, 0.25, z, 0.8, 0.55, 0.75, c(th.leaf, x, z, 0.2)); add(x + 0.15, 0.55, z + 0.05, 0.4, 0.3, 0.4, c(th.leaf, z, x, 0.25)); }
        if (t === "#") { ok = false; const h = 0.7 + n * 1.1; add(x, h / 2, z, 0.98, h, 0.98, c(th.rock, x, z, 0.1)); if (n > 0.5) add(x + 0.1, h + 0.2, z, 0.6, 0.5, 0.6, c(th.rock, z, x, 0.14)); }
        if (t === "f" || (t === "." && n > 0.93)) { const q = th.flower[Math.floor(n * 97) % th.flower.length]; for (let i = 0; i < 3; i++) { const fx = x + rnd(x + i, z) * 0.7 - 0.35, fz = z + rnd(z + i, x) * 0.7 - 0.35; add(fx, 0.1, fz, 0.05, 0.2, 0.05, new THREE.Color("#4f8a45")); add(fx, 0.22, fz, 0.14, 0.1, 0.14, new THREE.Color(q)); } }
        if (t === "s") for (let i = 0; i < 2; i++) add(x + rnd(x, i) * 0.6 - 0.3, 0.08, z + rnd(z, i) * 0.6 - 0.3, 0.26, 0.18, 0.22, c(th.rock, x, z + i));
        if (t === "F") { ok = false; add(x, 0.42, z, 0.14, 0.85, 0.14, c("#8a5f38", x, z)); const v = at(x, z + 1) === "F" || at(x, z - 1) === "F", a = v ? 0.07 : 1, d = v ? 1 : 0.07; add(x, 0.55, z, a, 0.1, d, c("#9a6c42", x, z)); add(x, 0.28, z, a, 0.1, d, c("#9a6c42", x, z)); }
        if (t === "H" || t === "K") { ok = false; const hi = t === "K" ? 3 : 2; add(x, hi / 2, z, 1, hi, 1, c(th.wall, x, z, 0.04)); add(x, hi + 0.07, z, 1.08, 0.16, 1.08, c(th.roof, x, z, 0.06));
          if (at(x, z + 1) !== t && at(x, z + 1) !== " ") { if (n > 0.6) { E.push([x, 0.62, z + 0.505, 0.46, 1.1, 0.03, "#f3b04c"]); add(x, 1.22, z + 0.52, 0.62, 0.1, 0.08, new THREE.Color(th.roof)); } else if (n > 0.22) { E.push([x, 1.25, z + 0.505, 0.3, 0.42, 0.03, "#ffd484"]); } } }
        if ("123456".includes(t)) { ok = false; (this.mist[t] ||= { cells: [], meshes: [], a: 1 }).cells.push([x, z]); }
        if (t === "o") ok = false;
        this.pass[z].push(ok);
      } }
    const inst = (list, m, cast) => { if (!list.length) return; const im = new THREE.InstancedMesh(GEO, m, list.length), d = new THREE.Object3D(); d.rotation.order = "YXZ";
      list.forEach((b, i) => { d.position.set(b[0], b[1], b[2]); d.rotation.set(0, b[7] || 0, b[8] || 0); d.scale.set(b[3], b[4], b[5]); d.updateMatrix(); im.setMatrixAt(i, d.matrix); im.setColorAt(i, b[6].isColor ? b[6] : new THREE.Color(b[6])); });
      im.castShadow = im.receiveShadow = cast; im.frustumCulled = false; this.root.add(im); return im; };
    inst(B, new THREE.MeshLambertMaterial({ color: "#fff" }), true); inst(E, new THREE.MeshBasicMaterial({ color: "#fff" }), false);
    if (W.length) { this.water = inst(W.map(([x, z]) => [x, -0.3, z, 1.001, 0.2, 1.001, new THREE.Color(th.water || "#3f8fb0").multiplyScalar(0.9 + rnd(x, z) * 0.2)]), new THREE.MeshLambertMaterial({ color: "#fff", transparent: true, opacity: 0.85 }), false); this.water.receiveShadow = true; }
    for (const m of Object.values(this.mist)) for (const [x, z] of m.cells) for (let i = 0; i < 3; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: softTex, color: th.mist || "#1b2a44", transparent: true, opacity: 0.85, depthWrite: false, fog: false })); s.position.set(x + rnd(x, i) - 0.5, 0.4 + i * 0.45, z + rnd(z, i) - 0.5); s.scale.setScalar(2 + rnd(x + i, z)); this.root.add(s); m.meshes.push(s); }
    const n = 46, p = new Float32Array(n * 3); for (let i = 0; i < n; i++) { p[i * 3] = rnd(i, 1) * this.W; p[i * 3 + 1] = 0.5 + rnd(i, 2) * 2.4; p[i * 3 + 2] = rnd(i, 3) * this.H; }
    this.flies = new THREE.Points(new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(p, 3)), new THREE.PointsMaterial({ map: softTex, color: "#ffd98a", size: 0.2, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); this.root.add(this.flies);
  }
  put(o, x, z, y = 0, ry = 0) { o.position.set(x, y, z); o.rotation.y = ry; this.root.add(o); return o; }
  solid(x, z, v = false) { if (this.pass[z]?.[x] !== undefined) this.pass[z][x] = v; }
  light(x, y, z, c = "#ffbf66", i = 9, d = 6) { const l = { p: new THREE.Vector3(x, y, z), c, i, d, on: true }; this.lights.push(l); return l; }
  clearMist(k) { const m = this.mist[k]; if (!m || m.off) return; m.off = true; m.cells.forEach(([x, z]) => this.solid(x, z, true)); }
  lampPost(x, z, lit = false) {
    const g = new THREE.Group(); g.add(block(0, 0.7, 0, 0.13, 1.4, 0.13, "#6b4a2c"), block(0, 0.08, 0, 0.4, 0.16, 0.4, "#6f6a78"), block(0.16, 1.4, 0, 0.42, 0.08, 0.08, "#6b4a2c"));
    const l = lanternMesh(0.95, lit); l.position.set(0.3, 0.92, 0); g.add(l); this.put(g, x, z); this.solid(x, z);
    const pl = this.light(x + 0.3, 1.2, z); pl.on = lit;
    g.userData.set = (v) => { l.userData.set(v); pl.on = v; if (v) this.burst(x + 0.3, 1.1, z); }; g.userData.lit = l; return g;
  }
  campfire(x, z) {
    const g = new THREE.Group(); for (let i = 0; i < 7; i++) { const a = i * 0.9; g.add(block(Math.cos(a) * 0.42, 0.08, Math.sin(a) * 0.42, 0.22, 0.18, 0.2, "#6c6674")); }
    g.add(block(0, 0.1, 0, 0.6, 0.12, 0.14, "#6b4526"), block(0, 0.14, 0, 0.14, 0.12, 0.6, "#5c3a1f"));
    const fl = new THREE.Group(); fl.add(block(0, 0.32, 0, 0.26, 0.4, 0.26, "#ff9a3c", 1), block(0.03, 0.44, 0.02, 0.15, 0.42, 0.15, "#ffd36b", 1), block(-0.1, 0.25, 0.08, 0.13, 0.26, 0.13, "#ff7a2c", 1)); const h = glow(3.4, "#ff9a3c", 0.55); h.position.y = 0.4; fl.add(h); g.add(fl);
    fl.visible = false; this.put(g, x, z); this.solid(x, z); const l = this.light(x, 1, z, "#ff9d4a", 9, 9); l.on = false;
    g.userData.set = (v) => { fl.visible = v; l.on = v; }; this.anim.push((t) => { if (fl.visible) { fl.scale.set(1 + Math.sin(t * 9) * 0.06, 1 + Math.sin(t * 13) * 0.14, 1); l.i = 9 + Math.sin(t * 11) * 1.5; } }); return g;
  }
  burst(x, y, z, n = 14, c = "#ffd98a") { for (let i = 0; i < n; i++) { const s = glow(0.22, c, 1); s.position.set(x, y, z); this.root.add(s); this.sparks.push({ s, v: new THREE.Vector3(Math.random() - 0.5, Math.random() * 1.2 + 0.3, Math.random() - 0.5).multiplyScalar(2.4), l: 1 }); } }
  // ---- walking ----
  free(x, z) { return !!this.pass[z]?.[x]; }
  path(a, b, reach = 0) {
    const s = [Math.round(a.x), Math.round(a.z)], key = (x, z) => x + z * 100, from = new Map([[key(...s), null]]), q = [s];
    let best = null, bd = 1e9;
    while (q.length) { const [x, z] = q.shift(), d = Math.hypot(x - b.x, z - b.z); if (d < bd - 1e-6) { bd = d; best = [x, z]; } if (d <= reach + 0.01) { best = [x, z]; break; }
      for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) { const nx = x + i, nz = z + j; if (!this.free(nx, nz) || from.has(key(nx, nz)) || (i && j && !(this.free(x + i, z) && this.free(x, z + j)))) continue; from.set(key(nx, nz), [x, z]); q.push([nx, nz]); } }
    const out = []; for (let c = best; c; c = from.get(key(...c))) out.unshift({ x: c[0], z: c[1] }); out.shift(); return { cells: out, dist: bd };
  }
  pick(cx, cy) {
    this.ray.setFromCamera(new THREE.Vector2((cx / this.w) * 2 - 1, -(cy / this.h) * 2 + 1), this.cam);
    const p = new THREE.Vector3(); return this.ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), p) ? p : null;
  }
  project(x, y, z) { const v = new THREE.Vector3(x, y, z).project(this.cam); return { x: ((v.x + 1) / 2) * this.w, y: ((1 - v.y) / 2) * this.h, on: v.z < 1 && Math.abs(v.x) < 1.05 && Math.abs(v.y) < 1.05 }; }
  edge(x) { if (this.zoom < 1) return x; const m = Math.min(this.W / 2, 0.306 * this.dist * (this.w / this.h) * 0.62); return Math.max(m - 0.5, Math.min(this.W - m - 1.5, x)); }
  snap() { if (this.follow) { this.focus.x = this.edge(this.follow.x); this.focus.z = this.follow.z; } }
  tick(dt) {
    this.t += dt; const t = this.t, f = this.follow;
    if (f) { const k = Math.min(1, dt * 3.2); this.focus.x += (this.edge(f.x) - this.focus.x) * k; this.focus.z += (f.z - this.focus.z) * k; }
    const d = this.dist * this.zoom, a = 0.78; this.cam.position.set(this.focus.x, d * Math.sin(a), this.focus.z + d * Math.cos(a)); this.cam.lookAt(this.focus.x, 0.4 - this.shift, this.focus.z);
    { const q = this.th?.sun || [-7, 15, 5]; this.moon.position.set(this.focus.x + q[0], q[1], this.focus.z + q[2]); } this.moon.target.position.set(this.focus.x, 0, this.focus.z);
    this.radiusNow += (this.radius - this.radiusNow) * Math.min(1, dt * 1.6);
    if (this.hero) { const h = this.hero.position, r = this.radiusNow, w = 1 + Math.sin(t * 7) * 0.015; this.lamp.position.set(h.x + 0.25, 2.5, h.z + 0.7); this.lamp.intensity = (13 + r * 2.6) * w * (this.th.lampK ?? 1); this.lamp.distance = r * 2; this.halo.position.x = h.x; this.halo.position.z = h.z; this.halo.scale.setScalar(r * w); this.halo.material.opacity = 0.24 * (this.th.lampK ?? 1); }
    const near = this.lights.filter((l) => l.on).sort((p, q) => p.p.distanceToSquared(this.focus) - q.p.distanceToSquared(this.focus));
    this.pool.forEach((l, i) => { const s = near[i]; l.intensity = s ? s.i : 0; if (s) { l.position.copy(s.p); l.color.set(s.c); l.distance = s.d; } });
    for (const m of Object.values(this.mist)) { if (m.off && m.a > 0) { m.a = Math.max(0, m.a - dt * 0.9); m.meshes.forEach((s) => { s.material.opacity = 0.85 * m.a; s.position.y += dt; if (!m.a) s.visible = false; }); } else if (!m.off) m.meshes.forEach((s, i) => { s.material.rotation = Math.sin(t * 0.3 + i) * 0.5; }); }
    for (const s of this.sparks) { s.l -= dt * 0.9; s.v.y -= dt * 1.4; s.s.position.addScaledVector(s.v, dt); s.s.material.opacity = Math.max(0, s.l); if (s.l <= 0) this.root.remove(s.s); } this.sparks = this.sparks.filter((s) => s.l > 0);
    if (this.water) this.water.position.y = Math.sin(t * 1.1) * 0.035;
    if (this.flies) { this.flies.position.y = Math.sin(t * 0.7) * 0.15; this.flies.material.opacity = 0.45 + Math.sin(t * 1.7) * 0.25; }
    for (const a of this.anim) a(t, dt);
    this.r.render(this.scene, this.cam);
  }
}
