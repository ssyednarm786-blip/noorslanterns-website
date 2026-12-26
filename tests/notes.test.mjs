import assert from "node:assert/strict";
import test from "node:test";
import { scrub, sendNote, topicOf } from "../src/lib/notes.ts";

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
  t.mock.method(globalThis, "fetch", async (url, init) => { sent.push([url, JSON.parse(init.body)]); return Response.json(answers.shift()); });
  await assert.rejects(sendNote(note), /Activate link/);
  await assert.rejects(sendNote(note), /try again/);
  await sendNote(note);
  await assert.rejects(sendNote(note), /few seconds/);
  assert.equal(sent.length, 3);
  assert.equal(sent[2][0], "https://formsubmit.co/ajax/littlenoorslanterns@gmail.com");
  assert.equal(sent[2][1].Message, "The boat froze. Call [number removed]");
  assert.ok(!("email" in sent[2][1]));
});
