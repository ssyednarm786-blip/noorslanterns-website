import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import test from "node:test";
import { BLOCKS, HARD, ISLANDS, LEVELS, Lake, REACH, ROCKS } from "../sky-of-noor/src/lake.js";
import { makeRobot, robot } from "../sky-of-noor/src/robot.js";
import * as words from "../sky-of-noor/src/words.js";

const root = new URL("../", import.meta.url), read = (f) => readFileSync(new URL(f, root), "utf8"), DT = 1 / 60;
robot.rocks = ROCKS;
/** Plays until something is true. Returns the time it took and everything the game said. */
function playUntil(lake, done, most = 300) { const go = makeRobot(lake), said = []; let t = 0; for (; t < most && !done(lake); t += DT) { go(DT); lake.update(DT); said.push(...lake.events.splice(0)); } return [t, said]; }

for (const level of HARD) test(`Mirror Lake, ${level}: the star can be woken from the first screen, without one splash`, () => {
  const lake = new Lake(level), [t, said] = playUntil(lake, (l) => l.phase === "awake"), n = (type) => said.filter((e) => e.type === type).length;
  assert.equal(lake.phase, "awake", `stopped at ${lake.phase} after ${t.toFixed(0)} s`); assert.equal(n("splash"), 0); assert.equal(n("spark"), LEVELS[level].sparks.length); assert.equal(n("stone"), LEVELS[level].stones.length); assert.equal(n("ring"), 3); assert.deepEqual(said.filter((e) => e.type === "island").map((e) => e.id), Object.keys(ISLANDS));
});

test("every hidden stone can be reached from the one before it", () => {
  for (const level of HARD) { const way = LEVELS[level].stones; way.slice(1).forEach(([x, z], i) => { const d = Math.hypot(x - way[i][0], z - way[i][1]); assert.ok(d <= REACH.glide, `${level} ${i + 1}: ${d.toFixed(2)} m`); assert.ok(d > LEVELS[level].size * 2 + 0.4, `${level} ${i + 1}: the stones touch`); }); }
  for (const b of BLOCKS) assert.ok(b.top <= 4.2);
});

test("moving hides the stones, and waiting brings them back", () => {
  const lake = new Lake("medium", "arches"); Object.assign(lake.me, { x: 0, z: -16.5 }); const seen = () => Math.max(...lake.echoes().map((e) => e.k)); assert.ok(seen() > 0.9);
  lake.stir = 1; assert.equal(seen(), 0); let t = 0; while (seen() < 0.9 && t < 9) { lake.update(DT); t += DT; } assert.ok(t > 1 && t < 3, `it took ${t.toFixed(1)} s`);
});

test("a boat in a hurry pushes the sparks away, and a gentle one catches them", () => {
  for (const [speed, caught] of [[3.2, false], [1.2, true]]) { const lake = new Lake("tricky"), s = lake.sparks[0]; Object.assign(lake.boat, { x: s.x, z: s.z + 4, a: Math.PI, v: speed }); for (let t = 0; t < 2.4; t += DT) { lake.boat.v = speed; lake.boat.a = Math.PI; lake.update(DT); } assert.equal(s.lit, caught, `at ${speed} m/s`); }
});

test("falling never hurts: a cloud brings her back to the last safe place", () => {
  const lake = new Lake("easy", "arches"), m = lake.me; lake.update(DT); const safe = [...lake.safe]; Object.assign(m, { x: 5, z: -14, y: 1, on: null }); for (let t = 0; t < 4; t += DT) lake.update(DT);
  assert.equal(lake.phase, "walk"); assert.equal(m.on.id, "arches"); assert.ok(Math.hypot(m.x - safe[0], m.z - safe[2]) < 0.01);
});

test("a child who points roughly the right way and holds the button lands on the stone", () => {
  for (const [level, least] of [["easy", 0.97], ["medium", 0.94], ["tricky", 0.78]]) {
    let good = 0, all = 0; const way = new Lake(level).stones;
    for (let i = 0; i + 1 < way.length; i++) for (const run of [0, 0.5, 1]) for (const off of [-0.14, 0, 0.14]) {
      const lake = new Lake(level, "arches"), m = lake.me, a = lake.stones[i], b = lake.stones[i + 1], far = Math.hypot(b.x - a.x, b.z - a.z) > 3, w = Math.atan2(b.x - a.x, b.z - a.z) + off; Object.assign(m, { x: a.x, z: a.z, y: a.top, on: a }); let since = -1, end = "";
      for (let t = 0; t < 6 && !end; t += DT) { if (since < 0 && Math.hypot(m.x - a.x, m.z - a.z) >= run * a.r * 0.9) { since = t; lake.input.pressed = true; } Object.assign(lake.input, { x: Math.sin(w), z: Math.cos(w), jump: since >= 0 && t - since < (far ? 9 : 0.42) }); lake.update(DT); for (const e of lake.events.splice(0)) if (e.type === "stone" || e.type === "splash") end = e.type; }
      all++; if (end === "stone") good++;
    }
    assert.ok(good / all >= least, `${level}: ${Math.round((100 * good) / all)}%`);
  }
});

test("the game's words keep the house rules", () => {
  const all = JSON.stringify(words) + [words.SAY, words.GOAL].flatMap((o) => Object.values(o)).filter((f) => typeof f === "function").map((f) => f(3)).join(" ");
  assert.doesNotMatch(all, /\bages?\b|years? old|\d\+/i, "no ages"); assert.doesNotMatch(all, /jannah|seven heavens|paradise|\bheavens?\b/i, "this is an imagined sky"); assert.doesNotMatch(all, /[\u0600-\u06ff]/, "no Arabic script is typed by hand here"); assert.doesNotMatch(all, /\blose|lost the|game over|wrong/i, "nobody loses");
  const review = read("sky-of-noor/REVIEW.md"); assert.match(review, /Nobody has reviewed this game yet/); for (const t of [words.SAY.sabr, words.SAY.waited(6), ...words.OPENING, ...words.WAKING]) assert.ok(review.includes(t), `REVIEW.md does not have: ${t}`);
});

test("nothing is purple, and nothing comes from another website", () => {
  const files = readdirSync(new URL("sky-of-noor/src/", root)); for (const f of files) { const code = read("sky-of-noor/src/" + f); for (const [hex] of code.matchAll(/#[0-9a-f]{6}\b/gi)) { const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)); assert.ok(Math.min(r, b) - g < 14, `${f}: ${hex} is purple`); } assert.doesNotMatch(code, /https?:\/\/(?!localhost)/, f); assert.doesNotMatch(code, /getUserMedia|geolocation|fetch\(/, f); }
});
