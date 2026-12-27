// Draws small worlds out of blocks, as SVG. Used by scripts/shop-art.mjs.
export const shade = (hex, by) => "#" + [1, 3, 5].map((i) => Math.max(0, Math.min(255, Math.round(parseInt(hex.slice(i, i + 2), 16) * by))).toString(16).padStart(2, "0")).join("");
export const C = { grass: "#7cc65a", grass2: "#8fd46c", dirt: "#a9764a", sand: "#f0dca0", sand2: "#e6cb85", water: "#62b8e8", deep: "#3f93c9", white: "#ffffff", stone: "#c3cfda", rock: "#9aa9b7", wood: "#a06a3c", dark: "#74492a", leaf: "#4fa23c", leaf2: "#3f8f55", roof: "#e77b4e", teal: "#2fb7a0", gold: "#f2b53b", glow: "#ffe08a", ink: "#1e2b3a", orange: "#f09a3e", red: "#d9534a", blue: "#4a7fe0", purple: "#8d6bd1", pink: "#ef9ab8", cream: "#fff3d6", black: "#2b2f38", mint: "#bff0dc" };

/** A small world of blocks. Every block is x, y, z, then its size along x, y and z. */
export function world() {
  const boxes = [], sprites = [];
  const box = (x, y, z, w, d, h, c, side) => { boxes.push({ x, y, z, w, d, h, c, side }); };
  const api = {
    box,
    ground(c = C.grass, n = 5, base = C.dirt) { box(0, 0, -0.9, n, n, 0.9, c, base); },
    tile(x, y, c, w = 1, d = 1) { box(x, y, 0, w, d, 0.04, c); },
    tree(x, y, s = 1, c = C.leaf) { box(x + 0.38, y + 0.38, 0, 0.24, 0.24, 0.8 * s, C.dark); box(x + 0.1, y + 0.1, 0.8 * s, 0.8, 0.8, 0.8 * s, c); box(x + 0.27, y + 0.27, 1.6 * s, 0.46, 0.46, 0.4 * s, c); },
    palm(x, y, h = 2) { box(x + 0.4, y + 0.4, 0, 0.2, 0.2, h, C.wood); box(x - 0.15, y + 0.35, h, 1.3, 0.3, 0.16, C.leaf); box(x + 0.35, y - 0.15, h + 0.16, 0.3, 1.3, 0.16, C.leaf); box(x + 0.35, y + 0.35, h + 0.32, 0.3, 0.3, 0.14, C.leaf); },
    house(x, y, c = C.white, r = C.roof, s = 1) { box(x, y, 0, 1.2 * s, 1.2 * s, 1.1 * s, c); box(x - 0.1 * s, y - 0.1 * s, 1.1 * s, 1.4 * s, 1.4 * s, 0.28 * s, r); box(x + 0.25 * s, y + 0.25 * s, 1.38 * s, 0.7 * s, 0.7 * s, 0.28 * s, r); },
    lamp(x, y, z = 0, s = 1) { box(x, y, z, 0.5 * s, 0.5 * s, 0.12 * s, C.wood); box(x + 0.06 * s, y + 0.06 * s, z + 0.12 * s, 0.38 * s, 0.38 * s, 0.5 * s, C.glow, C.gold); box(x, y, z + 0.62 * s, 0.5 * s, 0.5 * s, 0.14 * s, C.wood); },
    tent(x, y, c = C.cream, s = 1) { boxes.push({ x, y, z: 0, w: 2.1 * s, d: 1.8 * s, h: 1.5 * s, c, tent: true }); },
    sky(d, c = C.white, o = 1) { sprites.push(`<path fill="${c}" opacity="${o}" d="${d}"/>`); },
    cloud(x, y, s = 1) { api.sky(`M${x} ${y}h${36 * s}v${-16 * s}h${50 * s}v${16 * s}h${30 * s}v${20 * s}H${x}z`); },
    star(x, y, s = 1, c = C.glow) { api.sky(`M${x} ${y - 9 * s}l${9 * s} ${9 * s}l${-9 * s} ${9 * s}l${-9 * s} ${-9 * s}z`, c); }, // A diamond, never a plus: that would look like a cross.
    moon(x, y, s = 1) { api.sky(`M${x} ${y}h${24 * s}v${8 * s}h${-12 * s}v${10 * s}h${-8 * s}v${20 * s}h${8 * s}v${10 * s}h${12 * s}v${8 * s}h${-24 * s}v${-8 * s}h${-12 * s}v${-10 * s}h${-8 * s}v${-20 * s}h${8 * s}v${-10 * s}h${12 * s}z`, C.glow); },
    sun(x, y, s = 1) { api.sky(`M${x} ${y}h${40 * s}v${10 * s}h${10 * s}v${40 * s}h${-10 * s}v${10 * s}h${-40 * s}v${-10 * s}h${-10 * s}v${-40 * s}h${10 * s}z`, "#ffd95a"); },
    out: () => ({ boxes, sprites }),
  };
  return api;
}

const behind = (a, b) => { // Is a behind b?
  const e = 1e-6;
  if (a.x + a.w <= b.x + e) return 1; if (b.x + b.w <= a.x + e) return -1;
  if (a.y + a.d <= b.y + e) return 1; if (b.y + b.d <= a.y + e) return -1;
  if (a.z + a.h <= b.z + e) return 1; if (b.z + b.h <= a.z + e) return -1;
  return 0;
};
function ordered(boxes) {
  const n = boxes.length, after = boxes.map(() => []), waits = new Array(n).fill(0);
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const k = behind(boxes[i], boxes[j]); if (k === 1) { after[i].push(j); waits[j]++; } else if (k === -1) { after[j].push(i); waits[i]++; } }
  const done = [], ready = boxes.map((_, i) => i).filter((i) => !waits[i]), used = new Set();
  while (done.length < n) { let i = ready.shift(); if (i === undefined) i = boxes.findIndex((_, k) => !used.has(k)); if (used.has(i)) continue; used.add(i); done.push(boxes[i]); for (const j of after[i]) if (--waits[j] === 0) ready.push(j); }
  return done;
}

/** size: how big one block is. The drawing is centred on cx, and the middle of the ground sits at cy. */
export function blocks(w, { size = 44, cx = 240, cy = 285, n = 5, line = 0 } = {}) {
  const { boxes } = w.out(), f = (v) => +v.toFixed(1);
  const p = (x, y, z) => `${f(cx + (x - y) * size)} ${f(cy + (x + y - n) * size / 2 - z * size * 0.86)}`;
  return ordered(boxes).map(({ x, y, z, w, d, h, c, side, tent }) => {
    const X = x + w, Y = y + d, Z = z + h, s = side ?? c, m = x + w / 2;
    if (line) { // Outlines only, for coloring in and for printers that are out of ink
      const face = (...q) => `<path fill="#fff" stroke="#444" stroke-width="${line}" stroke-linejoin="round" d="M${q.join("L")}Z"/>`;
      if (tent) return face(p(x, y, z), p(x, Y, z), p(m, Y, Z), p(m, y, Z)) + face(p(X, y, z), p(X, Y, z), p(m, Y, Z), p(m, y, Z)) + face(p(x, Y, z), p(X, Y, z), p(m, Y, Z));
      return face(p(x, Y, Z), p(X, Y, Z), p(X, Y, z), p(x, Y, z)) + face(p(X, y, Z), p(X, Y, Z), p(X, Y, z), p(X, y, z)) + face(p(x, y, Z), p(X, y, Z), p(X, Y, Z), p(x, Y, Z));
    }
    if (tent) return `<path fill="${c}" d="M${p(x, y, z)}L${p(x, Y, z)}L${p(m, Y, Z)}L${p(m, y, Z)}Z"/><path fill="${shade(c, 0.78)}" d="M${p(X, y, z)}L${p(X, Y, z)}L${p(m, Y, Z)}L${p(m, y, Z)}Z"/><path fill="${shade(c, 0.92)}" d="M${p(x, Y, z)}L${p(X, Y, z)}L${p(m, Y, Z)}Z"/><path fill="${C.dark}" d="M${p(m - w * 0.16, Y, z)}L${p(m + w * 0.16, Y, z)}L${p(m, Y, z + h * 0.62)}Z"/>`;
    return `<path fill="${shade(s, 0.86)}" d="M${p(x, Y, Z)}L${p(X, Y, Z)}L${p(X, Y, z)}L${p(x, Y, z)}Z"/><path fill="${shade(s, 0.7)}" d="M${p(X, y, Z)}L${p(X, Y, Z)}L${p(X, Y, z)}L${p(X, y, z)}Z"/><path fill="${c}" d="M${p(x, y, Z)}L${p(X, y, Z)}L${p(X, Y, Z)}L${p(x, Y, Z)}Z"/>`;
  }).join("");
}
