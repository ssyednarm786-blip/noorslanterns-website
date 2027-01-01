// The skin of the lake: a small square of real waves that follows the player. A boat makes a wake, a jump makes rings,
// and when nothing moves the water goes flat again. The picture of the slopes is what bends the stars' reflections.
import * as THREE from "three";

export class Ripples {
  constructor(n = 128, cell = 0.26) {
    this.n = n; this.cell = cell; this.size = n * cell; this.h = new Float32Array(n * n); this.v = new Float32Array(n * n); this.i0 = this.j0 = 0; this.over = 0; this.busy = 0;
    this.data = new Uint16Array(n * n * 4).fill(THREE.DataUtils.toHalfFloat(0)); this.map = new THREE.DataTexture(this.data, n, n, THREE.RGBAFormat, THREE.HalfFloatType); this.map.magFilter = this.map.minFilter = THREE.LinearFilter; this.map.needsUpdate = true;
    this.edge = new Float32Array(n * n); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const e = Math.min(i, j, n - 1 - i, n - 1 - j) / 14; this.edge[j * n + i] = Math.min(1, 0.9 + 0.1 * e); }
  }
  get box() { return [this.i0 * this.cell, this.j0 * this.cell, this.size]; }
  /** Keeps the square around a place. The waves stay where they are in the world. */
  follow(x, z) {
    const { n, cell } = this, i = Math.round(x / cell) - n / 2, j = Math.round(z / cell) - n / 2, di = i - this.i0, dj = j - this.j0; if (!di && !dj) return; this.i0 = i; this.j0 = j;
    for (const k of ["h", "v"]) { const a = this[k], b = new Float32Array(n * n); if (Math.abs(di) < n && Math.abs(dj) < n) for (let y = Math.max(0, -dj); y < Math.min(n, n - dj); y++) { const from = (y + dj) * n + Math.max(0, di); b.set(a.subarray(from, from + n - Math.abs(di)), y * n + Math.max(0, -di)); } this[k] = b; }
  }
  /** Pushes the water down (or up) around a place. */
  drop(x, z, r, power) { const { n, cell, h } = this, cx = x / cell - this.i0, cz = z / cell - this.j0, R = r / cell; for (let j = Math.max(1, Math.floor(cz - R)); j <= Math.min(n - 2, Math.ceil(cz + R)); j++) for (let i = Math.max(1, Math.floor(cx - R)); i <= Math.min(n - 2, Math.ceil(cx + R)); i++) { const d = Math.hypot(i - cx, j - cz) / R; if (d < 1) h[j * n + i] -= power * (1 - d * d) ** 2; } this.busy = 4; }
  update(dt) {
    if (this.busy <= 0) return; this.busy -= dt; this.over = Math.min(0.1, this.over + dt); const { n, v, edge } = this; let h = this.h; const k = 0.034, step = 1 / 60;
    while (this.over >= step) { this.over -= step; for (let j = 1; j < n - 1; j++) for (let o = j * n + 1, e = j * n + n - 1; o < e; o++) v[o] = (v[o] + (h[o - 1] + h[o + 1] + h[o - n] + h[o + n] - 4 * h[o]) * k) * 0.991 * edge[o]; for (let o = 0; o < h.length; o++) h[o] = (h[o] + v[o]) * 0.994; }
    const d = this.data, half = THREE.DataUtils.toHalfFloat, g = 0.5 / this.cell; for (let j = 1; j < n - 1; j++) for (let o = j * n + 1, e = j * n + n - 1; o < e; o++) { d[o * 4] = half((h[o + 1] - h[o - 1]) * g); d[o * 4 + 1] = half((h[o + n] - h[o - n]) * g); d[o * 4 + 2] = half(h[o]); } this.map.needsUpdate = true;
  }
}
