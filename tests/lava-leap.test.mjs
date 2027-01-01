import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";
import { GAMES } from "../src/data/games.ts";

const root = new URL("../public/games/lava-leap/", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8");
const own = ["config", "world", "levels", "questions", "lines", "vox", "audio", "voice", "render", "main"];
const page = vm.createContext({});
for (const f of ["config", "world", "levels", "questions", "lines", "vox"]) vm.runInContext(read(`js/${f}.js`), page);
const F = page.FIL, MODES = [7, 13], LEVELS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const PROPHETS = "Adam|Nuh|Ibrahim|Ismail|Ishaq|Yaqub|Yusuf|Musa|Harun|Dawud|Sulayman|Yunus|Yahya|Zakariyya|Isa|Lut|Idris|Salih"; // "Hud" is only used as the name of the surah

test("every level has five questions with two different answers", () => {
  for (const mode of MODES) for (const n of LEVELS) {
    const five = F.QUESTIONS[mode][n];
    assert.equal(five.length, 5, `${mode}, level ${n}`);
    for (const [question, right, wrong, sign] of five) { assert.match(question, /\?$/); assert.ok(right && wrong && right !== wrong, question); assert.match(sign, /!$/); }
    assert.equal(new Set(five.map((q) => q[0])).size, 5);
  }
});

test("prophets are named with respect", () => {
  for (const mode of MODES) for (const n of LEVELS) for (const text of F.QUESTIONS[mode][n].flatMap((q) => q.slice(0, 4))) {
    assert.doesNotMatch(text, new RegExp(`\\b(${PROPHETS})\\b(?! \\(AS\\))`), text);
    assert.doesNotMatch(text, /Muhammad(?! \(SAW\))/, text);
  }
});

test("every spoken line is in the recording", () => {
  for (const mode of MODES) for (const n of LEVELS) {
    const spoken = F.VOX[`q${mode}_${n}`];
    for (let i = 0; i < 5; i++) for (const k of "qxyr") assert.ok(spoken[k + i], `q${mode}_${n} ${k}${i}`);
    assert.ok(existsSync(new URL(`vo/q${mode}_${n}.mp3`, root)));
  }
  for (const [key, lines] of Object.entries(F.SAY)) lines.forEach((_, i) => assert.ok(F.VOX.common[`${key}.${i}`], `${key}.${i}`));
});

test("every jump can be made", () => {
  for (const mode of MODES) for (const n of LEVELS) {
    const L = F.buildLevel(n, mode);
    assert.equal(L.islands.length, 5);
    for (const p of L.route) if (p.gap) assert.ok(F.jumpReach(F.MODES[mode], 0.4, L.grav) > p.gap, `${mode}, level ${n}: a jump of ${p.gap.toFixed(1)} m is too long`);
  }
});

test("the game keeps the house rules", () => {
  const html = read("index.html"), all = [html, ...own.map((f) => read(`js/${f}.js`))].join("\n");
  assert.ok(html.indexOf("/sdk/noor-bridge.js") < html.indexOf("js/three.min.js"), "the bridge comes first, or the site cannot mute the game");
  assert.match(html, /<title>Lava Leap: Aksa's Rescue<\/title>/);
  assert.doesNotMatch(all, /<b>\d+\+|\$\{G\.mode\}\+|years? old/, "no ages");
  assert.doesNotMatch(all, /https?:\/\//, "nothing comes from another website");
  assert.match(read("LICENSES.txt"), /three\.js r159/);
  assert.ok(readdirSync(root).includes("LICENSES.txt") && readFileSync(new URL("../src/app/terms/page.tsx", import.meta.url), "utf8").includes("/games/lava-leap/LICENSES.txt"));
});

test("the site pays for exactly the quests that the game reports", () => {
  const sent = [...read("js/main.js").matchAll(/done\('([a-z-]+)'\)/g)].map((m) => m[1]).sort();
  assert.deepEqual(GAMES.find((g) => g.slug === "lava-leap").quests.map((q) => q.id).sort(), sent);
});
