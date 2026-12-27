// What each evening needs. There are many good ways to answer every one of these.
import { PIECE } from "./pieces.js";
import { W, D, LANE } from "./town.js";
import { GOALS as G } from "./words.js";

const near = (a, b) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) === 1;
/** Squares of the lane that are still dark, as [x, z]. */
export function darkLane(field) { const out = []; for (let x = 0; x < W; x++) for (const z of LANE) if (field.at(x + 0.5 - W / 2, z + 0.5 - D / 2) < 0.2) out.push([x, z]); return out; }
const lit = (field, x, z, than = 0.28) => field.at(x + 0.5 - W / 2, z + 0.5 - D / 2) >= than;
const goal = (id, text, have, need, at) => ({ id, text, have: Math.min(have, need), need, done: have >= need, at });

export const TRAYS_OPEN = [["stalls", "food"], ["lights", "stalls", "food"], ["food", "stalls", "lights"], ["walls", "stalls", "plants", "food", "lights"], ["plants", "walls", "lights", "stalls", "food"], ["stalls", "food", "lights", "walls", "plants"]];
export const START_HOUR = [0, 0.66, 0.12, 0, 0.18, 0.3];
export const GUESTS = [5, 7, 9, 9, 10, 14];

export const CHECK = [
  (m) => { const s = m.stalls(), on = m.items.filter((i) => i.on && s.includes(i.on) && PIECE[i.id].food), kinds = new Set(on.map((i) => i.id)); return [goal("stall", G.stall, s.length, 1), goal("dates", G.dates, on.some((i) => i.id === "dates") ? 1 : 0, 1), goal("dishes", G.dishes(3), kinds.size, 3)]; },
  (m, f) => { const dark = darkLane(f), paper = m.items.filter((i) => PIECE[i.id].paper && m.cells(i).some(([, z]) => LANE.includes(z))); return [goal("lane", G.lane, W * 2 - dark.length, W * 2, dark[Math.floor(dark.length / 2)]), goal("paper", G.paper, paper.length, 1)]; },
  (m) => { const n = (id) => m.count((p) => p.id === id) * 4; return [goal("table", G.table, m.count((p) => p.id === "table"), 1), goal("soup", G.soup(9), n("soup"), 9), goal("bread", G.bread(9), n("bread"), 9)]; },
  (m) => {
    const shade = m.shaded(), seats = m.seats().filter((s) => !s.rug && shade.has(s.x + "," + s.z)); const paved = m.paved(), seen = new Set(), q = []; for (let x = 0; x < W; x++) for (const z of LANE) { q.push([x, z]); seen.add(x + "," + z); }
    while (q.length) { const c = q.pop(); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const k = [c[0] + a, c[1] + b]; if (paved.has(k + "") && !seen.has(k + "")) { seen.add(k + ""); q.push(k); } } }
    const reached = seats.filter((s) => seen.has(s.x + "," + s.z) || [...seen].some((k) => near(k.split(",").map(Number), [s.x, s.z])));
    return [goal("shade", G.shade(3), seats.length, 3), goal("path", G.path, reached.length ? 1 : 0, 1, seats[0] && [seats[0].x, seats[0].z])];
  },
  (m, f) => { const w = m.items.filter((i) => i.id === "fountain"), wet = w.some((i) => [[-1, 1], [3, 1], [1, 3], [1, -1], [1, 1]].filter(([a, b]) => lit(f, i.x + a, i.z + b)).length >= 2); return [goal("fountain", G.fountain, w.length, 1), goal("jars", G.jars(2), m.count((p) => p.cups), 2), goal("wet", G.wet, wet ? 1 : 0, 1, w[0] && [w[0].x + 1, w[0].z + 3])]; },
  (m, f) => {
    const t = m.longTable(), cells = t.flatMap((i) => m.cells(i)), beside = m.seats().filter((s) => cells.some((c) => near(c, [s.x, s.z]))), on = new Set(m.items.filter((i) => t.includes(i.on)).map((i) => i.id)), at = cells.length ? cells[Math.floor(cells.length / 2)] : undefined;
    return [goal("long", G.long(4), t.length, 4, at), goal("round", G.round(12), t.length > 1 ? beside.length : 0, 12, at), goal("meal", G.meal, ["dates", "water", "soup"].filter((k) => on.has(k)).length, 3, at), goal("glow", G.glow, at && cells.filter((c) => lit(f, ...c, 0.3)).length * 2 >= cells.length ? 1 : 0, 1, at)];
  },
];
/** The market behind the front page. */
export const DEMO = [["stallred", 1, 1, 0], ["stallgreen", 4, 1, 0], ["stallgold", 12, 1, 0], ["fountain", 7, 3, 0], ["table", 2, 6, 0], ["table", 4, 6, 0], ["shade", 12, 5, 0], ["rug", 12, 5, 0], ["rug", 12, 6, 0], ["cushions", 12, 5, 0], ["cushions", 13, 5, 0], ["cushions", 2, 5, 2], ["cushions", 3, 5, 2], ["cushions", 4, 5, 2], ["cushions", 5, 5, 2], ["cushions", 2, 7, 0], ["cushions", 3, 7, 0], ["cushions", 4, 7, 0], ["cushions", 5, 7, 0], ["cart", 8, 10, 0], ["palm", 0, 4, 0], ["olive", 15, 3, 0], ["lemon", 11, 2, 0], ["jasmine", 3, 0, 0], ["rose", 6, 0, 0], ["lamppost", 0, 0, 0], ["lamppost", 11, 7, 0], ["fanous", 6, 7, 0], ["paperlanterns", 1, 8, 0], ["paperlanterns", 4, 8, 0], ["paperlanterns", 2, 9, 0], ["stringlights", 7, 8, 0], ["banner", 11, 9, 0], ["paperlanterns", 10, 8, 0], ["moonlamp", 15, 7, 0], ["jars", 14, 1, 0], ["herbs", 9, 0, 0], ["pennant", 15, 10, 0],
  ...[6, 7, 8, 9, 10].flatMap((x) => [2, 3, 4, 5, 6].map((z) => ["startile", x, z, 0])), ...[0, 1, 2, 3, 4, 5].map((x) => [x % 2 ? "sandstone" : "brickpath", x, 3, 0]),
  ["dates", 0, 0, 0, 1], ["bread", 0, 1, 0, 1], ["samosas", 0, 2, 0, 1], ["fruit", 1, 0, 0, 1], ["tea", 1, 1, 0, 1], ["sweets", 1, 2, 0, 1], ["sweets", 2, 0, 0, 1], ["dates", 2, 1, 0, 1], ["water", 2, 2, 0, 1], ["soup", 4, 0, 0, 1], ["bread", 4, 1, 0, 1], ["dates", 4, 2, 0, 1], ["water", 5, 0, 0, 1], ["soup", 5, 1, 0, 1], ["tablelamp", 5, 2, 0, 1], ["fruit", 19, 0, 0, 1], ["bread", 19, 1, 0, 1]];
