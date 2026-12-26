import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { STAGES, refs } from "../jannahcraft/src/content.js";
import { CARDS, DEEDS, KEEPSAKES, KIND_SOURCES, PLACES, STORIES } from "../jannahcraft/src/craft.js";
import { PIECES, START } from "../jannahcraft/src/pieces.js";
import { getGame } from "../src/data/games.ts";

test("JannahCraft reports only quests the site knows, and all of them", () => {
  const game = [...DEEDS.map((d) => d.id), ...PLACES.map((p) => p.quest), ...STAGES.map((s) => s.id)];
  assert.deepEqual(getGame("jannahcraft").quests.map((q) => q.id).sort(), game.sort());
  assert.ok(existsSync(new URL("../public/games/jannahcraft/index.html", import.meta.url)));
});

test("a wrong answer in JannahCraft always says why", () => {
  for (const d of DEEDS) {
    for (const [item, , name, why] of d.run[1]?.items ?? []) assert.ok(name && why, `${d.id}: ${item} needs a name and a reason`);
    // The first step can never be too early, so it needs no reason.
    for (const [step, , why] of (d.run[1]?.steps ?? []).slice(1)) assert.ok(why, `${d.id}: ${step} needs a reason`);
  }
});

test("every JannahCraft piece is earned exactly once", () => {
  const given = [...START, ...DEEDS.flatMap((d) => d.gives), ...Object.values(KEEPSAKES)];
  assert.deepEqual([...given].sort(), PIECES.map((p) => p.id).sort());
});

test("every religious account in JannahCraft has a source", () => {
  const sources = [...Object.values(CARDS).map((c) => c[1]), ...Object.values(STORIES).map((s) => s.refs), ...KIND_SOURCES.map((k) => k[1]), ...STAGES.flatMap((s) => s.all.map((a) => a[1]))];
  for (const s of sources) for (const r of refs(s)) assert.match(r.t, /^(Quran \d+:\d+(-\d+)?|(Bukhari|Muslim|Tirmidhi|Abu Dawud|Ibn Majah) \d+)$/);
  for (const p of PIECES.filter((q) => q.card)) assert.ok(CARDS[p.id], `${p.id} has no card`);
});

test("every line in JannahCraft has Arabic", () => {
  const ar = new Map(readFileSync(new URL("../jannahcraft/src/ar.txt", import.meta.url), "utf8").split("\n").filter((l) => l && !l.startsWith("#")).map((l) => l.split(" => ")));
  const REAL = " Ours is a little one. The real one is more beautiful than anything we can build.";
  const lines = [
    ...DEEDS.flatMap((d) => [d.name, d.learns, d.skill, d.home, d.who, d.see, d.ask, d.thanks, d.feel, d.run[1]?.title, d.run[1]?.note, ...(d.run[1]?.steps ?? []).flatMap((s) => s.slice(1)), ...(d.run[1]?.bins ?? []), ...(d.run[1]?.items ?? []).flatMap((i) => i.slice(2))]),
    ...PLACES.flatMap((p) => [p.name, p.about]), ...PIECES.map((p) => p.n), ...Object.values(CARDS).map((c) => c[0].replace(REAL, "")), ...Object.values(STORIES).flatMap((s) => [s.title, s.sub, ...s.tell]),
    ...STAGES.flatMap((s) => [s.title, s.stage, s.ask, s.verse?.say, ...s.tell.map((t) => t[0]), ...s.all.map((a) => a[0])]),
  ].filter(Boolean);
  for (const l of lines) assert.match(ar.get(l) ?? "", /[\u0600-\u06ff]/, `No Arabic for: ${l}`);
});

test("the end of Path of Light leads to a game the site knows", () => {
  const next = readFileSync(new URL("../public/games/jannahcraft/game.js", import.meta.url), "utf8").match(/openGame\("([a-z-]+)"\)/)[1];
  assert.ok(getGame(next));
  assert.ok(existsSync(new URL(`../public/games/${next}/index.html`, import.meta.url)));
});

test("JannahCraft uses no form, because the player's frame blocks them", () => {
  assert.doesNotMatch(readFileSync(new URL("../public/games/jannahcraft/index.html", import.meta.url), "utf8"), /<form/);
});
