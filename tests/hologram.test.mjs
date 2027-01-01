import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import test from "node:test";
import { Blocks, MARKERS, PATIENCE, angleOf } from "../hologram/src/blocks.js";
import { PYRAMID, STAGE, face, fan, run, sheet } from "../hologram/src/folds.js";
import { APART, Puzzle, wrap } from "../hologram/src/puzzle.js";

const root = new URL("../", import.meta.url), read = (f) => readFileSync(new URL(f, root), "utf8"), DEG = Math.PI / 180;
const far = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), near = (a, b, by = 0.01) => assert.ok(Math.abs(a - b) < by, `${a} is not ${b}`);

test("the rings never start lined up, and every start can be solved", () => {
  for (let n = 0; n < 5000; n++) {
    const p = new Puzzle(); for (const g of p.gaps()) assert.ok(g >= APART - 1e-9, `${(g / DEG).toFixed(1)} degrees`); assert.ok(Math.abs(wrap(p.goal[0])) < 0.61);
    if (n % 50) continue;
    p.turn(1, wrap(p.goal[0] - p.goal[1])); p.turn(2, wrap(p.goal[0] - p.goal[2])); let t = 0; while (!p.awake && t < 5) { p.update(1 / 60); t += 1 / 60; }
    assert.ok(p.awake, "the star did not wake"); for (let i = 0; i < 400; i++) p.update(1 / 60); assert.equal(p.up, 1);
  }
});

test("the star does not wake when the doors only pass each other", () => {
  const p = new Puzzle(); p.goal = [0, 0, 1.2]; p.at = [0, 0, 1.2]; for (let i = 0; i < 300; i++) { p.turn(2, -1.2 / 30); p.update(1 / 60); if (i > 120) break; }
  assert.equal(p.awake, false); for (let i = 0; i < 2000; i++) p.update(1 / 60); assert.equal(p.awake, false, "waiting alone is not enough");
});

test("the folded pyramid is a real pyramid, with sides that lean at 45 degrees", () => {
  const { tall, edge } = face(PYRAMID), f = fan(PYRAMID); near(tall, run(PYRAMID) * Math.SQRT2);
  for (const [a, b, c, d] of f.faces) { near(far(b, c), PYRAMID.top); near(far(a, d), PYRAMID.foot); near(far(a, b), edge); near(far(c, d), edge); }
  f.faces.slice(1).forEach((q, i) => { near(far(q[0], f.faces[i][3]), 0); near(far(q[1], f.faces[i][2]), 0); });
  assert.ok(f.step * 4 < 340 * DEG, "the four sides must fit in one piece of plastic");
  assert.ok(PYRAMID.top <= 62 && STAGE.side <= 64, "a small phone is about 64 mm wide"); near(sheet(STAGE).long, STAGE.side * Math.SQRT2);
});

/** The corners of a marker that is turned in the picture, seen at a slant when squash is less than 1. */
const marker = (id, turn, squash = 1) => ({ id, corners: [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => ({ x: 100 + 20 * (x * Math.cos(turn) - y * Math.sin(turn)), y: 100 + 20 * squash * (x * Math.sin(turn) + y * Math.cos(turn)) })) });

test("a block turns its own ring, and by the same amount", () => {
  near(angleOf(marker(10, 0.4).corners), 0.4);
  MARKERS.forEach((id, i) => { const b = new Blocks(); assert.deepEqual(b.follow([marker(id, 1)], 0.05), [0, 0, 0], "a new block turns nothing"); const by = b.follow([marker(id, 1.3)], 0.05); near(by[i], -0.3); assert.equal(by.filter(Boolean).length, 1); });
  for (const squash of [1, 0.6]) { const b = new Blocks(); let all = 0; for (let k = 0; k <= 72; k++) all += b.follow([marker(20, k * 5 * DEG, squash)], 0.05)[1]; near(all, -2 * Math.PI); } // once around is once around, also at a slant and past half a turn
});

test("a hand over a block stops nothing, and the block goes on from where it is", () => {
  const b = new Blocks(); b.follow([marker(30, 0)], 0.05); for (let i = 0; i < 20; i++) assert.deepEqual(b.follow([], 0.05), [0, 0, 0]);
  assert.equal(b.found[2], true); near(b.follow([marker(30, 0.5)], 0.05)[2], -0.5); for (let t = 0; t <= PATIENCE; t += 0.05) b.follow([], 0.05); assert.equal(b.found[2], false);
});

test("only one page may ask for the camera, and it asks after a grown-up says so", () => {
  const headers = read("public/_headers"); assert.equal(headers.match(/camera=\(self\)/g).length, 1); assert.match(headers, /\/hologram\/play\/\*\n  ! Permissions-Policy\n  Permissions-Policy: camera=\(self\), microphone=\(\), geolocation=\(\)/); assert.ok(headers.indexOf("Permissions-Policy: camera=()") > headers.indexOf("\n/*\n") && headers.indexOf("camera=()") < headers.indexOf("\n/games/*"), "everywhere else it stays off");
  const play = read("hologram/src/play.js"), camera = read("hologram/src/camera.js"); assert.ok(play.indexOf('import("./camera.js")') > play.indexOf("!== sum"), "the camera comes after the question"); assert.ok(!/^import .*camera/m.test(play));
  assert.match(camera, /audio: false/); assert.ok(!/MediaRecorder|toDataURL|toBlob|fetch\(|XMLHttpRequest|WebSocket|sendBeacon|RTCPeer/.test(camera + play)); assert.match(play, /pagehide/);
  assert.match(read("src/app/privacy/page.tsx"), /<strong>Camera\.<\/strong> Only one page can use the camera/);
});

test("the hologram saves nothing, and has no holy words that a reflection could turn around", () => {
  for (const f of readdirSync(new URL("hologram/src", root)).filter((f) => /\.(js|html|css)$/.test(f))) { const t = read("hologram/src/" + f); assert.ok(!/localStorage|sessionStorage|indexedDB|cookie/.test(t), f); assert.ok(!/[\u0600-\u06ff\ufb50-\ufdff\ufe70-\ufeff]|prophet|angel\b|quran|allah/i.test(t), f); }
});

test("the built pages are there, and everything they ask for is too", () => {
  for (const [page, at] of [["index.html", ""], ["play/index.html", "play/"], ["print/index.html", "print/"]]) {
    const t = read("public/hologram/" + page); assert.match(t, /<html lang="en">/); assert.match(t, /noindex/);
    for (const [, link] of t.matchAll(/(?:src|href)="([^"]+)"|url\((\/fonts[^)]+)\)/g)) { if (!link || link === "/") continue; const u = new URL(link, "http://x/hologram/" + at); assert.equal(u.host, "x", link); const f = "public" + u.pathname + (u.pathname.endsWith("/") ? "index.html" : ""); assert.ok(existsSync(new URL(f, root)), `${page} needs ${f}`); }
  }
  for (const id of ["#1f7d74", "#a86f0c", "#b2492c"]) assert.ok(read("public/hologram/print/index.html").includes(id)); assert.match(read("public/hologram/LICENSES.txt"), /js-aruco2[\s\S]*MIT/);
});
