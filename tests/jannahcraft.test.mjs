import assert from "node:assert/strict";
import { existsSync } from "node:fs";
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

test("every JannahCraft piece is earned exactly once", () => {
  const given = [...START, ...DEEDS.flatMap((d) => d.gives), ...Object.values(KEEPSAKES)];
  assert.deepEqual([...given].sort(), PIECES.map((p) => p.id).sort());
});

test("every religious account in JannahCraft has a source", () => {
  const sources = [...Object.values(CARDS).map((c) => c[1]), ...Object.values(STORIES).map((s) => s.refs), ...KIND_SOURCES.map((k) => k[1]), ...STAGES.flatMap((s) => s.all.map((a) => a[1]))];
  for (const s of sources) for (const r of refs(s)) assert.match(r.t, /^(Quran \d+:\d+(-\d+)?|(Bukhari|Muslim|Tirmidhi|Abu Dawud|Ibn Majah) \d+)$/);
  for (const p of PIECES.filter((q) => q.card)) assert.ok(CARDS[p.id], `${p.id} has no card`);
});
