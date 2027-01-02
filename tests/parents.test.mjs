import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

const at = (f) => new URL("../" + f, import.meta.url), read = (f) => readFileSync(at(f), "utf8");
const page = read("src/app/parents/page.tsx"), dashboard = read("src/app/parents/dashboard/page.tsx"), timer = read("src/components/SandTimer.tsx"), player = read("src/components/play/PlayerView.tsx");

test("the Parents page stays as the owner approved it", () => {
  assert.deepEqual([...page.matchAll(/<h[12]>(.*?)<\/h[12]>/g)].map((m) => m[1]), ["You decide how much screen", "What is on each tray", "Print it, cut it, fold it", "Why are the games free?", "Would you like more games?", "{g.title}", "Need a hand with your own work?"]);
  assert.equal((page.match(/<(Link|GrownUpButton) /g) ?? []).length, 7, "five links and two buttons that ask a grown-up. Ask the owner before adding one");
  assert.match(timer, /\[15, "15"\], \[20, "20"\], \[30, "30"\], \[null, "Off"\]/);
});

test("the dashboard has its own page, behind the grown-up question", () => {
  assert.match(dashboard, /<GrownUpGate [^>]*><ParentDashboard \/><\/GrownUpGate>/);
  assert.doesNotMatch(page, /ParentDashboard/);
  for (const f of ["src/components/LogInDialog.tsx", "src/components/play/PlayerView.tsx", "src/app/support/page.tsx", "src/app/privacy/page.tsx", "src/app/cookies/page.tsx"]) assert.match(read(f), /href="\/parents\/dashboard\/"/, f);
});

test("money and the game for adults wait behind the question", () => {
  const after = (label) => page.slice(page.indexOf(label), page.indexOf("</GrownUpButton>", page.indexOf(label)));
  assert.match(after("label={`Subscribe"), /renews every month until you cancel.*terms and conditions/s);
  assert.match(after("label={`Subscribe"), /href=\{link\}/);
  assert.equal(page.match(/href=\{link\}/g).length, 1);
  assert.match(after("I am an adult"), /href=\{`\/play\/\$\{g\.slug\}\/`\}/);
});

test("the sand timer stops a game, and a child can't turn it over alone", () => {
  assert.match(player, /const stopped = resting \|\| sandOut \|\|/);
  assert.match(player, /<ForGrownUps reason="Turn the sand timer over\?">/);
  assert.match(player, /ForGrownUps = [\s\S]*<GrownUpGate reason=\{reason\}><div className="play-more">\{children\}<\/div><\/GrownUpGate>/);
  assert.match(timer, /grownUpIsHere\(\) \? choose\(minutes\) : setAsked/);
  assert.match(read("src/data/legal.ts"), /the sand timer/, "the privacy policy lists what is saved");
  assert.ok(!existsSync(at("src/components/WhyFree.tsx")));
});

test("the grown-up side of the log in window has only what works", () => {
  const login = read("src/components/LogInDialog.tsx");
  assert.match(login, /const LOG_IN_READY: boolean = false;/, "the log in buttons stay hidden until logging in works. Ask the owner first");
  assert.match(login, /\{LOG_IN_READY \? LATER\.map\(/);
  assert.match(login, /One login for the whole family/);
  assert.doesNotMatch(login, /VIP|kanzquestqa|coming soon/i);
});
