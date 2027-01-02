// When the graphics are taken away from a game, a card offers to open it again. And stories open without a long freeze.
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";
import { gunzipSync } from "node:zlib";

const read = (path) => readFileSync(new URL("../" + path, import.meta.url), "utf8");

/** Runs noor-bridge.js in a page made of the few things it touches. */
function page() {
  const heard = {}, posts = [], told = [];
  const element = () => ({ style: {}, attributes: {}, setAttribute(k, v) { this.attributes[k] = v; }, focus() { this.focused = true; }, querySelector() { return (this.button ??= element()); } });
  const list = { head: [], body: [] };
  const w = {
    location: { origin: "https://noorslanterns.com", reloads: 0, reload() { this.reloads++; } },
    document: { currentScript: null, createElement: element, querySelectorAll: () => [], head: { appendChild: (e) => list.head.push(e) }, body: { appendChild: (e) => list.body.push(e) } },
    addEventListener: (type, f, capture) => (heard[type] ??= []).push({ f, capture }),
    WebAssembly, parent: { postMessage: (m) => posts.push(m) },
  };
  w.window = w;
  vm.runInNewContext(read("public/sdk/noor-bridge.js"), w);
  w.NoorBridge.onMessage((type, a) => told.push([type, a]));
  const send = (type, event = {}) => { for (const { f } of heard[type]) f({ stopImmediatePropagation() { event.stopped = true; }, ...event }); return event; };
  return { w, heard, told, posts, cards: list.body, send, fromSite: (data) => send("message", { source: w.parent, origin: w.location.origin, data: { noor: 1, ...data } }) };
}

test("losing the graphics shows one card, and its button opens the game again", () => {
  const p = page();
  assert.equal(p.heard.webglcontextlost[0].capture, true, "it has to hear about it before the game's own canvas does");
  const event = p.send("webglcontextlost");
  p.send("webglcontextlost");
  assert.equal(event.stopped, true, "Godot's own alert() must not run");
  assert.equal(p.cards.length, 1);
  assert.match(p.cards[0].innerHTML, /The lantern went out/);
  assert.match(p.cards[0].innerHTML, /Tap to light it again/);
  assert.ok(p.cards[0].button.focused, "the button is ready for the keyboard");
  assert.deepEqual(p.told, [["pause", true]], "the game is paused once, so it can save");
  p.fromSite({ type: "pause", paused: false });
  assert.equal(p.told.length, 1, "nothing wakes the game up behind the card");
  p.cards[0].button.onclick();
  assert.equal(p.w.location.reloads, 1);
});

test("a breakdown of the engine shows the card, and a small mistake does not", () => {
  const p = page();
  p.send("error", { error: new Error("a small mistake") });
  p.send("unhandledrejection", { reason: "no sound" });
  assert.equal(p.cards.length, 0);
  p.send("error", { error: new WebAssembly.RuntimeError("unreachable") });
  assert.equal(p.cards.length, 1);
});

test("every 3D game loads the bridge that shows the card", () => {
  for (const file of ["scripts/game-shell.html", "public/games/jannahcraft/index.html", "public/games/before-the-bridge/index.html"]) assert.match(read(file), /\/sdk\/noor-bridge\.js/, file);
});

test("surfaces are prepared exactly the way the game makes them", () => {
  // One difference and the browser throws all of the early work away: then a story freezes for 5 to 7 seconds.
  const list = JSON.parse(gunzipSync(readFileSync(new URL("../KanzQuest/surfaces.bin", import.meta.url))).toString());
  assert.ok(list.extensions?.includes("OVR_multiview2"), "surfaces.bin does not say which extensions the game uses. Make it again with tools/web/collect.mjs");
  const code = (runs) => runs.flatMap((at, i) => (i % 2 ? [] : list.lines.slice(at, at + runs[i + 1]))).join("\n");
  const particles = list.programs.filter(([v]) => /#define PROCESS_CODE_USED/.test(code(v)));
  assert.ok(particles.length > 0);
  for (const p of particles) assert.ok(p[2]?.includes("out_color"), "a particle program does not say which values it gives back");
  const engine = read("KanzQuest/index.js").match(/getEmscriptenSupportedExtensions=\w+=>\{var supportedExtensions=(\[[^\]]*\])/);
  assert.ok(engine && JSON.parse(engine[1]).includes("KHR_parallel_shader_compile"), "scripts/add-game.mjs reads the engine's extensions from here");
  const shell = read("scripts/game-shell.html");
  assert.match(shell, /g\.transformFeedbackVaryings\(program, gives, g\.INTERLEAVED_ATTRIBS\);\s+g\.linkProgram/);
  assert.match(shell, /window\.noorWait && !window\.noorReady/, "the loading page stays until the courtyard stands");
});

test("the clock starts at the first tap or key in every game, and the site hears it even when it wakes up late", () => {
  for (const first of ["pointerdown", "keydown"]) {
    const p = page(), said = () => p.posts.filter((m) => m.type === "started").length;
    assert.equal(p.heard[first][0].capture, true, "a game that keeps its taps to itself must not stop the clock");
    p.fromSite({ type: "welcome", name: "", muted: false }); assert.equal(said(), 0, "looking is not playing yet");
    p.send(first); p.send(first); p.w.NoorBridge.started(); assert.equal(said(), 1, "once is enough");
    p.fromSite({ type: "welcome", name: "", muted: false }); assert.equal(said(), 2, "a page that was still loading hears it again");
  }
  // A game without this file would play on for ever, past the sand timer and the limit for the day.
  for (const game of readdirSync(new URL("../public/games/", import.meta.url))) assert.match(read(`public/games/${game}/index.html`), /\/sdk\/noor-bridge\.js/, game);
});
