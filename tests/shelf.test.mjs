import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { GAMES } from "../src/data/games.ts";
import { MOVE, MOVES, TRAYS } from "../src/data/shelf.ts";

const root = new URL("../", import.meta.url), read = (f) => readFileSync(new URL(f, root), "utf8");
const trays = Object.entries(TRAYS);

test("every game for children has a tray, and a game for adults never stands on the shelf", () => {
  for (const g of GAMES) assert.equal(g.slug in TRAYS, !g.adultsOnly, `${g.slug}: see "Give it a tray" in docs/add-a-game.md`);
  for (const [id] of trays) assert.ok(id === MOVE || GAMES.some((g) => g.slug === id), `${id} is not a game in games.ts`);
});

test("every tray has its picture, and something to do with real hands", () => {
  for (const [id, t] of trays) {
    assert.ok(existsSync(new URL("public" + t.photo, root)), t.photo);
    assert.ok(t.label && t.alt, id);
    if (id === MOVE) continue;
    assert.ok(t.hands.what && t.hands.how, `${id} has nothing to do off screen`);
    assert.ok(t.learns, `${id} does not say what it teaches, for the Parents page`);
    assert.ok(existsSync(new URL(`public/images/shelf/small-${id}.webp`, root)), `${id} has no small picture for the Parents page. Run scripts/small-trays.py`);
  }
  assert.ok(MOVES.length >= 4);
  for (const size of ["desk", "phone"]) for (const kind of ["", "-empty"]) assert.ok(existsSync(new URL(`public/images/shelf/${size}${kind}.webp`, root)), size + kind);
});

test("no two trays share a space", () => {
  for (const size of ["wide", "tall"]) for (const [id, t] of trays) {
    const [l, top, r, b] = t[size];
    assert.ok(l >= 0 && top >= 0 && r <= 100 && b <= 100 && l < r && top < b, `${id} ${size}`);
    for (const [other, o] of trays) if (other !== id) assert.ok(r <= o[size][0] || o[size][2] <= l || b <= o[size][1] || o[size][3] <= top, `${id} and ${other} overlap in the ${size} picture`);
  }
});

test("the shelf shows no age, and a prophet's name would have (AS)", () => {
  const words = JSON.stringify(TRAYS) + read("src/components/shelf/LearningShelf.tsx");
  assert.doesNotMatch(words, /\bages? (of )?\d|\d ?\+ years|\d years old|"\d+\+"/i);
  assert.match(words, /The prophets \(AS\) are never shown/);
});

test("the home page keeps its promises to parents", () => {
  const page = read("src/components/shelf/LearningShelf.tsx"), foot = read("src/components/shelf/ShelfFoot.tsx");
  assert.match(foot, /home && .*POLICIES_UPDATED/, "the policies promise a note on the home page when they change");
  // The home page stays as the owner approved it. Longer notes belong on the Parents page.
  assert.deepEqual([...page.slice(page.indexOf("shelf-gems")).matchAll(/<h2>(.*?)<\/h2>/g)].map((m) => m[1]), ["Noor Gems are golden beads", "Less screen, if you like", "Safe to leave open", "Why the games are free"]);
  assert.equal((page.slice(page.indexOf("shelf-gems")).match(/<Link /g) ?? []).length, 1, "one button, For parents");
  for (const key of ["dim", "big", "muted"]) assert.ok(foot.includes(`"${key}"`), key);
  // The owner asked for one link in the foot. Everything else is on the page behind it.
  assert.equal((foot.match(/<(Link|a) /g) ?? []).length, 1, "the foot has one link. Put a new one in src/app/help/page.tsx");
  const help = read("src/app/help/page.tsx");
  for (const page of ["about", "privacy", "support", "terms", "cookies", "screen-free", "subscribe", "work-with-me", "shop/refunds", "shop/license", "shop/my-links"]) assert.ok(help.includes(`href="/${page}/"`), page);
  for (const part of ["BusinessLink", "ReportButton", "FanoosButton"]) assert.ok(help.includes(`<${part} />`), part);
  assert.match(help, /mailto:/); assert.match(help, /className="not-in-app">\s*<h2 id="help-shop"/, "the app has no Shop");
});

test("the menu is never behind anything, never stays open on the next page, and is the same everywhere on a phone", () => {
  const top = read("src/components/shelf/ShelfTop.tsx"), css = ["shelf", "explorer", "pages", "shop", "parents", "quiet"].map((f) => { try { return read(`src/app/${f}.css`); } catch { return ""; } }).join("\n");
  const own = Number(css.match(/\.shelf-top \{[^}]*z-index: (\d+)/)[1]);
  const others = [...css.matchAll(/([^{}]*)\{[^{}]*z-index: (-?\d+)/g)].filter(([, who]) => !who.includes(".shelf-top")).map((m) => Number(m[2]));
  assert.ok(others.every((z) => z < own), `the menu (${own}) must be above ${Math.max(...others)}`);
  assert.match(top, /useEffect\(\(\) => setMenu\(false\), \[path\]\)/);
  assert.match(top, /shop \|\| back \? "shelf-more" : ""/, "Log in is in the phone menu on every page");
});

test("the doll keeps its head while a new color loads", () => {
  const doll = read("src/components/Doll.tsx");
  assert.match(doll, /<img key=\{place\}/, "one picture for each place. A key by color would take the head away until the next one has loaded");
});
