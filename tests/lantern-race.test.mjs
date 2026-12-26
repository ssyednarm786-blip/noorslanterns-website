import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { getGame } from "../src/data/games.ts";

const file = (name) => readFileSync(new URL("../public/games/lantern-race/" + name, import.meta.url), "utf8");
const page = {};
new Function("window", file("questions.js") + file("match.js"))(page);
const { LANTERN_BOARDS: boards, LanternMatch: match } = page;
// The game teaches the matcher every real word first, so that one real answer is never taken for a slip of another.
for (const b of boards) match.learn([...b.wrong.map((w) => w.say), ...b.answers.flatMap((a) => [a.say, ...(a.also ? a.also.split(",") : [])])]);

test("every Lantern Race question is complete and every answer has a source", () => {
  assert.equal(new Set(boards.map((b) => b.id)).size, boards.length, "Two questions share an id");
  for (const b of boards) {
    assert.ok(b.level >= 1 && b.level <= 5 && ["quran", "hadith"].includes(b.topic), b.id);
    assert.ok(b.answers.length >= b.find && b.wrong.length >= 6, `${b.id} needs more answers or wrong tiles`);
    for (const w of b.wrong) assert.ok(w.say && w.why, `${b.id}: every wrong tile needs a reason`);
    for (const a of b.answers) {
      assert.match(a.from, /^(Quran \d+(:\d+)?|(Bukhari|Muslim|Abu Dawud|Tirmidhi) \d+|Seerah of Ibn Hisham)$/, `${b.id}: ${a.say}`);
      assert.ok([10, 20, 30].includes(a.points) && a.why, `${b.id}: ${a.say}`);
    }
  }
  // A race uses three boards, so each level needs three of each kind.
  for (let level = 1; level <= 5; level++) for (const topic of ["quran", "hadith"]) assert.ok(boards.filter((b) => b.level === level && b.topic === topic).length >= 3);
});

test("right answers are accepted and wrong tiles are not", () => {
  for (const b of boards) {
    for (const a of b.answers)
      for (const word of [a.say, ...(a.also ? a.also.split(",") : [])]) assert.ok(match.match(word, b.answers, b.exact).includes(a), `${b.id}: "${word}" should count as ${a.say}`);
    for (const w of b.wrong) assert.equal(match.match(w.say, b.answers, b.exact).length, 0, `${b.id}: the wrong tile "${w.say}" counts as right`);
  }
});

test("Lantern Race asks the site only for quests it knows", () => {
  const quests = getGame("lantern-race").quests.map((q) => q.id);
  const places = [...file("game.js").matchAll(/\{ id: "([a-z]+)", name/g)].map((m) => "win-" + m[1]);
  const sent = [...file("game.js").matchAll(/quest\("([a-z0-9-]+)"\)/g)].map((m) => m[1]);
  assert.deepEqual([...new Set([...sent, ...places])].sort(), quests.sort());
});
