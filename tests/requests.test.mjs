import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { CONTACT, FORMS, PRICES } from "../src/data/work.ts";
import { mailLink, problems, sendRequest, toMail } from "../src/lib/requests.ts";

const read = (path) => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const me = { name: "Sara", email: " sara@bakery.com " };
const project = { ...me, business: "Sunrise\nBakery", does: "Cakes", help: "Set up the bot for me", jobs: ["Answering customers", "Booking appointments"], task: "Orders at www.sunrise.com, 214 555 0199" };
const teaching = { ...me, group: "City Library", format: "A class", learn: "Use AI safely", place: "Online" };

test("both forms have questions that work", () => {
  for (const [kind, form] of Object.entries(FORMS)) {
    const all = [...form.questions, ...CONTACT];
    for (const key of ["id", "mail"]) assert.equal(new Set(all.map((q) => q[key])).size, all.length, `${kind}: two questions share the same ${key}`);
    for (const q of all) assert.equal(q.type.startsWith("pick"), Boolean(q.options?.length), `${kind}: ${q.id}`);
    assert.ok(!all.some((q) => q.mail.startsWith("_")), "names that start with _ are settings for FormSubmit");
  }
});

test("a request needs the important answers and a real email address", () => {
  assert.deepEqual(Object.keys(problems("project", {})), ["business", "does", "help", "task", "name", "email"]);
  assert.deepEqual(Object.keys(problems("teaching", {})), ["group", "format", "learn", "place", "name", "email"]);
  assert.deepEqual(problems("project", project), {});
  assert.deepEqual(problems("teaching", teaching), {});
  assert.ok(problems("teaching", { ...teaching, email: "sara at bakery" }).email);
  assert.ok(problems("teaching", { ...teaching, learn: "   " }).learn);
});

test("the email holds every answer, and nothing from the other form", () => {
  const { subject, lines } = toMail("project", { ...project, city: "Dallas" });
  assert.equal(subject, "AI project: Sunrise Bakery");
  assert.equal(lines["Jobs for AI"], "Answering customers, Booking appointments");
  assert.equal(lines["Biggest time-eater"], project.task, "links and phone numbers stay, because a grown-up chose to send them");
  assert.equal(lines.email, "sara@bakery.com");
  assert.ok(!("City" in lines) && !("Phone" in lines));
  assert.equal(toMail("teaching", { ...project, ...teaching }).subject, "Teaching request: City Library", "somebody may start one form and send the other");
  assert.match(decodeURIComponent(mailLink("teaching", teaching)), /^mailto:littlenoorslanterns@gmail\.com\?subject=Teaching request: City Library&body=.*Email: sara@bakery\.com/s);
});

test("a request goes to the right address, and says so when it could not be sent", async (t) => {
  const sent = [];
  const answers = [{ success: "false" }, { success: "true" }];
  t.mock.method(globalThis, "fetch", async (url, init) => { if (url === "/api/notes") return new Response("<html>", { status: 404 }); sent.push([url, JSON.parse(init.body)]); return Response.json(answers.shift()); });
  await assert.rejects(sendRequest("teaching", teaching), /try again/);
  await sendRequest("teaching", teaching);
  assert.equal(sent[1][0], "https://formsubmit.co/ajax/littlenoorslanterns@gmail.com");
  assert.equal(sent[1][1]._subject, "Teaching request: City Library");
  assert.equal(sent[1][1].email, "sara@bakery.com");
});

test("the forms sit behind the grown-up question, and games never link to them", () => {
  assert.match(read("src/components/WorkForm.tsx"), /<GrownUpGate[\s\S]*<Questions[\s\S]*<\/GrownUpGate>/);
  for (const file of ["src/app/play/[slug]/page.tsx", "src/components/play/PlayerView.tsx", "src/components/shelf/ShelfFoot.tsx"]) assert.doesNotMatch(read(file), /work-with-me|subscribe/, file);
  assert.match(read("src/app/privacy/page.tsx"), /work request/);
});

test("the starting prices are the ones the founder chose, and the page says they are only a start", () => {
  assert.deepEqual(PRICES.map((p) => [p.name, p.from]), [["Advice session", 99], ["AI bot", 750], ["Half-day workshop", 1500]]);
  const page = read("src/app/work-with-me/page.tsx");
  assert.match(page, /Starts at /);
  assert.match(page, /in writing before anything starts/);
});
