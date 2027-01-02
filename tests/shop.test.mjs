import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import test from "node:test";
import { BUNDLES, PRODUCTS, PROPHETS, SESSION, STALLS } from "../src/data/market.ts";
import { PLAIN, WORDS } from "../src/data/market-words.ts";
import { allGentle, also, applySwap, doubles, entry, inside, money, sellable, separately, shared, swapFor, total } from "../src/lib/market.ts";
import { mailLink, missing, toMail } from "../src/lib/pre-order.ts";
import { ROOM_FIRST } from "../src/lib/room.ts";

const root = new URL("../", import.meta.url), read = (f) => readFileSync(new URL(f, root), "utf8");
const all = PRODUCTS.map((p) => p.id);

test("the stalls and the prices are the ones the owner chose", () => {
  assert.deepEqual(STALLS.map((s) => s.name), ["Print & Play", "Bundles", "Books", "Classes for teens", "For Grown-Ups"]);
  for (const p of PRODUCTS) assert.equal(p.price, { print: 299, books: 599 }[p.stall] ?? { "ai-teens": 3000, developers: 5000 }[p.id], p.id);
  assert.equal(PROPHETS.length, 25);
  const wanted = { "pack-library": ["$59.99", "$149.75"], "pack-first-four": ["$17.99", "$23.96"], "pack-rainy-day": ["$8.99", "$11.96"], "pack-ramadan-eid": ["$7.49", "$11.96"], "pack-duo": ["$60.00", "$80.00"] };
  assert.deepEqual(Object.fromEntries(BUNDLES.map((b) => [b.id, [money(b.price), money(separately(b))]])), wanted);
  for (const b of BUNDLES) assert.ok(b.price < separately(b) && b.items.every((i) => entry(i).price < b.price), `${b.id} costs less than its parts, and more than any one of them`);
  assert.equal(SESSION.price, 9900);
  assert.ok(!BUNDLES.some((b) => b.items.includes(SESSION.id)) && !entry(SESSION.id), "the session stays out of bundles and baskets");
});

test("every picture is there, and only finished things are ready", () => {
  for (const e of [...PRODUCTS, ...BUNDLES, SESSION]) assert.ok(existsSync(new URL("public" + e.image, root)), e.image);
  for (const p of PRODUCTS) {
    if (p.photo) assert.ok(existsSync(new URL("public" + p.photo.src, root)), p.photo.src);
    for (const v of p.previews ?? []) assert.ok(existsSync(new URL("public" + v.src, root)), v.src);
    assert.ok(p.photo, `${p.id} has no photo, so its place in the Shop would be an empty box`);
    if (!p.ready) continue;
    assert.ok(p.previews?.length >= 2, `${p.id} needs two or three preview pages`);
    assert.ok(!p.review, `${p.id} still needs: ${p.review}`);
    assert.ok(p.tax, `${p.id} needs a tax code`);
  }
  // This project is public, so the files people pay for must never be in it.
  assert.ok(!readdirSync(new URL("public", root), { recursive: true }).some((f) => /\.(pdf|zip)$/i.test(f)), "a PDF or ZIP is in the public folder");
});

test("no jokes near worship, and the plain words stay plain", () => {
  const joke = /biscuit|scissors|tea\b|uncle|brother|printer|sleep|dogs|😂|lol/i;
  for (const e of [...PRODUCTS, ...BUNDLES].filter((x) => x.gentle)) assert.doesNotMatch(`${e.line} ${e.about ?? ""}`, joke, e.id);
  for (const id of [...PROPHETS.map((p) => `book-${p.id}`), "jannah-book", "kahf", "kit", "tracker", "pack-library", "pack-first-four", "pack-ramadan-eid"]) assert.ok(entry(id).gentle, `${id} must be gentle`);
  assert.doesNotMatch(JSON.stringify(PLAIN), joke);
  assert.equal(PLAIN.declined, "That card didn’t go through and you were not charged. You can try again or use another card.");
  assert.equal(PLAIN.thanks, "JazakAllah khair. We hope you enjoy reading and making together.");
  for (const page of ["refunds", "license"]) assert.doesNotMatch(read(`src/app/shop/${page}/page.tsx`), joke, page);
  assert.ok(allGentle(["kit", "book-adam"]) && !allGentle(["kit", "stickers"]) && !allGentle([]));
  assert.equal(WORDS.biscuit.length, 3);
});

test("every prophet's name is followed by a prayer for peace", () => {
  for (const p of PROPHETS) assert.match(entry(`book-${p.id}`).name, /\(peace be upon him\)$|ﷺ$/, p.id);
  assert.match(read("src/components/shop/Cards.tsx"), /replace\("\(peace be upon him\)", "\(AS\)"\)/, "bundle lists use the short form, never nothing");
});

test("the consulting card promises nothing and names nobody", () => {
  const words = JSON.stringify(SESSION);
  assert.doesNotMatch(words, /syeda|guarantee|earn|save you|double your/i);
  assert.match(words, /With the founder of Noor’s Lanterns,/);
  const street = read("src/components/shop/ShopStreet.tsx");
  assert.match(street, /<GrownUpGate reason=\{WORDS\.grownUp\}><SessionCard \/><\/GrownUpGate>/, "the card stays behind the grown-up question");
});

test("the button is on the website only, and never on a game page", () => {
  const top = read("src/components/shelf/ShelfTop.tsx");
  assert.deepEqual([...top.matchAll(/\{ label: "(\w+)"/g)].map((m) => m[1]), ["Home", "Games", "Explorer", "Move", "Parents", "Shop"]);
  assert.match(top, /!APP_BUILD && !path\.startsWith\("\/play\/"\)/);
  assert.match(top, /not-in-app/);
});

test("a basket is offered the bundle that saves the most, and only when it saves", () => {
  assert.equal(swapFor(["stickers", "kit"], all), null, "two for $5.98 is less than $7.49");
  const ready = PRODUCTS.map((p) => [p, p.ready]);
  try {
    for (const [p] of ready) p.ready = true;
    const s = swapFor(["stickers", "tracker", "kit", "map"], all);
    assert.equal(s.bundle.id, "pack-ramadan-eid"); assert.equal(s.saves, 148); assert.deepEqual(s.extras, ["eidi"]);
    assert.deepEqual(applySwap(["map", "stickers", "tracker", "kit"], s), ["map", "pack-ramadan-eid"]);
    assert.equal(swapFor(["map", "blocks", "planes"], all), null, "three for $8.97 is less than $8.99");
    assert.equal(swapFor(["map", "blocks", "planes", "stickers"], all).saves, 297);
    const books = PROPHETS.map((p) => `book-${p.id}`);
    assert.equal(swapFor(["pack-first-four", ...books.filter((b) => !BUNDLES[1].items.includes(b)).slice(0, 8)], all).bundle.id, "pack-library");
    assert.ok(!sellable("pack-ramadan-eid", all.filter((i) => i !== "kit")), "one missing file closes the bundle");
  } finally { for (const [p, was] of ready) p.ready = was; }
});

test("nothing is sold twice", () => {
  assert.deepEqual(doubles(["pack-ramadan-eid", "stickers"]), [{ id: "stickers", within: "pack-ramadan-eid" }]);
  assert.deepEqual(doubles(["pack-library", "pack-first-four", "book-adam"]).map((d) => d.id).sort(), ["book-adam", "pack-first-four"]);
  assert.deepEqual(doubles(["pack-rainy-day", "pack-ramadan-eid"]), []);
  assert.deepEqual(shared(["pack-rainy-day", "pack-ramadan-eid"]).map((x) => x.item), ["stickers"]);
  assert.equal(total(["pack-ramadan-eid", "map"]), 1048);
  assert.equal(inside("pack-library").length, 25);
});

test("the basket shows a few more things, and never one that is already in it", () => {
  const open = PRODUCTS.filter((p) => p.ready).map((p) => p.id);
  assert.deepEqual(also(["map"], open).map((p) => p.id), ["lava-leap", "lantern-race", "coupons"], "the newest first");
  assert.ok(!also(["pack-rainy-day", "lava-leap"], open, 99).some((p) => ["map", "blocks", "planes", "stickers", "lava-leap"].includes(p.id)), "nothing from inside a pack in the basket");
  assert.deepEqual(also(open, open), []); assert.ok(also(["map"], open, 99).every((p) => p.ready), "nothing that is still coming");
  const page = read("src/components/shop/Basket.tsx");
  assert.match(page, /<span>Delivery<\/span><span>Free, by email<\/span>/); assert.doesNotMatch(page, /shipping/i, "everything here is a download, so nothing is shipped");
});

test("the Shop shows only after somebody has logged in, and a customer's own pages stay open to all", () => {
  for (const f of ["src/app/shop/page.tsx", "src/app/shop/basket/page.tsx", "src/components/shop/ItemPage.tsx"]) assert.match(read(f), /<ShopFrame[^>]* members>/, f);
  for (const page of ["thank-you", "my-links", "link-asleep", "session", "owner", "refunds", "license"]) assert.doesNotMatch(read(`src/app/shop/${page}/page.tsx`), /members/, `${page}: people who paid may open it on another device`);
  assert.match(read("src/components/shelf/ShelfTop.tsx"), /label === "Shop" \? "not-in-app members-only"/);
  assert.match(read("src/components/shop/BasketButton.tsx"), /members-only/); assert.match(read("src/app/parents/page.tsx"), /parents-print not-in-app members-only/);
  // Before the page is drawn and after, the same people are in. (The store reads other files by short names, so its one rule is read as text.)
  const isIn = new Function("s", "return " + /export const isIn = \(s: [^)]+\) => (.+);/.exec(read("src/lib/store.ts"))[1]);
  const first = (save) => { const on = {}; new Function("localStorage", "document", ROOM_FIRST)({ getItem: () => save && JSON.stringify(save) }, { documentElement: { toggleAttribute: (k, v) => { on[k] = v; } } }); return on["data-in"]; };
  for (const [save, known] of [[null, false], [{ dim: true }, false], [{ name: null, pin: null, grown: false }, false], [{ name: ["Patient", "Lantern"] }, true], [{ pin: { salt: "a", hash: "b" } }, true], [{ grown: true }, true]]) {
    assert.equal(first(save), known, JSON.stringify(save)); assert.equal(isIn({ name: null, pin: null, grown: false, ...save }), known, JSON.stringify(save));
  }
});

test("each prophet's book has a price as a PDF and as a hardcover, and a pre-order takes no money", () => {
  const printed = PRODUCTS.filter((p) => p.hardcover);
  assert.deepEqual(printed.map((p) => p.id), PROPHETS.map((p) => `book-${p.id}`));
  for (const p of printed) { assert.equal(p.price, 599); assert.equal(p.hardcover, 2499); assert.ok(p.hardcover > 1633, "more than one copy costs to print"); }
  const button = read("src/components/shop/PreOrder.tsx");
  assert.match(button, /<GrownUpGate[^>]*><Form/, "a grown-up answers first"); assert.doesNotMatch(button + read("src/lib/pre-order.ts"), /checkout|stripe|addToBasket/i);
  assert.match(PLAIN.preOrder, /pay nothing today/); assert.match(read("src/app/privacy/page.tsx"), /If you pre-order a printed book/); assert.match(read("src/app/terms/page.tsx"), /A pre-order is free, and it is not a purchase/);
  for (const f of ["src/data/market-words.ts", "src/components/shop/ShopStreet.tsx"]) assert.doesNotMatch(read(f), /scholar/i, "the owner asked for only Coming Soon");
  assert.deepEqual(Object.keys(missing({ name: " ", email: "a@b" })), ["name", "email"]); assert.deepEqual(missing({ name: "Sara", email: " sara@b.co " }), {});
  const order = { book: entry("book-nuh").name, price: "$24.99", name: "Sara", email: " sara@b.co ", copies: 2 };
  assert.equal(toMail(order).subject, "Hardcover pre-order: Prophet Nuh (peace be upon him), 2 copies"); assert.equal(toMail(order).lines.email, "sara@b.co");
  assert.match(decodeURIComponent(mailLink(order)), /^mailto:littlenoorslanterns@gmail\.com\?subject=Hardcover pre-order.*Copies: 2/s);
});
