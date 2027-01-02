// The pages in The Learning Shelf look that have no test file of their own.
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import test from "node:test";
import { GAMES } from "../src/data/games.ts";
import { TRAYS } from "../src/data/shelf.ts";

const at = (f) => new URL("../" + f, import.meta.url), read = (f) => readFileSync(at(f), "utf8");
const code = readdirSync(at("src"), { recursive: true }).filter((f) => /\.(tsx?|css)$/.test(f)).map((f) => [`src/${f}`, read(`src/${f}`)]);
const play = read("src/app/play/[slug]/page.tsx"), player = read("src/components/play/PlayerView.tsx");

test("every picture that the pages name is in the project", () => {
  for (const [file, text] of code) for (const [, path] of text.matchAll(/["'(](\/(?:images|fonts)\/[\w./-]+\.\w+)["')]/g)) assert.ok(existsSync(at("public" + path)), `${file}: ${path}`);
});

test("the older look is gone, so no page can fall back to it", () => {
  for (const [file, text] of code) assert.doesNotMatch(text, /pixelify|rubik|btn-green|className="(town|rail|plot|turf|grass)/i, file);
});

test("a game's page has the game first, then what to do on the screen and in the hands", () => {
  const order = ["<PlayerView", "On the screen", "How to play", "In your hands", "Beads to earn", "What it teaches", "Finished?"].map((w) => play.indexOf(w));
  assert.ok(order.every((n, i) => n > 0 && (!i || n > order[i - 1])), order.join());
  assert.match(play, /Nothing starts by itself/);
  assert.doesNotMatch(play + player, /\/shop\/|\/subscribe\/|stripe/i, "nothing is for sale beside a game");
});

test("beads are shown in whole bars of ten, and the game for adults has no tray", () => {
  for (const g of GAMES) for (const q of g.quests) assert.equal(q.gems % 10, 0, `${g.slug} ${q.id}`);
  for (const g of GAMES.filter((x) => x.adultsOnly)) assert.ok(!(g.slug in TRAYS));
  assert.match(play, /tray \? "Put the tray back" : "Back to the shelf"/);
});

test("Subscribe says when it renews, how to stop, and that it is not a donation", () => {
  const page = read("src/app/subscribe/page.tsx");
  for (const words of ["Renews every month until you cancel", "Cancel any time at", "not a charitable donation", "terms and conditions", "I&rsquo;m the founder of"]) assert.ok(page.includes(words), words);
  assert.doesNotMatch(page, /director|designer/i, "the founder asked for one title here");
  assert.equal(page.match(/href=\{link\}/g).length, 1);
  assert.ok(page.indexOf("href={link}") > page.indexOf("<GrownUpButton"));
});

test("no picture shows a person", () => {
  for (const page of ["about", "subscribe", "work-with-me", "support", "screen-free"]) for (const [, alt] of read(`src/app/${page}/page.tsx`).matchAll(/alt="([^"]+)"/g)) assert.doesNotMatch(alt, /\b(person|man|woman|boy|girl|child|face)\b/i, alt);
});
