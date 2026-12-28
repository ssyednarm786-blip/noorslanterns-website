// Quran Garden: the front page, the garden, and the way from one step to the next.
//
//   learn.js    the surahs, the duas and their meanings             page.js     the Quran page
//   dig.js      the rules of soil and water                         maps.js     the 60 digging places
//   digger.js   digging, seen and heard                             bed.js      how the digging bed looks
//   garden.js   the terraces and the treetop walk                   words.js    every other word in the game
import { World, SKIES, TIMES } from "./world.js";
import { Garden, bedAt, front as edge, up as high, PLANE, HIGH } from "./garden.js";
import { makeDigger } from "./digger.js";
import { makePage } from "./page.js";
import { TERRACES, TREES, TREE } from "./learn.js";
import { GROWN, JALDI, OPENING, SAY, SEASONS, TERRACE, TREETOPS } from "./words.js";
import { guessQuality } from "../../game-kit/stage.js";
import { Sound, readAloud, hushVoice } from "../../game-kit/sound.js";
import { Save } from "../../game-kit/save.js";
import { clamp, hash, mix, smooth } from "../../game-kit/shapes.js";

const $ = (s) => document.querySelector(s), el = (tag, o = {}, ...kids) => { const e = Object.assign(document.createElement(tag), o); for (const k in o) if (k.includes("-") || k === "role" || k === "lang" || k === "dir") e.setAttribute(k, o[k]); e.append(...kids.flat().filter((k) => k !== null && k !== undefined && k !== false)); return e; };
class Sounds extends Sound {
  /** A piece finds its place: a soft wooden note, a little higher each time. */
  place(k = 0) { const f = 392 * Math.pow(1.122, k % 7); this.tone(f, 0.22, 0.12, { type: "triangle" }); this.tone(f * 2, 0.3, 0.03, { at: 0.02 }); }
  scrape(back) { this.hiss(back ? 520 : 780 + Math.random() * 260, 0.9, 0.13, 0.2); this.tone(150 + Math.random() * 30, 0.07, 0.07, { to: 90, type: "triangle" }); }
  gate(open) { for (let i = 0; i < 4; i++) { this.hiss(420, 2.2, 0.06, 0.16, i * 0.07); this.tone(open ? 170 + i * 26 : 250 - i * 26, 0.08, 0.08, { at: i * 0.07, type: "triangle" }); } }
  quack() { for (const t of [0, 0.2, 0.52]) { this.tone(560, 0.11, 0.07, { type: "sawtooth", to: 400, at: t }); this.hiss(1300, 3, 0.09, 0.08, t); } }
}
const params = new URLSearchParams(location.search), Bridge = window.NoorBridge || { completeQuest() {}, busy() {}, onMessage() {} };
const save = new Save("noor-quran-garden", { v: 1, trees: {}, quests: [], at: 0, opened: false, tops: false, seen: {}, seasons: [], play: "", set: { sound: true, voice: false, calm: matchMedia("(prefers-reduced-motion: reduce)").matches, look: "auto", letters: true, help: "sprout" } });
const S = save.data, sound = new Sounds(), canvas = $("#view"), card = $("#card"), robot = params.has("robot"); sound.on = S.set.sound; let film = null, frozen = false, page, digger, toastTimer, captionTimer;

// ---- What every part of the game shares ----
const LAYERS = ["#front", "#garden", "#bed", "#film", "#snap"];
const g = {
  $, el, S, sound, canvas, card, robot, mode: "front", world: null, garden: null, calm: () => S.set.calm, voice: (t) => t && S.set.voice && readAloud(t),
  tree: (id) => (S.trees[id] ||= { n: 0, i: 0, ready: false, dig: "", f: [0, 0, 0], lamps: 0, day: "" }), terraceOf: (id) => Math.max(0, TERRACES.findIndex((t) => [...t.surahs, ...t.duas].some((x) => x.id === id))),
  toast(text, loud = true) { const t = $("#toast"); t.textContent = text; t.classList.add("on"); $("#status").textContent = text; clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("on"), 2600 + text.length * 42); if (loud) g.voice(text); },
  keep() { if (!save.keep() && !g.told) { g.told = true; g.toast(SAY.noSave); } },
  show(layer) { for (const l of LAYERS) $(l).hidden = l !== layer; $("#caption").classList.remove("on"); $("#toast").classList.remove("on"); $("#caption").classList.toggle("low", layer === "#bed"); },
  caption(t, long) { const c = $("#caption"); clearTimeout(captionTimer); c.classList.remove("on"); if (!t) return; captionTimer = setTimeout(() => { c.textContent = t; c.classList.add("on"); g.voice(t); if (long) captionTimer = setTimeout(() => c.classList.remove("on"), long * 1000); }, 60); },
  quest(id) { if (!S.quests.includes(id)) { S.quests.push(id); g.keep(); } Bridge.completeQuest(id); },
  open(...kids) { $("#cardBody").replaceChildren(...kids.flat().filter(Boolean)); if (!card.open) card.showModal(); card.scrollTop = 0; }, shut() { if (card.open) card.close(); },
  button: (text, act, cls = "big") => el("button", { className: cls, textContent: text, onclick: () => { sound.wake(); sound.tap(); act(); } }),
  /** Leaves whatever is open now. */
  go(mode) { if (g.mode === "bed" && mode !== "bed") digger.close(); if (page.now) page.shut(); film = null; g.world.path = null; g.world.lift(0); g.mode = mode; Bridge.busy(mode === "bed" || mode === "page"); },
  leavePage() { garden(S.at); g.toast(SAY.saved, false); }, back(job) { job.play ? garden(S.at) : after(job.id); },
  /** The tree drank. This is the only place where a tree gets older. */
  watered(job) { const t = g.tree(job.id); if (job.play || job.again || t.n !== job.step) return; t.n++; t.ready = false; t.i = 0; t.dig = ""; S.fresh = job.id; if (t.n === 3) g.quest(TREE[job.id].quest); g.keep(); },
  grown: (job) => GROWN[job.step],
};
const { open, shut, button } = g, grownTrees = (t) => TERRACES[t].surahs.concat(TERRACES[t].duas).filter((x) => S.trees[x.id]?.n === 3), isFull = (t) => grownTrees(t).length === TERRACES[t].surahs.length + TERRACES[t].duas.length, isOpen = (t) => t === 0 || grownTrees(t - 1).length > 0 || grownTrees(t).length > 0, allGrown = () => TREES.every((x) => S.trees[x.id]?.n === 3);
/** The bed of a surah or a dua: [x, y, z, terrace, how big its tree is]. The beds of the duas are smaller. */
const BEDS = Object.fromEntries(TERRACES.flatMap((T, t) => [...T.surahs.map((x, k) => [x.id, [...bedAt(t, k), t, 1]]), ...T.duas.map((x, k) => [x.id, [...bedAt(t, k, true), t, 0.78]])]));

// ---- The garden ----
/** What has grown so far, for the picture. `as` can show a terrace in another season. */
function plant(as = {}) {
  const looks = {}, places = {}, flowers = [], hung = [];
  for (const x of TREES) {
    const o = S.trees[x.id], p = BEDS[x.id], t = p[3], dua = x.kind === "dua", r = dua ? 0.55 : 0.84; if (!o) continue; places[x.id] = p; if (o.n) looks[x.id] = o.n < 3 ? o.n : as[t] || (S.seasons.includes(t) ? "fruit" : "blossom");
    o.f.forEach((mask, step) => { for (let k = 0; k < 3; k++) if (mask & (1 << k)) { const a = (step * 3 + k) * 0.698 + 0.3; flowers.push([p[0] + Math.cos(a) * r, p[1] + 0.05, p[2] + Math.sin(a) * r, k + step * 2 + x.id.length, t]); } });
    for (let k = 0; k < Math.min(7, o.lamps); k++) { const a = k * 0.9 + 0.5; hung.push([p[0] + Math.cos(a) * 0.98 * p[4], p[1] + (1.95 + (k % 3) * 0.24) * (dua ? 0.8 : 1), p[2] + Math.sin(a) * 0.98 * p[4]]); }
  } g.garden.arrange({ looks, places, flowers, hung, walk: S.tops, at: g.tops ?? S.at });
}
function garden(t = S.at, quick) {
  g.go("garden"); S.at = clamp(t, 0, 3); g.tops = null; const w = g.world, was = w.place === g.garden; plant(); if (!was) w.show(g.garden); w.stage.blur = 0; w.speed = was && !quick ? 2.6 : 5; Object.assign(w.want, g.garden.home(S.at)); if (!was || quick) { Object.assign(w.view, w.want); w.setHour(S.at); } hourTo = S.at; g.show("#garden"); tags(); beds(); $("#topsBar").hidden = true; $("#climb").hidden = false; const f = S.fresh; if (f) { S.fresh = ""; const x = S.trees[f], T = g.garden.trees[f]; if (T && g.terraceOf(f) === S.at) { T.t = 0; sound.glad(); const [a, b, c] = BEDS[f]; w.burst(a, b + (x.n > 1 ? 1.6 : 0.5), c, ["#fff2e6", "#f3d27a", "#a9c46a"], 26, { up: 1.8, out: 1.3, long: 2 }); } }
}
let hourTo = 0;
function beds() { sound.bed("water", 0.25); sound.bed("day", hourTo < 2.4 ? 0.8 : 0); sound.bed("night", hourTo < 2.4 ? 0 : 0.8); }
/** The name under every bed. They are real buttons, so keyboards and screen readers find them. */
function tags() {
  const t = S.at, openNow = isOpen(t); $("#where").textContent = TERRACE[t]; $("#gUp").disabled = t === 3 && !S.tops; $("#gDown").disabled = t === 0; $("#gUp").setAttribute("aria-label", t === 3 ? SAY.tops : SAY.up); $("#gUp").title = $("#gUp").getAttribute("aria-label");
  $("#tags").replaceChildren(...TERRACES[t].surahs.concat(TERRACES[t].duas).map((x) => { const o = S.trees[x.id] || { n: 0 }, dua = x.kind === "dua", b = el("button", { className: "tag" + (dua ? " small" : "") + (openNow ? "" : " shut") + (o.n === 3 ? " grown" : ""), "aria-label": openNow ? SAY.bed(x.name, o.n) : `${x.name}. ${SAY.locked}`, onclick: () => { sound.wake(); sound.tap(); openNow ? visit(x.id) : g.toast(SAY.locked); } }, el("b", { textContent: x.name }), openNow ? el("span", { className: "drops" }, ...[0, 1, 2].map((i) => el("i", { className: i < o.n ? "on" : i === o.n && o.ready ? "half" : "" }))) : el("span", { className: "lock" })); b.at = [BEDS[x.id], dua ? 0.5 : 1.5]; return b; })); placeTags();
}
function placeTags() { const w = g.world, out = Math.abs(w.view.y - w.want.y) > 0.5; $("#tags").classList.toggle("away", out); for (const b of $("#tags").children) { const [[x, y, z], dz] = b.at, [u, v] = w.screen(x, y + 0.05, z + dz), half = b.offsetWidth / 2 / innerWidth; b.style.transform = `translate(-50%, 0) translate(${clamp(u, half + 0.01, 0.99 - half) * innerWidth}px, ${v * innerHeight}px)`; } }
function climb(by) { if (g.mode === "tops") return; const t = S.at + by; if (t > 3) { if (S.tops) treetops(0); return; } if (t < 0) return; sound.tap(); S.at = t; g.keep(); garden(t); }

/** A tap on a bed: the next step of its tree. */
function visit(id) {
  const x = TREE[id], o = g.tree(id); if (o.n === 3) return grownCard(x, o); if (o.ready) return digger.start(id, o.n); read(id, o.n);
}
function read(id, step) { const x = TREE[id], o = g.tree(id); behind(id); page.open(x, step, { i: o.i, save(i) { o.i = i; g.keep(); }, done() { o.ready = true; o.i = 0; g.keep(); digger.start(id, step); } }); }
/** The garden goes quiet and dim behind the page. */
function behind(id) { g.go("page"); g.show(null); const w = g.world, t = g.terraceOf(id); if (w.place !== g.garden) { w.show(g.garden); w.setHour(t); } const [x, y, z] = BEDS[id]; Object.assign(w.want, { x, y: y + 1, z, d: w.tall ? 12 : 9, p: 1.18, a: 0 }); w.speed = 3; w.stage.blur = 1.5; for (const b of ["day", "night", "water"]) sound.bed(b, 0); }
function after(id) {
  const t = g.terraceOf(id), o = S.trees[id]; S.at = t; if (o.n === 3) { g.quest(TREE[id].quest); if (isFull(t)) { g.quest(`terrace-${t + 1}`); if (!S.seasons.includes(t)) return season(t); } }
  if (allGrown() && !S.tops) return canopy(); garden(t);
  if (o.n > 0 && o.n < 3) open(el("h2", { textContent: TREE[id].name }), stepsList(id), el("div", { className: "doors" }, button(SAY.steps[o.n], () => { shut(); read(id, o.n); }, "big gold"), button(SAY.leave, shut)));
  else if (o.n === 3 && t < 3 && grownTrees(t).length === 1) { sound.bell(0.1, 3); g.toast(SAY.opened(TERRACE[t + 1])); }
}
const stepsList = (id) => el("ol", { className: "path" }, ...SAY.steps.map((s, i) => el("li", { className: i < S.trees[id].n ? "on" : i === S.trees[id].n ? "now" : "" }, el("strong", { textContent: s }), " ", el("span", { textContent: SAY.stepText[i] }))));
const today = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
function grownCard(x, o) {
  const again = () => { shut(); behind(x.id); page.open(x, 2, { again: true, done() { if (o.day !== today() && o.lamps < 7) { o.lamps++; o.day = today(); g.keep(); garden(); sound.glad(); open(el("h2", { textContent: SAY.lamp }), el("p", { textContent: SAY.lampText }), el("p", { textContent: o.lamps === 7 ? SAY.lampFull : SAY.lampSay(o.lamps) }), el("div", { className: "doors" }, button(SAY.close, shut, "big gold"))); } else { garden(); g.toast(o.lamps >= 7 ? SAY.lampFull : SAY.lampDone, false); } } }); };
  open(el("h2", { textContent: x.name }), el("p", { className: "lead", textContent: `${x.title}. ${SAY.grownCard}` }), el("p", { textContent: SAY.lampSay(o.lamps) }), el("div", { className: "doors" }, button(SAY.sayAgain, again, "big gold"), button(SAY.read, () => { shut(); behind(x.id); page.open(x, 0, { again: true, done: () => (g.tops !== null && g.tops !== undefined ? treetops(g.tops) : garden()) }); })), el("div", { className: "steps" }, ...[0, 1, 2].map((i) => el("button", { onclick: () => { shut(); sound.wake(); digger.start(x.id, i); } }, `${SAY.digAgain}: ${SAY.water(i).toLowerCase()}`, el("small", { textContent: [0, 1, 2].filter((k) => o.f[i] & (1 << k)).length + " / 3" }), el("i", { className: "bloom" })))), el("div", { className: "small" }, button(SAY.close, shut, "plain")));
}

// ---- Films. A tap skips every one of them ----
function play(long, lines, tick, end) { g.go("film"); g.show("#film"); $("#skip").textContent = SAY.skip; let said = 0; film = { t: 0, end() { film = null; g.caption(""); g.world.path = null; g.world.stage.blur = 0; end(); }, tick(dt) { film.t += dt; const t = film.t; g.world.path = () => {}; tick(clamp(t / long), t); if (said < lines.length && t > lines[said][0]) g.caption(lines[said++][1]); if (t > long) film?.end(); } }; }
/** hedge-camera: through the gap in the hedge, at a child's height, and the garden opens up. */
function opening(then) { const w = g.world, G = g.garden; plant(); w.show(G); w.setHour(0); beds(); play(g.calm() ? 5 : 10.5, [[0.5, OPENING[0]], [5.4, OPENING[1]]], (k) => { const e = g.calm() ? 1 : k, home = G.home(0), c = [home.x + 0, home.y + Math.cos(home.p) * home.d, home.z + Math.sin(home.p) * home.d], a = smooth(0, 0.6, e), b = smooth(0.42, 1, e), P = [Math.sin(e * 5) * 0.12, 1.02 + 0.05 * Math.sin(e * 26), mix(15.6, 7.4, a)]; w.look(mix(P[0], c[0], b), mix(P[1], c[1], b), mix(P[2], c[2], b), mix(0, home.x, b), mix(1.25 + a * 0.9, home.y, b), mix(P[2] - 6, home.z, b)); w.stage.blur = g.calm() ? 0 : mix(1, 0.25, a) * (1 - b); if (b < 0.5) w.stage.focus = mix(5, 17, a); }, () => { S.opened = true; g.keep(); then(); }); }
/** season-shift: bare branches, blossom, leaves, fruit. */
function season(t) {
  const w = g.world, G = g.garden, ids = TERRACES[t].surahs.concat(TERRACES[t].duas).map((x) => x.id), looks = ["bare", "blossom", "green", "fruit"], times = [1.1, 3, 5.4]; S.seasons.push(t); S.fresh = ""; g.keep(); plant({ [t]: "bare" }); w.show(G); beds(); const h = G.home(t), done = ids.map(() => 0);
  play(9.4, [[0.9, SEASONS[0]], [3, SEASONS[1]], [5.4, SEASONS[2]]], (k, s) => { const e = g.calm() ? 0.5 : k, [x, y, z] = [h.x, h.y, h.z], a = mix(-0.42, 0.42, smooth(0, 1, e)), d = h.d * 0.7, r = Math.sin(1.26) * d; w.look(x + Math.sin(a) * r, y + 0.4 + Math.cos(1.26) * d, z + Math.cos(a) * r, x, y + 0.3, z); w.stage.blur = g.calm() ? 0 : 0.7; if (!g.calm()) w.setHour(clamp(t + Math.sin(k * Math.PI) * (t > 1 ? -1 : 1), 0, 3)); ids.forEach((id, i) => { const n = done[i]; if (n < 3 && s > times[n] + i * 0.28) { done[i]++; const p = G.trees[id].m.position; G.setTree(id, looks[n + 1], BEDS[id], !g.calm()); sound.bell(0.06, n + i); w.burst(p.x, p.y + 1.9, p.z, n === 0 ? ["#fff2e6", "#fbd9d2"] : n === 1 ? ["#8aa04a", "#a9c46a"] : ["#f3d27a", "#e9843c"], 12, { up: 1.2, out: 1.2, long: 2 }); } }); },
    () => { plant(); if (allGrown() && !S.tops) return canopy(); garden(t, true); open(el("h2", { textContent: SAY.full(TERRACE[t]) }), el("p", { textContent: SAY.fullText }), el("div", { className: "doors" }, button(t < 3 ? SAY.goOn : SAY.close, () => { shut(); if (t < 3) climb(1); }, "big gold"))); });
}
/** canopy-city: the walk among the treetops, with every lantern lit. */
function canopy() {
  S.tops = true; g.quest("whole-garden"); g.keep(); plant(); const w = g.world, G = g.garden; w.show(G); w.setHour(3); hourTo = 3; beds(); const stops = [0, 1, 2, 3].map((t) => { const [x, y, z] = PLANE(t); return [x * 0.62, y + HIGH + 1.5, z + 1.2]; }), on = (u) => { const k = clamp(u, 0, 1) * 3, i = Math.min(2, Math.floor(k)), f = k - i; return [0, 1, 2].map((n) => mix(stops[i][n], stops[i + 1][n], f * f * (3 - 2 * f))); };
  play(12, [[0.8, TREETOPS[0]], [5.6, TREETOPS[1]]], (k) => { if (g.calm()) k = 1; const e = smooth(0, 0.78, k), p = on(e), q = on(e + 0.16), b = smooth(0.74, 1, k), y = p[1] - Math.sin(clamp(e * 3 % 1) * Math.PI) * 0.7; w.look(mix(p[0], 0.5, b), mix(y, high(3) + 7.4, b), mix(p[2], edge(3) - 4, b), mix(q[0], 0, b), mix(q[1] - 0.6, 0.5, b), mix(q[2] - 1.5, 3, b)); w.stage.blur = g.calm() ? 0 : 0.6; }, () => { garden(3, true); sound.glad(); open(el("h2", { textContent: SAY.whole }), el("p", { textContent: SAY.wholeText }), el("div", { className: "doors" }, button(SAY.tops, () => { shut(); treetops(3); }, "big gold"), button(SAY.close, shut))); });
}
/** Sitting on one of the four platforms, with the surahs and the duas of that terrace to read. */
function treetops(t) { g.go("tops"); g.tops = t; const w = g.world; plant(); if (w.place !== g.garden) w.show(g.garden); hourTo = 3; w.setHour(3); const [x, y, z] = PLANE(t), k = x > 0 ? -1 : 1; w.speed = 2; Object.assign(w.want, w.tall ? { x: x + k * 0.5, y: y + HIGH + 0.55, z: z + 0.2, a: k * 0.5, p: 1.44, d: 8.4 } : { x: x + k * 1.2, y: y + HIGH + 0.8, z: z + 0.4, a: -k * 0.62, p: 1.36, d: 7.4 }); if (w.view.y < 1) Object.assign(w.view, w.want); g.show("#garden"); $("#tags").replaceChildren(); $("#where").textContent = SAY.topsText; $("#climb").hidden = true; const bar = $("#topsBar"); bar.hidden = false; bar.replaceChildren(...[TERRACES[t].surahs, TERRACES[t].duas].map((list) => el("span", { className: "row" }, ...list.map((s) => button(s.name, () => { behind(s.id); page.open(s, 0, { again: true, done: () => treetops(t) }); }, s.kind === "dua" ? "big less" : "big")))), el("span", { className: "row" }, t > 0 && button("‹", () => treetops(t - 1), "big round"), button(SAY.ground, () => garden(t), "plain"), t < 3 && button("›", () => treetops(t + 1), "big round"))); beds(); }

// ---- The front page ----
function front() { g.go("front"); g.tops = null; plant(); const w = g.world; if (w.place !== g.garden) w.show(g.garden); const t = S.at; w.setHour(t); hourTo = t; const h = g.garden.home(t); Object.assign(w.want, { ...h, d: h.d * 0.74, p: h.p + 0.1, a: 0.3, x: w.tall ? 0 : -2.4 }); Object.assign(w.view, w.want); w.speed = 5; w.stage.blur = g.calm() ? 0 : 0.95; g.show("#front"); $("#toGarden").textContent = S.opened ? SAY.again : SAY.first; beds(); }
const enter = () => (S.opened ? garden() : opening(() => garden(0)));

// ---- Pictures ----
let shotOf = "", free = null;
function photo() { g.go("photo"); g.show("#snap"); const w = g.world; w.stage.blur = 1; $("#snapBlur").setAttribute("aria-pressed", "true"); $("#snap p").textContent = SAY.photoTip; $("#snapClose").textContent = SAY.back; $("#snapBlur").textContent = SAY.blur; const now = () => Math.round(hourTo); $("#snapHours").replaceChildren(...SAY.hours.map((t, i) => el("button", { textContent: t, "aria-pressed": String(now() === i), onclick: () => { sound.tap(); hourTo = i; [...$("#snapHours").children].forEach((b, k) => b.setAttribute("aria-pressed", String(k === i))); } }))); $("#shutter").focus({ preventScroll: true }); }
function shoot() {
  sound.bell(0.1, 3); const blur = $("#snapBlur").getAttribute("aria-pressed") === "true", s = g.world.stage, w = s.w, h = s.h, k = Math.min(2.5, 1920 / Math.max(w, h)), ratio = s.ratio; if (s.q.post) s.size(w, h, k); g.world.frame(0); const c = el("canvas", { width: s.r.domElement.width, height: s.r.domElement.height }), x = c.getContext("2d"); x.drawImage(s.r.domElement, 0, 0);
  if (blur && !s.q.post) { // phones: the same tiny-world blur, made in 2D, for the top and the bottom of the picture
    const small = (n, from) => { const q = el("canvas", { width: c.width >> n, height: c.height >> n }), z = q.getContext("2d"); z.imageSmoothingQuality = "high"; z.drawImage(from, 0, 0, q.width, q.height); return q; }, b = small(0, small(2, small(5, small(2, c)))), m = b.getContext("2d"); m.globalCompositeOperation = "destination-in"; const f = m.createLinearGradient(0, 0, 0, b.height); f.addColorStop(0, "#000f"); f.addColorStop(0.3, "#0000"); f.addColorStop(0.68, "#0000"); f.addColorStop(1, "#000f"); m.fillStyle = f; m.fillRect(0, 0, b.width, b.height); x.drawImage(b, 0, 0);
  }
  if (s.q.post) s.size(w, h, ratio); c.toBlob((blob) => { if (!blob) return; const url = URL.createObjectURL(blob); shotOf && URL.revokeObjectURL(shotOf); shotOf = url; open(el("img", { src: url, alt: SAY.yours }), el("div", { className: "doors" }, button(SAY.save, () => { const a = el("a", { href: url, download: "My Quran Garden.jpg" }); document.body.append(a); a.click(); a.remove(); }, "big gold"), button(SAY.another, shut))); }, "image/jpeg", 0.92);
}

// ---- Settings ----
function settings() {
  const row = (label, note, ...kids) => el("div", { className: "line" }, el("span", {}, label, note && el("small", { textContent: note })), el("div", { className: "choice", role: "group", "aria-label": label }, ...kids)), pick = (text, on, act) => el("button", { textContent: text, "aria-pressed": String(on), onclick: () => { act(); g.keep(); sound.tap(); settings(); } }), pair = (label, key, then, note) => row(label, note, pick(SAY.on, S.set[key], () => { S.set[key] = true; then?.(true); }), pick(SAY.off, !S.set[key], () => { S.set[key] = false; then?.(false); }));
  open(el("h2", { textContent: SAY.settings }), row(SAY.help, SAY.helpText[S.set.help], ...Object.keys(SAY.helps).map((k) => pick(SAY.helps[k], S.set.help === k, () => (S.set.help = k)))), pair(SAY.letters, "letters"), pair(SAY.sound, "sound", (v) => sound.set(v)), pair(SAY.voice, "voice", (v) => !v && hushVoice(), SAY.voiceText), pair(SAY.calm, "calm"), row(SAY.looks, "", ...Object.entries(SAY.look).map(([k, t]) => pick(t, S.set.look === k, () => { if (S.set.look !== k) { S.set.look = k; delete S.set.guess; settings.again = true; } }))), settings.again && el("p", { textContent: SAY.reload }), el("ul", {}, ...SAY.helpList.map((t) => el("li", { textContent: t }))), el("p", { className: "from" }, SAY.quranText, " ", el("a", { href: "https://tanzil.net", target: "_blank", rel: "noopener", textContent: "tanzil.net" }), ". ", SAY.duaText), el("div", { className: "doors" }, button(SAY.close, () => { if (settings.again) { digger.save(); return location.reload(); } shut(); if (g.mode === "front") front(); }, "big gold")));
}

// ---- Buttons, fingers and keys ----
const fingers = new Map(); let swipe = null, pinch = 0;
canvas.addEventListener("pointerdown", (e) => { sound.wake(); canvas.setPointerCapture?.(e.pointerId); fingers.set(e.pointerId, [e.clientX, e.clientY]); if (g.mode === "bed") return digger.down(e); swipe = { x: e.clientX, y: e.clientY, a: g.world.want.a, p: g.world.want.p, far: 0 }; if (fingers.size === 2) { const [a, b] = [...fingers.values()]; pinch = Math.hypot(a[0] - b[0], a[1] - b[1]); } });
canvas.addEventListener("pointermove", (e) => {
  if (g.mode === "bed") return digger.move(e); if (!fingers.has(e.pointerId) || !swipe) return; fingers.set(e.pointerId, [e.clientX, e.clientY]); const w = g.world.want, dx = (e.clientX - swipe.x) / innerWidth, dy = (e.clientY - swipe.y) / innerHeight; swipe.far = Math.max(swipe.far, Math.abs(dx) + Math.abs(dy)); g.world.speed = 7;
  if (g.mode === "photo") { if (fingers.size === 2) { const [a, b] = [...fingers.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); zoom(pinch / d); pinch = d; return; } w.a = clamp(swipe.a - dx * 2.6, -1.1, 1.1); w.p = clamp(swipe.p - dy * 1.4, 0.7, 1.42); } else if (g.mode === "garden" || g.mode === "tops") w.a = clamp(swipe.a - dx * 1.1, swipe.a - 0.5, swipe.a + 0.5);
});
const lift = (e) => { fingers.delete(e.pointerId); if (g.mode === "bed") return digger.up(e); if (!swipe) return; const dy = (e.clientY - swipe.y) / innerHeight, dx = (e.clientX - swipe.x) / innerWidth, s = swipe; swipe = null; if (g.mode === "garden") { g.world.speed = 2.6; g.world.want.a = 0; if (Math.abs(dy) > 0.12 && Math.abs(dy) > Math.abs(dx)) return climb(dy > 0 ? 1 : -1); if (s.far < 0.012) poke(e); } };
canvas.addEventListener("pointerup", lift); canvas.addEventListener("pointercancel", lift);
function zoom(k) { const w = g.world.want, h = g.garden.home(S.at); w.d = clamp(w.d * k, h.d * 0.28, h.d * 1.25); }
let turned = 0; canvas.addEventListener("wheel", (e) => { e.preventDefault(); if (g.mode === "photo") return zoom(1 + clamp(e.deltaY, -80, 80) / 500); if (g.mode === "garden" && performance.now() > turned && Math.abs(e.deltaY) > 12) { turned = performance.now() + 650; climb(e.deltaY < 0 ? 1 : -1); } }, { passive: false });
/** Taps on the garden itself: a bed, Jaldi, or the ducks. */
function poke(e) { const u = e.clientX / innerWidth, v = e.clientY / innerHeight, w = g.world, near = (p, y = 0.2) => { const [a, b] = w.screen(p.x, p.y + y, p.z); return Math.hypot((a - u) * innerWidth, (b - v) * innerHeight); }; if (S.at === 0 && near(g.garden.jaldi.position) < 46) { sound.tap(); return g.toast(JALDI[(S.jaldi = ((S.jaldi ?? -1) + 1) % JALDI.length)]); } if (S.at === 0 && g.garden.ducks.some((d) => near(d.position) < 34)) return sound.quack(); const r = w.pick(u, v, () => high(S.at)); if (!r) return; const k = [...$("#tags").children].findIndex((b) => Math.hypot(b.at[0][0] - r[0], b.at[0][2] - r[1]) < 1.7 * b.at[0][4]); if (k >= 0) $("#tags").children[k].click(); }
$("#front h1").textContent = SAY.title; $("#intro").textContent = SAY.intro; $("#toPlay").textContent = SAY.play; $("#toSettings").textContent = SAY.settings;
for (const [id, text, act] of [["#toGarden", "", enter], ["#toPlay", "", () => digger.start("play", 0)], ["#toSettings", "", settings], ["#gHome", SAY.home, front], ["#gPlay", SAY.play, () => digger.start("play", 0)], ["#gPhoto", SAY.photo, photo], ["#gGear", SAY.settings, settings], ["#bGear", SAY.settings, settings], ["#gUp", SAY.up, () => climb(1)], ["#gDown", SAY.down, () => climb(-1)], ["#snapClose", "", () => (g.tops !== null && g.tops !== undefined ? treetops(g.tops) : garden())], ["#shutter", "", shoot], ["#snapBlur", "", () => { const b = $("#snapBlur"), on = b.getAttribute("aria-pressed") !== "true"; b.setAttribute("aria-pressed", String(on)); g.world.stage.blur = on ? 1 : 0; }]]) { if (text) { $(id).title = text; $(id).setAttribute("aria-label", text); } $(id).onclick = () => { sound.wake(); sound.tap(); act(); }; }
$("#skip").onclick = () => film?.end(); $("#film").addEventListener("pointerdown", (e) => { sound.wake(); if (e.target.id !== "skip") film?.end(); }); card.addEventListener("close", hushVoice);
addEventListener("keydown", (e) => {
  if (card.open || (e.repeat && g.mode !== "bed")) return; if (film) { if (["Escape", "Enter", " "].includes(e.key)) { e.preventDefault(); film.end(); } return; } if (page.now) { if (e.key === "Escape") $("#pBack").click(); return; } if (g.mode === "bed") return digger.key(e, true);
  if (g.mode === "garden") { if (e.key === "ArrowUp") climb(1); if (e.key === "ArrowDown") climb(-1); if (e.key === "Escape") front(); } if (g.mode === "photo") { const w = g.world.want; ({ ArrowLeft: () => (w.a -= 0.12), ArrowRight: () => (w.a += 0.12), ArrowUp: () => (w.p = clamp(w.p - 0.06, 0.7, 1.42)), ArrowDown: () => (w.p = clamp(w.p + 0.06, 0.7, 1.42)), "+": () => zoom(0.9), "-": () => zoom(1.1), Escape: () => garden() })[e.key]?.(); }
});
addEventListener("keyup", (e) => g.mode === "bed" && digger.key(e, false));

// ---- The clock ----
let last = 0, slow = 0, count = 0, step = 0;
function tick(now) {
  requestAnimationFrame(tick); if (frozen || document.hidden) { last = now; return; } const real = (now - last) / 1000; last = now; if (robot) return; advance(Math.min(0.1, real)); sound.beat(Math.min(0.1, real));
  if (real < 0.5 && !card.open) { slow += real; if (++count === 70) { const each = slow / 70, want = g.world.rich ? 1 / 34 : 1 / 27; if (each > want && step < 4) { // If the device cannot keep up, draw a little less, one step at a time.
    step++; const s = g.world.stage; g.world.ratio = s.ratio * 0.84; g.world.resize(innerWidth, innerHeight); if (step === 2) g.world.q = s.q = { ...s.q, steam: 1 }; if (step === 4 && S.set.look === "auto" && s.q.name !== "low") { S.set.guess = s.q.name === "high" ? "medium" : "low"; g.keep(); } g.world.frame(0); } slow = count = 0; } } // a new size empties the picture, so draw it again at once, also behind a page that stands still
}
function advance(dt) {
  const w = g.world, stopped = card.open && g.mode === "bed"; if (film) film.tick(dt); if (page.now) { if (robot || ++w.still < 40) { w.frame(dt); } return; } w.still = 0;
  if (g.mode === "front" && !g.calm()) w.want.a = 0.3 + Math.sin(w.time * 0.07) * 0.22; if (["garden", "photo", "tops"].includes(g.mode) && !film && Math.abs((w.hour ?? 0) - hourTo) > 0.004) w.setHour(w.hour + clamp(hourTo - w.hour, -dt * 1.5, dt * 1.5)); if (w.place === g.garden) { g.garden.calm = g.calm(); g.garden.tick(dt, w.view); }
  if (g.mode === "bed" && !stopped) digger.tick(dt); w.frame(dt); if (g.mode === "garden" && !film) placeTags();
}
addEventListener("resize", () => { if (!g.world) return; g.world.resize(innerWidth, innerHeight); if (g.mode === "bed") digger.resize(); else if (g.mode === "garden") { Object.assign(g.world.want, g.garden.home(S.at)); Object.assign(g.world.view, g.world.want); tags(); } g.world.still = 0; });
Bridge.onMessage((type, on) => { if (type === "pause") { frozen = on; sound.hold(on); if (on) { hushVoice(); digger.save(); g.keep(); } } }); document.addEventListener("visibilitychange", () => { sound.hold(document.hidden || frozen); if (document.hidden) { digger?.save(); g.keep(); } }); addEventListener("pagehide", () => { digger?.save(); g.keep(); });

function start() {
  const quality = params.get("q") || (S.set.look !== "auto" ? S.set.look : S.set.guess || guessQuality());
  try { g.world = new World(canvas, quality); } catch (e) { console.error(e); $("#front").hidden = false; $("#intro").textContent = SAY.no3d; for (const b of document.querySelectorAll("#front button")) b.hidden = true; return; }
  if (params.get("r")) g.world.ratio = +params.get("r"); g.world.resize(innerWidth, innerHeight); g.garden = new Garden(g.world); page = makePage(g); digger = makeDigger(g); g.page = page; for (const q of S.quests) Bridge.completeQuest(q); front();
  if (robot) window.GARDEN = { g, S, page, digger, visit, garden, front, climb, treetops, photo, season, canopy, plant, isOpen, get film() { return film; }, step(seconds, each = 0.05, draw = 1) { const real = g.world.stage.draw; if (!draw) g.world.stage.draw = () => {}; for (let t = 0; t < seconds - 1e-6; t += each) advance(each); g.world.stage.draw = real; }, tree: (id) => S.trees[id], ids: TREES.map((x) => x.id), items: TREE };
  requestAnimationFrame((t) => { last = t; tick(t); if (robot) advance(0.016); });
}
void SKIES; void TIMES; void hash; void free;
document.readyState === "loading" ? addEventListener("DOMContentLoaded", start) : start();
