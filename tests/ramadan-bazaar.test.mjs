import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { gunzipSync } from "node:zlib";
import { getGame } from "../src/data/games.ts";

const root = new URL("../", import.meta.url), game = new URL("public/games/ramadan-bazaar/", root);
const read = (f) => readFileSync(new URL(f, game)), pack = gunzipSync(read("game.bin")).toString("latin1");

test("Ramadan Bazaar is the Godot game, whole and undamaged", () => {
  assert.equal(pack.slice(0, 4), "GDPC");
  assert.equal(gunzipSync(read("engine.bin")).subarray(0, 4).toString("latin1"), "\0asm");
  for (const f of ["engine.bin", "game.bin"]) assert.ok(read(f).length < 25 * 1024 * 1024, `${f} is too big for Cloudflare Pages`);
  const page = read("index.html").toString();
  assert.match(page, /<title>Ramadan Bazaar<\/title>/); assert.match(page, /noor-bridge\.js/); assert.match(page, /adapter\.js/);
  assert.ok(!existsSync(new URL("game.js", game)), "files of the first version are still here");
});

test("the card promises what is in the game", () => {
  const has = (folder) => new Set(pack.match(new RegExp(`data/${folder}/\\w+\\.tres`, "g"))).size, { description, goals } = getGame("ramadan-bazaar");
  assert.equal(has("levels"), 10); assert.match(description, /^Ten nights/);
  assert.equal(has("foods"), 17); assert.ok(goals.some((g) => g.startsWith("Seventeen foods")));
});

test("Ramadan Bazaar loads nothing from other sites", () => {
  assert.doesNotMatch(read("index.html").toString() + read("adapter.js"), /<form|https?:\/\//);
});

test("Ramadan Bazaar lists quests only if the game can pay them", () => {
  const { quests } = getGame("ramadan-bazaar");
  if (quests.length) assert.match(pack + read("adapter.js"), /NoorBridge/);
});
