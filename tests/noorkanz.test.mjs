// The NoorKanz page for businesses, at /NoorKanzconsultancy/.
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import test from "node:test";
import { HOURS, PER_WEEK } from "../server/times.ts";
import { SESSION } from "../src/data/market.ts";
import { CONTACT_EMAIL } from "../src/data/plans.ts";

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8");
const page = read("public/NoorKanzconsultancy/index.html"), game = read("public/NoorKanzconsultancy/game.js"), source = read("noorkanz/src/game.js");

test("the built page has today's price, hours and email", () => {
  const again = "Run npm run build in the noorkanz folder.";
  assert.ok(page.includes(`Pay $${SESSION.price / 100} and pick a time`), again);
  assert.ok(page.includes(`for ${SESSION.minutes} minutes`), again);
  assert.ok(page.includes(`starting at ${HOURS.join(" or ")} am Central`) && page.includes(`${PER_WEEK} sessions a week`), again);
  assert.ok(page.includes(`data-mail="${CONTACT_EMAIL}"`) && page.includes(`mailto:${CONTACT_EMAIL}`), again);
  assert.ok(!/\{\{|\[[A-Z][A-Z ]{4,}\]/.test(page), "a blank was left on the page");
});

test("the built game is not a testing copy, and matches its source", () => {
  assert.ok(!game.includes("__shop"), "build it without a folder name");
  for (const line of [...source.matchAll(/fix:'([^']+)'/g)].map((m) => m[1])) assert.ok(game.includes(line), `Build the page again. Missing: ${line}`);
});

test("every link and picture on the page exists on this site", () => {
  const known = { "/play/": (p) => read("src/data/games.ts").includes(`slug: "${p.split("/")[2]}"`) };
  for (const [, to] of page.matchAll(/(?:href|src)="(\/[^"#]*)/g)) {
    if (to === "/") continue;
    const start = Object.keys(known).find((k) => to.startsWith(k));
    assert.ok(start ? known[start](to) : existsSync(new URL(`public${to}`, root)) || existsSync(new URL(`src/app${to}page.tsx`, root)), to);
  }
  for (const [, id] of page.matchAll(/href="#([^"]+)"/g)) assert.ok(page.includes(`id="${id}"`), `#${id}`);
  assert.ok(existsSync(new URL("public/images/noorkanz-share.jpg", root)));
});

test("the page saves nothing, loads nothing from outside, and contacts nobody else", () => {
  for (const file of readdirSync(new URL("noorkanz/src/", root)).filter((f) => f.endsWith(".js"))) assert.doesNotMatch(read("noorkanz/src/" + file), /localStorage|indexedDB|document\.cookie/, file);
  assert.doesNotMatch(page, /(?:src|<link rel="stylesheet" href)="https?:/);
  for (const [, host] of (page + source).matchAll(/href=["'`$(#)\w.]*["'`]?https:\/\/([^/"'`]+)/g)) assert.ok(["calendar.google.com", "noorslanterns.com"].includes(host), host);
});

test("the game says what is true: ten techniques, 32,600 clumps, and a demonstration", () => {
  assert.match(read("noorkanz/src/scene.js"), /MOSS=32600/);
  const how = source.slice(source.indexOf("const HOW=["), source.indexOf("let layer="));
  for (const words of ["Procedural noise", "Softbox key light", "Bump mapping", "Instance scattering", "Roughness variation", "Water refraction", "Practical lights", "Volumetric steam", "Depth of field", "Bloom + colour grade"]) assert.ok(how.includes(words), words);
  assert.match(page, /The lantern run is a demonstration/);
  assert.match(page, /Skip the game/);
});

test("children only reach it through the grown-up question, and never from a game page", () => {
  const link = read("src/components/BusinessLink.tsx");
  assert.match(link, /startsWith\("\/play\/"\)\) return null/);
  assert.match(link, /<GrownUpGate[\s\S]*NoorKanzconsultancy[\s\S]*<\/GrownUpGate>/);
  for (const file of readdirSync(new URL("src", root), { recursive: true }).filter((f) => /\.tsx?$/.test(f) && !/BusinessLink|FindGame/.test(f))) assert.doesNotMatch(read("src/" + file), /NoorKanzconsultancy/, file);
});
