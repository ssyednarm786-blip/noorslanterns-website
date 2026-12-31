// Sky of Noor: the front page, playing, and everything between the player's fingers and the rules.
//
//   Every place has three files: rules, pictures, and what joins them.
//     Mirror Lake      lake.js     scene.js       place-lake.js        (ripples.js: the waves)
//     the Ring House   rings.js    ringscene.js   place-rings.js
//     the Quiet Stair  stair.js    stairscene.js  place-stair.js
//     the Bridge of Thanks  bridge.js  bridgescene.js  place-bridge.js    (pictures.js: what people are thankful for)
//     the Star Well    well.js     wellscene.js   place-well.js        (overlook.js: the top, and the last film)
//   walker.js  running, jumping and gliding, in every place      explorer.js  Aksa, the boat and Noor
//   world.js   light, camera and what is shown                   water.js     the sky and the mirror
//   offer.js   three pictures to choose from
//   naming.js  a Name of Allah after each star (names.js: the Names, copied from KanzQuest by make-names.mjs)
//   words.js   every word in the game                            robot.js     plays by itself, for the tests
import { World } from "./world.js";
import { lakePlace } from "./place-lake.js";
import { ringPlace } from "./place-rings.js";
import { stairPlace } from "./place-stair.js";
import { bridgePlace } from "./place-bridge.js";
import { wellPlace } from "./place-well.js";
import { naming } from "./naming.js";
import { HOW, SAY } from "./words.js";
import { guessQuality } from "../../game-kit/stage.js";
import { Sound, readAloud, hushVoice } from "../../game-kit/sound.js";
import { Save } from "../../game-kit/save.js";
import { clamp } from "../../game-kit/shapes.js";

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
const save = new Save("noor-sky-of-noor", { v: 1, at: "lake", level: "easy", places: {}, quests: [], done: {}, told: {}, opened: {}, set: { sound: true, voice: false, calm: matchMedia("(prefers-reduced-motion: reduce)").matches, look: "auto" } });
const S = save.data, sound = new Sounds(), canvas = $("#view"), card = $("#card"), robot = params.has("robot"); sound.on = S.set.sound; if (S.lake) S.places.lake ??= S.lake; delete S.lake; if (typeof S.opened !== "object") S.opened = { lake: true }; if (Array.isArray(S.done)) S.done = { lake: S.done };
let film = null, frozen = false, last = 0, toastTimer, captionTimer, hintFor = 0, spot = null, warned = false, auto = null;
/** The device reads the game's words aloud. It never says "Alhamdulillah": that is for people to say. */
const calm = () => S.set.calm, voice = (t) => t && S.set.voice && readAloud(t.replace("Alhamdulillah means", "It means").replace(/ ?Alhamdulillah\.?/g, "")), touch = () => document.body.classList.contains("touch");
const keep = () => { if (!save.keep() && !warned) { warned = true; toast(SAY.noSave); } };
document.body.classList.add(matchMedia("(pointer: coarse)").matches ? "touch" : "keys");

// ---- Words on the screen ----
const LAYERS = ["#front", "#play", "#film", "#snap", "#name"];
function show(layer) { for (const l of LAYERS) $(l).hidden = l !== layer; $("#caption").classList.remove("on"); $("#toast").classList.remove("on"); $("#caption").classList.toggle("low", layer === "#play"); }
function whisper(text) { $("#status").textContent = text; voice(text); }
function toast(text) { if (g.mode === "name") return; const t = $("#toast"); t.textContent = text; t.classList.add("on"); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("on"), 1900 + text.length * 42); whisper(text); }
function caption(t, long) { const c = $("#caption"); clearTimeout(captionTimer); c.classList.remove("on"); if (!t || g.mode === "name") return; captionTimer = setTimeout(() => { c.textContent = t; c.classList.add("on"); voice(t); if (long) captionTimer = setTimeout(() => c.classList.remove("on"), long * 1000); }, 60); }
/** Something new, explained once. */
function tell(key, always) { if (S.told[key] && !always) return false; S.told[key] = true; keep(); const t = HOW[key], text = typeof t === "string" ? t : t[touch() ? "touch" : "keys"]; caption(text, 3.2 + text.length * 0.06); return true; }
tell.once = (key) => { if (S.told[key]) return false; S.told[key] = true; keep(); return true; };
const open = (...kids) => { $("#cardBody").replaceChildren(...kids.flat().filter(Boolean)); if (!card.open) card.showModal(); card.scrollTop = 0; }, shut = () => card.open && card.close(), button = (text, act, cls = "big") => el("button", { className: cls, textContent: text, onclick: () => { sound.wake(); sound.tap(); act(); } });

// ---- What the places share ----
const g = {
  $, S, sound, tell, toast, whisper, caption, calm, robot, mode: "front", world: null, rules: null, place: null, glowTo: 0.08, hourTo: 0, idle: 0,
  where() { const [a, b] = g.place.where(); $("#where h2").textContent = a; $("#where p").textContent = b; $("#jump").classList.toggle("away", !g.place.canJump()); },
  /** What has been done so far in this place, kept after every step. */
  remember() { const now = g.place.save(); if (now) S.places[g.place.id] = { level: g.rules.level, ...now }; keep(); },
  awake() {
    const P = g.place, id = P.id; g.mode = "film"; Bridge.busy(false); g.hourTo = 2; sound.wind(0.05); for (let i = 0; i < 6; i++) setTimeout(() => sound.bell(0.1, i), 300 + i * 420); if (!S.quests.includes(P.quest)) S.quests.push(P.quest); (S.done[id] ||= []).includes(g.rules.level) || S.done[id].push(g.rules.level); delete S.places[id]; keep(); run(P.waking(), () => { g.mode = "name"; show("#name"); names.show(id, () => { Bridge.completeQuest(P.quest); /* only now: the site shows its gems over the game, and nothing may cover a Name */ if (complete() && !S.quests.includes(EVERY)) return whole(); g.mode = "after"; show(null); finished(); }); });
  },
};
const names = naming(g, el), PLACES = {}, ORDER = ["lake", "rings", "stair", "bridge", "well"], EVERY = "all-the-stars", complete = () => ORDER.every((k) => S.done[k]?.length); let ending = null;
/** The last film: all five stars. It is shown when the fifth one wakes, and again from the front page. */
function whole() {
  hushVoice(); if (g.place?.id !== "well" || g.rules.phase !== "awake") { begin("well", "easy"); auto = null; g.world.setHour(1.1); } const P = PLACES.well; P.crown(); for (let i = 0; i < 5; i++) setTimeout(() => sound.bell(0.08, i), 200 + i * 300);
  if (!S.quests.includes(EVERY)) { S.quests.push(EVERY); keep(); Bridge.completeQuest(EVERY); } run(P.whole(), () => { g.mode = "after"; show(null); ended(); });
}
function ended() { ending = ended; sound.glad(); open(el("h2", { textContent: SAY.allTitle }), el("p", { textContent: SAY.allText }), el("p", { textContent: SAY.knowFive, className: "sabr" }), el("div", { className: "doors" }, button(SAY.look, () => { shut(); photo("after"); }, "big gold"), button(SAY.names, () => know(ended)), button(SAY.home, () => { shut(); front(); }))); }
/** The Names she knows, on a quiet page. */
function know(then) { hushVoice(); open(...names.list(ORDER), el("div", { className: "doors" }, button(SAY.close, () => { if (typeof then === "function") return then(); shut(); }, "big gold"))); }
/** A short film: how long, which words when, and where the camera is. A tap skips it. */
function run(f, then) { g.mode = "film"; show("#film"); $("#map").hidden = true; $("#skip").textContent = SAY.skip; let said = 0; film = { t: 0, tick(dt) { const t = (this.t += dt); f.tick(clamp(t / f.long), t, dt); if (said < f.lines.length && t > f.lines[said][0]) caption(f.lines[said++][1]); if (t >= f.long) this.end(); }, end() { film = null; caption(""); f.end(); then(); } }; }

function begin(id, level, from) { g.place?.leave?.(); g.place = PLACES[id]; S.at = id; g.rules = g.place.create(level, from); g.glowTo = g.world.scene.glow; g.hourTo = g.place.hour(); g.world.setHour(g.hourTo); g.world.stage.blur = 0; if (robot) auto = g.place.robot(g.rules); }
function play() { g.mode = "play"; film = null; show("#play"); Bridge.busy(true); g.world.stage.blur = 0; g.world.follow(g.rules, 0, true); g.idle = 0; g.where(); beds(); g.place.begin(); canvas.focus({ preventScroll: true }); }
function beds() { sound.bed("water", g.place.id === "lake" ? 0.16 : 0.07); sound.wind(0.03); }
function start(over) { const id = g.place.id, old = !over && S.places[id]; if (old) { begin(id, old.level, old); return play(); } delete S.places[id]; begin(id, S.level); if (g.place.opening && !S.opened[id]) { beds(); return run(g.place.opening(), () => { S.opened[id] = true; keep(); play(); }); } S.opened[id] = true; keep(); play(); }
function finished() {
  ending = finished; const P = g.place, [title, ...text] = P.done(), i = P.levels.indexOf(g.rules.level), other = P.levels[(i + 1) % 3], next = ORDER[ORDER.indexOf(P.id) + 1] || ORDER.find((k) => !S.done[k]?.length), to = (id) => () => { shut(); g.place = PLACES[id]; S.at = id; keep(); front(); }; sound.glad();
  open(el("h2", { textContent: title }), ...text.map((t, k) => el("p", { textContent: t, className: k === 1 ? "sabr" : "" })), el("div", { className: "doors" }, next && button(SAY.go(SAY.places[next]), to(next), "big gold"), button(SAY.other(SAY.levels[other]), () => { shut(); S.level = other; keep(); start(true); }, next ? "big" : "big gold"), complete() && button(SAY.whole, () => { shut(); whole(); }), button(SAY.look, () => { shut(); photo("after"); }), button(SAY.home, () => { shut(); front(); })));
}

function step(dt) {
  if (auto) auto(dt); else steer(); g.rules.update(dt); for (const e of g.rules.events.splice(0)) g.place.do[e.type]?.(e); if (g.mode !== "play") return; g.place.step(dt); $("#pHint").classList.toggle("glow", g.idle > 16); hintFor -= dt; g.world.scene.who.noorTo = hintFor > 0 && g.rules.phase !== "fly" ? g.rules.goal() : null;
  const d = g.place.dial(), c = $("#calm"); c.classList.toggle("on", !!d); if (!d) return; const w = Math.sin(g.world.time * 9) * d.shake; c.classList.toggle("still", d.still); c.querySelector(".r3").style.transform = `scale(${1 - 0.1 * w})`; c.querySelector(".r2").style.transform = `scale(${1 + 0.22 * w})`; c.querySelector(".full").style.strokeDashoffset = 100 - 100 * d.full; const p = c.querySelector("span"); if (p.textContent !== d.text) p.textContent = d.text;
}

// ---- Fingers, mouse and keys ----
const keys = new Set(), stick = { id: null, x: 0, y: 0, dx: 0, dy: 0 }, tap = { id: null }; const ARROWS = { ArrowUp: [0, -1], KeyW: [0, -1], ArrowDown: [0, 1], KeyS: [0, 1], ArrowLeft: [-1, 0], KeyA: [-1, 0], ArrowRight: [1, 0], KeyD: [1, 0] };
/** Up on the stick is always away from the camera. */
function steer() { const i = g.rules.input; let x = stick.dx, z = stick.dy; for (const k of keys) if (ARROWS[k]) { x += ARROWS[k][0]; z += ARROWS[k][1]; } const l = Math.hypot(x, z); if (l > 1) { x /= l; z /= l; } const y = g.world.yaw || 0, c = Math.cos(y), s = Math.sin(y); i.x = x * c + z * s; i.z = z * c - x * s; if (l > 0.12) i.to = null; }
function jump(on) { const i = g.rules.input; if (on && !i.jump) i.pressed = true; i.jump = on; $("#jump").classList.toggle("down", on); if (on) g.idle = 0; }
function aim(e, held) { const p = g.world.pick(e.clientX / innerWidth, e.clientY / innerHeight, g.rules); if (!p) return; if (p.pic !== undefined) { if (!held) g.rules.input.pick = p.pic; return; } const m = g.rules.me; if (g.rules.phase === "walk" && Math.hypot(p.x - m.x, p.z - m.z) > (g.place.id === "lake" ? 14 : 24)) return; g.rules.input.to = { x: p.x, z: p.z, y: p.y + 0.01, node: p.node }; g.idle = 0; }
canvas.addEventListener("pointerdown", (e) => {
  sound.wake(); if (g.mode === "photo") return grab(e); if (g.mode !== "play") return; canvas.setPointerCapture?.(e.pointerId); if (e.pointerType === "touch") { document.body.classList.add("touch"); document.body.classList.remove("keys"); }
  if (e.pointerType === "touch" && stick.id === null && (g.rules.phase === "fly" || (e.clientX < innerWidth * 0.5 && e.clientY > innerHeight * 0.3))) { Object.assign(stick, { id: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, dy: 0, t: performance.now(), far: 0 }); return; } Object.assign(tap, { id: e.pointerId, t: performance.now(), x: e.clientX, y: e.clientY }); aim(e);
});
canvas.addEventListener("pointermove", (e) => {
  if (g.mode === "photo") return grab(e); if (e.pointerId === stick.id) { const dx = (e.clientX - stick.x) / 52, dy = (e.clientY - stick.y) / 52, l = Math.max(1, Math.hypot(dx, dy)); stick.far = Math.max(stick.far, Math.hypot(dx, dy)); if (stick.far > 0.2) { stick.dx = dx / l; stick.dy = dy / l; const s = $("#stick"); s.hidden = false; s.style.left = stick.x + "px"; s.style.top = stick.y + "px"; s.firstElementChild.style.translate = `${stick.dx * 44}px ${stick.dy * 44}px`; } } else if (e.pointerId === tap.id && e.pointerType === "mouse" && performance.now() - tap.t > 160) aim(e, true); else if (g.mode === "play" && g.rules.phase === "fly" && e.pointerType === "mouse") aim(e);
});
const lift = (e) => { if (g.mode === "photo") return grab(e); if (e.pointerId === stick.id) { if (stick.far < 0.2 && performance.now() - stick.t < 450) aim(e); stick.id = null; stick.dx = stick.dy = 0; $("#stick").hidden = true; } if (e.pointerId === tap.id) { if (performance.now() - tap.t > 450 && g.rules.phase !== "fly") g.rules.input.to = null; tap.id = null; } };
canvas.addEventListener("pointerup", lift); canvas.addEventListener("pointercancel", lift); canvas.addEventListener("contextmenu", (e) => e.preventDefault());
{ const b = $("#jump"); b.addEventListener("pointerdown", (e) => { e.preventDefault(); sound.wake(); b.setPointerCapture?.(e.pointerId); jump(true); }); for (const n of ["pointerup", "pointercancel", "lostpointercapture"]) b.addEventListener(n, () => jump(false)); b.setAttribute("aria-label", SAY.jump); }
addEventListener("keydown", (e) => {
  if (card.open) return; if (film) { if (["Escape", "Enter", " "].includes(e.key)) { e.preventDefault(); film.end(); } return; } if (g.mode === "photo") { ({ ArrowLeft: () => (spot.a -= 0.12), ArrowRight: () => (spot.a += 0.12), ArrowUp: () => (spot.p = clamp(spot.p + 0.06, 0.04, 1.2)), ArrowDown: () => (spot.p = clamp(spot.p - 0.06, 0.04, 1.2)), "+": () => zoom(0.9), "-": () => zoom(1.1), Escape: leavePhoto })[e.key]?.(); return; }
  if (g.mode === "name") { if (e.key === "Escape") $("#name .big").click(); return; } if (g.mode !== "play") return; if (ARROWS[e.code] || e.code === "Space") { if (document.activeElement === document.body || document.activeElement === canvas || ARROWS[e.code]) e.preventDefault(); if (document.activeElement?.tagName === "BUTTON" && e.code === "Space") return; document.body.classList.add("keys"); document.body.classList.remove("touch"); sound.wake(); } if (ARROWS[e.code]) keys.add(e.code); if (e.repeat) return; if (e.code === "Space") jump(true); if (e.key === "h" || e.key === "H") hint(); if (e.key === "p" || e.key === "P") photo("play"); if (e.key === "Escape") front();
});
addEventListener("keyup", (e) => { keys.delete(e.code); if (e.code === "Space" && g.rules) jump(false); }); addEventListener("blur", () => { keys.clear(); if (g.rules) jump(false); });
function hint() { g.idle = 0; if (g.place.hint?.()) return; hintFor = 6; sound.bell(0.06, 3); }

// ---- The front page, pictures and settings ----
function front() {
  if (g.rules && g.mode === "play" && g.rules.phase !== "awake") g.remember(); g.mode = "front"; film = null; Bridge.busy(false); hushVoice(); $("#map").hidden = true; const id = g.place?.id || (PLACES[S.at] ? S.at : "lake"), old = S.places[id]; begin(id, old?.level || S.level, old || undefined); g.world.stage.blur = calm() ? 0 : 0.75; show("#front"); $("#toPlay").textContent = old ? SAY.goOn : SAY.start; $("#toOver").hidden = !old; $("#toOver").textContent = SAY.over; $("#toSky").hidden = !complete(); $("#toNames").hidden = !names.knows(ORDER).length; choices(); beds();
}
function choices() {
  const id = g.place.id, now = S.places[id]?.level || S.level, pick = (text, on, act, star) => el("button", { "aria-pressed": String(on), "aria-label": star ? `${text}, ${SAY.awake}` : text, onclick: () => { sound.wake(); sound.tap(); act(); } }, star !== undefined && el("i", { className: star ? "awake" : "" }), text);
  $("#places").setAttribute("aria-label", SAY.choose); $("#places").replaceChildren(...ORDER.map((k) => pick(SAY.places[k], k === id, () => { if (k !== id) { g.place = PLACES[k]; S.at = k; keep(); front(); } }, !!S.done[k]?.length)));
  $("#levelName").textContent = SAY.level; $("#levels .choice").replaceChildren(...PLACES[id].levels.map((l) => pick(SAY.levels[l], l === now, () => { if (l !== now) { S.level = l; delete S.places[id]; keep(); front(); } }))); $("#levelText").textContent = SAY.levelText[id][now];
}
let back = "play";
function photo(from) { back = from; g.mode = "photo"; show("#snap"); $("#map").hidden = true; spot = g.place.spot(from); g.world.stage.blur = 1; $("#snapBlur").setAttribute("aria-pressed", "true"); $("#snap p").textContent = SAY.photoTip; $("#snapClose").textContent = SAY.back; $("#snapBlur").textContent = SAY.blur; }
function leavePhoto() { if (back === "after") { g.mode = "after"; show(null); return (ending || finished)(); } play(); }
const fingers = new Map(); let pinch = 0; const zoom = (k) => (spot.d = clamp(spot.d * k, 2.4, spot.far || 16));
function grab(e) { if (e.type === "pointerdown") { fingers.set(e.pointerId, [e.clientX, e.clientY]); canvas.setPointerCapture?.(e.pointerId); if (fingers.size === 2) { const [a, b] = [...fingers.values()]; pinch = Math.hypot(a[0] - b[0], a[1] - b[1]); } } else if (e.type === "pointermove" && fingers.has(e.pointerId)) { const was = fingers.get(e.pointerId); fingers.set(e.pointerId, [e.clientX, e.clientY]); if (fingers.size === 2) { const [a, b] = [...fingers.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); zoom(pinch / d); pinch = d; } else { spot.a -= ((e.clientX - was[0]) / innerWidth) * 3; spot.p = clamp(spot.p + ((e.clientY - was[1]) / innerHeight) * 1.6, 0.04, 1.2); } } else if (e.type !== "pointermove") fingers.delete(e.pointerId); }
canvas.addEventListener("wheel", (e) => { e.preventDefault(); if (g.mode === "photo") zoom(1 + clamp(e.deltaY, -80, 80) / 500); }, { passive: false });
let shot = "";
function shoot() {
  sound.bell(0.1, 3); const blur = $("#snapBlur").getAttribute("aria-pressed") === "true", s = g.world.stage, w = s.w, h = s.h, ratio = s.ratio, k = Math.min(2.5, 1920 / Math.max(w, h)); if (s.q.post) { s.size(w, h, k); g.world.mirror.size(); } g.world.frame(0, g.rules); const c = el("canvas", { width: s.r.domElement.width, height: s.r.domElement.height }), x = c.getContext("2d"); x.drawImage(s.r.domElement, 0, 0);
  if (blur && !s.q.post) { const small = (n, from) => { const q = el("canvas", { width: c.width >> n, height: c.height >> n }), z = q.getContext("2d"); z.imageSmoothingQuality = "high"; z.drawImage(from, 0, 0, q.width, q.height); return q; }, b = small(0, small(2, small(5, small(2, c)))), m = b.getContext("2d"); m.globalCompositeOperation = "destination-in"; const f = m.createLinearGradient(0, 0, 0, b.height); f.addColorStop(0, "#000f"); f.addColorStop(0.3, "#0000"); f.addColorStop(0.68, "#0000"); f.addColorStop(1, "#000f"); m.fillStyle = f; m.fillRect(0, 0, b.width, b.height); x.drawImage(b, 0, 0); }
  if (s.q.post) { s.size(w, h, ratio); g.world.mirror.size(); } c.toBlob((blob) => { if (!blob) return; if (shot) URL.revokeObjectURL(shot); shot = URL.createObjectURL(blob); open(el("img", { src: shot, alt: SAY.yours }), el("div", { className: "doors" }, button(SAY.save, () => { const a = el("a", { href: shot, download: "Sky of Noor.jpg" }); document.body.append(a); a.click(); a.remove(); }, "big gold"), button(SAY.another, shut))); }, "image/jpeg", 0.92);
}
function settings() {
  const row = (label, note, ...kids) => el("div", { className: "line" }, el("span", {}, label, note && el("small", { textContent: note })), el("div", { className: "choice", role: "group", "aria-label": label }, ...kids)), pick = (text, on, act) => el("button", { textContent: text, "aria-pressed": String(on), onclick: () => { act(); keep(); sound.tap(); settings(); } }), pair = (label, key, then, note) => row(label, note, pick(SAY.on, S.set[key], () => { S.set[key] = true; then?.(true); }), pick(SAY.off, !S.set[key], () => { S.set[key] = false; then?.(false); }));
  open(el("h2", { textContent: SAY.settings }), pair(SAY.sound, "sound", (v) => sound.set(v)), pair(SAY.voice, "voice", (v) => !v && hushVoice(), SAY.voiceText), pair(SAY.calm, "calm", (v) => (g.world.calm = v)), row(SAY.looks, "", ...Object.entries(SAY.look2).map(([k, t]) => pick(t, S.set.look === k, () => { if (S.set.look !== k) { S.set.look = k; delete S.set.guess; settings.again = true; } }))), settings.again && el("p", { textContent: SAY.reload }), el("ul", {}, ...SAY.helpList.map((t) => el("li", { textContent: t }))), el("div", { className: "doors" }, button(SAY.close, () => { if (settings.again) { if (g.mode === "play") g.remember(); return location.reload(); } shut(); if (g.mode === "front") front(); }, "big gold")));
}
$("#front h1").textContent = SAY.title; $("#intro").textContent = SAY.intro; $("#toSettings").textContent = SAY.settings; $("#toSky").textContent = SAY.whole; $("#toNames").textContent = SAY.names;
for (const [id, text, act] of [["#toPlay", "", () => start()], ["#toOver", "", () => start(true)], ["#toSettings", "", settings], ["#toSky", "", whole], ["#toNames", "", know], ["#pHint", SAY.hint, hint], ["#pPhoto", SAY.photo, () => photo("play")], ["#pGear", SAY.settings, settings], ["#pHome", SAY.home, front], ["#snapClose", "", leavePhoto], ["#shutter", "", shoot], ["#snapBlur", "", () => { const b = $("#snapBlur"), on = b.getAttribute("aria-pressed") !== "true"; b.setAttribute("aria-pressed", String(on)); g.world.stage.blur = on ? 1 : 0; }]]) { if (text) { $(id).title = text; $(id).setAttribute("aria-label", text); } $(id).onclick = () => { sound.wake(); sound.tap(); act(); if (g.mode === "play") canvas.focus({ preventScroll: true }); }; }
$("#skip").onclick = () => film?.end(); $("#film").addEventListener("pointerdown", (e) => { sound.wake(); if (e.target.id !== "skip") film?.end(); }); card.addEventListener("close", hushVoice);

// ---- The clock ----
let slow = 0, count = 0, less = 0, over = 0;
function tick(now) {
  requestAnimationFrame(tick); if (frozen || document.hidden) { last = now; return; } const real = (now - last) / 1000; last = now; if (robot) return; advance(Math.min(0.1, real)); sound.beat(Math.min(0.1, real));
  if (real < 0.5 && !card.open) { slow += real; if (++count === 70) { const w = g.world, each = slow / 70, want = w.rich ? 1 / 34 : 1 / 27; if (each > want && less < 4) { less++; const s = w.stage; w.ratio = s.ratio * 0.84; w.resize(innerWidth, innerHeight); if (less === 2) w.q = s.q = { ...s.q, steam: 1 }; if (less === 4 && S.set.look === "auto" && s.q.name !== "low") { S.set.guess = s.q.name === "high" ? "medium" : "low"; keep(); } w.frame(0, g.rules); } slow = count = 0; } }
}
function advance(dt) {
  const w = g.world, P = g.place; if (film) film.tick(dt); else if (g.mode === "play" && !card.open) { over = Math.min(0.1, over + dt); while (over >= 1 / 60 - 1e-6) { over -= 1 / 60; step(1 / 60); if (g.mode !== "play") break; } }
  w.scene.glow = Math.min(g.glowTo, w.scene.glow + dt * 0.12); if (Math.abs(w.hour - g.hourTo) > 0.004) w.setHour(w.hour + clamp(g.hourTo - w.hour, -dt * 0.35, dt * 0.35));
  w.waves.follow(...(g.mode === "photo" ? [spot.x, spot.z - 5] : P.focus())); if (g.mode === "play") w.follow(g.rules, dt); else if (g.mode === "front") P.front(w.time); else if (g.mode === "name") names.look(dt); else if (g.mode === "photo") { const c = Math.cos(spot.p) * spot.d; w.look(spot.x + Math.sin(spot.a) * c, Math.max(0.35, spot.y + Math.sin(spot.p) * spot.d), spot.z + Math.cos(spot.a) * c, spot.x, spot.y, spot.z); }
  P.frame?.(); w.fade = g.mode === "play" && P.fade(); w.frame(dt, g.rules);
}
addEventListener("resize", () => { if (!g.world) return; g.world.resize(innerWidth, innerHeight); g.world.frame(0, g.rules); });
Bridge.onMessage((type, on) => { if (type === "pause") { frozen = on; sound.hold(on); if (on) { hushVoice(); if (g.mode === "play") g.remember(); keys.clear(); } } }); document.addEventListener("visibilitychange", () => { sound.hold(document.hidden || frozen); if (document.hidden && g.mode === "play") g.remember(); }); addEventListener("pagehide", () => g.mode === "play" && g.remember());

function boot() {
  const quality = params.get("q") || (S.set.look !== "auto" ? S.set.look : S.set.guess || guessQuality());
  try { g.world = new World(canvas, quality); } catch (e) { console.error(e); $("#front").hidden = false; $("#intro").textContent = SAY.no3d; for (const b of document.querySelectorAll("#front button")) b.hidden = true; return; }
  PLACES.lake = lakePlace(g); PLACES.rings = ringPlace(g); PLACES.stair = stairPlace(g); PLACES.bridge = bridgePlace(g); PLACES.well = wellPlace(g); g.world.calm = calm(); if (params.get("r")) g.world.ratio = +params.get("r"); g.world.resize(innerWidth, innerHeight); for (const q of S.quests) Bridge.completeQuest(q); if (robot && params.get("at")) S.at = params.get("at"); front();
  if (robot) window.SKY = { g, S, whole, names, get world() { return g.world; }, start, begin: (id, level, from) => begin(id, level, from), play, front, photo, get lake() { return g.rules; }, get mode() { return g.mode; }, get film() { return film; }, set auto(v) { auto = v ? g.place.robot(g.rules) : null; }, hint, until(test, most = 90) { const w = g.world, f = w.frame, c = new Function("l", "return " + test); w.frame = (dt, r) => { w.time += dt; w.calm = calm(); r.phase && w.scene.tick(dt, r, w.time, calm()); }; let t = 0; while (!c(g.rules) && t < most) { advance(1 / 30); t += 1 / 30; } w.frame = f; return [t.toFixed(1), g.rules.phase, g.rules.region ?? g.rules.node?.i, ...["x", "y", "z"].map((k) => g.rules.me[k].toFixed(1))].join(); }, step(seconds, each = 1 / 30, draw = 0) { const s = g.world.stage, d = s.draw, M = g.world.mirror, m = M.draw; if (!draw) { s.draw = () => {}; M.draw = () => {}; } for (let t = 0; t < seconds - 1e-6; t += each) advance(each); s.draw = d; M.draw = m; advance(1e-4); } };
  requestAnimationFrame((t) => { last = t; tick(t); if (robot) advance(0.016); });
}
document.readyState === "loading" ? addEventListener("DOMContentLoaded", boot) : boot();
