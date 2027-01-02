// The things the QA report of Dec 26, 2026 found, kept from coming back.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { GAMES } from "../src/data/games.ts";

const read = (path) => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const player = read("src/components/play/PlayerView.tsx");

test("each game's frame has its own name, so Back never shows another game", () => {
  assert.match(player, /<iframe key=\{game\.slug\} name=\{`game-\$\{game\.slug\}`\}/);
  assert.match(player, /location\.replace\(address\)/);
});

test("games that are not ready all say the same thing", () => {
  assert.deepEqual([...new Set(GAMES.map((g) => g.waiting))], ["Coming soon"]);
});

test("every game can be paused", () => {
  // The site's Pause button covers the game. A game with its own pause menu says so, and has one.
  for (const g of GAMES.filter((g) => g.ownPause)) assert.match(read(`public/games/${g.slug}/index.html`), /id="pz">Pause<|id="bPause"[^>]* aria-label="Pause"/);
  assert.match(read("scripts/game-shell.html"), /noor-bridge\.js" data-hold/, "KanzQuest cannot pause itself, so the bridge has to hold it");
  for (const slug of ["lantern-race", "jannahcraft", "before-the-bridge"]) assert.match(read(`public/games/${slug}/game.js`), /["'`]pause["'`]/, `${slug} does not listen for pause`);
  assert.match(read("public/games/lava-leap/js/main.js"), /onMessage\(\(type, on\) => \{ if \(type !== 'pause'\) return;/);
});

test("every game says when it is being played, so Back can ask first", () => {
  for (const file of ["scripts/game-shell.html", "public/games/lantern-race/game.js", "public/games/before-the-bridge/game.js", "public/games/jannahcraft/game.js", "public/games/lava-leap/js/main.js"]) assert.match(read(file), /\.?busy\(/, file);
});

test("Lantern Race and Before the Bridge keep an unfinished game", () => {
  assert.match(read("public/games/lantern-race/game.js"), /if \(save\.race && wake\(save\.race\)\) askCarryOn\(\); else home\(\);/);
  assert.match(read("public/games/before-the-bridge/game.js"), /const keep=\(id,o\)=>AF\.store\.set\(\{walk:/);
});

test("the helper is called Fanoos on the site, and games call their help Hint", () => {
  assert.match(read("src/components/shelf/ShelfFoot.tsx"), /<FanoosButton/); assert.match(read("src/components/FanoosButton.tsx"), /Ask Fanoos/);
  assert.doesNotMatch(read("public/games/jannahcraft/index.html") + read("jannahcraft/src/ar.txt"), /Ask Noor/);
});
