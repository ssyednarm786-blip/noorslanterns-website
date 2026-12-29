// 4. Instance scattering: tens of thousands of small clumps (moss, straw, petals, wheat), drawn in patches.
// A patch that is off the screen costs nothing, and phones get fewer clumps in every patch.
import * as THREE from "three";
import { Shape, hash } from "./shapes.js";
import { kitMaterial } from "./surfaces.js";

const blades = (n, h, w, bend, seed = 1) => { const s = new Shape(); s.paint("skin", "#ffffff"); for (let i = 0; i < n; i++) { const a = i * 2.4 + seed, r = 0.02 + hash(i, seed) * 0.035, c = Math.cos(a), t = Math.sin(a), H = h * (0.7 + hash(i, 3) * 0.5), b = bend * (0.5 + hash(i, 5)); const p = [[c * r - t * w, 0, t * r + c * w, 0], [c * r + t * w, 0, t * r - c * w, 0], [c * (r + b), H, t * (r + b), 1]].map(([x, y, z, k]) => s.put(x, y, z, c * 0.3, 1, t * 0.3, x, y, 0.55 + 0.45 * k, k * 0.55)); s.tri(p[0], p[1], p[2]); s.tri(p[0], p[2], p[1]); } return s.geometry(); };
const cushion = () => { const s = new Shape(); s.paint("skin", "#ffffff"); const c = s.put(0, 0.028, 0, 0, 1, 0, 0, 0), k = 6; const e = Array.from({ length: k }, (_, i) => { const a = (i / k) * 6.283, r = 0.055 * (0.7 + hash(i, 2) * 0.6); return s.put(Math.cos(a) * r, 0, Math.sin(a) * r, Math.cos(a) * 0.8, 0.6, Math.sin(a) * 0.8, Math.cos(a) * 0.1, Math.sin(a) * 0.1, 0.6); }); for (let i = 0; i < k; i++) s.tri(c, e[(i + 1) % k], e[i]); return s.geometry(); };
const petal = () => { const s = new Shape(); s.paint("smooth", "#ffffff"); const p = [[-0.026, 0.008, 0], [0, 0.003, -0.018], [0.03, 0.012, 0], [0, 0.003, 0.018]].map((v) => s.put(...v, 0, 1, 0, v[0], v[2])); s.tri(p[0], p[2], p[1]); s.tri(p[0], p[3], p[2]); return s.geometry(); };
/** A small round puff, for clouds that look like cotton wool. */
const tuft = () => { const s = new Shape(); s.paint("smooth", "#ffffff", { rough: 1 }); const n = 5, ring = (r, y, out, turn, ao) => Array.from({ length: n }, (_, i) => { const a = ((i + turn) / n) * 6.283, k = r * (0.88 + hash(i, r * 9) * 0.24); return s.put(Math.cos(a) * k, y, Math.sin(a) * k, Math.cos(a) * out, 0.85, Math.sin(a) * out, Math.cos(a) * r, Math.sin(a) * r, ao); }), a = ring(0.19, -0.05, 0.55, 0, 0.9), b = ring(0.13, 0.075, 0.3, 0.5, 1), t = s.put(0, 0.125, 0, 0, 1, 0, 0, 0); for (let i = 0; i < n; i++) { const j = (i + 1) % n; s.tri(a[i], b[i], a[j]); s.tri(a[j], b[i], b[j]); s.tri(b[i], t, b[j]); } return s.geometry(); };
export const KINDS = { grass: () => blades(3, 0.2, 0.012, 0.09), wheat: () => blades(4, 0.46, 0.012, 0.11, 2), straw: () => { const g = blades(3, 0.012, 0.004, 0.13, 4); return g; }, moss: cushion, petal, tuft };

/** plan: [{ kind, count, spot(random) → [x, y, z, size, color] or null, vary: how much the shades differ }]. Returns a group of patches. */
export function scatter(plan, share, random, { patch = 10, shadows = false } = {}) {
  const group = new THREE.Group(), material = kitMaterial({ simple: true }, { bump: false, detail: false }), m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), c = new THREE.Color(); let total = 0;
  for (const { kind, count, spot, vary = 0.4 } of plan) {
    const patches = new Map(), want = Math.round(count * share); let made = 0;
    for (let tries = 0; made < want && tries < want * 40; tries++) { const p = spot(random); if (!p) continue; const key = Math.floor(p[0] / patch) + "," + Math.floor(p[2] / patch); (patches.get(key) || patches.set(key, []).get(key)).push(p); made++; }
    const geometry = KINDS[kind](); total += made;
    for (const list of patches.values()) {
      const g = geometry.clone(); g.setAttribute("iLit", new THREE.InstancedBufferAttribute(new Float32Array(list.length).fill(1), 1));
      const mesh = new THREE.InstancedMesh(g, material, list.length); mesh.receiveShadow = true; mesh.castShadow = shadows;
      list.forEach(([x, y, z, k, color], i) => { m.compose(new THREE.Vector3(x, y, z), q.setFromAxisAngle(up, random() * 6.283), new THREE.Vector3(k, k * (0.8 + random() * 0.4), k)); mesh.setMatrixAt(i, m); mesh.setColorAt(i, c.set(color).multiplyScalar(1 - vary / 2 + random() * vary)); });
      mesh.computeBoundingSphere(); group.add(mesh);
    }
  }
  group.userData.total = total; return group;
}
