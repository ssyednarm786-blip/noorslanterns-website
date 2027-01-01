import { createHash } from "node:crypto";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { gunzipSync } from "node:zlib";
import { seed } from "../scripts/make-seed.mjs";
import { NAME_FIRST, NAME_SECOND } from "../src/data/explorer.ts";
import { CATEGORIES, GAMES } from "../src/data/games.ts";
import { ITEMS, SLOTS } from "../src/data/shop.ts";
import { usableLink } from "../src/lib/subscribe.ts";
import { gemsForLevel, levelFor } from "../src/lib/level.ts";

const root = new URL("../", import.meta.url);
const unique = (list) => new Set(list).size === list.length;

test("games are complete and have their own addresses", () => {
  assert.ok(unique(GAMES.map((g) => g.slug)));
  for (const g of GAMES) {
    assert.match(g.slug, /^[a-z0-9]+(-[a-z0-9]+)*$/);
    assert.ok(existsSync(new URL("public" + g.image, root)), `${g.image} is missing`);
    assert.ok(g.categories.length && g.categories.every((c) => CATEGORIES.some((x) => x.id === c)));
    assert.ok(unique(g.quests.map((q) => q.id)), `${g.slug} uses a quest id twice`);
    for (const q of g.quests) assert.ok(Number.isInteger(q.gems) && q.gems > 0 && q.gems <= 100, `${q.id} pays an odd number of gems`);
  }
});

test("every KanzQuest story pays gems, and is really in the game", () => {
  const stories = GAMES.find((g) => g.slug === "kanzquest").quests.filter((q) => q.id.startsWith("story-"));
  assert.equal(stories.length, 25);
  assert.ok(stories.every((q) => q.gems === 40), "every story pays the same");
  // The game's own list of stories is stored as plain text inside the packed build.
  const game = gunzipSync(readFileSync(new URL("KanzQuest/game.bin", root))).toString("latin1");
  for (const q of stories) assert.match(game, new RegExp(`"id":\\s*"${q.id.slice(6)}"`), `${q.id} is not a story in the game`);
});

test("the list of surfaces belongs to this KanzQuest build", () => {
  // Without the right list, a story takes up to a minute to open in Chrome or Edge on Windows.
  const game = gunzipSync(readFileSync(new URL("KanzQuest/game.bin", root)));
  const list = JSON.parse(gunzipSync(readFileSync(new URL("KanzQuest/surfaces.bin", root))).toString());
  assert.equal(list.game, createHash("sha256").update(game).digest("hex"), "surfaces.bin is from another build. Make it again with tools/web/collect.mjs in the game project");
  assert.ok(list.first > 0 && list.first <= list.programs.length);
  const code = (runs) => runs.flatMap((at, i) => (i % 2 ? [] : list.lines.slice(at, at + runs[i + 1]))).join("\n");
  for (const [vertex, fragment] of list.programs) {
    assert.match(code(vertex), /void main/);
    assert.match(code(fragment), /void main/);
  }
});

test("no game shows an age", () => {
  const seen = [JSON.stringify(GAMES), ...["public/games/lantern-race/game.js", "public/games/jannahcraft/index.html", "public/games/jannahcraft/game.js", "public/games/before-the-bridge/index.html", "public/games/before-the-bridge/game.js", "public/games/ramadan-bazaar/index.html", "public/games/ramadan-bazaar/game.js", "public/games/quran-garden/index.html", "public/games/quran-garden/game.js"].map((f) => readFileSync(new URL(f, root), "utf8"))];
  for (const text of seen) assert.doesNotMatch(text, /\bages? (of )?\d|\d ?\+ years|\d years old|"\d+\+"/i);
});

test("every slot in the shop has something free", () => {
  assert.ok(unique(ITEMS.map((i) => i.id)));
  for (const s of SLOTS) assert.ok(ITEMS.some((i) => i.slot === s.id && i.price === 0), s.id);
});

test("lantern levels", () => {
  assert.deepEqual([1, 2, 3, 4, 5].map(gemsForLevel), [0, 50, 120, 210, 320]);
  assert.equal(levelFor(0).level, 1);
  assert.equal(levelFor(49).level, 1);
  assert.equal(levelFor(50).level, 2);
  assert.equal(levelFor(180).level, 3);
});

test("the database seed and name lists match the site", () => {
  assert.equal(readFileSync(new URL("supabase/seed.sql", root), "utf8").replaceAll("\r\n", "\n"), seed(), "Run: npm run make-seed");
  const schema = readFileSync(new URL("supabase/schema.sql", root), "utf8");
  for (const list of [NAME_FIRST, NAME_SECOND]) assert.ok(schema.includes(list.map((n) => `'${n}'`).join(", ")), "The names in schema.sql and explorer.ts are different");
});

test("subscribing only works with a live link", () => {
  assert.equal(usableLink("https://buy.stripe.com/abc123"), "https://buy.stripe.com/abc123");
  for (const bad of ["", undefined, "https://buy.stripe.com/test_abc123", "http://buy.stripe.com/abc", "javascript:alert(1)"]) assert.equal(usableLink(bad), null);
});

test("a game is never given a payment link", () => {
  assert.ok(!/tip-link|stripe|checkout/i.test(readFileSync(new URL("scripts/game-shell.html", root), "utf8")));
});
