import assert from "node:assert/strict";
import test from "node:test";
import { runInNewContext } from "node:vm";
import { sendNote } from "../src/lib/notes.ts";
import { isQa, QA_FIRST } from "../src/lib/qa.ts";

const QA = ["kanzquestqa.pages.dev", "abc123.kanzquestqa.pages.dev"], LIVE = ["noorslanterns.com", "www.noorslanterns.com", "localhost"];

test("the banner shows on the QA site only", () => {
  const marked = (hostname) => {
    const set = [];
    runInNewContext(QA_FIRST, { location: { hostname }, document: { documentElement: { setAttribute: (name) => set.push(name) } } });
    return set.includes("data-qa");
  };
  for (const host of QA) assert.ok(isQa(host) && marked(host), host);
  for (const host of LIVE) assert.ok(!isQa(host) && !marked(host), host);
});

for (const [host, subject, site] of [[QA[0], "[QA] Something broke: KanzQuest", "QA"], [LIVE[0], "Something broke: KanzQuest", undefined]]) {
  test(`a report from ${host} is labeled correctly`, async (t) => {
    globalThis.location = { pathname: "/", hostname: host };
    Object.assign(globalThis, { innerWidth: 390, innerHeight: 844 });
    t.mock.timers.enable({ apis: ["Date"], now: host === QA[0] ? 1e12 : 2e12 });
    let sent;
    t.mock.method(globalThis, "fetch", async (_, init) => { sent = JSON.parse(init.body); return Response.json({ success: "true" }); });
    await sendNote({ kind: "Something broke", place: "KanzQuest", text: "It froze" });
    assert.equal(sent._subject, subject);
    assert.equal(sent.Site, site);
  });
}
