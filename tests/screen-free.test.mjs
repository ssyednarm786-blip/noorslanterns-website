import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import test from "node:test";
import { AGE, BY_AGE, CARDS, CHOKING, TRAYS, aloud } from "../src/data/trays.ts";

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8");
const lists = JSON.parse(read("src/data/screen-free-lists.json"));
const files = (dir) => readdirSync(new URL(dir, root), { recursive: true }).filter((f) => /\.tsx?$/.test(f)).map((f) => [`${dir}/${f}`, read(`${dir}/${f}`)]);
const pages = [...files("src/app/screen-free"), ...files("src/app/calm"), ...files("src/components/screen-free"), ["src/data/trays.ts", read("src/data/trays.ts")]];
const words = (t) => [t.goal, t.skill, t.title, t.prophet, ...t.story.map((l) => l.say), ...t.materials, ...t.setup, ...t.steps, t.tidy, t.corrects, t.question, t.questionNote, t.deed, ...t.safety.flatMap((s) => [s.what, s.how]), ...t.review, t.forParents ?? ""];

test("there is a complete tray for Adam, Nuh, Hud and Yunus (AS)", () => {
  assert.deepEqual(TRAYS.map((t) => t.id), ["adam", "nuh", "hud", "yunus"]);
  assert.match(AGE, /3 to 6/);
  for (const t of TRAYS) {
    for (const key of ["goal", "skill", "tidy", "corrects", "question", "deed"]) assert.ok(t[key], `${t.id}: ${key}`);
    for (const key of ["materials", "setup", "steps", "review", "story"]) assert.ok(t[key].length > 1, `${t.id}: ${key}`);
    assert.ok(t.safety.some((s) => s.what === "Choking" && s.how.includes(CHOKING)), `${t.id} has no choking note`);
    assert.equal((t.question.match(/\?/g) ?? []).length, 1, `${t.id} asks one question`);
  }
});

test("every prophet's name in a tray has (AS) after it", () => {
  for (const t of TRAYS) for (const text of words(t))
    for (const m of text.matchAll(/\b(Adam|Nuh|Hud|Yunus)\b(?!’s people)/g)) assert.match(text.slice(m.index + m[0].length), /^ \(AS\)/, `${t.id}: ${text}`);
});

test("every story point has a source on quran.com, except the last line that leads to the activity", () => {
  for (const t of TRAYS) for (const line of t.story.slice(0, -1)) {
    assert.ok(line.from?.length, `${t.id}: ${line.say}`);
    for (const s of line.from) assert.match(s.href, /^https:\/\/quran\.com\/\d+/);
  }
});

test("the quiet pages give no rewards and never claim to be certified", () => {
  for (const [file, text] of pages) {
    assert.ok(!/certified/i.test(text.replace(/^\s*(\/\/|\/?\*).*$/gm, "")), `${file} says certified`);
    assert.ok(!/useGems|completeQuest|addGems/.test(text), `${file} has gems`);
  }
});

test("the voice says the greeting in words", () => {
  assert.equal(aloud("Allah made Adam (AS). Then Adam (AS) spoke."), "Allah made Adam, peace be upon him. Then Adam, peace be upon him, spoke.");
  for (const t of TRAYS) for (const l of t.story) assert.ok(!/\(AS\)|,[.,!?]/.test(aloud(l.say)), l.say);
});

test("the printables hold 25 prophets, all 99 Names, and nine things that are drawn", () => {
  assert.equal(new Set(lists.prophets.map((p) => p.id)).size, 25);
  assert.deepEqual(lists.names.map((n) => n.n), Array.from({ length: 99 }, (_, i) => i + 1));
  for (const key of ["arabic", "latin", "meaning", "mission"]) assert.equal(new Set(lists.names.map((n) => n[key])).size, 99, `no two cards share a ${key}`);
  for (const n of lists.names) {
    assert.match(n.arabic, /^(ال|مالك ال|ذو ال)[\u0621-\u064a ]+$/, `${n.latin}: Arabic letters only, without marks, like the first 20`);
    assert.ok(n.meaning.length <= 42 && n.mission.length <= 68, `${n.latin}: too long for its card`);
  }
  assert.deepEqual([1, 20, 21, 67, 99].map((i) => lists.names[i - 1].latin), ["Ar-Rahman", "Al-Qabid", "Al-Basit", "Al-Ahad", "As-Sabur"]);
  assert.match(read("src/app/screen-free/print/[sheet]/page.tsx"), /sheet === "names" && <Review>/, "the cards say where the list comes from, and how it is graded");
  const drawings = read("src/components/screen-free/Things.tsx");
  assert.equal(CARDS.length, 9);
  for (const id of [...CARDS.map((c) => c.id), ...TRAYS.flatMap((t) => t.things)]) assert.ok(drawings.includes(`  ${id}: <>`), `${id} has no drawing`);
  for (const { ideas } of BY_AGE) assert.ok(ideas.length >= 3);
});
