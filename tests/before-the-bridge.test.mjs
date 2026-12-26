import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { getGame } from "../src/data/games.ts";

const file = (name) => readFileSync(new URL("../public/games/before-the-bridge/" + name, import.meta.url), "utf8");
const [page, style, game] = ["index.html", "style.css", "game.js"].map(file);

test("Before the Bridge asks the site only for quests it knows, and all of them", () => {
  const sent = [...game.match(/const QUESTS=\[([^\]]+)\]/)[1].matchAll(/'([a-z-]+)'/g)].map((m) => m[1]);
  assert.deepEqual(sent, getGame("before-the-bridge").quests.map((q) => q.id));
});

test("a grown-up opens Before the Bridge, without a form, because the player's frame blocks them", () => {
  assert.match(page, /<section[^>]*id="gate"/);
  assert.match(game, /if\(!AF\.store\.get\(\)\.open\)/);
  assert.doesNotMatch(page, /<form/);
});

test("Before the Bridge loads nothing from other websites", () => {
  for (const m of page.matchAll(/<(?:script|link|img)[^>]*(?:src|href)="([^"]+)"/g)) assert.doesNotMatch(m[1], /^(https?:)?\/\//);
  assert.doesNotMatch(style, /url\(["']?(https?:)?\/\//);
});

test("all 14 trials have a reason, a reminder and a source", () => {
  const list = game.slice(game.indexOf("const TR=["), game.indexOf("AF.TR=TR"));
  const trials = list.split("\n").filter((l) => l.startsWith("{n:"));
  assert.equal(trials.length, 14);
  for (const t of trials) assert.match(t, /n:'[^']+',w:'[^']+',s:\[[QH]\(.+\)\],r:'[^']+'/, t.slice(0, 40));
});
