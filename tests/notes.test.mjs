import assert from "node:assert/strict";
import test from "node:test";
import { noteMail, scrub, sendNote, topicOf } from "../src/lib/notes.ts";

test("private details are taken out of notes", () => {
  assert.equal(scrub(" I am at kid@mail.com or 214-555-0199, see www.my-page.com/me "), "I am at [email removed] or [number removed], see [link removed]");
  assert.equal(scrub("I am stuck on page 12 of story 4"), "I am stuck on page 12 of story 4");
  assert.equal(scrub("x".repeat(2000)).length, 1000);
});

test("Fanoos understands first words, and worries come first", () => {
  const cases = { "someone was mean to me and the game froze": "hard", "I can't log in": "login", "I have an idea": "idea", "the screen froze": "broke", "it doesn't work": "broke", "I'm stuck": "stuck", "salaam": "other" };
  for (const [text, topic] of Object.entries(cases)) assert.equal(topicOf(text), topic, text);
});

test("a note says it was sent only when the mail service took it", async (t) => {
  globalThis.location = { pathname: "/play/kanzquest/" };
  Object.assign(globalThis, { innerWidth: 390, innerHeight: 844 });
  const note = { kind: "Something broke", place: "KanzQuest", text: "The boat froze. Call 214 555 0199", email: "" };
  const answers = [{ success: "false", message: "This form needs Activation." }, { success: "false" }, { success: "true" }];
  const sent = [];
  t.mock.method(globalThis, "fetch", async (url, init) => { if (url === "/api/notes") return new Response("<html>", { status: 404 }); sent.push([url, JSON.parse(init.body)]); return Response.json(answers.shift()); });
  await assert.rejects(sendNote(note), /Activate link/);
  await assert.rejects(sendNote(note), /try again/);
  await sendNote(note);
  await assert.rejects(sendNote(note), /few seconds/);
  assert.equal(sent.length, 3);
  assert.equal(sent[2][0], "https://formsubmit.co/ajax/littlenoorslanterns@gmail.com");
  assert.equal(sent[2][1].Message, "The boat froze. Call [number removed]");
  assert.ok(!("email" in sent[2][1]));
});

test("a sleeping mail service is asked twice, and the visitor hears the truth", async (t) => {
  globalThis.location = { pathname: "/shop/", hostname: "noorslanterns.com" };
  Object.assign(globalThis, { innerWidth: 360, innerHeight: 660 });
  const note = { kind: "Something broke", place: "Ramadan Bazaar", text: "There is no sound. Call 214 555 0199" };
  const realNow = Date.now, later = realNow() + 60_000; t.mock.method(Date, "now", () => later + realNow() % 1000);
  let asked = 0, plan = ["down", "down"];
  t.mock.method(globalThis, "fetch", async (url) => { if (url === "/api/notes") return Response.json({ code: "not-ready" }, { status: 503 }); const now = plan[asked++]; if (now === "down") throw new TypeError("Failed to fetch"); if (now === 522) return new Response("<html>", { status: 522 }); return Response.json({ success: "true" }); });
  await assert.rejects(sendNote(note, 0), (e) => /isn’t answering right now/.test(e.message) && !/your internet|check the internet/i.test(e.message)); assert.equal(asked, 2);
  asked = 0; plan = [522, 522]; await assert.rejects(sendNote(note, 0), /isn’t answering/); assert.equal(asked, 2);
  asked = 0; plan = ["down", "up"]; await sendNote(note, 0); assert.equal(asked, 2, "the second try got through");
  const mail = decodeURIComponent(noteMail(note));
  assert.match(mail, /^mailto:littlenoorslanterns@gmail\.com\?subject=Something broke: Ramadan Bazaar&body=There is no sound/); assert.ok(!mail.includes("0199"), "the phone number stays out of the email too");
});

test("a note goes through our own server first, and nobody else gets it then", async (t) => {
  globalThis.location = { pathname: "/shop/", hostname: "kanzquestqa.pages.dev" };
  const realNow = Date.now, later = realNow() + 120_000; t.mock.method(Date, "now", () => later + realNow() % 1000);
  const asked = []; t.mock.method(globalThis, "fetch", async (url, init) => { asked.push([url, JSON.parse(init.body)]); return Response.json({ sent: true }); });
  await sendNote({ kind: "Something broke", place: "Before the Bridge", text: "It froze" });
  assert.deepEqual(asked.map(([url]) => url), ["/api/notes"]); assert.equal(asked[0][1]._subject, "[QA] Something broke: Before the Bridge");
});
