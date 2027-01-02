import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { same, sameDua } from "../quran-garden/check/same.mjs";
import { heard, spelled } from "../quran-garden/check/sounds.mjs";
import { KIND, Plot } from "../quran-garden/src/dig.js";
import { DUAS, TREES } from "../quran-garden/src/learn.js";
import { MAPS, PLAY } from "../quran-garden/src/maps.js";
import { MOST, mixUp, pieces } from "../quran-garden/src/page.js";
import { getGame } from "../src/data/games.ts";

const root = new URL("../", import.meta.url), read = (f) => readFileSync(new URL(f, root), "utf8"), game = "public/games/quran-garden/";
const shown = JSON.parse(read("quran-garden/src/surahs.json")), second = JSON.parse(read("quran-garden/check/second-copy.json"));
const AYAHS = { 1: 7, 114: 6, 113: 5, 112: 4, 111: 5, 110: 3, 109: 6, 108: 3, 107: 7, 106: 4, 105: 5, 103: 3 };

test("not one letter of the Quran text has changed", () => {
  const print = (o) => createHash("sha256").update(JSON.stringify(Object.keys(AYAHS).map((n) => [n, o[n]]))).digest("hex");
  assert.equal(print(shown), "d2dcf40960519f58bd2de4a1edac62efe593e6f92dacc4317ec160bb75531ddd", "src/surahs.json has changed. Never edit it by hand: run bring-quran.mjs.");
  assert.equal(print(second), "c67b0705b80dc38456173078708cf985ad491ad3d9e108a4a8a71b1349bcc473", "check/second-copy.json has changed.");
});

test("the two copies of the Quran text agree, letter by letter", () => {
  assert.deepEqual(Object.keys(shown).sort(), Object.keys(AYAHS).sort());
  for (const [n, count] of Object.entries(AYAHS)) { assert.equal(shown[n].length, count, `surah ${n}`); assert.equal(second[n].length, count); shown[n].forEach((t, i) => assert.equal(same(t), same(second[n][i]), `surah ${n}, ayah ${i + 1}`)); }
  // The check itself has to notice one missing mark.
  assert.notEqual(same(shown[112][0]), same(shown[112][0].replace("\u06e1", "")));
});

test("not one letter of the duas has changed, and the other copies agree", () => {
  const duas = JSON.parse(read("quran-garden/src/duas.json")), others = JSON.parse(read("quran-garden/check/duas-other-copies.json")), print = (o) => createHash("sha256").update(JSON.stringify(o)).digest("hex");
  assert.equal(print(duas), "ad7b6f6bbddaf417e79ffbd023e756601e1097cc89713a8ce243f4cac6b65289", "src/duas.json has changed. Never edit it by hand: run bring-duas.mjs.");
  assert.equal(print(others), "b76f7ec240927a9f6b40b47b0e3c6f6e4cfd4a8c0f64617f940d5fcd4ca24445", "check/duas-other-copies.json has changed.");
  assert.deepEqual(DUAS.map((d) => d.id), Object.keys(duas)); const different = [];
  for (const [id, lines] of Object.entries(duas)) lines.forEach((t, i) => { if (id !== "before-eating") assert.equal(sameDua(others[id].api[i]), sameDua(t), id); t.split(" ").forEach((w, k) => { if (sameDua(w) !== sameDua(others[id].husn[i].split(" ")[k])) different.push(`${id} ${i + 1}.${k + 1}`); }); });
  assert.deepEqual(different, ["waking-up 1.2", "leaving-home 2.1"], "only these two words are written differently in Fortress of the Muslim, and REVIEW.md tells how");
  assert.notEqual(sameDua(duas["before-eating"][0]), sameDua(duas["before-eating"][0].replace("\u0650", "")));
});

test("the finished game holds the same Quran text, and shows it in a font that has every sign", () => {
  const code = read(game + "game.js"); for (const list of [...Object.values(shown), ...DUAS.map((d) => d.lines.map((a) => a.text))]) for (const t of list) assert.ok(code.includes(t), `the built game does not have: ${t}`);
  assert.match(read(game + "style.css"), /font-family:"Amiri Quran"/); assert.ok(existsSync(new URL(game + "amiri-quran.woff2", root)));
  assert.equal(Buffer.compare(readFileSync(new URL(game + "amiri-quran.woff2", root)), readFileSync(new URL("quran-garden/fonts/amiri-quran.woff2", root))), 0);
  assert.match(read(game + "style.css"), /font-family:"Amiri";/); assert.ok(existsSync(new URL(game + "amiri.woff2", root)));
  // Marks that this font draws differently from what the mushaf means.
  assert.doesNotMatch(JSON.stringify(shown), /[\u0656\u0657\u065e]/);
});

test("text is split only at spaces, and the pieces put back together are the line again", () => {
  for (const s of TREES) for (const [i, a] of s.lines.entries()) {
    assert.equal(a.words.join(" "), a.text); assert.equal(a.sounds.split(" ").length, a.words.length, `${s.name} ${i + 1} needs one English word for every Arabic word`);
    for (const most of Object.values(MOST)) { const p = pieces(a.words, most); assert.equal(p.join(" "), a.text); assert.ok(p.length <= most); const order = mixUp(p, i + s.seed); assert.deepEqual([...order].sort((x, y) => x - y), [...p.keys()]); if (new Set(p).size > 1) assert.notDeepEqual(order.map((k) => p[k]), p, "the tray must not be in order already"); }
  }
});

test("the English letters have the same sounds as the Arabic", () => {
  for (const s of TREES) s.lines.forEach((a, i) => assert.equal(spelled(a.sounds), heard(a.text), `${s.name} ${i + 1}: ${a.sounds}`));
});

test("every meaning and every dua is on the list with its source", () => {
  const review = read("quran-garden/REVIEW.md"); assert.match(review, /Every line below shows where it comes from/);
  for (const s of TREES) { assert.ok(review.includes(s.about), s.name); for (const a of s.lines) for (const t of [a.text, a.sounds, a.means, a.who || ""]) assert.ok(review.includes(t), `REVIEW.md does not have: ${t}`); }
  assert.equal(DUAS.length, 8); for (const d of DUAS) { assert.ok(d.from.length); for (const [name, link] of d.from) { assert.match(name, /^(Bukhari|Muslim|Tirmidhi|Abu Dawud) \d+$/); assert.match(link, /^https:\/\/sunnah\.com\//); assert.ok(review.includes(`[${name}](${link})`)); assert.ok(link.replace(/[a-z]$/, "").endsWith(":" + name.split(" ").at(-1)), "the link goes to another hadith"); } }
});

test("no computer voice ever reads the Quran or a dua", () => {
  const page = read("quran-garden/src/page.js"); assert.doesNotMatch(page, /readAloud|speechSynthesis|g\.voice/); assert.match(page, /export const RECITER = null/);
});

test("Quran Garden reports only quests the site knows, and all of them", () => {
  const ids = getGame("quran-garden").quests.map((q) => q.id); assert.deepEqual([...ids].sort(), [...TREES.map((t) => t.quest), "terrace-1", "terrace-2", "terrace-3", "terrace-4", "whole-garden"].sort());
  const app = read("quran-garden/src/app.js"); assert.match(app, /g\.quest\(`terrace-\$\{t \+ 1\}`\)/); assert.match(app, /g\.quest\("whole-garden"\)/); assert.ok(existsSync(new URL(game + "index.html", root)));
});

/** Digs along the way that Noor's hint shows, opens the gates on it, and lets the water run. */
function digAndRun(map, seconds) {
  const p = new Plot(map), from = [map.s]; for (const r of p.roots) { const w = p.way(r, from); assert.ok(w, "there is no way for the water"); for (let k = 0; k < w.length; k++) { if (k && Math.hypot(w[k][0] - w[k - 1][0], w[k][1] - w[k - 1][1]) < 0.6) p.dig(...w[k - 1], ...w[k]); for (const g of p.gates) if (!g.open && Math.hypot(g.x - w[k][0], g.z - w[k][1]) < 0.5) p.gate(g.x, g.z); from.push(w[k]); } p.dig(...w.at(-1), r.x, r.z); }
  let t = 0; for (; t < seconds && !p.done; t += 1 / 30) p.update(1 / 30); return [p, t];
}
test("all 60 digging places can be finished, and Noor's hint shows a way that works", () => {
  assert.deepEqual(Object.keys(MAPS).sort(), TREES.map((s) => s.id).sort());
  for (const [id, list] of Object.entries(MAPS)) { assert.equal(list.length, 3); list.forEach((map, k) => { assert.equal(map.f.length, 3); const [p, t] = digAndRun(map, 40); assert.ok(p.done, `${id} ${k + 1}: the water does not reach the tree`); assert.ok(t > 2, `${id} ${k + 1} is over at once`); }); }
});
test("rain never waters a tree by itself", () => {
  for (const map of Object.values(MAPS).flat().filter((m) => m.rain)) { const p = new Plot(map); for (let t = 0; t < 60; t += 1 / 30) p.update(1 / 30); assert.ok(p.roots.every((r) => r.drunk === 0)); assert.ok(p.water.every((w, i) => p.kind[i] !== KIND.SOIL || w < 0.03), "the rain makes a flood"); }
});
test("nothing happens without digging, and what is dug can be saved and opened again", () => {
  const map = MAPS["al-ikhlas"][0], still = new Plot(map); for (let t = 0; t < 20; t += 1 / 30) still.update(1 / 30); assert.equal(still.roots[0].drunk, 0);
  const [p] = digAndRun(map, 40), again = new Plot(map); again.unpack(p.pack()); assert.ok(again.gates[0].open); for (let t = 0; t < 40 && !again.done; t += 1 / 30) again.update(1 / 30); assert.ok(again.done, "a saved channel does not carry water any more"); assert.equal(again.pack().length, p.pack().length);
  for (const bad of ["", "junk", undefined, null]) new Plot(map).unpack(bad);
});
test("every flower and every tree stands where it can be reached", () => {
  for (const [id, list] of [...Object.entries(MAPS), ["play", [PLAY]]]) for (const map of list) { const p = new Plot(map); for (const f of p.flowers) assert.ok(f.cells.filter((i) => p.kind[i] === KIND.SOIL || p.kind[i] === KIND.LINED).length > 20, `${id}: a flower at ${f.x}, ${f.z} is shut in`); }
});

test("Quran Garden loads nothing from other sites and uses no form", () => {
  const page = read(game + "index.html") + read(game + "style.css"); assert.doesNotMatch(page, /<form|https?:\/\/(?!www\.w3\.org)/); assert.doesNotMatch(read(game + "game.js"), /fetch\(|XMLHttpRequest|WebSocket|sendBeacon/);
  assert.match(read(game + "LICENSES.txt"), /Tanzil Quran Text/); assert.match(read(game + "game.js"), /https:\/\/tanzil\.net/);
});
