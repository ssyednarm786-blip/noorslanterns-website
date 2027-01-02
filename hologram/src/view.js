// Draws the hologram. The rings and the star are the real ones from Sky of Noor, made by the same code.
//
// Black does not show in a hologram, so there is only light: no floor, no sky. The picture can be drawn in three ways:
//   screen    as on any screen, for practice
//   stage     one big picture, turned over, for a clear sheet that leans at 45 degrees
//   pyramid   the same scene four times, once for each side of a clear pyramid that stands on its small end
//
// A clear sheet turns a picture over like a mirror, so the pictures for it are drawn turned over already. In the pyramid,
// "up" points away from the middle. Every side is drawn from its own place around the rings, so you can walk around them.
import * as THREE from "three";
import { RingScene } from "../../sky-of-noor/src/ringscene.js";
import { starShape } from "../../sky-of-noor/src/explorer.js";
import { RING } from "../../sky-of-noor/src/rings.js";
import { PYRAMID, run } from "./folds.js";
import { TAU } from "./puzzle.js";

const mix = (a, b, t) => a + (b - a) * t, smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
/** One door on each side of each ring, and no ring stars: here the rings are turned from outside. */
const ONE_DOOR = { doors: { Ao: [0], Ai: [0], Bo: [0], Bi: [0], Co: [0], Ci: [0] }, stars: [] };
/** How the rings lean when the star is awake, the same as in Sky of Noor. */
const LEAN = [[1, 0.3, 0.6], [0.25, 1, -1.02], [1, -0.55, 1.36]], SPIN = [0.3, -0.45, 0.7];
/** How wide one side of the pyramid sees, next to how tall. */
const WIDE = 2;
/** The little light on each ring, from the outer one to the inner one. */
const BEADS = ["#8dfbec", "#fff0a8", "#ff9c80"];

/** A soft round light. */
function soft() {
  const e = document.createElement("canvas"); e.width = e.height = 128; const c = e.getContext("2d"), f = c.createRadialGradient(64, 64, 0, 64, 64, 64); for (let i = 0; i <= 10; i++) f.addColorStop(i / 10, `rgba(255,255,255,${((1 - i / 10) ** 2.6).toFixed(3)})`); c.fillStyle = f; c.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(e);
}

export class View {
  constructor(canvas) {
    this.r = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" }); this.r.setClearColor(0x000000, 1); this.r.toneMapping = THREE.NeutralToneMapping;
    this.scene = new THREE.Scene(); this.root = new THREE.Group(); this.scene.add(this.root); this.mode = "screen"; this.turned = false; this.calm = false; this.time = 0;
    this.glow = soft(); this.rings(); this.star(); this.sky(); this.lights();
    this.cam = new THREE.PerspectiveCamera(24, 1, 1, 200); this.flat = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 2); this.flat.position.z = 1; this.sides();
  }

  /** The rings of the Ring House, without the house. */
  rings() {
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.22, roughness: 0.42, side: THREE.DoubleSide });
    mat.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace("#include <emissivemap_fragment>", "totalEmissiveRadiance += vColor * 0.26;"); };
    const house = Object.create(RingScene.prototype); Object.assign(house, { rich: true, group: new THREE.Group(), w: { mat, thin: mat } }); house.rings(); house.furnish(ONE_DOOR, "hologram"); this.root.add(house.group);
    this.turning = house.turning; this.paths = this.turning.map((g, i) => { // a piece of the path of light, on the floor between this ring's two doors
      const R = RING[i], long = R.out - R.in + 0.42, geo = new THREE.PlaneGeometry(0.72, long); geo.rotateX(-Math.PI / 2); geo.translate(0, 0.05, (R.out + R.in) / 2);
      const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0xffd27a, transparent: true, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false })); g.add(m); return m; });
    // and a small light above it, in the color of the ring: three lights in a row with the star is what you are looking for
    this.beads = this.turning.map((g, i) => { const color = new THREE.Color(BEADS[i]), at = (RING[i].out + RING[i].in) / 2, ball = new THREE.Mesh(new THREE.SphereGeometry(0.72, 24, 16), new THREE.MeshBasicMaterial({ color })), halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.glow, color, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true })); ball.position.set(0, 1.9, at); halo.position.copy(ball.position); g.add(ball, halo); return { ball, halo, color }; });
  }

  star() {
    const geo = starShape(0.62).geometry();
    this.gold = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, toneMapped: false }); this.heart = new THREE.Mesh(geo, this.gold); this.root.add(this.heart);
    this.halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.glow, color: 0xffb04a, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true })); this.root.add(this.halo);
  }

  /** A few small stars, all around, so that every side has some. */
  sky() {
    const at = []; for (let i = 0; i < 44; i++) { const a = i * 2.39996, y = ((i * 17) % 44) / 44; at.push(Math.sin(a) * 13.5, mix(-8, 9, y), Math.cos(a) * 13.5); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(at, 3)); this.dust = new THREE.Points(g, new THREE.PointsMaterial({ map: this.glow, color: 0xffe9bf, size: 4, sizeAttenuation: false, transparent: true, depthWrite: false })); this.scene.add(this.dust);
  }

  /** The same warm light from four sides, so that no side of the pyramid is the dark one. */
  lights() {
    for (let i = 0; i < 4; i++) { const l = new THREE.DirectionalLight(i % 2 ? 0xdcefff : 0xffe0ac, 0.95), a = (i + 0.5) * (TAU / 4); l.position.set(Math.sin(a) * 10, 12, Math.cos(a) * 10); this.scene.add(l); }
    this.scene.add(new THREE.HemisphereLight(0xfff1d8, 0x2c4a55, 0.7)); this.lamp = new THREE.PointLight(0xffc46e, 30, 26, 1.3); this.root.add(this.lamp);
  }

  /** The four pictures of the pyramid. Each fills its own corner-to-corner piece, so no side spills into the next. */
  sides() {
    const half = PYRAMID.top / 2, foot = PYRAMID.foot / 2, reach = run(PYRAMID), edge = (reach * WIDE) / 2;
    const outline = [[-foot, foot], [foot, foot], [edge, edge], [edge, half], [-edge, half], [-edge, edge]]; // across, and away from the middle
    this.small = new THREE.WebGLRenderTarget(64, 32, { samples: 4, type: THREE.HalfFloatType }); this.four = new THREE.Scene();
    const shape = new THREE.ShapeGeometry(new THREE.Shape(outline.map(([x, d]) => new THREE.Vector2(x, d)))), p = shape.attributes.position, uv = shape.attributes.uv;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), d = p.getY(i); uv.setXY(i, x / (edge * 2) + 0.5, (d - foot) / reach); p.setXY(i, x / half, -d / half); }
    this.side = new THREE.Mesh(shape, new THREE.MeshBasicMaterial({ map: this.small.texture, side: THREE.DoubleSide, depthTest: false })); this.side.frustumCulled = false; this.four.add(this.side);
    const whole = new THREE.PlaneGeometry(2, 2); this.one = new THREE.Mesh(whole, this.side.material); this.one.frustumCulled = false; this.single = new THREE.Scene(); this.single.add(this.one);
  }

  /** wide and tall are in CSS pixels. */
  resize(wide, tall, ratio = Math.min(2.5, devicePixelRatio || 1)) {
    this.r.setPixelRatio(ratio); this.r.setSize(wide, tall, false); this.aspect = wide / tall;
    const px = this.mode === "pyramid" ? (wide * ratio * run(PYRAMID)) / PYRAMID.top : tall * ratio; this.small.setSize(Math.round(px * (this.mode === "pyramid" ? WIDE : this.aspect)), Math.round(px)); this.dust.material.size = this.mode === "pyramid" ? 3.2 * ratio : 5 * ratio;
  }

  /** Puts the camera at one place around the rings, and far enough away to see all of them. */
  look(side, aspect, up) {
    const c = this.cam, t = Math.tan((c.fov * Math.PI) / 360), a = side * (TAU / 4), tilt = mix(0.5, 0.2, up); c.aspect = aspect;
    // Lying flat, the rings are wide and low. Awake, they are a ball. In the pyramid they also have to stay clear of its slanted corners.
    const low = this.mode === "pyramid" ? 8.8 : 10.6 / aspect, ball = this.mode === "pyramid" ? 11.5 : 10.6 / Math.min(1, aspect), d = mix(Math.max(low, 6.6), ball, up) / t;
    c.position.set(Math.sin(a) * Math.cos(tilt) * d, Math.sin(tilt) * d, Math.cos(a) * Math.cos(tilt) * d); c.lookAt(0, this.mode === "pyramid" ? 0 : mix(0.4, 0, up), 0); c.updateProjectionMatrix();
    // The front edge of the pyramid hides the top of its picture from eyes that look down, so the rings sit a little lower in it.
    if (this.mode === "pyramid") { c.projectionMatrix.elements[9] += 0.2; c.projectionMatrixInverse.copy(c.projectionMatrix).invert(); }
  }

  draw(puzzle, dt) {
    this.time += dt; const u = smooth(0.06, 0.82, puzzle.up), light = puzzle.light(), still = this.calm ? 0.25 : 1, t = this.time, V = (x, y, z) => new THREE.Vector3(x, y, z), up = V(0, 1, 0), Q = (axis, k) => new THREE.Quaternion().setFromAxisAngle(axis, k);
    this.turning.forEach((g, i) => { const [x, z, k] = LEAN[i], s = puzzle.spin * SPIN[i] * still; g.position.y = mix(RING[i].top - 0.75, 0, u); g.quaternion.copy(Q(up, s * 0.55)).multiply(Q(V(x, 0, z).normalize(), k * u)).multiply(Q(up, puzzle.at[i] + s)); this.paths[i].material.opacity = (0.35 + 0.65 * light[i]) * (1 - u); const b = this.beads[i], l = light[i]; b.ball.material.color.copy(b.color).multiplyScalar(mix(0.8, 1.25, l)); b.ball.scale.setScalar((mix(0.85, 1.15, l) + Math.sin(t * 2.4 + i) * 0.05 * still) * (1 - 0.5 * u)); b.halo.scale.setScalar(mix(2.8, 4.2, l) * (1 - 0.35 * u)); b.halo.material.opacity = mix(0.4, 0.7, l); });
    const wake = smooth(0, 0.5, puzzle.up), near = (light[0] + light[2]) / 2, shine = mix(0.5 + 0.4 * near, 1.6, wake); this.gold.color.setScalar(shine); this.heart.position.y = mix(0.75 + Math.sin(t * 1.3) * 0.08 * still, 0, u); this.heart.rotation.y = t * 0.35 * still; this.heart.scale.setScalar(mix(1.7, 2.7, wake));
    this.halo.position.copy(this.heart.position); this.halo.scale.setScalar(mix(3 + near * 2.5, 13 + Math.sin(t * 1.7) * 0.6 * still, wake)); this.halo.material.opacity = mix(0.25 + 0.3 * near, 0.85, wake); this.lamp.position.copy(this.heart.position); this.lamp.intensity = mix(8 + 20 * near, 120, wake);
    const r = this.r; if (this.mode === "screen") { this.look(0, this.aspect, u); r.setRenderTarget(null); r.render(this.scene, this.cam); return; }
    const tone = r.toneMapping; r.autoClear = true;
    if (this.mode === "stage") { this.look(0, this.aspect, u); r.setRenderTarget(this.small); r.render(this.scene, this.cam); r.setRenderTarget(null); this.one.scale.set(this.turned ? -1 : 1, this.turned ? 1 : -1, 1); r.render(this.single, this.flat); return; }
    r.setRenderTarget(null); r.clear(); for (let k = 0; k < 4; k++) { this.look(k, WIDE, u); r.setRenderTarget(this.small); r.autoClear = true; r.render(this.scene, this.cam); r.setRenderTarget(null); r.autoClear = false; this.side.rotation.z = (k * TAU) / 4; r.render(this.four, this.flat); } r.autoClear = true; r.toneMapping = tone;
  }
}
