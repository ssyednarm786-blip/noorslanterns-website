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

test("only adults open Before the Bridge, and it locks again every time", () => {
  assert.equal(getGame("before-the-bridge").adultsOnly, true);
  assert.match(page, /<section[^>]*id="gate"[^]*Adults only/);
  assert.match(game, /show\('title',0\);show\('gate',1\);\s*\}/, "the lock is shown whenever the game loads");
  assert.doesNotMatch(game, /set\(\{open:/, "an unlocked game must not be remembered");
  assert.doesNotMatch(page, /<form/, "the player's frame blocks forms");
});

test("the lock never saves a birth year, and reads the family PIN the way the site saves it", () => {
  assert.deepEqual([...game.matchAll(/setItem\('btb-wait',([^)]+)\)/g)].map((m) => m[1]), ["until"]);
  const store = readFileSync(new URL("../src/lib/store.ts", import.meta.url), "utf8");
  assert.match(store, /const KEY = "noors-lanterns"/);
  assert.match(store, /digest\("SHA-256", new TextEncoder\(\)\.encode\(salt \+ pin\)\)/);
  assert.match(game, /digest\('SHA-256',new TextEncoder\(\)\.encode\(p\.salt\+typed\)\)/);
});

test("the parent dashboard never suggests an adults-only game to a child", () => {
  assert.match(readFileSync(new URL("../src/components/ParentDashboard.tsx", import.meta.url), "utf8"), /const next = GAMES\.filter\(\(g\) => !g\.adultsOnly\)/);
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
