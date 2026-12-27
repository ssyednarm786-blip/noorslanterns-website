// Everything that can be seen: the town, the player's pieces, lamps, water, steam, and the camera.
import * as THREE from "three";
import { Stage, reflections, grade, sky, waterMaterial, steamMaterial, steamGeometry, glowMaterial } from "../../game-kit/stage.js";
import { kitMaterial, instanced, LampField, shared } from "../../game-kit/surfaces.js";
import { Shape, clamp, mix, smooth, TAU } from "../../game-kit/shapes.js";
import { PIECES, PIECE, POOL } from "./pieces.js";
import { buildTown, makeSky, W, D } from "./town.js";

const SKIES = {
  day: { key: "#ffd9a6", power: 3.9, dir: [-0.6, 0.62, 0.46], fill: "#c9d6d6", under: "#94775a", soft: 0.62, top: "#4f8fa1", low: "#ecdab4", sun: "#ffdca4", env: 0.5, light: 1.08, lit: 0.06, glow: 0, fog: "#dfd0ae", from: 62, to: 190, at: [-1, 0.42, -0.42], night: 0 },
  sunset: { key: "#ff9c4e", power: 2.5, dir: [-0.86, 0.27, 0.36], fill: "#93b2b4", under: "#7b5a3e", soft: 0.5, top: "#24596b", low: "#f0ab62", sun: "#ffb260", env: 0.42, light: 1.06, lit: 0.55, glow: 0.4, fog: "#cf9a68", from: 48, to: 175, at: [-0.8, 0.03, -0.75], night: 0.1 },
  night: { key: "#93b9dc", power: 0.62, dir: [-0.42, 0.72, 0.5], fill: "#437590", under: "#2c3239", soft: 0.46, top: "#0a2431", low: "#1f4f5c", sun: "#7fa8b8", env: 0.46, light: 1.22, lit: 1, glow: 1, fog: "#183a45", from: 40, to: 165, at: [-0.8, -0.05, -0.75], night: 1 },
  dawn: { key: "#ffd0a0", power: 1.35, dir: [0.7, 0.36, 0.42], fill: "#8fb4bd", under: "#5f5648", soft: 0.6, top: "#1f5a6d", low: "#f3cf98", sun: "#ffd9a0", env: 0.46, light: 1.12, lit: 0.6, glow: 0.7, fog: "#a9b39c", from: 44, to: 170, at: [0.75, 0.04, -0.8], night: 0.25 },
};
const HOURS = ["day", "sunset", "night"];
const V = (x, y, z) => new THREE.Vector3(x, y, z), UP = V(0, 1, 0);
export const angle = (r) => (-r * Math.PI) / 2;
/** Squares a piece covers when it is turned r quarter turns. */
export const span = (p, r) => (r % 2 ? [p.size[1], p.size[0]] : p.size);
/** Where a place on a piece is in the world. */
export function onPiece(item, [lx, ly, lz]) { const a = angle(item.r), c = Math.cos(a), s = Math.sin(a), [w, d] = span(PIECE[item.id], item.r); return [item.x + w / 2 - W / 2 + lx * c + lz * s, (item.y || 0) + ly, item.z + d / 2 - D / 2 - lx * s + lz * c]; }

export class World {
  constructor(canvas, quality) {
    this.stage = new Stage(canvas, quality); this.q = this.stage.q; const { scene, after, r } = this.stage;
    Shape.detail = this.q.name === "low" ? 0.55 : 1; shared.uHot.value = this.q.post ? 1 : 0.42;
    this.mat = kitMaterial({}, { detail: this.q.name === "high" }); this.ghostMat = kitMaterial({ transparent: true, opacity: 0.62, depthWrite: false }, { detail: false, bump: false });
    this.sky = makeSky(); this.sky.userData.tN.value = shared.uNoise.value; scene.add(this.sky); scene.fog = new THREE.Fog("#dfd0ae", 60, 190);
    const t = buildTown(this.q); this.town = t;
    for (const k of ["near", "back", "out", "west"]) { const m = new THREE.Mesh(t[k], this.mat); m.castShadow = !t.cast; m.receiveShadow = true; scene.add(m); this["town_" + k] = m; }
    scene.add(t.clumps); if (t.cast) { const m = new THREE.Mesh(t.cast, new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false })); m.castShadow = true; scene.add(m); }
    this.field = new LampField(-20, -16, 40, 32, this.q.name === "low" ? 2.5 : 4);
    this.shapes = {}; this.items = []; this.lamps = []; this.day = Object.fromEntries(Object.entries(SKIES).map(([k, h]) => [k, reflections(r, { top: new THREE.Color(h.top).lerp(new THREE.Color("#d8c8a4"), 0.45), middle: h.low, low: h.under, sun: h.key, power: h.power * 1.1 })]));
    // water, steam and glows
    const pool = new THREE.CircleGeometry(POOL.r + 0.07, 48); pool.rotateX(-Math.PI / 2); const u = pool.attributes.uv, p = pool.attributes.position; for (let i = 0; i < u.count; i++) u.setXY(i, p.getX(i) / POOL.r, p.getZ(i) / POOL.r);
    const many = (g, m, n, order) => { const k = new THREE.InstancedMesh(g, m, n); k.count = 0; k.frustumCulled = false; k.renderOrder = order; after.add(k); return k; };
    this.water = many(pool, waterMaterial(this.q), 6, 1); this.steam = many(steamGeometry(this.q), steamMaterial(this.q), 24, 3);
    const quad = new THREE.PlaneGeometry(1, 1); quad.setAttribute("iLit", new THREE.InstancedBufferAttribute(new Float32Array(420).fill(1), 1)); quad.setAttribute("iTint", new THREE.InstancedBufferAttribute(new Float32Array(1260), 3)); this.glow = many(quad, glowMaterial(this.q), 420, 4);
    // falling water: beads on arcs, moved in the shader
    const bead = new THREE.SphereGeometry(0.016, 5, 4), N = this.q.name === "low" ? 90 : 220; bead.setAttribute("seed", new THREE.InstancedBufferAttribute(Float32Array.from({ length: N * 3 }, () => Math.random()), 3));
    this.beads = new THREE.InstancedMesh(bead, new THREE.ShaderMaterial({ uniforms: { ...shared, ...sky, at: { value: V(0, -9, 0) } }, vertexShader: "attribute vec3 seed; uniform float uTime; uniform vec3 at; varying float h; void main(){ float a=seed.x*6.2831, inner=step(seed.y,.42), t=fract(uTime*(inner>.5?.95:.8)+seed.z), sp=inner>.5?.36:.42; vec3 o=inner>.5?vec3(cos(a),0.,sin(a))*(.02+sp*t)+vec3(0.,1.26+.34*t-.66*t*t,0.):vec3(cos(a),0.,sin(a))*(.5+sp*t*.7)+vec3(0.,1.02-.62*t*t,0.); h=t; vec3 q=position*(1.+vec3(0.,1.6*t,0.)); gl_Position=projectionMatrix*viewMatrix*vec4(at+o+q,1.); }", fragmentShader: "uniform vec3 uSky,uKey,uLampColor; uniform float uLit; varying float h; void main(){ gl_FragColor=vec4(uSky*.9+uKey*.3+uLampColor*uLit*.5,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}" }), N); this.beads.frustumCulled = false; this.beads.visible = false; scene.add(this.beads);
    // marks on the ground: dark places, the square under the marker, and the building grid
    const mark = new THREE.PlaneGeometry(1, 1); mark.rotateX(-Math.PI / 2); mark.setAttribute("iKind", new THREE.InstancedBufferAttribute(new Float32Array(64), 1));
    this.marked = new THREE.InstancedMesh(mark, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uTime: shared.uTime }, vertexShader: "attribute float iKind; varying vec2 p,s; varying float k; void main(){ k=iKind; s=vec2(length(instanceMatrix[0].xyz),length(instanceMatrix[2].xyz)); p=position.xz*s; gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.); }",
      fragmentShader: "varying vec2 p,s; varying float k; uniform float uTime; void main(){ float a; vec3 c; if(k<.5){ float r=length(p),t=atan(p.y,p.x),e=.27+.045*cos(t*8.); a=smoothstep(e,e-.03,r)*(.35+.3*smoothstep(.12,.16,r))*(.75+.25*sin(uTime*2.5+gl_FragCoord.x*.01)); c=vec3(.36,.86,1.); } else if(k<1.5){ vec2 q=abs(p)-s*.5+.09; float d=length(max(q,0.))+min(max(q.x,q.y),0.)-.07; a=smoothstep(.022,.0,abs(d+.012))+.13*step(d,0.); c=vec3(1.,.74,.3); } else { vec2 q=abs(fract(p)-.5); float l=smoothstep(.482,.497,max(q.x,q.y)); a=l*.2; c=vec3(1.,.95,.8); } if(a<.01) discard; gl_FragColor=vec4(c,a);\n#include <colorspace_fragment>\n}" }), 64); this.marked.count = 0; this.marked.frustumCulled = false; this.marked.renderOrder = 1; scene.add(this.marked);
    // the camera looks from here
    this.view = { x: 0, z: 0.6, a: 0.16, p: 0.86, d: 21, y: 0.4 }; this.want = { ...this.view }; this.hour = -1; this.setHour(0); this.ray = new THREE.Raycaster(); this.floor = new THREE.Plane(UP, 0); this.time = 0; this.quake = 0;
    this.arrange([]);
  }

  /** 0 is late afternoon, 0.5 is sunset and 1 is night. */
  setHour(h) { h = clamp(h, 0, 1); if (h === this.hour) return; const k = h * 2, i = Math.min(1, Math.floor(k)); this.setSky(HOURS[i], HOURS[i + 1], k - i); this.hour = h; }
  /** Any two skies, mixed. The sky is the clock of every rush. */
  setSky(from, to, t) {
    this.hour = -1; const s = this.stage, a = SKIES[from], b = SKIES[to], c = (n) => new THREE.Color(a[n]).lerp(new THREE.Color(b[n]), t), f = (n) => mix(a[n], b[n], t), h = f("glow"); this.now = [from, to, t];
    s.key.color.copy(c("key")); s.key.intensity = f("power"); this.dir = V(...a.dir).lerp(V(...b.dir), t).normalize(); s.fill.color.copy(c("fill")); s.fill.groundColor.copy(c("under")); s.fill.intensity = f("soft") * 1.15;
    s.scene.environment = this.day[t < 0.5 ? from : to]; s.scene.environmentIntensity = f("env") * (0.72 + 0.56 * Math.abs(t - 0.5));
    const u = this.sky.userData; u.top.value.copy(c("top")); u.low.value.copy(c("low")); u.sun.value.copy(c("sun")); u.dir.value.set(...a.at).lerp(V(...b.at), t); u.night.value = f("night");
    s.scene.fog.color.copy(c("fog")); s.scene.fog.near = f("from"); s.scene.fog.far = f("to"); grade.kExposure.value = f("light") * 0.94 * (this.q.post ? 1 : 1 - 0.13 * h);
    shared.uLit.value = f("lit"); shared.uGlow.value = h; sky.uSky.value.copy(c("fill")).multiplyScalar(f("soft") * 1.1); sky.uKey.value.copy(c("key")).multiplyScalar(f("power") * 0.7); sky.uKeyDir.value.copy(this.dir); s.bloom = mix(0.7, 1.05, h); this.shade();
  }
  /** Draw the shadows again. Only when something moved. */
  shade(small) { if (small && !this.q.post && (this.beat = (this.beat || 0) + 1) % 4) return; this.stage.r.shadowMap.needsUpdate = true; }

  shape(id) { // the mesh for one kind of piece, with room for more
    const n = this.items.filter((i) => i.id === id).length, was = this.shapes[id]; if (was && was.room >= n) return was;
    const g = was?.mesh.geometry || (() => { const s = new Shape(); PIECE[id].make(s); return s.geometry(); })(); const room = Math.max(8, Math.ceil(n * 1.6)); if (was) { this.stage.scene.remove(was.mesh); was.mesh.dispose(); }
    const mesh = instanced(g, this.mat, room); const flat = this.q.name === "low" ? ["ground", "rug", "over", "top"] : ["ground", "rug"]; mesh.castShadow = !flat.includes(PIECE[id].layer); mesh.receiveShadow = true; this.stage.scene.add(mesh); return (this.shapes[id] = { mesh, room });
  }

  /** Shows these pieces. Call it again after any change. */
  arrange(items) {
    this.items = items; const used = new Set(items.map((i) => i.id)); for (const id in this.shapes) if (!used.has(id)) this.shapes[id].mesh.count = 0;
    for (const id of used) this.shape(id); this.pose();
    this.lamps = [...this.town.lamps, ...(this.extra || [])].map((l) => ({ ...l })); const steam = [], pools = [], shine = [];
    for (const it of items) {
      const p = PIECE[it.id]; for (const l of p.lamps) { const [x, y, z] = onPiece(it, l); this.lamps.push({ x, y, z, power: l[3], reach: 3.2 + l[3] * 2.4, item: it }); }
      if (p.steam) { const [x, y, z] = onPiece(it, p.steam); steam.push([x, y, z, p.steam[3], p.steam[4]]); } if (p.water) pools.push(onPiece(it, [0, POOL.y, 0])); if (p.food) { const [x, , z] = onPiece(it, [0, 0, 0]); shine.push({ x, z: z + 0.5, r: 1.5 }); } if (p.water) { const [x, , z] = onPiece(it, [0, 0, 0]); shine.push({ x, z, r: 2.6 }); }
    }
    const walls = new Set(); for (const it of items) if (it.id === "wall") walls.add(it.x + "," + it.z);
    this.field.light(this.lamps, walls.size && ((x, z) => walls.has(Math.floor(x + W / 2) + "," + Math.floor(z + D / 2)))); this.field.shine(shine);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(); this.water.count = Math.min(6, pools.length); pools.slice(0, 6).forEach((a, i) => this.water.setMatrixAt(i, m.makeTranslation(...a))); this.water.instanceMatrix.needsUpdate = true; this.beads.visible = pools.length > 0; if (pools[0]) this.beads.material.uniforms.at.value.set(pools[0][0], 0, pools[0][2]);
    this.warm = steam; this.lamps.slice(0, 420).forEach((l, i) => { this.glow.setMatrixAt(i, m.compose(V(l.x, l.y, l.z), q, V(1, 1, 1).multiplyScalar(1.25 * Math.sqrt(l.power)))); this.glow.geometry.attributes.iTint.setXYZ(i, 1, 0.6, 0.24); this.glow.geometry.attributes.iLit.setX(i, l.glow ?? l.lit ?? 1); }); this.glow.count = Math.min(420, this.lamps.length); this.glow.instanceMatrix.needsUpdate = true; this.glow.geometry.attributes.iTint.needsUpdate = this.glow.geometry.attributes.iLit.needsUpdate = true; this.shade();
  }
  /** Puts every piece where it belongs, with a small hop for new ones. */
  pose() {
    const n = {}, m = new THREE.Matrix4(), q = new THREE.Quaternion(), c = new THREE.Color("#ffffff"); let moving = false;
    for (const it of this.items) {
      const s = this.shapes[it.id].mesh, i = (n[it.id] = (n[it.id] ?? -1) + 1), age = this.time - (it.born ?? -9), [x, y, z] = onPiece(it, [0, 0, 0]); let k = 1, up = 0; if (age < 0.45) { moving = true; const t = clamp(age / 0.45); k = 1 + Math.sin(t * 9) * 0.1 * (1 - t); up = (1 - smooth(0, 0.5, t)) * 0.55; }
      if (it === this.hidden) k = 0.0001; m.compose(V(x, y + up, z), q.setFromAxisAngle(UP, angle(it.r)), V(1 + (k - 1) * -0.6, k, 1 + (k - 1) * -0.6).multiplyScalar(it === this.hidden ? 0.0001 : 1)); s.setMatrixAt(i, m); s.lit.setX(i, it.lit ?? 1); void c;
    }
    for (const id in this.shapes) { const s = this.shapes[id].mesh; s.count = (n[id] ?? -1) + 1; s.instanceMatrix.needsUpdate = true; s.lit.needsUpdate = true; } if (moving || this.moving) this.shade(); this.moving = moving;
  }

  /** A see-through piece that shows where it will go. */
  ghost(id, item, ok) {
    if (!id) { if (this.ghostMesh) this.ghostMesh.visible = false; return; } this.shapes[id] || (this.items.length, this.shape(id), (this.shapes[id].mesh.count = 0));
    if (this.ghostId !== id) { if (this.ghostMesh) this.stage.scene.remove(this.ghostMesh); this.ghostMesh = instanced(this.shapes[id].mesh.geometry.clone(), this.ghostMat, 1); this.ghostMesh.count = 1; this.ghostMesh.renderOrder = 2; this.stage.scene.add(this.ghostMesh); this.ghostId = id; }
    const [x, y, z] = onPiece(item, [0, 0, 0]); this.ghostMesh.visible = true; this.ghostMesh.setMatrixAt(0, new THREE.Matrix4().compose(V(x, y + 0.03, z), new THREE.Quaternion().setFromAxisAngle(UP, angle(item.r)), V(1, 1, 1))); this.ghostMesh.instanceMatrix.needsUpdate = true; this.ghostMat.color.set(ok ? "#ffffff" : "#ff8a66"); this.ghostMat.opacity = ok ? 0.68 : 0.4;
  }

  /** list: { x, z, w, d, kind } in squares. kind 0: a dark place. 1: a gold frame. 2: the grid. */
  marks(list) { const m = new THREE.Matrix4(), q = new THREE.Quaternion(); list.slice(0, 64).forEach((k, i) => { this.marked.setMatrixAt(i, m.compose(V(k.x + (k.w || 1) / 2 - W / 2, k.kind === 2 ? 0.055 : 0.1, k.z + (k.d || 1) / 2 - D / 2), q, V(k.w || 1, 1, k.d || 1))); this.marked.geometry.attributes.iKind.setX(i, k.kind || 0); }); this.marked.count = Math.min(64, list.length); this.marked.instanceMatrix.needsUpdate = true; this.marked.geometry.attributes.iKind.needsUpdate = true; }
  /** What is under a point of the screen: the piece that was really touched. */
  touch(u, v) { this.ray.setFromCamera(new THREE.Vector2(u * 2 - 1, 1 - v * 2), this.stage.cam); const list = Object.entries(this.shapes).filter(([, s]) => s.mesh.count).map(([id, s]) => { s.mesh.userData.id = id; s.mesh.boundingSphere = null; return s.mesh; }); const hit = this.ray.intersectObjects(list, false)[0]; if (!hit) return null; const same = this.items.filter((i) => i.id === hit.object.userData.id); return same[hit.instanceId] || null; }

  /** A small picture of one piece, drawn into a 2D canvas. */
  thumb(id, canvas, other) {
    const { r, scene } = this.stage, p = other ? { size: [1, 1], layer: other.layer } : PIECE[id]; if (!other) { this.shape(id); if (!this.items.some((i) => i.id === id)) this.shapes[id].mesh.count = 0; } const mesh = new THREE.Mesh(other ? other.geometry : this.shapes[id].mesh.geometry, this.mat), px = canvas.width, py = canvas.height; const seen = scene.children.filter((c) => c.visible && !c.isLight); seen.forEach((c) => (c.visible = false)); scene.add(mesh); mesh.position.set(0, 0, 400);
    const was = [this.now, scene.background, scene.fog.near, scene.fog.far, r.shadowMap.needsUpdate, shared.uLit.value]; this.setHour(0); shared.uGlow.value = 1; shared.uLit.value = 0; r.shadowMap.needsUpdate = false; scene.background = new THREE.Color(other?.back || "#0e323c"); scene.fog.near = 900; scene.fog.far = 1000; const post = this.q.post, k = this.stage.key.intensity, f = this.stage.fill.intensity; if (post) { this.stage.key.intensity *= 0.42; this.stage.fill.intensity *= 0.6; } this.stage.pool.forEach((l) => (l.intensity = 0));
    const b = mesh.geometry.boundingBox, c = b.getCenter(V(0, 0, 0)), R = b.getSize(V(0, 0, 0)).length() / 2, cam = new THREE.PerspectiveCamera(24, px / py, 0.1, 60), Z = b.getSize(V(0, 0, 0)), dist = p.layer === "plate" ? (Math.max((Z.x / 2) * (py / px), Z.y * 0.5 + Z.x * 0.24) * 1.06) / Math.tan((12 * Math.PI) / 180) : (R * (p.size[0] > 2 ? 0.86 : 0.98)) / Math.sin((12 * Math.PI) / 180); cam.position.set(c.x + dist * 0.34, c.y + dist * (p.layer === "ground" || p.layer === "rug" ? 0.75 : p.layer === "plate" ? 0.62 : 0.42), 400 + c.z + dist * 0.8); cam.lookAt(c.x, c.y, 400 + c.z); cam.updateMatrixWorld();
    const ratio = r.getPixelRatio(), full = [this.stage.w, this.stage.h]; r.setRenderTarget(null); r.setViewport(0, 0, px / ratio, py / ratio); r.setScissor(0, 0, px / ratio, py / ratio); r.setScissorTest(true); r.clear(); r.render(scene, cam); r.setScissorTest(false); r.setViewport(0, 0, ...full); canvas.getContext("2d").drawImage(r.domElement, 0, r.domElement.height - py, px, py, 0, 0, px, py);
    scene.remove(mesh); seen.forEach((c) => (c.visible = true)); if (post) { this.stage.key.intensity = k; this.stage.fill.intensity = f; } [, scene.background, scene.fog.near, scene.fog.far] = was; const h = was[0]; this.setSky(...h); if (h[0] !== "dawn" && h[1] !== "dawn") this.hour = (HOURS.indexOf(h[0]) + h[2]) / 2; r.shadowMap.needsUpdate = true;
  }

  /** Moves the picture up, so the trays do not cover the middle of the square. */
  lift(px) { this.up = px; const { cam, w, h } = this.stage; if (px) cam.setViewOffset(w, h, 0, px, w, h); else cam.clearViewOffset(); }
  resize(w, h) { this.stage.size(w, h, this.ratio); this.tallScreen = w < h; this.stage.cam.fov = this.fov || (w < h ? 46 : w / h < 1.3 ? 36 : 30); this.lift(this.up || 0); this.stage.cam.updateProjectionMatrix(); }
  /** From a point on the screen (0 to 1) to the ground, at height y. */
  pick(u, v, y = 0) { this.ray.setFromCamera(new THREE.Vector2(u * 2 - 1, 1 - v * 2), this.stage.cam); this.floor.constant = -y; const p = this.ray.ray.intersectPlane(this.floor, V(0, 0, 0)); return p && [p.x, p.z]; }
  screen(x, y, z) { const p = V(x, y, z).project(this.stage.cam); return [(p.x + 1) / 2, (1 - p.y) / 2, p.z]; }

  frame(dt) {
    this.time += dt; shared.uTime.value = this.time; this.sky.userData.t.value = this.time; const s = this.stage, v = this.view, w = this.want;
    if (this.moving || this.items.some((i) => this.time - (i.born ?? -9) < 0.5)) this.pose();
    if (this.path) this.path(dt); else { const k = 1 - Math.exp(-dt * 7); for (const n in v) v[n] += ((w[n] ?? v[n]) - v[n]) * k; const c = Math.cos(v.p), r = Math.sin(v.p) * v.d; s.cam.position.set(v.x + Math.sin(v.a) * r, v.y + c * v.d, v.z + Math.cos(v.a) * r); s.cam.lookAt(v.x, v.y, v.z); s.focus = v.d; this.center = V(v.x, 0, v.z); }
    this.sky.position.copy(s.cam.position); const c = this.center || V(0, 0, 0), at = V(Math.round(c.x / 2) * 2, 0, Math.round(c.z / 2) * 2); if (Math.abs(c.x) < 9) at.set(0, 0, 0); if (!this.keyAt || this.keyAt.distanceTo(at) > 0.1 || !this.keyDir || this.keyDir.distanceTo(this.dir) > 0.002) { this.keyAt = at; this.keyDir = this.dir; s.key.target.position.copy(at); s.key.target.updateMatrixWorld(); this.shade(); } s.key.position.copy(at).addScaledVector(this.dir, 42);
    s.lend(this.lamps.filter((l) => (l.lit ?? 1) > 0.4 && !l.soft), c, shared.uLit.value * 4.4);
    // steam: the warm pots nearest the camera
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), near = (this.warm || []).map((a) => [a, (a[0] - c.x) ** 2 + (a[2] - c.z) ** 2]).sort((a, b) => a[1] - b[1]).slice(0, this.q.steam); near.sort((a, b) => a[0][2] - b[0][2]).forEach(([a], i) => this.steam.setMatrixAt(i, m.compose(V(a[0], a[1] + a[4] / 2, a[2]), q, V(a[3], a[4], a[3])))); this.steam.count = near.length; this.steam.instanceMatrix.needsUpdate = true;
    s.draw();
  }
}
export { W, D, TAU, PIECES };
