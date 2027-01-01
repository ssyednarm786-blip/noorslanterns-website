import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { DAYS, DAYS_OUT, FOOD, RUSHES, Rush, SHOP, menu, news } from "../ramadan-bazaar/src/rush.js";
import { Biryani, FIRST, SLICES, STEPS } from "../ramadan-bazaar/src/cook.js";
import { COOK, KEEP, NEW, SAY, TODAY } from "../ramadan-bazaar/src/words.js";
import { getGame } from "../src/data/games.ts";

const root = new URL("../", import.meta.url), read = (f) => readFileSync(new URL(f, root), "utf8"), game = "public/games/ramadan-bazaar/";
/** A player who always knows what to tap, once in `every` seconds. */
const play = (options, every) => { const r = new Rush(options); let next = 1; while (!r.over) { r.update(0.05); assert.ok(r.t < 400, "the rush never ends"); if (r.t >= next) { const id = r.advise(); if (id) r.tap(id); next = r.t + every; } } return r; };

test("Ramadan Bazaar reports only quests the site knows, and all of them", () => {
  const code = ["app.js", "stall.js", "builder.js"].map((f) => read("ramadan-bazaar/src/" + f)).join("\n"), used = new Set(code.match(/"(first-|after-|my-|quick-|elders-|a-free-|ten-|twenty-|eid-)[a-z-]+"/g).map((q) => q.slice(1, -1)));
  assert.deepEqual(getGame("ramadan-bazaar").quests.map((q) => q.id).sort(), [...used].sort()); assert.ok(existsSync(new URL(game + "index.html", root)));
});

test("every rush of the month can be won at an easy pace, and nobody can lose", () => {
  for (let day = 1; day <= DAYS; day++) for (const kind of RUSHES) {
    assert.equal(play({ kind, day, speed: "calm", seed: day }, 0.9).stars, 3, `day ${day} ${kind}, Calm`);
    const nothing = play({ kind, day, seed: day }, 999); assert.equal(nothing.stars, 1); assert.equal(nothing.happy + nothing.missed, nothing.total);
  }
  assert.equal(play({ kind: "eid", day: 31, seed: 1 }, 1).stars, 3);
});

test("the counter always has room, and every new food is introduced", () => {
  for (let day = 1; day <= DAYS; day++) for (const kind of RUSHES) { const list = menu(kind, day); assert.ok(list.length >= 2 && list.length <= 6, `day ${day} ${kind}`); for (const f of news(kind, day)) assert.ok(NEW[f], `${f} is new on day ${day} and has no words`); }
  for (const [day, o] of Object.entries(DAYS_OUT)) { assert.ok(TODAY[day], `${day} has no words`); if (o.food) assert.ok(menu(day.replace(/\d+/, ""), parseInt(day)).includes(o.food), `${o.food} is not on the menu on ${day}`); }
  for (const s of SHOP) { assert.equal(s.price.length, s.what.length); assert.ok(SAY.shop[s.id]); } for (const f of Object.values(FOOD)) assert.ok(f.name);
});

test("every retelling in Ramadan Bazaar has a source, and is on the review list", () => {
  const review = read("ramadan-bazaar/REVIEW.md"); assert.equal(KEEP.length, 8);
  for (const k of KEEP) { assert.match(k.from[0], /^(Bukhari|Muslim|Tirmidhi|Abu Dawud) \d+$/); assert.match(k.from[1], /^https:\/\/sunnah\.com\//); assert.match(k.text, /Prophet Muhammad ﷺ/); assert.ok(review.includes(k.text), `REVIEW.md does not have: ${k.text}`); }
});

test("Ramadan Bazaar loads nothing from other sites and uses no form", () => {
  const page = read(game + "index.html") + read(game + "style.css"); assert.doesNotMatch(page, /<form|https?:\/\/(?!www\.w3\.org)/); assert.doesNotMatch(read(game + "game.js"), /fetch\(|XMLHttpRequest|WebSocket|sendBeacon/);
  assert.ok(read(game + "LICENSES.txt").length > 5000);
});

/** Cooks a whole pot. `hand` does one bit of a step, and anything it leaves out is done by Help me. */
const cook = (hand = {}) => { const d = new Biryani(), seen = [d.step]; let rest = 0; for (let t = 0; d.step !== "done"; t += 0.05) { assert.ok(t < 240, `stuck at ${d.step}`); if ((rest -= 0.05) <= 0) { const slow = !["fry", "saffron"].includes(d.step); if (slow) rest = 0.4; (hand[d.step] || (() => d.help(0.05)))(d, t); } d.update(0.05); for (const e of d.news()) if (e.type === "step") seen.push(e.step); } return { d, seen }; };

test("biryani can be cooked from start to finish with Help me, and it is a good one", () => {
  const { d, seen } = cook(); assert.deepEqual(seen, STEPS); assert.equal(d.stars, 3); assert.equal(d.slices, SLICES); for (const s of STEPS) assert.ok(COOK[s].title && COOK[s].text, s); for (const k in d.marks) assert.ok(COOK.marks[k], k);
});

test("nobody can lose while cooking: the wildest cook still gets a star", () => {
  const { d } = cook({ chop: (k) => k.cut(0.9), fry: (k, t) => { k.wild = (k.wild || 0) + 1.4; k.stir(Math.cos(k.wild) * 0.5, Math.sin(k.wild) * 0.5, 0.05); }, fill: (k) => { k.add("rice"); k.help(); }, saffron: (k) => k.pour(0, 0, 0.05), wait: (k) => k.lift() });
  assert.equal(d.stars, 1); assert.ok(d.peeks > 0 && d.splashes > 0); for (const m of Object.values(d.marks)) assert.ok(m >= 0 && m <= 1);
});

test("the pot is filled in the right order, and every cut counts", () => {
  const d = new Biryani(); assert.equal(d.add("rice"), false); for (let i = 0; i < SLICES - 1; i++) d.cut(0.3); assert.equal(d.slices, SLICES); assert.equal(d.step, "fry"); assert.ok(d.edges.every((e, i) => !i || e - d.edges[i - 1] > 0.05)); d.go("fill"); assert.equal(d.add("rice"), false); assert.ok(d.news().some((e) => e.type === "early")); for (const f of FIRST) assert.ok(d.add(f)); assert.equal(d.add(FIRST[0]), false); assert.ok(d.add("rice")); assert.equal(d.step, "saffron");
});

test("a pot cooked by hand feeds more people", () => {
  const plates = (cooked) => new Rush({ kind: "after", day: 1, cooked }).pots.biryani.plates; assert.equal(plates(), 6); assert.deepEqual([1, 2, 3].map((n) => plates({ biryani: n })), [8, 10, 12]);
});
