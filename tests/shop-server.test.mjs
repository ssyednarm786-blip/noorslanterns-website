// Runs the Shop's whole server in memory, with stand-ins for Stripe, the email service, the calendar and the storage.
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import test from "node:test";
import { createContext, runInContext } from "node:vm";
import { crc32 } from "node:zlib";
import { handle } from "../server/app.ts";
import { invite } from "../server/sessions.ts";
import { fromStripe, open, sign } from "../server/sign.ts";
import { allTimes, moment, openTimes, weekOf } from "../server/times.ts";

const SITE = "https://shop.test", HOOK = "whsec_test", MONDAY = Date.UTC(2027, 0, 4, 20); // Monday, January 4, 2:00 PM Central
function d1() {
  const db = new DatabaseSync(":memory:");
  const wrap = (sql, values = []) => ({ bind: (...v) => wrap(sql, v), first: async () => db.prepare(sql).get(...values) ?? null, all: async () => ({ results: db.prepare(sql).all(...values) }), run: async () => ({ meta: { changes: Number(db.prepare(sql).run(...values).changes) } }) });
  return { prepare: (sql) => wrap(sql), batch: async (list) => { for (const s of list) await s.run(); } };
}
function world(extra = {}) {
  const bytes = { "stickers/1.pdf": Buffer.from("%PDF-stickers"), "tracker/1.pdf": Buffer.from("%PDF-tracker"), "kit/1.pdf": Buffer.from("%PDF-kit"), "eidi/1.pdf": Buffer.from("%PDF-eidi") };
  const manifest = Object.fromEntries(Object.entries(bytes).map(([key, b]) => [key.split("/")[0], [{ key, name: "US Letter, color (PDF)", type: "application/pdf", size: b.length, crc: crc32(b) }]]));
  const files = { get: async (key, { type }) => (type === "json" ? manifest : bytes[key] ? new Blob([bytes[key]]).stream() : null) };
  const env = { SHOP_DB: d1(), SHOP_FILES: files, STRIPE_KEY: "sk_test_x", STRIPE_WEBHOOK_SECRET: HOOK, LINK_SECRET: "a-long-secret-for-the-tests", RESEND_KEY: "re_x", MAIL_FROM: "Shop <shop@shop.test>", TEST_NOW: String(MONDAY), ...extra };
  const w = { env, asked: [], mails: [], refunds: [], events: [], busy: [], n: 0, mailBroken: false };
  globalThis.fetch = async (url, init = {}) => {
    const u = new URL(url), body = init.body;
    if (u.host === "api.stripe.com" && u.pathname === "/v1/checkout/sessions") { const f = new URLSearchParams(body); w.asked.push(f); const id = `cs_test_${String(++w.n).padStart(12, "0")}`; return Response.json({ id, url: `https://checkout.stripe.com/${id}` }); }
    if (u.host === "api.stripe.com" && u.pathname === "/v1/refunds") { w.refunds.push(new URLSearchParams(body).get("payment_intent")); return Response.json({ id: "re_1" }); }
    if (u.host === "api.resend.com") { if (w.mailBroken) return new Response("no", { status: 500 }); w.mails.push(JSON.parse(body)); return Response.json({ id: "1" }); }
    if (u.host === "calendar.test") { const a = JSON.parse(body); w.events.push(a); if (a.key !== "cal-key") return Response.json({ ok: false }); return Response.json(a.action === "busy" ? { ok: true, busy: w.busy } : a.action === "add" ? { ok: true, event: "ev1", link: "https://meet.google.com/abc" } : { ok: true }); }
    throw new Error(`Nothing should call ${url}`);
  };
  w.get = (path) => handle(new Request(`${SITE}/api/shop/${path}`), env);
  w.post = async (what, body, origin = SITE) => { const r = await handle(new Request(`${SITE}/api/shop/${what}`, { method: "POST", headers: { "Content-Type": "application/json", Origin: origin }, body: JSON.stringify(body) }), env); return { status: r.status, ...(await r.json()) }; };
  w.stripeSays = async (type, object, secret = HOOK) => { const body = JSON.stringify({ type, data: { object } }), t = Math.floor(Date.now() / 1000); const r = await handle(new Request(`${SITE}/api/shop/webhook`, { method: "POST", headers: { "Stripe-Signature": `t=${t},v1=${createHmac("sha256", secret).update(`${t}.${body}`).digest("hex")}` }, body }), env); return r.status; };
  w.buy = async (...items) => { const c = await w.post("checkout", { items }); assert.equal(c.status, 200, c.message); const f = w.asked.at(-1); const page = { id: c.id, payment_status: "paid", amount_total: 100, metadata: Object.fromEntries([...f].filter(([k]) => k.startsWith("metadata[")).map(([k, v]) => [k.slice(9, -1), v])), customer_details: { email: "Parent@Example.com" }, payment_intent: `pi_${c.id}` }; assert.equal(await w.stripeSays("checkout.session.completed", page), 200); return page; };
  return w;
}
const form = { name: "Sara", email: "sara@example.com", business: "Bakery", task: "Emails", zone: "America/New_York" };

test("the server sets the price, and asks Stripe for the right things", async () => {
  const w = world(); await w.post("checkout", { items: ["pack-ramadan-eid"], price: 1 });
  const f = w.asked.at(-1);
  assert.equal(f.get("line_items[0][price_data][unit_amount]"), "499");
  assert.equal(f.get("managed_payments[enabled]"), "false");
  assert.deepEqual([...f].filter(([k]) => k.startsWith("allowed_payment")).map(([, v]) => v), ["card", "link", "cashapp"]);
  assert.match(f.get("custom_text[submit][message]"), /not charged/);
  assert.ok(![...f.keys()].some((k) => /phone|promotion|shipping/.test(k)), "only an email is collected");
});

test("Stripe can be the seller for downloads, but never for the session", async () => {
  const w = world({ SHOP_TAX: "managed" });
  await w.post("checkout", { items: ["stickers"] });
  assert.equal(w.asked.at(-1).get("managed_payments[enabled]"), "true"); assert.equal(w.asked.at(-1).get("line_items[0][price_data][product_data][tax_code]"), "txcd_10505001"); assert.equal(w.asked.at(-1).get("custom_text[submit][message]"), null);
  await w.post("checkout", { items: ["session"] }); assert.equal(w.asked.at(-1).get("managed_payments[enabled]"), "false");
});

test("it refuses what is unfinished, doubled, empty or from another website", async () => {
  const w = world();
  assert.equal((await w.post("checkout", { items: ["roadtrip"] })).code, "soon");
  assert.equal((await w.post("checkout", { items: ["nothing"] })).code, "soon");
  assert.equal((await w.post("checkout", { items: ["pack-ramadan-eid", "kit"] })).code, "double");
  assert.equal((await w.post("checkout", { items: [] })).status, 400);
  assert.equal((await w.post("checkout", { items: ["session", "kit"] })).code, "alone");
  assert.equal((await w.post("checkout", { items: ["kit"] }, "https://elsewhere.test")).status, 403);
  assert.equal(w.asked.length, 0, "Stripe was never asked");
});

test("a shop that can't deliver doesn't take money", async () => {
  for (const gone of ["SHOP_FILES", "SHOP_DB", "LINK_SECRET", "STRIPE_WEBHOOK_SECRET"]) { const w = world({ [gone]: undefined }); assert.equal((await w.post("checkout", { items: ["kit"] })).code, "closed", gone); assert.equal((await (await w.get("status")).json()).ready, false); }
  const live = world({ STRIPE_KEY: "sk_live_x", RESEND_KEY: undefined }); assert.equal((await live.post("checkout", { items: ["kit"] })).code, "closed", "a live shop needs its email service");
  const noCalendar = world({ STRIPE_KEY: "sk_live_x" }); assert.equal((await (await noCalendar.get("status")).json()).session, false, "a live session needs the calendar");
});

test("files open only after Stripe's signed notice, and one email goes out", async () => {
  const w = world(), c = await w.post("checkout", { items: ["stickers", "kit"] });
  assert.deepEqual(await (await w.get(`order?session_id=${c.id}`)).json(), { state: "waiting" });
  const page = { id: c.id, payment_status: "paid", amount_total: 398, metadata: { shop: "noorslanterns", kind: "files", items0: "stickers,kit" }, customer_details: { email: "a@b.co" }, payment_intent: "pi_1" };
  assert.equal(await w.stripeSays("checkout.session.completed", page, "whsec_wrong"), 400);
  assert.equal(await w.stripeSays("checkout.session.completed", { ...page, payment_status: "unpaid" }), 200);
  assert.deepEqual(await (await w.get(`order?session_id=${c.id}`)).json(), { state: "waiting" });
  w.mailBroken = true; assert.equal(await w.stripeSays("checkout.session.completed", page), 500, "Stripe is asked to try again when the email fails"); w.mailBroken = false;
  await w.stripeSays("checkout.session.completed", page); await w.stripeSays("checkout.session.completed", page);
  assert.equal(w.mails.length, 1); assert.equal(w.mails[0].to[0], "a@b.co");
  const order = await (await w.get(`order?session_id=${c.id}`)).json(); assert.equal(order.state, "paid"); assert.equal(order.items.length, 2);
  const file = await w.get(order.items[0].files[0].url.split("/api/shop/")[1]); assert.equal(await file.text(), "%PDF-stickers"); assert.match(file.headers.get("content-disposition"), /Stickers - US Letter color\.pdf/);
  const zip = Buffer.from(await (await w.get(order.everything.split("/api/shop/")[1])).arrayBuffer()); assert.equal(zip.readUInt32LE(0), 0x04034b50); assert.equal(zip.readUInt16LE(zip.length - 12), 2, "two files in the ZIP");
  assert.equal((await w.get("file?t=made.up")).headers.get("location"), `${SITE}/shop/link-asleep/?why=wrong`);
  w.env.TEST_NOW = String(MONDAY + 4 * 864e5); assert.match((await w.get(order.everything.split("/api/shop/")[1])).headers.get("location"), /link-asleep\/#/); assert.equal((await (await w.get(`order?session_id=${c.id}`)).json()).state, "later");
  assert.equal(await w.stripeSays("charge.refunded", { payment_intent: "pi_1", refunded: true }), 200); w.env.TEST_NOW = String(MONDAY);
  assert.match((await w.get(order.everything.split("/api/shop/")[1])).headers.get("location"), /why=wrong/, "a refund closes the links");
});

test("the monthly Subscribe payments on the same Stripe account are left alone", async () => {
  const w = world(); assert.equal(await w.stripeSays("checkout.session.completed", { id: "cs_sub", mode: "subscription", payment_status: "paid", metadata: {}, customer_details: { email: "x@y.co" } }), 200); assert.equal(w.mails.length, 0);
});

test("the thank-you email is warm for worship items and friendly for the rest", async () => {
  const w = world(); await w.buy("kit", "tracker"); assert.match(w.mails.at(-1).text, /JazakAllah khair/); assert.doesNotMatch(w.mails.at(-1).text, /enjoy making it together/);
  await w.buy("stickers"); assert.match(w.mails.at(-1).text, /Thank you\. We hope you enjoy making it together/);
});

test("resending never says whether an address is known, and never floods it", async () => {
  const w = world(); await w.buy("stickers"); const n = w.mails.length;
  assert.deepEqual(await w.post("resend", { email: "nobody@example.com" }), await w.post("resend", { email: "PARENT@example.com" })); assert.equal(w.mails.length, n + 1);
  for (let i = 0; i < 10; i++) await w.post("resend", { email: "parent@example.com" }); assert.equal(w.mails.length, n + 5);
});

test("the owner's hours are right on both sides of a clock change", () => {
  const say = (t) => new Date(t).toISOString();
  assert.equal(say(moment(2027, 2, 12, 10)), "2027-03-12T16:00:00.000Z"); assert.equal(say(moment(2027, 2, 15, 10)), "2027-03-15T15:00:00.000Z"); // Clocks change on March 14
  assert.equal(say(moment(2027, 10, 5, 11)), "2027-11-05T16:00:00.000Z"); assert.equal(say(moment(2027, 10, 8, 11)), "2027-11-08T17:00:00.000Z");
  assert.equal(weekOf(Date.UTC(2027, 0, 4, 5)), "2026-12-28", "11 PM on Sunday in Texas is still last week"); assert.equal(weekOf(MONDAY), "2027-01-04");
  const t = openTimes(MONDAY, []); assert.ok(t.every((x) => x >= MONDAY + 864e5)); assert.equal(say(t[0]), "2027-01-06T16:00:00.000Z"); assert.equal(allTimes(MONDAY).length, 80);
  const week = t.filter((x) => weekOf(x) === "2027-01-11"); assert.ok(!openTimes(MONDAY, week.slice(0, 3)).some((x) => weekOf(x) === "2027-01-11"), "three booked closes the week");
});

test("a session can be booked once, moved and cancelled, and the owner's calendar has the last word", async () => {
  const w = world({ CALENDAR_URL: "https://calendar.test/", CALENDAR_KEY: "cal-key" }), day = Date.UTC(2027, 0, 6, 16);
  w.busy = [[day + 36e5, day + 72e5]]; // Busy from 11 to 12
  const one = await w.buy("session"), k = (await (await w.get(`order?session_id=${one.id}`)).json()).k, page = await w.post("session", { k });
  assert.ok(page.times.includes(day) && !page.times.includes(day + 36e5), "a busy hour is hidden"); assert.equal((await w.post("book", { k, start: day + 36e5, ...form })).code, "taken");
  assert.equal((await w.post("book", { k, start: day, ...form, email: "wrong" })).code, "form"); assert.equal((await w.post("book", { k, start: MONDAY + 36e5, ...form })).code, "soon");
  const booked = await w.post("book", { k, start: day, ...form }); assert.equal(booked.link, "https://meet.google.com/abc");
  const mail = w.mails.find((m) => m.to[0] === "sara@example.com"); assert.match(mail.text, /11:00 AM Eastern/); assert.match(mail.text, /meet\.google\.com/); assert.match(Buffer.from(mail.attachments[0].content, "base64").toString(), /DTSTART:20270106T160000Z/);
  const two = await w.buy("session"), k2 = (await (await w.get(`order?session_id=${two.id}`)).json()).k; assert.equal((await w.post("book", { k: k2, start: day, ...form })).code, "taken");
  assert.equal((await w.post("move", { k, start: day + 864e5 })).status, 200); assert.equal((await w.post("book", { k: k2, start: day, ...form })).status, 200, "the old time is free again");
  w.env.TEST_NOW = String(day + 36e5); assert.equal((await w.post("move", { k, start: day + 7 * 864e5 })).code, "late"); assert.equal((await w.post("cancel", { k })).code, "late"); w.env.TEST_NOW = String(MONDAY);
  assert.equal((await w.post("refund", { k })).code, "booked"); assert.equal((await w.post("cancel", { k })).cancelled, true); assert.equal((await w.post("refund", { k })).refunded, true); assert.deepEqual(w.refunds, [`pi_${one.id}`]);
  assert.equal((await w.post("book", { k, start: day + 14 * 864e5, ...form })).code, "refunded"); assert.ok(["add", "move", "remove"].every((a) => w.events.some((e) => e.action === a)));
  const owner = w.mails.filter((m) => m.subject.startsWith("New session")).at(-1).html.match(/owner\/\?k=([^"]+)/)[1]; assert.equal((await w.post("owner-cancel", { k: k2 })).status, 404, "a customer can't use the owner's page"); assert.equal((await w.post("owner-cancel", { k: owner })).cancelled, true); assert.equal(w.refunds.length, 2);
  w.env.CALENDAR_KEY = "wrong"; const three = await w.post("checkout", { items: ["session"] }); assert.equal(three.code, "full", "no calendar, no sale");
});

test("a week takes three sessions, even when people press at the same moment", async () => {
  const w = world(), monday = Date.UTC(2027, 0, 11, 16), slots = [0, 36e5, 864e5, 864e5 + 36e5, 2 * 864e5];
  const keys = []; for (const _ of slots) { const o = await w.buy("session"); keys.push((await (await w.get(`order?session_id=${o.id}`)).json()).k); }
  const got = await Promise.all(keys.map((k, i) => w.post("book", { k, start: monday + slots[i], ...form }))); assert.equal(got.filter((g) => g.status === 200).length, 3);
});

test("links can't be changed, and old Stripe notices don't count", async () => {
  const t = await sign({ t: "d", o: "cs_1", f: "all", e: 5 }, "secret"); assert.equal((await open(t, "secret")).o, "cs_1"); assert.equal(await open(t, "other"), null); assert.equal(await open(t.replace(/^./, "x"), "secret"), null); assert.equal(await open("", "secret"), null);
  const at = Math.floor(MONDAY / 1000), mark = createHmac("sha256", "s").update(`${at}.{}`).digest("hex"); assert.equal(await fromStripe("{}", `t=${at},v1=${mark}`, "s", MONDAY), true); assert.equal(await fromStripe("{}", `t=${at},v1=${mark}`, "s", MONDAY + 6e5), false);
  for (const line of invite({ order_id: "cs_test_1", start: MONDAY, name: "é".repeat(80), email: "a@b.co", link: "https://meet.google.com/" + "a".repeat(120), version: 2 }, MONDAY).split("\r\n")) assert.ok(Buffer.byteLength(line) <= 75, line);
});

/** Runs docs/calendar-script.gs the way Google does, with a small pretend Google Calendar. */
function google({ also = "", personal = [], shared = true, meet = true } = {}) {
  const settings = { ALSO_BUSY: also }, events = new Map([["dentist", { id: "dentist", start: { dateTime: "2027-01-07T16:00:00Z" }, end: { dateTime: "2027-01-07T17:00:00Z" } }]]), log = [];
  const span = (e) => ({ start: e.start.dateTime, end: e.end.dateTime });
  const context = createContext({
    console: { log: (m) => log.push(m), error: () => {} }, Date, JSON, Object, String,
    PropertiesService: { getScriptProperties: () => ({ getProperty: (n) => settings[n] ?? null, setProperty: (n, v) => { settings[n] = v; } }) },
    Utilities: { getUuid: () => crypto.randomUUID() },
    ContentService: { MimeType: { JSON: "json" }, createTextOutput: (t) => ({ text: t, setMimeType() { return this; } }) },
    Calendar: {
      Freebusy: { query: ({ items }) => ({ calendars: Object.fromEntries(items.map(({ id }) => [id === "primary" ? "shop@example.com" : id, id === "primary" ? { busy: [...events.values()].map(span) } : shared ? { busy: personal } : { errors: [{ reason: "notFound" }] }])) }) },
      Events: { insert: (e) => { const made = { ...e, id: `e${events.size}`, ...(meet && { hangoutLink: "https://meet.google.com/xyz" }) }; events.set(made.id, made); return made; }, get: (_, id) => events.get(id), patch: (change, _, id) => events.set(id, { ...events.get(id), ...change }), remove: (_, id) => events.delete(id) },
    },
  });
  runInContext(readFileSync(new URL("../docs/calendar-script.gs", import.meta.url), "utf8"), context);
  return { settings, events, log, setup: () => runInContext("setup()", context), post: (body) => JSON.parse(context.doPost({ postData: { contents: body } }).text) };
}
/** Sends the Shop's calendar requests to that script, and everything else where it went before. */
function connect(w, g) { const before = globalThis.fetch; globalThis.fetch = async (url, init) => (String(url) === "https://script.test/" ? Response.json(g.post(init.body)) : before(url, init)); }

test("the owner's calendar script and the Shop work together, and the personal calendar hides its busy times", async () => {
  const day = Date.UTC(2027, 0, 6, 16), g = google({ also: "me@example.com", personal: [{ start: "2027-01-06T17:00:00Z", end: "2027-01-06T17:30:00Z" }] });
  g.setup(); assert.equal(g.events.size, 1, "the test event is gone again"); assert.match(g.log[0], /primary, me@example\.com/); assert.equal(g.settings.KEY.length, 64);
  const w = world({ CALENDAR_URL: "https://script.test/", CALENDAR_KEY: g.settings.KEY }); connect(w, g);
  const o = await w.buy("session"), k = (await (await w.get(`order?session_id=${o.id}`)).json()).k, { times } = await w.post("session", { k });
  assert.ok(times.includes(day)); assert.ok(!times.includes(day + 36e5), "busy in the personal calendar"); assert.ok(!times.includes(day + 864e5), "busy in the shop's calendar");
  assert.equal((await w.post("book", { k, start: day, ...form })).link, "https://meet.google.com/xyz"); const made = [...g.events.values()].at(-1); assert.equal(Date.parse(made.start.dateTime), day); assert.match(made.summary, /Sara/); assert.equal(made.attendees, undefined, "only the Shop's own email goes to the customer");
  assert.equal((await w.post("move", { k, start: day + 2 * 864e5 })).status, 200); assert.equal(Date.parse(g.events.get(made.id).start.dateTime), day + 2 * 864e5);
  await w.post("cancel", { k }); assert.ok(!g.events.has(made.id)); assert.ok(g.events.has("dentist"));
});

test("the calendar script guards itself, and no answer means no booking", async () => {
  const g = google(); g.setup(); const key = g.settings.KEY;
  for (const body of ["not json", "{}", JSON.stringify({ key: "wrong", action: "busy" }), JSON.stringify({ key, action: "erase" }), JSON.stringify({ key, action: "remove", event: "dentist" }), JSON.stringify({ key, action: "move", event: "dentist", start: 1, end: 2 })]) assert.deepEqual(g.post(body), { ok: false }, body);
  assert.ok(g.events.has("dentist"), "the owner's own events are never touched"); assert.deepEqual(google().post(JSON.stringify({ key: "", action: "busy" })), { ok: false }, "no key yet, no answers");
  assert.throws(() => google({ also: "me@example.com", shared: false }).setup(), /Share it with this account/);
  const hidden = google({ also: "me@example.com" }); hidden.setup(); const w = world({ CALENDAR_URL: "https://script.test/", CALENDAR_KEY: hidden.settings.KEY }); const broken = google({ also: "me@example.com", shared: false }); broken.settings.KEY = hidden.settings.KEY; connect(w, broken);
  assert.equal((await w.post("checkout", { items: ["session"] })).code, "full", "if a calendar can't be seen, no session is sold");
  const noMeet = google({ meet: false }); noMeet.settings.KEY = "k".repeat(40); assert.equal(noMeet.post(JSON.stringify({ key: noMeet.settings.KEY, action: "add", title: "x", about: "", start: MONDAY, end: MONDAY + 36e5 })).ok, false); assert.equal(noMeet.events.size, 1, "no half-made event is left behind");
});
