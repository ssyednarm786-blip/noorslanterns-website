// "Pick your envelopes": the 37 envelopes, what any number of them costs, and that an order opens only the ones that were chosen.
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import test from "node:test";
import { crc32 } from "node:zlib";
import { handle } from "../server/app.ts";
import { ENVELOPES, PICK } from "../src/data/envelopes.ts";
import { PRODUCTS, PROPHETS } from "../src/data/market.ts";
import { allGentle, also, count, doubles, envelopeLine, envelopePrice, known, sellable, swapFor, tooFew, total } from "../src/lib/market.ts";

const root = new URL("../", import.meta.url), read = (f) => readFileSync(new URL(f, root), "utf8");
const ids = ENVELOPES.map((e) => e.id), FOUR = ids.slice(-4), PACK = "pack-ramadan-eid";
/** The rest of a test with the envelopes on sale. They are on "Coming Soon" until the owner says yes. */
const onSale = async (run) => { const was = PICK.ready; PICK.ready = true; try { await run(); } finally { PICK.ready = was; } };

test("there are 37 envelopes, each with its own watermarked picture, and For Next Eid is not one of them", () => {
  assert.deepEqual(["games", "stories", "first"].map((g) => ENVELOPES.filter((e) => e.group === g).length), [8, 25, 4]);
  assert.equal(new Set(ids).size, 37); assert.equal(new Set(ENVELOPES.map((e) => e.name)).size, 37, "two files with one name would be lost in the download");
  assert.deepEqual(readdirSync(new URL("public/images/shop/envelopes/", root)).sort(), ids.map((id) => `${id.slice(9)}.webp`).sort());
  assert.ok(existsSync(new URL("public" + PICK.photo.src, root)));
  assert.doesNotMatch(JSON.stringify(ENVELOPES), /kahf|next eid/i);
  // One story for each prophet, in the same order as the books, and always with the prayer for peace.
  assert.deepEqual(ENVELOPES.filter((e) => e.group === "stories").map((e) => [e.id.slice(9), e.line]), PROPHETS.map((p) => [p.id, p.name.includes("ﷺ") ? p.name : `${p.name} (AS)`]));
  for (const e of ENVELOPES) assert.doesNotMatch(e.name, /prophet|kaaba|masjid|mosque/i);
});

test("any 4 are $2.99, each one more is 50 cents, and never more than $12.99", () => {
  assert.deepEqual([0, 3, 4, 5, 10, 23, 24, 37].map(envelopePrice), [0, 0, 299, 349, 599, 1249, 1299, 1299]);
  assert.equal(total([...ids.slice(0, 7), "map"]), 449 + 299); assert.equal(count([...ids.slice(0, 7), "map"]), 2, "the envelopes are one line"); assert.equal(envelopeLine(7), "Eid envelopes, 7 chosen");
  assert.ok(tooFew(ids.slice(0, 3))); assert.ok(!tooFew(ids.slice(0, 4))); assert.ok(!tooFew(["map"]));
});

test("the Eidi Vault comes only in the pack, and nobody pays twice for its four envelopes", () => {
  const open = PRODUCTS.filter((p) => p.ready).map((p) => p.id);
  assert.ok(!known("eidi") && !sellable("eidi", open) && sellable(PACK, open), "the pack keeps them");
  assert.ok(!also(["map"], open, 99).some((p) => p.id === "eidi"));
  assert.deepEqual(doubles([PACK, ...ids]).map((d) => [d.id, d.within]), FOUR.map((id) => [id, PACK]));
  assert.deepEqual(doubles(ids), []); assert.deepEqual(doubles([PACK, ...ids.slice(0, 33)]), []);
  assert.deepEqual(swapFor(["tracker", "kit", "stickers", ...FOUR], open).replaces, ["tracker", "kit", "stickers"]);
  assert.match(read("src/components/shop/ItemPage.tsx"), /if \(!isBundle\(e\) && e\.within\) return <Moved to=\{e\.within\} \/>/, "the old link opens the new page");
  assert.equal(PRODUCTS.find((p) => p.id === "eidi").within, "/shop/envelopes/");
});

test("no jokes near the story pictures, and the page stays behind the login", () => {
  assert.ok(allGentle(ids.slice(0, 4)) && allGentle(["kit", ids[9]]) && !allGentle(["stickers", ids[9]]));
  const page = read("src/components/shop/Envelopes.tsx");
  assert.doesNotMatch(page + read("src/data/envelopes.ts").replace(/Keep out, Uncle/, ""), /biscuit|uncle|WORDS/i); assert.match(page, /<ShopFrame back=\{false\} members>/);
});

// ---- The server, with stand-ins for Stripe and the storage
function world() {
  const bytes = {}, manifest = {};
  for (const id of [...ids, "eidi", "tracker", "kit", "stickers"]) manifest[id] = ["US Letter, color", "US Letter, low ink", "A4, color", "A4, low ink"].map((name, i) => { const key = `${id}/${i + 1}.pdf`, b = bytes[key] = Buffer.from(`%PDF ${id} ${name}`); return { key, name: `${name} (PDF)`, type: "application/pdf", size: b.length, crc: crc32(b) }; });
  const db = new DatabaseSync(":memory:"), wrap = (sql, v = []) => ({ bind: (...a) => wrap(sql, a), first: async () => db.prepare(sql).get(...v) ?? null, all: async () => ({ results: db.prepare(sql).all(...v) }), run: async () => ({ meta: { changes: Number(db.prepare(sql).run(...v).changes) } }) });
  const env = { SHOP_DB: { prepare: (s) => wrap(s), batch: async (l) => { for (const s of l) await s.run(); } }, SHOP_FILES: { get: async (k, { type }) => (type === "json" ? manifest : bytes[k] ? new Blob([bytes[k]]).stream() : null) }, STRIPE_KEY: "sk_test_x", STRIPE_WEBHOOK_SECRET: "whsec_test", LINK_SECRET: "a-long-secret-for-the-tests" };
  const w = { asked: [], n: 0 };
  globalThis.fetch = async (url, init) => { assert.equal(new URL(url).pathname, "/v1/checkout/sessions"); w.asked.push(new URLSearchParams(init.body)); const id = `cs_test_${String(++w.n).padStart(12, "0")}`; return Response.json({ id, url: `https://checkout.stripe.com/${id}` }); };
  w.get = (url) => handle(new Request(url.startsWith("http") ? url : `https://shop.test/api/shop/${url}`), env);
  w.ask = async (items, more = {}) => { const r = await handle(new Request("https://shop.test/api/shop/checkout", { method: "POST", headers: { "Content-Type": "application/json", Origin: "https://shop.test" }, body: JSON.stringify({ items, ...more }) }), env); return { status: r.status, ...(await r.json()) }; };
  w.lines = () => { const f = w.asked.at(-1), out = []; for (let i = 0; f.has(`line_items[${i}][price_data][unit_amount]`); i++) out.push([f.get(`line_items[${i}][price_data][product_data][name]`), Number(f.get(`line_items[${i}][price_data][unit_amount]`))]); return out; };
  w.buy = async (items) => {
    const c = await w.ask(items); assert.equal(c.status, 200, c.message);
    const object = { id: c.id, payment_status: "paid", amount_total: 1, metadata: Object.fromEntries([...w.asked.at(-1)].filter(([k]) => k.startsWith("metadata[")).map(([k, v]) => [k.slice(9, -1), v])), customer_details: { email: "a@b.co" }, payment_intent: "pi_1" }, body = JSON.stringify({ type: "checkout.session.completed", data: { object } }), t = Math.floor(Date.now() / 1000);
    assert.equal((await handle(new Request("https://shop.test/api/shop/webhook", { method: "POST", headers: { "Stripe-Signature": `t=${t},v1=${createHmac("sha256", "whsec_test").update(`${t}.${body}`).digest("hex")}` }, body }), env)).status, 200);
    return (await w.get(`order?session_id=${c.id}`)).json();
  };
  return w;
}
const inZip = async (r) => { assert.equal(r.status, 200); const b = Buffer.from(await r.arrayBuffer()), names = []; for (let at = b.readUInt32LE(b.length - 6); b.readUInt32LE(at) === 0x02014b50; at += 46 + b.readUInt16LE(at + 28)) names.push(b.toString("utf8", at + 46, at + 46 + b.readUInt16LE(at + 28))); return names; };

test("nobody can buy them while they say Coming Soon", async () => {
  if (PICK.ready) return;
  const w = world(); assert.equal((await w.ask(ids.slice(0, 4))).code, "soon"); assert.equal(w.asked.length, 0);
  assert.ok(!(await (await w.get("status")).json()).open.some((id) => id.startsWith("envelope-")));
});

test("the server sets the price for 3, 4, 10, 24 and 37, whatever the browser says", () => onSale(async () => {
  const w = world();
  assert.equal((await w.ask(ids.slice(0, 3))).code, "few"); assert.equal(w.asked.length, 0, "Stripe was never asked");
  for (const [n, price] of [[4, 299], [10, 599], [24, 1299], [37, 1299]]) { assert.equal((await w.ask(ids.slice(0, n), { price: 1 })).status, 200); assert.deepEqual(w.lines(), [[`Eid envelopes, ${n} chosen`, price]]); }
}));

test("the pack and the envelopes together", () => onSale(async () => {
  const w = world();
  assert.equal((await w.ask([PACK, ...ids.slice(0, 4), FOUR[0]])).code, "double");
  const order = await w.buy([PACK, ...ids.slice(0, 5)]);
  assert.deepEqual(w.lines(), [["Ramadan & Eid Pack", 749], ["Eid envelopes, 5 chosen", 349]]);
  assert.deepEqual(order.items.map((i) => i.name), ["My Tummy Is Talking", "Eidi Vault: Keep Out, Uncle", "JannahCraft Kit", "“I Did It Without Being Asked” Stickers", "Eid envelopes, 5 chosen"]);
}));

test("an order opens only the envelopes that were chosen, in one download", () => onSale(async () => {
  for (const n of [4, 10, 24, 37]) {
    const w = world(), mine = ids.slice(-n), names = mine.map((id) => ENVELOPES.find((e) => e.id === id).name), order = await w.buy(mine);
    assert.equal(order.items.length, 1); assert.deepEqual(order.items[0].files.map((f) => f.name), ["US Letter, color (ZIP)", "US Letter, low ink (ZIP)", "A4, color (ZIP)", "A4, low ink (ZIP)"]);
    const all = await inZip(await w.get(order.everything));
    assert.deepEqual(all, ["US Letter color", "US Letter low ink", "A4 color", "A4 low ink"].flatMap((kind) => names.map((name) => `Eid Envelopes/${kind}/${name}.pdf`)));
    const set = await w.get(order.items[0].files[3].url); assert.match(set.headers.get("Content-Disposition"), /"Eid Envelopes - A4 low ink\.zip"/); assert.deepEqual(await inZip(set), names.map((name) => `${name}.pdf`));
  }
}));
