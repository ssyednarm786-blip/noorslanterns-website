import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { carry } from "../server/notes.ts";

const SITE = "https://kanzquestqa.pages.dev", env = { RESEND_KEY: "re_practice\n" };
const post = (body, { origin = SITE, type = "application/json", ip = "1.1.1.1" } = {}) => new Request(`${SITE}/api/notes`, { method: "POST", headers: { Origin: origin, "Content-Type": type, "CF-Connecting-IP": ip }, body: typeof body === "string" ? body : JSON.stringify(body) });
const note = { _subject: "[QA] Something broke: Ramadan Bazaar", _template: "table", _honey: "", What: "Something broke", Where: "Ramadan Bazaar", Message: "No <b>sound</b>\nat all", Page: "/shop/" };
function resend(t, status = 200) { const sent = []; t.mock.method(globalThis, "fetch", async (url, init) => { sent.push({ url, key: init.headers.Authorization, mail: JSON.parse(init.body) }); return new Response("{}", { status }); }); return sent; }

test("a note reaches the owner, and only the owner", async (t) => {
  const sent = resend(t), answer = await carry(post({ ...note, to: "somebody@else.com", email: "sara@bakery.com" }), env);
  assert.deepEqual([answer.status, await answer.json()], [200, { sent: true }]);
  const { url, key, mail } = sent[0];
  assert.equal(url, "https://api.resend.com/emails"); assert.equal(key, "Bearer re_practice", "a line break after the key in Cloudflare does no harm");
  assert.deepEqual(mail.to, ["littlenoorslanterns@gmail.com"]); assert.equal(mail.reply_to, "sara@bakery.com"); assert.equal(mail.subject, note._subject);
  assert.match(mail.html, /No &#60;b&#62;sound/, "nothing a visitor writes can become part of the email's own page");
  assert.ok(!mail.text.includes("_template") && mail.text.includes("Where: Ramadan Bazaar"));
});

test("without the key it says so, and the page asks FormSubmit", async () => {
  const answer = await carry(post(note), {}); assert.equal(answer.status, 503); assert.equal((await answer.json()).code, "not-ready");
});

test("other websites, robots, floods and nonsense stay out", async (t) => {
  const sent = resend(t), code = async (r) => (await carry(r, env, 1e12)).status;
  assert.equal(await code(post(note, { origin: "https://other.example" })), 403);
  assert.equal(await code(post(note, { type: "text/plain" })), 403);
  assert.equal(await code(new Request(`${SITE}/api/notes`)), 405);
  for (const bad of ["{", "[]", "null", "{}", "x".repeat(50_000)]) assert.equal(await code(post(bad)), 400, bad.slice(0, 5));
  assert.equal(await code(post({ ...note, _honey: "buy now" })), 200); assert.equal(sent.length, 0, "a robot's note goes nowhere");
  for (let i = 0; i < 6; i++) assert.equal(await code(post(note, { ip: "2.2.2.2" })), 200);
  assert.equal(await code(post(note, { ip: "2.2.2.2" })), 429); assert.equal(await code(post(note, { ip: "3.3.3.3" })), 200);
  assert.equal((await carry(post(note, { ip: "2.2.2.2" }), env, 1e12 + 601_000)).status, 200, "ten minutes later it is fine again");
});

test("when Resend fails, the page hears it, and the log never holds the note", async (t) => {
  resend(t, 500); const log = []; t.mock.method(console, "error", (...a) => log.push(a.join(" ")));
  const answer = await carry(post(note, { ip: "4.4.4.4" }), env); assert.equal(answer.status, 502); assert.equal((await answer.json()).code, "asleep");
  assert.ok(log.length && !log.join().includes("sound"));
  assert.match(readFileSync(new URL("../functions/api/notes.ts", import.meta.url), "utf8"), /carry\(request, env\)/);
});
