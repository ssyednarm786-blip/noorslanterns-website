// The rules of building: which squares are free, where food can sit, undo and redo. No pictures here.
import { PIECE } from "./pieces.js";
import { W, D, LANE } from "./town.js";
import { onPiece, span } from "./world.js";

export const MOST = 260; // pieces in one market, so phones keep up
let next = 1;
const THICK = { sandstone: 0.042, startile: 0.05, brickpath: 0.045, deck: 0.075 };

export class Market {
  constructor(saved = []) { this.items = []; this.back = []; this.ahead = []; this.load(saved); }

  // ---- Saving: [id, x, z, turn] or [id, which piece it sits on, slot, turn, 1] ----
  save() { const at = new Map(this.items.filter((i) => !i.on).map((i, n) => [i, n])); return [...at.keys()].map((i) => [i.id, i.x, i.z, i.r]).concat(this.items.filter((i) => i.on).map((i) => [i.id, at.get(i.on), i.slot, i.r, 1])); }
  load(list) {
    const floor = []; this.items = [];
    for (const s of Array.isArray(list) ? list : []) { const p = PIECE[s?.[0]]; if (!p || p.layer === "top" || s[4]) continue; const i = { uid: next++, id: s[0], x: s[1] | 0, z: s[2] | 0, r: (s[3] | 0) & 3 }; floor.push(i); if (this.fits(p, i.x, i.z, i.r)) this.items.push(i); }
    for (const s of Array.isArray(list) ? list : []) { const p = PIECE[s?.[0]], on = s?.[4] && floor[s[1]]; if (p?.layer === "top" && on && this.items.includes(on) && PIECE[on.id].slots[s[2]] && !this.items.some((i) => i.on === on && i.slot === s[2])) this.items.push({ uid: next++, id: s[0], on, slot: s[2], r: (s[3] | 0) & 3 }); }
    this.settle();
  }
  /** Works out the height of everything, and where food on a stall really is. */
  settle() {
    const ground = new Map(), rug = new Map(); for (const i of this.items) if (!i.on) { const l = PIECE[i.id].layer; if (l === "ground") ground.set(i.x + "," + i.z, THICK[i.id]); if (l === "rug") for (const c of this.cells(i)) rug.set(c + "", 1); }
    for (const i of this.items) if (!i.on) { const l = PIECE[i.id].layer, h = this.cells(i).map((c) => ground.get(c + "") || 0); i.y = l === "ground" ? 0 : l === "rug" ? Math.max(0.004, ...h) : l === "over" ? 0 : Math.min(...h) + (this.cells(i).every((c) => rug.has(c + "")) ? 0.03 : 0); }
    for (const i of this.items) if (i.on) { const [x, y, z] = onPiece(i.on, PIECE[i.on.id].slots[i.slot]); i.x = x + W / 2 - 0.5; i.z = z + D / 2 - 0.5; i.y = y; }
  }
  cells(i, p = PIECE[i.id]) { const [w, d] = span(p, i.r), c = []; for (let a = 0; a < w; a++) for (let b = 0; b < d; b++) c.push([i.x + a, i.z + b]); return c; }
  /** Squares inside a piece that people can still walk through. */
  openCells(i) { const p = PIECE[i.id], [w, d] = p.size; return p.open.map(([a, b]) => { let x = a, z = b; if (i.r === 1) [x, z] = [d - 1 - b, a]; if (i.r === 2) [x, z] = [w - 1 - a, d - 1 - b]; if (i.r === 3) [x, z] = [b, w - 1 - a]; return [i.x + x, i.z + z]; }); }
  fits(p, x, z, r, but) { const mine = this.cells({ x, z, r }, p); if (mine.some(([a, b]) => a < 0 || b < 0 || a >= W || b >= D)) return false; const set = new Set(mine.map(String)); return !this.items.some((i) => i !== but && !i.on && PIECE[i.id].layer === p.layer && this.cells(i).some((c) => set.has(c + ""))); }
  /** The best free place near a point: the square itself, or one step to the side. */
  near(p, cx, cz, r, but) { const [w, d] = span(p, r), x0 = Math.round(cx - w / 2), z0 = Math.round(cz - d / 2); const spots = []; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const x = Math.min(W - w, Math.max(0, x0 + a)), z = Math.min(D - d, Math.max(0, z0 + b)); spots.push([x, z, Math.hypot(x + w / 2 - cx, z + d / 2 - cz)]); } spots.sort((a, b) => a[2] - b[2]); const s = spots.find(([x, z]) => this.fits(p, x, z, r, but)); return s ? { x: s[0], z: s[1], ok: true } : { x: spots[0][0], z: spots[0][1], ok: false }; }
  /** The nearest free place on a stall, cart or table. */
  slot(cx, cz, but) { let best = null, far = 1.15; for (const i of this.items) if (!i.on && i !== but) PIECE[i.id].slots.forEach((s, n) => { if (this.items.some((k) => k.on === i && k.slot === n && k !== but)) return; const [x, , z] = onPiece(i, s), d = Math.hypot(x + W / 2 - cx, z + D / 2 - cz); if (d < far) { far = d; best = { on: i, slot: n }; } }); return best; }
  on(i) { return this.items.filter((k) => k.on === i); }

  // ---- Changes. Each one can be undone. ----
  mark() { this.back.push(this.save()); if (this.back.length > 60) this.back.shift(); this.ahead = []; }
  put(id, where, r, time) { if (this.items.length >= MOST) return null; const i = { uid: next++, id, r, born: time, ...where }; delete i.ok; this.items.push(i); this.settle(); return i; }
  take(i) { const gone = [i, ...this.on(i)]; this.items = this.items.filter((k) => !gone.includes(k)); this.settle(); return gone; }
  turn(i, time) { const p = PIECE[i.id]; if (i.on) { i.r = (i.r + 1) & 3; i.born = time; return true; } const [w, d] = span(p, i.r), cx = i.x + w / 2, cz = i.z + d / 2; for (let k = 1; k < 4; k++) { const r = (i.r + k) & 3, s = this.near(p, cx, cz, r, i); if (s.ok) { Object.assign(i, { x: s.x, z: s.z, r, born: time }); this.settle(); return true; } } return false; }
  undo() { if (!this.back.length) return false; this.ahead.push(this.save()); this.load(this.back.pop()); return true; }
  redo() { if (!this.ahead.length) return false; this.back.push(this.save()); this.load(this.ahead.pop()); return true; }

  // ---- Walking ----
  walls() { const b = new Set(); for (const i of this.items) if (!i.on && PIECE[i.id].layer === "stand") { const open = new Set(this.openCells(i).map(String)); for (const c of this.cells(i)) if (!open.has(c + "")) b.add(c + ""); } return b; }
  /** A path from the gate, or from anywhere, to a square. The last square may be a seat. */
  path(from, to) {
    const b = this.walls(), ok = (x, z) => (z === to[1] && x === to[0]) || (((x >= 0 && x < W && z >= 0 && z < D) || (LANE.includes(z) && x >= -4 && x < W + 3) || (x >= -1 && x <= W && z >= -1 && z <= D)) && !b.has(x + "," + z)); const seen = new Map([[from + "", null]]), q = [from];
    while (q.length) { const c = q.shift(); if (c[0] === to[0] && c[1] === to[1]) { const p = []; let k = c; while (k) { p.unshift(k); k = seen.get(k + ""); } return p; } for (const [a, e] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const n = [c[0] + a, c[1] + e]; if (!seen.has(n + "") && ok(...n)) { seen.set(n + "", c); q.push(n); } } } return null;
  }

  // ---- What the evenings ask about ----
  count(test) { return this.items.filter((i) => test(PIECE[i.id], i)).length; }
  stalls() { return this.items.filter((i) => i.id.startsWith("stall")); }
  seats() { const s = []; const b = this.walls(); for (const i of this.items) { if (PIECE[i.id].seats) s.push({ x: i.x, z: i.z, item: i, y: i.y + PIECE[i.id].seats[0][1] }); if (i.id === "rug") for (const c of this.cells(i)) if (!b.has(c + "")) s.push({ x: c[0], z: c[1], item: i, y: i.y + 0.03, rug: true }); } return s; }
  shaded() { const s = new Set(); for (const i of this.items) if (PIECE[i.id].shade) { const c = this.cells(i); if (PIECE[i.id].layer === "over") c.forEach((k) => s.add(k + "")); else for (const [x, z] of c) for (let a = -1; a <= 1; a++) for (let e = -1; e <= 1; e++) s.add([x + a, z + e] + ""); } return s; }
  paved() { const s = new Set(); for (const i of this.items) if (PIECE[i.id].layer === "ground") s.add([i.x, i.z] + ""); for (let x = 0; x < W; x++) for (const z of LANE) s.add([x, z] + ""); return s; }
  /** Tables that touch are one table. Returns the longest, as a list of tables. */
  longTable() { const t = this.items.filter((i) => i.id === "table"), left = new Set(t); let best = []; while (left.size) { const g = [left.values().next().value]; left.delete(g[0]); for (let k = 0; k < g.length; k++) for (const o of [...left]) if (this.cells(g[k]).some(([a, b]) => this.cells(o).some(([c, d]) => Math.abs(a - c) + Math.abs(b - d) === 1))) { left.delete(o); g.push(o); } if (g.length > best.length) best = g; } return best; }
}
