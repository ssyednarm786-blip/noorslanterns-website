// The password door in front of the QA website.
import assert from "node:assert/strict";
import test from "node:test";
import { door, wanted } from "../server/qa-door.ts";

const QA = "https://kanzquestqa.pages.dev", LIVE = "https://noorslanterns.com", PASSWORD = "four calm camels nap", NOW = Date.UTC(2026, 11, 28);
const site = async () => new Response("the website", { headers: { "Content-Type": "text/html" } });
const visit = (address, { env = { QA_PASSWORD: PASSWORD }, now = NOW, headers = { Accept: "text/html" }, ...rest } = {}) => door(new Request(address, { headers, ...rest }), env, site, now, 0);
const knock = (password, next = "/", env) => visit(QA + "/qa-door", { method: "POST", body: new URLSearchParams({ password, next }), headers: { "Content-Type": "application/x-www-form-urlencoded" }, env });
const cookie = (answer) => answer.headers.get("Set-Cookie").split(";")[0];

test("noorslanterns.com never has a door", async () => {
  for (const address of [LIVE + "/", "https://www.noorslanterns.com/shop/", "https://noorslanterns.pages.dev/", LIVE + "/api/shop/status"]) assert.equal(await (await visit(address, { env: {} })).text(), "the website");
});
test("without the password, nothing on the QA site opens", async () => {
  for (const path of ["/", "/shop/", "/play/kanzquest/", "/games/kanzquest/index.html"]) {
    const answer = await visit(QA + path), words = await answer.text();
    assert.equal(answer.status, 401);
    assert.match(words, /type="password"/);
    assert.doesNotMatch(words, /the website|username/i);
    assert.match(answer.headers.get("X-Robots-Tag"), /noindex/);
  }
  assert.equal((await visit(QA + "/games/kanzquest/game.bin", { headers: {} })).status, 401);
  assert.equal((await visit(QA + "/api/shop/status")).status, 401);
});
test("the right password opens it, and goes to the page that was asked for", async () => {
  const answer = await knock(PASSWORD, "/shop/?left=1");
  assert.equal(answer.status, 303);
  assert.equal(answer.headers.get("Location"), QA + "/shop/?left=1");
  for (const rule of ["HttpOnly", "Secure", "SameSite=Lax"]) assert.ok(answer.headers.get("Set-Cookie").includes(rule));
  assert.ok(!answer.headers.get("Set-Cookie").includes(PASSWORD));
  const inside = await visit(QA + "/shop/", { headers: { Accept: "text/html", Cookie: "other=1; " + cookie(answer) } });
  assert.equal(await inside.text(), "the website");
  assert.match(inside.headers.get("X-Robots-Tag"), /noindex/);
});
test("a wrong password stays outside, and says so", async () => {
  for (const guess of ["", "four calm camels", "fourcalmcamelsnap", PASSWORD.toUpperCase()]) {
    const answer = await knock(guess);
    assert.equal(answer.status, 401);
    assert.equal(answer.headers.get("Set-Cookie"), null);
    assert.match(await answer.text(), /didn’t work/);
  }
});
test("a stray space or Enter around the password does no harm", async () => {
  assert.equal((await knock(" " + PASSWORD + " ")).status, 303);
  const env = { QA_PASSWORD: PASSWORD + "\n" }, answer = await knock(PASSWORD, "/", env);
  assert.equal(answer.status, 303);
  assert.equal(await (await visit(QA + "/", { env, headers: { Accept: "text/html", Cookie: cookie(answer) } })).text(), "the website");
  assert.equal((await visit(QA + "/", { env: { QA_PASSWORD: "   \n      " } })).status, 503);
});
test("a pass runs out, can't be stretched, and ends when the password changes", async () => {
  const mine = cookie(await knock(PASSWORD)), look = (Cookie, more) => visit(QA + "/", { headers: { Accept: "text/html", Cookie }, ...more });
  assert.equal((await look(mine, { now: NOW + 29 * 864e5 })).status, 200);
  assert.equal((await look(mine, { now: NOW + 31 * 864e5 })).status, 401);
  assert.equal((await look(mine.replace(/=\d+/, "=" + (NOW + 999 * 864e5)))).status, 401);
  assert.equal((await look(mine, { env: { QA_PASSWORD: "a brand new password" } })).status, 401);
});
test("a QA address with no password, or a short one, stays closed", async () => {
  for (const env of [{}, { QA_PASSWORD: "" }, { QA_PASSWORD: "short" }]) for (const address of [QA, "https://kanzquestqa.noorslanterns.com", "https://abc123.kanzquestqa.pages.dev"]) {
    const answer = await visit(address + "/", { env });
    assert.equal(answer.status, 503);
    assert.match(await answer.text(), /QA_PASSWORD/);
  }
});
test("Stripe can still reach the Shop, and only there", async () => {
  assert.equal(await (await visit(QA + "/api/shop/webhook", { method: "POST", body: "{}" })).text(), "the website");
  assert.equal((await visit(QA + "/api/shop/webhook")).status, 401);
  assert.equal((await visit(QA + "/api/shop/checkout", { method: "POST", body: "{}" })).status, 401);
});
test("the door never sends anybody to another website, or lets words become code", async () => {
  for (const next of ["https://evil.test/", "//evil.test", "/\\evil.test", "javascript:alert(1)"]) assert.equal(wanted(next, QA), QA + "/");
  assert.equal(wanted("/.//evil.test", QA), QA + "//evil.test");
  assert.doesNotMatch(await (await visit(QA + '/?a="><script>alert(1)</script>')).text(), /<script|"><s/);
  assert.doesNotMatch(await (await knock("x", '/"><script>alert(1)</script>')).text(), /<script|"><s/);
});
