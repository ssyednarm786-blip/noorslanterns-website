// Sky of Noor: the front page, playing, and everything between the player's fingers and the rules.
//
//   lake.js      the rules of Mirror Lake: no pictures, only numbers       ripples.js   the waves on the water
//   scene.js     the islands, the clouds and the star                      water.js     the sky and the mirror
//   explorer.js  Aksa, the boat and Noor                                   world.js     light and camera
//   words.js     every word in the game                                    robot.js     plays by itself, for the tests
import { World } from "./world.js";
import { LIT } from "./scene.js";
import { HARD, ISLANDS, Lake, ROCKS } from "./lake.js";
import { makeRobot, robot as robotPlan } from "./robot.js";
import { FISH, GOAL, HOW, OPENING, PLACE, SAY, SPLASH, WAKING } from "./words.js";
import { guessQuality } from "../../game-kit/stage.js";
import { Sound, readAloud, hushVoice } from "../../game-kit/sound.js";
import { Save } from "../../game-kit/save.js";
import { clamp, mix, smooth } from "../../game-kit/shapes.js";

const $ = (s) => document.querySelector(s), el = (tag, o = {}, ...kids) => { const e = Object.assign(document.createElement(tag), o); for (const k in o) if (k.includes("-") || k === "role") e.setAttribute(k, o[k]); e.append(...kids.flat().filter((k) => k !== null && k !== undefined && k !== false)); return e; };
class Sounds extends Sound {
  stone(k) { const f = [523, 587, 659, 784, 880, 988, 1047, 1175, 1319][k % 9]; for (const [m, l, d] of [[1, 0.13, 1.1], [2.01, 0.05, 0.7], [3.02, 0.02, 0.4]]) this.tone(f * m, d, l, { soft: 0.003 }); this.tone(150, 0.1, 0.12, { to: 90, type: "triangle" }); this.hiss(1100, 0.7, 0.2, 0.07, 0.04); }
  splash() { this.hiss(900, 0.5, 0.5, 0.3); this.hiss(2600, 0.6, 0.35, 0.16, 0.05); for (let i = 0; i < 6; i++) this.tone(500 + Math.random() * 500, 0.07, 0.05, { at: 0.12 + i * 0.07, to: 1300 }); }
  row() { this.hiss(620, 0.8, 0.32, 0.07); this.tone(240, 0.09, 0.025, { to: 180, type: "triangle" }); for (let i = 0; i < 3; i++) this.tone(700 + Math.random() * 500, 0.05, 0.02, { at: 0.2 + i * 0.09, to: 1500 }); }
  step() { this.hiss(700 + Math.random() * 300, 1.2, 0.05, 0.05); } hop() { this.tone(260, 0.12, 0.05, { to: 430 }); } still() { this.tone(988, 1.3, 0.035, { soft: 0.05 }); this.tone(1319, 1.5, 0.025, { soft: 0.08, at: 0.12 }); }
  /** A soft wind, stronger while she glides. */
  wind(loud) { this.breeze = loud; const c = this.c; if (!c || !this.noise) return; if (!this.w) { const s = c.createBufferSource(), k = c.createBiquadFilter(), g = (this.w = c.createGain()); s.buffer = this.noise; s.loop = true; k.type = "lowpass"; k.frequency.value = 380; g.gain.value = 0; s.connect(k).connect(g).connect(this.out); s.start(); } this.w.gain.setTargetAtTime(loud, c.currentTime, 0.5); }
}
const params = new URLSearchParams(location.search), Bridge = window.NoorBridge || { completeQuest() {}, busy() {}, onMessage() {} };
const save = new Save("noor-sky-of-noor", { v: 1, level: "easy", lake: null, done: [], quests: [], told: {}, opened: false, set: { sound: true, voice: false, calm: matchMedia("(prefers-reduced-motion: reduce)").matches, look: "auto" } });
const S = save.data, sound = new Sounds(), canvas = $("#view"), card = $("#card"), robot = params.has("robot"); sound.on = S.set.sound;
let world, lake, mode = "front", film = null, frozen = false, last = 0, toastTimer, captionTimer, hintFor = 0, idle = 0, waited = 0, wasStill = true, strokes = 0, steps = 0, spot = null, warned = false, auto = null;
const calm = () => S.set.calm, voice = (t) => t && S.set.voice && readAloud(t), touch = () => document.body.classList.contains("touch");
const keep = () => { if (!save.keep() && !warned) { warned = true; toast(SAY.noSave); } };
if (matchMedia("(pointer: coarse)").matches) document.body.classList.add("touch"); else document.body.classList.add("keys");

// ---- Words on the screen ----
const LAYERS = ["#front", "#play", "#film", "#snap"];
function show(layer) { for (const l of LAYERS) $(l).hidden = l !== layer; $("#caption").classList.remove("on"); $("#toast").classList.remove("on"); $("#caption").classList.toggle("low", layer === "#play"); }
function toast(text) { const t = $("#toast"); t.textContent = text; t.classList.add("on"); $("#status").textContent = text; clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("on"), 1900 + text.length * 42); voice(text); }
function caption(t, long) { const c = $("#caption"); clearTimeout(captionTimer); c.classList.remove("on"); if (!t) return; captionTimer = setTimeout(() => { c.textContent = t; c.classList.add("on"); voice(t); if (long) captionTimer = setTimeout(() => c.classList.remove("on"), long * 1000); }, 60); }
/** Something new, explained once. */
function tell(key, always) { if (S.told[key] && !always) return false; S.told[key] = true; keep(); const t = HOW[key], text = typeof t === "string" ? t : t[touch() ? "touch" : "keys"]; caption(text, 3.2 + text.length * 0.06); return true; }
const open = (...kids) => { $("#cardBody").replaceChildren(...kids.flat().filter(Boolean)); if (!card.open) card.showModal(); card.scrollTop = 0; }, shut = () => card.open && card.close(), button = (text, act, cls = "big") => el("button", { className: cls, textContent: text, onclick: () => { sound.wake(); sound.tap(); act(); } });
function where() {
  const left = lake.sparks.filter((s) => !s.lit).length, id = lake.phase === "boat" || lake.phase === "dock" ? "boat" : lake.reached; $("#where h2").textContent = PLACE[id]; $("#where p").textContent = id === "boat" ? (left ? GOAL.sparks(left) : GOAL.dock) : GOAL[id]; $("#jump").classList.toggle("away", id === "boat");
}

// ---- Playing ----
/** What has been done so far in the lake, kept after every step. */
function remember() { S.lake = { level: lake.level, at: lake.phase === "boat" || lake.phase === "dock" ? "boat" : lake.reached, sparks: lake.sparks.map((s) => s.lit), stones: lake.stones.map((s) => s.found), waited }; keep(); }
function begin(level, from) {
  lake = new Lake(level, from?.at || "boat"); lake.events.length = 0; waited = from?.waited || 0; if (from) { lake.sparks.forEach((s, i) => { s.lit = from.at !== "boat" || !!from.sparks?.[i]; if (s.lit) s.fly = 1; }); lake.stones.forEach((s, i) => (s.found = !!from.stones?.[i])); lake.lampLit = lake.sparks.every((s) => s.lit); }
  world.wake = -1; world.scene.starUp = 0; world.scene.rise = []; world.scene.glow = from && (from.at !== "boat" || lake.lampLit) ? LIT[from.at === "boat" ? "harbor" : from.at] : LIT.boat; glowTo = world.scene.glow; if (robot) auto = makeRobot(lake); world.level = undefined; hourTo = hourOf(); world.setHour(hourTo);
}
const hourOf = () => ({ boat: 0, harbor: 0.12, arches: 0.4, lookout: 0.7, star: 1 })[lake.phase === "boat" || lake.phase === "dock" ? "boat" : lake.reached]; let glowTo = 0.08, hourTo = 0;
function play() { mode = "play"; film = null; show("#play"); Bridge.busy(true); world.stage.blur = 0; world.follow(lake, 0, true); idle = 0; where(); beds(); const id = lake.phase === "boat" ? "boat" : lake.reached; if (id === "boat") setTimeout(() => mode === "play" && lake.phase === "boat" && tell("row", !lake.sparks.some((s) => s.lit)), 500); canvas.focus({ preventScroll: true }); }
function beds() { sound.bed("water", mode === "play" || mode === "front" ? 0.16 : 0.1); sound.bed("night", 0); sound.wind(0.03); }
function start(over) {
  const go = S.lake && !over ? S.lake : null; if (go) { begin(go.level, go); return play(); } S.lake = null; begin(S.level); S.opened ? play() : opening();
}
/** lake-wake: the boat crosses the still lake, and its wake spreads through the stars. */
function opening() {
  const b = lake.boat; b.z = 52; b.v = 2.4; b.push = 0.8; beds(); show("#film"); mode = "film"; $("#skip").textContent = SAY.skip; const long = calm() ? 5 : 11.2; let said = 0;
  film = { t: 0, tick(dt) { const t = (this.t += dt), k = clamp(t / long), z0 = calm() ? 31 : 52, e = 1 - (1 - k) ** 1.35; b.z = mix(z0, 26.5, e); b.v = 2.6 * (1 - k * 0.8); b.push = 0.9 * (1 - k); b.row += dt * 2.4; b.a = Math.PI; stirBoat(dt); const a = calm() ? 1 : smooth(0.42, 1, k), g = Math.sin(k * 2) * 0.4; const P = [mix(3.5 - g, b.x * 0.72, a), mix(0.85 + k * 0.9, world.tall ? 4.99 : 3.9, a), mix(b.z - 4.2 + k * 5, b.z + 8.8 * (world.tall ? 1.28 : 1), a)]; world.look(P[0], P[1], P[2], mix(b.x - 0.4, 0, a), mix(0.55, 0.75, a), mix(b.z + 0.5 - k * 3, b.z - 3.4, a)); world.stage.blur = calm() ? 0 : 0.9 * (1 - a); if (said < 2 && t > [0.6, long * 0.46][said]) caption(OPENING[said++]); if (t >= long) this.end(); }, end() { film = null; caption(""); b.x = 0; b.z = 26.5; b.v = 0.6; S.opened = true; keep(); play(); } };
}
/** The star is awake: its light runs over the lake, and every hidden stone shows itself. */
function waking() {
  mode = "film"; show("#film"); $("#skip").textContent = SAY.skip; Bridge.busy(false); lake.stones.forEach((s, i) => setTimeout(() => (s.found = true), 1800 + i * 160)); world.wake = 0; glowTo = LIT.awake; hourTo = 2; sound.wind(0.05); for (let i = 0; i < 6; i++) setTimeout(() => sound.bell(0.1, i), 300 + i * 420); if (!S.quests.includes("mirror-lake")) S.quests.push("mirror-lake"); if (!S.done.includes(lake.level)) S.done.push(lake.level); S.lake = null; keep(); Bridge.completeQuest("mirror-lake"); const long = 9.5; let said = 0; const from = [world.pos.clone(), world.eye.clone()];
  film = { t: 0, tick(dt) { const t = (this.t += dt), k = clamp(t / long), a = calm() ? 1 : smooth(0, 0.92, k); world.look(mix(from[0].x, world.tall ? 1.5 : 4.4, a), mix(from[0].y, 5.4, a), mix(from[0].z, world.tall ? -34 : -36.4, a), mix(from[1].x, world.tall ? 0.6 : -0.6, a), mix(from[1].y, 3.3, a), mix(from[1].z, -54, a)); world.stage.blur = calm() ? 0 : 0.35; if (t < 4 && Math.random() < dt * 9) world.burst((Math.random() - 0.5) * 3, 3.4, -49.6, ["#ffe6ae", "#ffd27a", "#fff6dd"], 3, { up: 1.2, out: 1.6, fall: 0.7, long: 3 }); if (said < 2 && t > [0.7, 4.6][said]) caption(WAKING[said++]); if (t >= long) this.end(); }, end() { film = null; caption(""); lake.stones.forEach((s) => (s.found = true)); mode = "after"; show(null); finished(); } };
}
function finished() { const i = HARD.indexOf(lake.level), other = HARD[(i + 1) % 3], n = Math.max(1, waited); sound.glad(); open(el("h2", { textContent: SAY.done }), el("p", { textContent: SAY.waited(n) }), el("p", { className: "sabr", textContent: SAY.sabr }), el("p", { textContent: SAY.next }), el("div", { className: "doors" }, button(SAY.other(SAY.levels[other]), () => { shut(); S.level = other; keep(); start(true); }, "big gold"), button(SAY.look, () => { shut(); photo("after"); }), button(SAY.home, () => { shut(); front(); }))); }

/** What the rules said, turned into sound, words, waves and light. */
const DO = {
  spark(e) { sound.bell(0.12, 5 - e.left); world.burst(lake.sparks[e.i].x, 0.6, lake.sparks[e.i].z, ["#ffe6ae", "#ffd27a"], 14, { up: 1.8, fall: 1.4 }); if (e.left) { voice(GOAL.sparks(e.left)); $("#status").textContent = GOAL.sparks(e.left); } where(); remember(); },
  flee: () => (tell("flee") ? 0 : lake.sparks.length && toast(HOW.flee)), harbor() { setTimeout(() => { glowTo = LIT.harbor; sound.glad(); tell("harbor", true); where(); }, 1300); }, asleep: () => toast(HOW.asleep), edge: () => toast(HOW.edge), bump() { if (idleBump > 0.7) { sound.tone(120, 0.12, 0.14, { to: 80, type: "triangle" }); idleBump = 0; } }, dock() { where(); },
  jump: () => sound.hop(), ground(e) { if (e.hard > 3) sound.tone(130, 0.09, 0.1, { to: 80, type: "triangle" }); },
  stone(e) { sound.stone(e.i); world.waves.drop(e.x, e.z, 1.1, 0.34); if (e.fresh) { world.burst(e.x, 0.5, e.z, ["#ffe6ae", "#9fd8d4"], 10, { up: 1.4 }); waited++; remember(); if (e.i === 0) tell("first"); } },
  splash(e) { sound.splash(); world.waves.drop(e.x, e.z, 1.3, 0.7); world.burst(e.x, 0.1, e.z, ["#bfe6e6", "#e6f7f4", "#7fc6cc"], 26, { up: 3.2, out: 1.7, fall: 7, long: 0.9 }); toast(e.fish !== undefined ? FISH[(fishes++) % FISH.length] : SPLASH[(falls++) % SPLASH.length]); idle = 0; }, back() {},
  island(e) { glowTo = LIT[e.id]; hourTo = hourOf(); where(); remember(); setTimeout(() => sound.glad(), 250); if (e.id === "harbor") setTimeout(() => tell("jump", true), 900); if (e.id === "arches") setTimeout(() => tell("hidden", true), 900); if (e.id === "lookout") setTimeout(() => tell("rings", true), 900); if (e.id === "star") setTimeout(() => tell("sit", true), 700); },
  ring(e) { sound.bell(0.13, e.n + 1); world.burst(lake.me.x, lake.me.y + 0.8, lake.me.z, ["#ffe6ae", "#ffd27a"], 14, { up: 1, out: 2, fall: 0.8 }); }, sit() {}, moved: () => toast(HOW.moved), far: () => toast(HOW.far), awake: waking,
};
let falls = 0, fishes = 0, idleBump = 1;
function stirBoat(dt) { const b = lake.boat, v = b.v; if (v < 0.08) return; const s = Math.sin(b.a), c = Math.cos(b.a); world.waves.drop(b.x + s * 1.1, b.z + c * 1.1, 0.62, v * dt * 0.5); world.waves.drop(b.x - s * 1.2, b.z - c * 1.2, 0.55, -v * dt * 0.22); const st = Math.floor((b.row * 2.2) / (Math.PI * 2)); if (st !== strokes) { strokes = st; if ((b.push || 0) > 0.15) { sound.row(); for (const k of [-1, 1]) world.waves.drop(b.x + c * k * 1.35, b.z - s * k * 1.35, 0.45, 0.1); } } }

function step(dt) {
  const m = lake.me; if (auto) auto(dt); else steer(dt); lake.update(dt); idleBump += dt; for (const e of lake.events.splice(0)) DO[e.type]?.(e); if (mode !== "play") return;
  if (lake.phase === "boat" || lake.phase === "dock") stirBoat(dt); else { const v = Math.hypot(m.vx, m.vz); steps += m.on ? v * dt : 0; if (steps > 0.95) { steps = 0; sound.step(); if (m.on?.stone !== undefined) world.waves.drop(m.x, m.z, 0.8, 0.07); } }
  const still = lake.still > 0.92; if (still && !wasStill && (lake.phase !== "walk" || lake.me.on?.stone !== undefined || lake.reached === "arches")) sound.still(); wasStill = still; sound.wind(m.glide ? 0.13 : 0.03);
  if (m.on?.id === "h2" || m.on?.id === "h3") tell("glide"); if (lake.fish.length && m.on?.stone === 0 && lake.still > 0.6 && S.told.first) tell("fishy");
  idle = m.on && Math.hypot(m.vx, m.vz) < 0.1 && lake.phase === "walk" ? idle + dt : lake.phase === "boat" && lake.boat.v < 0.2 ? idle + dt : 0; $("#pHint").classList.toggle("glow", idle > 16 && lake.reached !== "star"); dial();
  hintFor -= dt; const G = hintFor > 0 && lake.goal(); world.scene.who.noorTo = G || null;
}
/** The small star at the bottom of the screen: is the lake still? And at the end: how awake is the star? */
function dial() {
  const c = $("#calm"), m = lake.me, star = lake.phase === "walk" && m.on?.id === "star" && lake.sat, stones = lake.phase === "walk" && m.z < -15 && m.z > -29.6, on = star || stones; c.classList.toggle("on", !!on); if (!on) return; const s = lake.stir, still = star || lake.still > 0.9; c.classList.toggle("still", still); c.querySelector(".r3").style.transform = `scale(${1 - 0.1 * Math.sin(world.time * 9) * s})`; c.querySelector(".r2").style.transform = `scale(${1 + 0.22 * Math.sin(world.time * 9) * s})`; c.querySelector(".full").style.strokeDashoffset = star ? 100 - 100 * clamp(lake.calm / lake.L.need) : 100; const t = star ? HOW.sit.split(".")[0] + "…" : still ? SAY.still : SAY.settling, p = c.querySelector("span"); if (p.textContent !== t) p.textContent = t;
}

// ---- Fingers, mouse and keys ----
const keys = new Set(), stick = { id: null, x: 0, y: 0, dx: 0, dy: 0 }, tap = { id: null }; const ARROWS = { ArrowUp: [0, -1], KeyW: [0, -1], ArrowDown: [0, 1], KeyS: [0, 1], ArrowLeft: [-1, 0], KeyA: [-1, 0], ArrowRight: [1, 0], KeyD: [1, 0] };
function steer() { const i = lake.input; let x = stick.dx, z = stick.dy; for (const k of keys) if (ARROWS[k]) { x += ARROWS[k][0]; z += ARROWS[k][1]; } const l = Math.hypot(x, z); if (l > 1) { x /= l; z /= l; } i.x = x; i.z = z; if (l > 0.12) i.to = null; }
function jump(on) { const i = lake.input; if (on && !i.jump) i.pressed = true; i.jump = on; $("#jump").classList.toggle("down", on); if (on) idle = 0; }
function aim(e) { const p = world.pick(e.clientX / innerWidth, e.clientY / innerHeight, lake); if (!p) return; const far = Math.hypot(p.x - lake.me.x, p.z - lake.me.z); if (lake.phase === "walk" && far > 14) return; lake.input.to = { x: p.x, z: p.z, y: p.y + 0.01 }; idle = 0; }
canvas.addEventListener("pointerdown", (e) => {
  sound.wake(); if (mode === "photo") return grab(e); if (mode !== "play") return; canvas.setPointerCapture?.(e.pointerId); if (e.pointerType === "touch") { document.body.classList.add("touch"); document.body.classList.remove("keys"); }
  if (e.pointerType === "touch" && stick.id === null && e.clientX < innerWidth * 0.5 && e.clientY > innerHeight * 0.3) { Object.assign(stick, { id: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, dy: 0, t: performance.now(), far: 0 }); return; } Object.assign(tap, { id: e.pointerId, t: performance.now(), x: e.clientX, y: e.clientY }); aim(e);
});
canvas.addEventListener("pointermove", (e) => {
  if (mode === "photo") return grab(e); if (e.pointerId === stick.id) { const dx = (e.clientX - stick.x) / 52, dy = (e.clientY - stick.y) / 52, l = Math.max(1, Math.hypot(dx, dy)); stick.far = Math.max(stick.far, Math.hypot(dx, dy)); if (stick.far > 0.2) { stick.dx = dx / l; stick.dy = dy / l; const s = $("#stick"); s.hidden = false; s.style.left = stick.x + "px"; s.style.top = stick.y + "px"; s.firstElementChild.style.translate = `${stick.dx * 44}px ${stick.dy * 44}px`; } } else if (e.pointerId === tap.id && e.pointerType === "mouse" && performance.now() - tap.t > 160) aim(e);
});
const lift = (e) => { if (mode === "photo") return grab(e); if (e.pointerId === stick.id) { if (stick.far < 0.2 && performance.now() - stick.t < 450) aim(e); stick.id = null; stick.dx = stick.dy = 0; $("#stick").hidden = true; } if (e.pointerId === tap.id) { if (performance.now() - tap.t > 450) lake.input.to = null; tap.id = null; } };
canvas.addEventListener("pointerup", lift); canvas.addEventListener("pointercancel", lift); canvas.addEventListener("contextmenu", (e) => e.preventDefault());
{ const b = $("#jump"); b.addEventListener("pointerdown", (e) => { e.preventDefault(); sound.wake(); b.setPointerCapture?.(e.pointerId); jump(true); }); for (const n of ["pointerup", "pointercancel", "lostpointercapture"]) b.addEventListener(n, () => jump(false)); b.setAttribute("aria-label", SAY.jump); }
addEventListener("keydown", (e) => {
  if (card.open) return; if (film) { if (["Escape", "Enter", " "].includes(e.key)) { e.preventDefault(); film.end(); } return; } if (mode === "photo") { ({ ArrowLeft: () => (spot.a -= 0.12), ArrowRight: () => (spot.a += 0.12), ArrowUp: () => (spot.p = clamp(spot.p + 0.06, 0.04, 1.2)), ArrowDown: () => (spot.p = clamp(spot.p - 0.06, 0.04, 1.2)), "+": () => zoom(0.9), "-": () => zoom(1.1), Escape: leavePhoto })[e.key]?.(); return; }
  if (mode !== "play") return; if (ARROWS[e.code] || e.code === "Space") { if (document.activeElement === document.body || document.activeElement === canvas || ARROWS[e.code]) e.preventDefault(); if (document.activeElement?.tagName === "BUTTON" && e.code === "Space") return; document.body.classList.add("keys"); document.body.classList.remove("touch"); sound.wake(); } if (ARROWS[e.code]) keys.add(e.code); if (e.repeat) return; if (e.code === "Space") jump(true); if (e.key === "h" || e.key === "H") hint(); if (e.key === "p" || e.key === "P") photo("play"); if (e.key === "Escape") front();
});
addEventListener("keyup", (e) => { keys.delete(e.code); if (e.code === "Space" && lake) jump(false); }); addEventListener("blur", () => { keys.clear(); if (lake) jump(false); });
function hint() { hintFor = 6; idle = 0; sound.bell(0.06, 3); }

// ---- The front page, pictures and settings ----
function front() { if (lake && mode === "play" && lake.phase !== "awake") remember(); mode = "front"; film = null; Bridge.busy(false); hushVoice(); begin(S.lake?.level || S.level, S.lake || undefined); if (!S.lake) { lake.boat.z = 27; } world.stage.blur = calm() ? 0 : 0.75; show("#front"); $("#toPlay").textContent = S.lake ? SAY.goOn : SAY.start; $("#toOver").hidden = !S.lake; $("#toOver").textContent = SAY.over; $("#levels").hidden = false; levels(); beds(); }
function levels() { const now = S.lake?.level || S.level; $("#levelName").textContent = SAY.level; $("#levels .choice").replaceChildren(...HARD.map((l) => el("button", { textContent: SAY.levels[l], "aria-pressed": String(l === now), onclick: () => { sound.wake(); sound.tap(); if (l !== now) { S.level = l; S.lake = null; keep(); front(); } } }))); $("#levelText").textContent = SAY.levelText[now]; }
function frontView(t) { const k = calm() ? 0 : t, b = lake.boat, a = Math.sin(k * 0.06) * 0.14, boat = lake.phase === "boat"; if (boat) { const T = world.tall, r = T ? 9.5 : 7.4; world.look(b.x + Math.sin(0.62 + a) * r, T ? 2.1 : 1.35, b.z + Math.cos(0.62 + a) * r, b.x + (T ? -0.2 : 1.0), T ? 0.1 : 1.45, b.z - 3); world.stage.focus = 7.6; } else { const m = lake.me; world.look(m.x + Math.sin(0.5 + a) * 7, m.y + 2.1, m.z + Math.cos(0.5 + a) * 7, m.x + (world.tall ? 0 : 0.9), m.y + (world.tall ? -0.6 : 0.9), m.z - 2); } }
let back = "play";
function photo(from) { back = from; mode = "photo"; show("#snap"); const m = lake.me, boat = lake.phase === "boat" || lake.phase === "dock", o = boat ? lake.boat : m; spot = from === "after" ? { x: 0, y: 1.6, z: -48.5, a: 0.3, p: 0.22, d: 9 } : { x: o.x, y: boat ? 0.6 : m.y + 0.7, z: o.z, a: 0.45, p: 0.3, d: 6 }; world.stage.blur = 1; $("#snapBlur").setAttribute("aria-pressed", "true"); $("#snap p").textContent = SAY.photoTip; $("#snapClose").textContent = SAY.back; $("#snapBlur").textContent = SAY.blur; }
function leavePhoto() { if (back === "after") { mode = "after"; show(null); return finished(); } play(); }
const fingers = new Map(); let pinch = 0; const zoom = (k) => (spot.d = clamp(spot.d * k, 2.4, 16));
function grab(e) { if (e.type === "pointerdown") { fingers.set(e.pointerId, [e.clientX, e.clientY]); canvas.setPointerCapture?.(e.pointerId); if (fingers.size === 2) { const [a, b] = [...fingers.values()]; pinch = Math.hypot(a[0] - b[0], a[1] - b[1]); } } else if (e.type === "pointermove" && fingers.has(e.pointerId)) { const was = fingers.get(e.pointerId); fingers.set(e.pointerId, [e.clientX, e.clientY]); if (fingers.size === 2) { const [a, b] = [...fingers.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); zoom(pinch / d); pinch = d; } else { spot.a -= ((e.clientX - was[0]) / innerWidth) * 3; spot.p = clamp(spot.p + ((e.clientY - was[1]) / innerHeight) * 1.6, 0.04, 1.2); } } else if (e.type !== "pointermove") fingers.delete(e.pointerId); }
canvas.addEventListener("wheel", (e) => { e.preventDefault(); if (mode === "photo") zoom(1 + clamp(e.deltaY, -80, 80) / 500); }, { passive: false });
let shot = "";
function shoot() {
  sound.bell(0.1, 3); const blur = $("#snapBlur").getAttribute("aria-pressed") === "true", s = world.stage, w = s.w, h = s.h, ratio = s.ratio, k = Math.min(2.5, 1920 / Math.max(w, h)); if (s.q.post) { s.size(w, h, k); world.mirror.size(); } world.frame(0, lake); const c = el("canvas", { width: s.r.domElement.width, height: s.r.domElement.height }), x = c.getContext("2d"); x.drawImage(s.r.domElement, 0, 0);
  if (blur && !s.q.post) { const small = (n, from) => { const q = el("canvas", { width: c.width >> n, height: c.height >> n }), z = q.getContext("2d"); z.imageSmoothingQuality = "high"; z.drawImage(from, 0, 0, q.width, q.height); return q; }, b = small(0, small(2, small(5, small(2, c)))), m = b.getContext("2d"); m.globalCompositeOperation = "destination-in"; const f = m.createLinearGradient(0, 0, 0, b.height); f.addColorStop(0, "#000f"); f.addColorStop(0.3, "#0000"); f.addColorStop(0.68, "#0000"); f.addColorStop(1, "#000f"); m.fillStyle = f; m.fillRect(0, 0, b.width, b.height); x.drawImage(b, 0, 0); }
  if (s.q.post) { s.size(w, h, ratio); world.mirror.size(); } c.toBlob((blob) => { if (!blob) return; if (shot) URL.revokeObjectURL(shot); shot = URL.createObjectURL(blob); open(el("img", { src: shot, alt: SAY.yours }), el("div", { className: "doors" }, button(SAY.save, () => { const a = el("a", { href: shot, download: "Sky of Noor.jpg" }); document.body.append(a); a.click(); a.remove(); }, "big gold"), button(SAY.another, shut))); }, "image/jpeg", 0.92);
}
function settings() {
  const row = (label, note, ...kids) => el("div", { className: "line" }, el("span", {}, label, note && el("small", { textContent: note })), el("div", { className: "choice", role: "group", "aria-label": label }, ...kids)), pick = (text, on, act) => el("button", { textContent: text, "aria-pressed": String(on), onclick: () => { act(); keep(); sound.tap(); settings(); } }), pair = (label, key, then, note) => row(label, note, pick(SAY.on, S.set[key], () => { S.set[key] = true; then?.(true); }), pick(SAY.off, !S.set[key], () => { S.set[key] = false; then?.(false); }));
  open(el("h2", { textContent: SAY.settings }), pair(SAY.sound, "sound", (v) => sound.set(v)), pair(SAY.voice, "voice", (v) => !v && hushVoice(), SAY.voiceText), pair(SAY.calm, "calm", (v) => (world.calm = v)), row(SAY.looks, "", ...Object.entries(SAY.look2).map(([k, t]) => pick(t, S.set.look === k, () => { if (S.set.look !== k) { S.set.look = k; delete S.set.guess; settings.again = true; } }))), settings.again && el("p", { textContent: SAY.reload }), el("ul", {}, ...SAY.helpList.map((t) => el("li", { textContent: t }))), el("div", { className: "doors" }, button(SAY.close, () => { if (settings.again) { if (mode === "play") remember(); return location.reload(); } shut(); if (mode === "front") front(); }, "big gold")));
}
$("#front h1").textContent = SAY.title; $("#intro").textContent = SAY.intro; $("#toSettings").textContent = SAY.settings;
for (const [id, text, act] of [["#toPlay", "", () => start()], ["#toOver", "", () => start(true)], ["#toSettings", "", settings], ["#pHint", SAY.hint, hint], ["#pPhoto", SAY.photo, () => photo("play")], ["#pGear", SAY.settings, settings], ["#pHome", SAY.home, front], ["#snapClose", "", leavePhoto], ["#shutter", "", shoot], ["#snapBlur", "", () => { const b = $("#snapBlur"), on = b.getAttribute("aria-pressed") !== "true"; b.setAttribute("aria-pressed", String(on)); world.stage.blur = on ? 1 : 0; }]]) { if (text) { $(id).title = text; $(id).setAttribute("aria-label", text); } $(id).onclick = () => { sound.wake(); sound.tap(); act(); if (mode === "play") canvas.focus({ preventScroll: true }); }; }
$("#skip").onclick = () => film?.end(); $("#film").addEventListener("pointerdown", (e) => { sound.wake(); if (e.target.id !== "skip") film?.end(); }); card.addEventListener("close", hushVoice);

// ---- The clock ----
let slow = 0, count = 0, less = 0;
function tick(now) {
  requestAnimationFrame(tick); if (frozen || document.hidden) { last = now; return; } const real = (now - last) / 1000; last = now; if (robot) return; advance(Math.min(0.1, real)); sound.beat(Math.min(0.1, real));
  if (real < 0.5 && !card.open) { slow += real; if (++count === 70) { const each = slow / 70, want = world.rich ? 1 / 34 : 1 / 27; if (each > want && less < 4) { less++; const s = world.stage; world.ratio = s.ratio * 0.84; world.resize(innerWidth, innerHeight); if (less === 2) world.q = s.q = { ...s.q, steam: 1 }; if (less === 4 && S.set.look === "auto" && s.q.name !== "low") { S.set.guess = s.q.name === "high" ? "medium" : "low"; keep(); } world.frame(0, lake); } slow = count = 0; } }
}
let over = 0;
function advance(dt) {
  if (film) film.tick(dt); else if (mode === "play" && !card.open) { over = Math.min(0.1, over + dt); while (over >= 1 / 60 - 1e-6) { over -= 1 / 60; step(1 / 60); if (mode !== "play") break; } }
  world.scene.glow = Math.min(glowTo, world.scene.glow + dt * 0.12); if (Math.abs(world.hour - hourTo) > 0.004) world.setHour(world.hour + clamp(hourTo - world.hour, -dt * 0.35, dt * 0.35));
  const boat = lake.phase === "boat" || lake.phase === "dock", o = mode === "photo" ? spot : boat ? lake.boat : lake.me; world.waves.follow(o.x, o.z - 5); if (mode === "play") world.follow(lake, dt); else if (mode === "front") { lake.boat.v = 0; frontView(world.time); } else if (mode === "photo") { const c = Math.cos(spot.p) * spot.d; world.look(spot.x + Math.sin(spot.a) * c, Math.max(0.35, spot.y + Math.sin(spot.p) * spot.d), spot.z + Math.cos(spot.a) * c, spot.x, spot.y, spot.z); }
  if (mode === "front" && !calm() && Math.random() < dt * 0.35) world.waves.drop(lake.boat.x + (Math.random() - 0.5) * 9, lake.boat.z - 2 - Math.random() * 7, 0.4, 0.12); world.fade = mode === "play" && lake.phase !== "boat"; world.frame(dt, lake);
}
addEventListener("resize", () => { if (!world) return; world.resize(innerWidth, innerHeight); world.frame(0, lake); });
Bridge.onMessage((type, on) => { if (type === "pause") { frozen = on; sound.hold(on); if (on) { hushVoice(); if (mode === "play") remember(); keys.clear(); } } }); document.addEventListener("visibilitychange", () => { sound.hold(document.hidden || frozen); if (document.hidden && mode === "play") remember(); }); addEventListener("pagehide", () => mode === "play" && remember());

function boot() {
  const quality = params.get("q") || (S.set.look !== "auto" ? S.set.look : S.set.guess || guessQuality()); robotPlan.rocks = ROCKS;
  try { world = new World(canvas, quality); } catch (e) { console.error(e); $("#front").hidden = false; $("#intro").textContent = SAY.no3d; for (const b of document.querySelectorAll("#front button")) b.hidden = true; return; }
  world.calm = calm(); if (params.get("r")) world.ratio = +params.get("r"); world.resize(innerWidth, innerHeight); for (const q of S.quests) Bridge.completeQuest(q); front();
  if (robot) window.SKY = { world, S, start, begin, play, front, photo, opening, waking, get lake() { return lake; }, get mode() { return mode; }, get film() { return film; }, set auto(v) { auto = v ? makeRobot(lake) : null; }, hint, ISLANDS, step(seconds, each = 1 / 30, draw = 0) { const s = world.stage, d = s.draw, m = world.mirror.draw; if (!draw) { s.draw = () => {}; world.mirror.draw = () => {}; } for (let t = 0; t < seconds - 1e-6; t += each) advance(each); s.draw = d; world.mirror.draw = m; advance(1e-4); } };
  requestAnimationFrame((t) => { last = t; tick(t); if (robot) advance(0.016); });
}
document.readyState === "loading" ? addEventListener("DOMContentLoaded", boot) : boot();
