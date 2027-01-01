// Ramadan Bazaar: the front page, the days, the shop and the clock.
// The rush is in rush.js (rules) and stall.js (pictures), building is in builder.js, and every word is in words.js.
import { World, W, D } from "./world.js";
import { People } from "./people.js";
import { Market } from "./market.js";
import { PIECE } from "./pieces.js";
import { roadZ } from "./town.js";
import { makeBuilder } from "./builder.js";
import { makeStall } from "./stall.js";
import { makeKitchen } from "./kitchen.js";
import { FRONT, grown, comfort } from "./bazaar.js";
import { FOOD, RUSHES, DAYS, SHOP, SPEEDS, news } from "./rush.js";
import { OPENING, RUSH, KEEP, NEW, TODAY, SAY, COOK } from "./words.js";
import { guessQuality } from "../../game-kit/stage.js";
import { Sound, readAloud, hushVoice } from "../../game-kit/sound.js";
import { Save } from "../../game-kit/save.js";
import { clamp, mix, smooth, hash } from "../../game-kit/shapes.js";

const $ = (s) => document.querySelector(s), el = (tag, o = {}, ...kids) => { const e = Object.assign(document.createElement(tag), o); for (const k in o) if (k.includes("-") || k === "role") e.setAttribute(k, o[k]); e.append(...kids.filter((k) => k !== null && k !== undefined)); return e; };
const params = new URLSearchParams(location.search), Bridge = window.NoorBridge || { completeQuest() {}, busy() {}, onMessage() {} };
const save = new Save("noor-ramadan-bazaar", { v: 2, day: 1, step: 0, stars: {}, coins: 0, have: {}, speed: "busy", elders: 0, quests: [], free: [[], [], []], opened: false, set: { sound: true, voice: false, calm: matchMedia("(prefers-reduced-motion: reduce)").matches, look: "auto", hour: 0 } });
const S = save.data, sound = new Sound(), canvas = $("#view"); sound.on = S.set.sound; if (!SPEEDS[S.speed]) S.speed = "busy";
let film = null, frozen = false;

// ---- What every part of the game shares ----
let toastTimer, captionTimer; const LAYERS = ["#front", "#hud", "#stall", "#kitchen", "#snap", "#film"];
const g = {
  $, el, sound, S, mode: "front", world: null, people: null, calm: () => S.set.calm, voice: (t) => t && S.set.voice && readAloud(t),
  toast(text, loud = true) { const t = $("#toast"); t.textContent = text; t.classList.add("on"); $("#status").textContent = text; clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("on"), 2600 + text.length * 42); if (loud) g.voice(text); },
  keep() { if (!save.keep() && !g.told) { g.told = true; g.toast(SAY.noSave); } },
  show(layer) { for (const l of LAYERS) $(l).hidden = l !== layer; $("#caption").classList.remove("on"); $("#toast").classList.remove("on"); g.measure(); },
  measure() { if (!g.world) return; const h = $("#hud").hidden ? 0 : $("#tray").offsetHeight; document.documentElement.style.setProperty("--trayH", h + "px"); g.world.lift(h / 2); },
  caption(t) { const c = $("#caption"); clearTimeout(captionTimer); c.classList.remove("on"); if (!t) return; captionTimer = setTimeout(() => { c.textContent = t; c.classList.add("on"); g.voice(t); }, 60); },
  quest(id) { if (!S.quests.includes(id)) { S.quests.push(id); g.keep(); } Bridge.completeQuest(id); },
  open(...kids) { $("#cardBody").replaceChildren(...kids.filter(Boolean)); if (!card.open) card.showModal(); card.scrollTop = 0; }, shut() { if (card.open) card.close(); },
  button: (text, act, cls = "big") => el("button", { className: cls, textContent: text, onclick: () => { sound.wake(); sound.tap(); act(); } }),
  beds() { const h = g.world.now, dark = h[0] === "night" || h[1] === "night" ? 1 : 0, stall = g.mode === "stall"; sound.bed("day", dark ? 0 : 0.8); sound.bed("night", dark ? 0.8 : 0); sound.bed("water", 0); sound.bed("people", stall ? 0.55 : 0); },
  /** Biscuit sleeps on the first free cushion, or by a door. */
  biscuit(market) { const seat = market.items.find((i) => i.id === "cushions" && hash(i.x, i.z) > 0.4) || market.items.find((i) => i.id === "rug"), c = g.people.cat; c.visible = true; if (seat) { c.position.set(seat.x + 0.5 - W / 2, seat.y + (seat.id === "rug" ? 0.03 : 0.17), seat.z + 0.5 - D / 2 + 0.03); g.people.catSeat = seat; } else { c.position.set(6.6, 0, -6.6); g.people.catSeat = null; } c.rotation.y = 0.6; g.world.shade(); },
  /** Leaves whatever is open now. */
  go(mode) { if (g.mode === "stall") stall.close(); if (g.mode === "kitchen") kitchen.close(); if (g.mode === "build" || g.mode === "photo") builder.leave(); film = null; g.world.path = null; g.mode = mode; Bridge.busy(mode !== "front"); },
};
const { open, shut, button } = g, card = $("#card"), builder = makeBuilder(g), stall = makeStall(g), kitchen = makeKitchen(g);
const starsOf = (day, k) => S.stars[day + k] || 0, rushName = (day, step) => (day > DAYS ? "" : RUSH[RUSHES[step]].name);

// ---- The front page ----
function front() {
  g.go("front"); g.people.clear(); g.people.park(); g.people.noor.visible = false; const market = new Market(S.free[0].length > 24 ? S.free[0] : FRONT), w = g.world; w.fov = 0; w.resize(innerWidth, innerHeight); w.arrange(market.items); w.setHour(0.8); w.marks([]); g.biscuit(market); w.stage.blur = g.calm() ? 0 : 1.15; w.want = { ...builder.HOME(), ...(w.tallScreen ? { d: 19, a: -0.3, x: 0.6, z: 0.6, p: 0.98 } : { d: 15.5, a: -0.34, x: -2.4, z: 1, p: 1.08 }) }; w.view = { ...w.want }; g.show("#front");
  $("#toStall").textContent = S.day === 1 && !S.step ? SAY.first : SAY.open(S.day, rushName(S.day, S.step)); $("#purse b").textContent = S.coins; $("#purse").hidden = !S.coins; speeds($("#speed")); g.beds();
}
function speeds(box) { box.replaceChildren(...Object.keys(SPEEDS).map((k) => el("button", { textContent: SAY.speeds[k], title: SAY.speedText[k], "aria-pressed": String(S.speed === k), onclick: () => { sound.wake(); sound.tap(); S.speed = k; g.keep(); speeds(box); } }))); }

// ---- A rush, from the first card to the last star ----
function play(day, step) {
  shut(); const kind = day > DAYS ? "eid" : RUSHES[step]; if (day === 1 && step === 0 && !S.opened) return opening(() => play(day, step)); const fresh = kind === "eid" ? [] : news(kind, day).filter((f) => NEW[f]), special = TODAY[day + kind]; const open2 = (cooked) => { shut(); stall.start(day, kind, (r) => finished(r, day, step), cooked); }, go = kind === "after" ? () => who(day, step, open2) : () => open2();
  if ((!fresh.length && !special) || starsOf(day, kind)) return go(); g.go("stall"); g.show("#stall"); $("#spots").replaceChildren(); $("#bubbles").replaceChildren(); open(el("h2", { textContent: fresh.length ? SAY.newFood : SAY.special }), special && el("p", { className: "lead", textContent: special }), ...fresh.map((f) => { const c = stall.icon(f); c.className = "dish"; return el("div", { className: "new" }, c, el("p", {}, el("strong", { textContent: FOOD[f].name }), " ", NEW[f])); }), el("div", { className: "doors" }, button(SAY.go, go, "big gold")));
}
/** Before the crowd after iftari: the child can cook the big pot. The first time, Auntie Salma does not offer. */
function who(day, step, then) {
  const cookIt = () => cook((stars) => then({ biryani: stars }), day, step); if (!S.pot) return cookIt(); if (g.mode !== "stall") { g.go("stall"); g.show("#stall"); $("#spots").replaceChildren(); $("#bubbles").replaceChildren(); } const c = stall.icon("biryani"); c.className = "dish"; open(el("h2", { textContent: COOK.ask }), el("div", { className: "new" }, c, el("p", { textContent: COOK.askText })), el("div", { className: "doors" }, button(COOK.me, cookIt, "big gold"), button(COOK.salma, () => then())));
}
/** Cooking by hand. `then` is what comes after it, or nothing when it was opened from the front page. */
function cook(then) {
  shut(); kitchen.start((d) => {
    const stars = d.stars, m = d.marks; S.pot = Math.max(S.pot || 0, stars); g.keep(); sound.glad(); Bridge.busy(false); const word = (v) => (v >= 0.8 ? 2 : v >= 0.5 ? 1 : 0);
    open(el("h2", { textContent: COOK.name }), el("div", { className: "big3", role: "img", "aria-label": `${stars} of 3 stars` }, ...[1, 2, 3].map((n) => el("i", { className: n <= stars ? "on" : "" }))), el("p", { textContent: COOK.end[stars - 1] }), el("ul", { className: "marks" }, ...Object.entries(m).map(([k, v]) => el("li", { className: "m" + word(v) }, COOK.marks[k], el("b", { textContent: [COOK.next, COOK.good, COOK.best][word(v)] })))),
      then ? el("p", {}, el("strong", { textContent: COOK.feeds(FOOD.biryani.plates + 2 * stars) + "." })) : null, el("div", { className: "doors" }, then ? button(SAY.first, () => { shut(); then(stars); }, "big gold") : button(SAY.home, () => { shut(); front(); }, "big gold"), button(COOK.again, () => cook(then))));
  });
}
function finished(r, day, step) {
  const kind = r.kind, best = starsOf(day, kind), first = !best, stars = r.stars; S.coins += r.coins; S.stars[day + kind] = Math.max(best, stars); if (day === S.day && step === S.step) { if (day > DAYS) S.step = 0; else if (++S.step > 2) { S.step = 0; S.day++; } } g.keep();
  if (kind === "eid") g.quest("eid-morning"); else g.quest({ sehri: "first-sehri", iftari: "first-iftari", after: "after-iftari-rush" }[kind]); if (S.day > 10) g.quest("ten-days"); if (S.day > 20) g.quest("twenty-days");
  sound.glad(); Bridge.busy(false); const next = day > DAYS ? null : step < 2 ? [day, step + 1] : [day + 1, 0], k = KEEP.find((c) => c.at[0] === day && c.at[1] === kind), poor = SHOP.find((s) => s.price[S.have[s.id] || 0] <= S.coins);
  open(el("h2", { textContent: kind === "eid" ? RUSH.eid.name : `${SAY.day(day)}: ${RUSH[kind].name}` }), el("div", { className: "big3", role: "img", "aria-label": `${stars} of 3 stars` }, ...[1, 2, 3].map((n) => el("i", { className: n <= stars ? "on" : "" }))), el("p", { textContent: kind === "eid" ? SAY.eidDone : SAY.stars[stars - 1] }),
    el("ul", { className: "facts" }, el("li", { textContent: SAY.served(r.happy, r.total) }), r.coins ? el("li", {}, el("b", { className: "coin", textContent: "+" + r.coins }), " " + SAY.coins.toLowerCase()) : null, r.best > 2 ? el("li", { textContent: SAY.quickBest(r.best) }) : null, r.crispy && !(k && first) ? el("li", { textContent: SAY.crispy(r.crispy) }) : null),
    k && first ? el("div", { className: "keep" }, el("h3", { textContent: SAY.keep }), el("p", { textContent: k.text }), el("p", { className: "from" }, SAY.source + ": ", el("a", { href: k.from[1], target: "_blank", rel: "noopener", textContent: k.from[0] }))) : null,
    el("div", { className: "doors" }, next ? button(next[0] > DAYS ? SAY.eidNext : next[1] ? SAY.next(RUSH[RUSHES[next[1]]].name) : SAY.next(SAY.day(next[0])), () => play(...next), "big gold") : button(SAY.bazaar, () => builder.enter(0), "big gold"), poor && next ? button(SAY.stall, () => shop(() => play(...next)), "big") : button(SAY.again, () => play(day, step))), el("div", { className: "small" }, poor && next ? button(SAY.again, () => play(day, step), "plain") : null, button(SAY.home, () => { shut(); front(); }, "plain")));
}
function opening(then) {
  g.go("opening"); g.people.clear(); g.people.noor.visible = false; const w = g.world; w.fov = 0; w.resize(innerWidth, innerHeight); w.arrange(new Market(grown(1)).items); w.marks([]); g.show("#film"); $("#skip").textContent = SAY.skip; sound.bed("day", 0.6); sound.bed("night", 0); const LONG = 8.4, start = -34, end = () => { S.opened = true; g.keep(); film = null; g.people.park(); g.caption(""); then(); }; let hoof = 0, said = 0;
  film = { t: 0, end, tick(t) { const k = clamp(t / LONG), x = start + t * 2.75, z = x < -10 ? roadZ(x) : 3.5, z2 = x + 0.8 < -10 ? roadZ(x + 0.8) : 3.5, walk = t * 4.4; g.people.drive(x, 0.01, z, -Math.atan2(z2 - z, 0.8), walk); if (walk > hoof) { hoof = walk + 0.78; sound.hoof(); } w.setSky("sunset", "night", smooth(0.1, 1, k)); const a = [x + 3.4, 1.5, z + 5.2, x - 0.6, 1, z], b = [x - 5.5, 3.6, z + 4.2, x + 3, 1.3, z - 0.3], m = g.calm() ? a : a.map((v, i) => mix(v, b[i], smooth(0.15, 0.85, k))); look(...m); w.stage.blur = g.calm() ? 0 : 1; if (said < 2 && t > [0.5, 4.4][said]) g.caption(OPENING[said++]); if (t > LONG) end(); } };
}
function look(px, py, pz, x, y, z) { const w = g.world, c = w.stage.cam; c.position.set(px, py, pz); c.lookAt(x, y, z); w.center = { x, z }; w.stage.focus = Math.hypot(px - x, py - y, pz - z); }

// ---- Cards ----
function shop(then) {
  const redraw = () => shop(then), items = S.free[0].length > 5 ? new Market(S.free[0]).items : new Market(grown(S.day)).items; open(el("h2", { textContent: SAY.stall }), el("p", { className: "purse" }, el("b", { className: "coin", textContent: S.coins }), " " + SAY.coins.toLowerCase() + ". " + SAY.shopText),
    ...SHOP.map((s) => { const n = S.have[s.id] || 0, price = s.price[n]; return el("div", { className: "line" }, el("span", {}, el("strong", { textContent: SAY.shop[s.id] }), el("small", { textContent: s.what[Math.min(n, s.what.length - 1)] })), price ? el("button", { className: "buy", disabled: price > S.coins, "aria-label": `${SAY.buy} ${SAY.shop[s.id]}, ${price} ${SAY.coins.toLowerCase()}`, onclick: () => { S.coins -= price; S.have[s.id] = n + 1; g.keep(); sound.glad(); redraw(); } }, el("b", { className: "coin", textContent: price })) : el("em", { textContent: SAY.have })); }),
    el("p", { className: "line", textContent: SAY.comfort(Math.round(comfort(items) * (S.free[0].length > 5 ? 100 : 60))) }), el("div", { className: "doors" }, button(then ? SAY.carry : SAY.close, () => { if (then) return then(); shut(); front(); }, "big gold")));
}
function days() {
  const cell = (d) => { const ks = d > DAYS ? ["eid"] : RUSHES, openNow = d < S.day || d === S.day, got = ks.reduce((s, k) => s + starsOf(d, k), 0); return el("button", { className: "day" + (d === S.day ? " now" : "") + (got === ks.length * 3 ? " full" : ""), disabled: !openNow, "aria-label": `${d > DAYS ? SAY.eid : SAY.day(d)}. ${openNow ? got + " of " + ks.length * 3 + " stars" : SAY.locked}`, onclick: () => { sound.tap(); d > DAYS ? play(d, 0) : day(d); } }, el("b", { textContent: d > DAYS ? SAY.eid : d }), el("span", {}, ...ks.map((k) => el("i", { className: "s" + starsOf(d, k) })))); };
  open(el("h2", { textContent: SAY.days }), el("div", { className: "month" }, ...Array.from({ length: DAYS + 1 }, (_, i) => cell(i + 1))), el("div", { className: "doors" }, button(SAY.close, shut)));
}
function day(d) { open(el("h2", { textContent: SAY.day(d) }), el("div", { className: "steps" }, ...RUSHES.map((k, i) => { const can = d < S.day || i <= S.step; return el("button", { disabled: !can, onclick: () => { sound.wake(); sound.tap(); play(d, i); } }, RUSH[k].name, el("span", { className: "mini" }, ...[1, 2, 3].map((n) => el("i", { className: n <= starsOf(d, k) ? "on" : "" })))); })), el("div", { className: "doors" }, button(SAY.back, days))); }
function bazaars() { open(el("h2", { textContent: SAY.bazaar }), el("p", { textContent: SAY.marketText }), el("div", { className: "steps" }, ...S.free.map((m, i) => el("button", { onclick: () => { sound.wake(); builder.enter(i); } }, SAY.markets[i], el("small", { textContent: m.length ? SAY.pieces(m.length) : SAY.empty })))), el("div", { className: "doors" }, button(SAY.close, shut))); }
function settings() {
  const pair = (label, key, then) => el("div", { className: "line" }, el("span", { textContent: label }), el("div", { className: "choice", role: "group", "aria-label": label }, ...[["On", true], ["Off", false]].map(([t, v]) => el("button", { textContent: t, "aria-pressed": String(S.set[key] === v), onclick: () => { S.set[key] = v; g.keep(); then?.(v); sound.tap(); settings(); } }))));
  const pace = el("div", { className: "choice", role: "group", "aria-label": SAY.speed }); speeds(pace); const looks = el("div", { className: "choice", role: "group", "aria-label": SAY.looks }, ...Object.entries(SAY.look).map(([k, t]) => el("button", { textContent: t, "aria-pressed": String(S.set.look === k), onclick: () => { if (S.set.look === k) return; S.set.look = k; delete S.set.guess; g.keep(); settings.again = true; settings(); } })));
  open(el("h2", { textContent: SAY.settings }), el("div", { className: "line" }, el("span", { textContent: SAY.speed }), pace), pair(SAY.sound, "sound", (v) => sound.set(v)), pair(SAY.voice, "voice", (v) => !v && hushVoice()), pair(SAY.calm, "calm"), el("div", { className: "line" }, el("span", { textContent: SAY.looks }), looks), settings.again ? el("p", { textContent: SAY.reload }) : null, el("ul", {}, ...SAY.help.map((t) => el("li", { textContent: t }))),
    g.mode === "build" ? button(SAY.clear, () => open(el("p", { textContent: SAY.clearSure }), el("div", { className: "doors" }, button(SAY.no, shut, "big gold"), button(SAY.yes, () => { builder.clear(); shut(); }))), "plain") : null, el("div", { className: "doors" }, button(settings.again ? SAY.go : SAY.close, () => { if (settings.again) return location.reload(); shut(); if (g.mode === "front") front(); }, "big gold")));
}
function pause() { const k = g.mode === "kitchen"; if (k && kitchen.over) return; open(el("h2", { textContent: k ? COOK.pause : SAY.pause }), el("div", { className: "doors" }, button(SAY.carry, shut, "big gold"), button(k ? COOK.stop : SAY.stop, () => { shut(); front(); })), el("p", { textContent: k ? COOK.stopText : SAY.stopText })); }

// ---- Buttons and keys ----
$("#intro").textContent = SAY.intro; for (const [id, text, act] of [["#toStall", SAY.first, () => play(S.day, S.step)], ["#toDays", SAY.days, days], ["#toCook", COOK.door, () => cook()], ["#toShop", SAY.stall, () => shop()], ["#toBazaar", SAY.bazaar, bazaars], ["#toSettings", SAY.settings, settings], ["#bHome", "", front], ["#bGear", "", settings], ["#bPause", "", pause], ["#bPauseCook", "", pause]]) { if (text) $(id).textContent = text; $(id).onclick = () => { sound.wake(); sound.tap(); act(); }; }
$("#skip").onclick = () => film?.end(); $("#film").addEventListener("pointerdown", (e) => { sound.wake(); if (e.target.id !== "skip") film?.end(); }); card.addEventListener("close", hushVoice);
card.addEventListener("cancel", (e) => { if (g.mode === "kitchen" && kitchen.over) e.preventDefault(); if (g.mode === "stall" && stall.phase !== "run" && stall.phase !== "intro") e.preventDefault(); });
addEventListener("keydown", (e) => { if (card.open || e.repeat) return; if (film) { if (["Escape", "Enter", " "].includes(e.key)) { e.preventDefault(); film.end(); } return; } if (g.mode === "stall") { if (e.key === "Escape" || e.key.toLowerCase() === "p") { e.preventDefault(); return pause(); } return stall.key(e); } if (g.mode === "kitchen") { if (e.key === "Escape" || e.key.toLowerCase() === "p") { e.preventDefault(); return pause(); } return kitchen.key(e, true); } if (g.mode === "build" || g.mode === "photo") builder.key(e); });
addEventListener("keydown", (e) => { if (e.repeat && !card.open && g.mode === "build" && /^Arrow|^[qe+-]$/i.test(e.key)) builder.key(e); });

addEventListener("keyup", (e) => g.mode === "kitchen" && kitchen.key(e, false));

// ---- The clock ----
let last = 0, slow = 0, count = 0, step = 0; const robot = params.has("robot");
function tick(now) {
  requestAnimationFrame(tick); if (frozen || document.hidden) { last = now; return; } const real = (now - last) / 1000; last = now; if (robot) return; const dt = Math.min(0.1, real); advance(dt); sound.beat(dt);
  if (real < 0.5 && !card.open) { slow += real; if (++count === 70) { const each = slow / 70, want = g.world.q.name === "low" ? 1 / 27 : 1 / 34; if (each > want && step < 4) { // If the device cannot keep up, draw a little less, one step at a time.
    step++; const s = g.world.stage; g.world.ratio = s.ratio * 0.84; g.world.resize(innerWidth, innerHeight); if (step === 2) g.world.q = s.q = { ...s.q, steam: 1 }; if (step === 4 && S.set.look === "auto" && s.q.name !== "low") { S.set.guess = s.q.name === "high" ? "medium" : "low"; g.keep(); } } slow = count = 0; } }
}
function advance(dt) {
  const w = g.world, still = card.open && ((g.mode === "stall" && ["run", "intro"].includes(stall.phase)) || (g.mode === "kitchen" && !kitchen.over)); if (still) dt = 0; const hands = film || (g.mode === "stall" && stall.rush) || g.mode === "kitchen";
  if (film) { film.t += dt; film.tick(film.t); } w.path = hands ? () => {} : null; if (g.mode === "front" && !g.calm()) w.want.a = -0.34 + Math.sin(w.time * 0.07) * 0.2; g.people.update(dt); if (g.mode === "stall") stall.tick(dt); if (g.mode === "kitchen") kitchen.tick(dt); builder.tick(dt); w.frame(dt);
}
addEventListener("resize", () => { if (!g.world) return; g.world.resize(innerWidth, innerHeight); g.measure(); g.mode === "stall" ? stall.resize() : g.mode === "kitchen" ? kitchen.resize() : builder.resize(); });
Bridge.onMessage((type, on) => { if (type === "pause") { frozen = on; sound.hold(on); if (on) { hushVoice(); g.keep(); } } }); document.addEventListener("visibilitychange", () => { sound.hold(document.hidden || frozen); if (document.hidden && ((g.mode === "stall" && stall.phase === "run") || g.mode === "kitchen") && !card.open) pause(); });

function start() {
  const quality = params.get("q") || (S.set.look !== "auto" ? S.set.look : S.set.guess || guessQuality());
  try { g.world = new World(canvas, quality); } catch (e) { console.error(e); $("#front").hidden = false; $("#intro").textContent = SAY.no3d; for (const b of document.querySelectorAll("#front button, #speed")) b.hidden = true; return; }
  if (params.get("r")) g.world.ratio = +params.get("r"); g.people = new People(g.world); g.world.resize(innerWidth, innerHeight); for (const q of S.quests) Bridge.completeQuest(q); front();
  if (robot) window.BAZAAR = { g, S, stall, builder, kitchen, cook, get mode() { return g.mode; }, get market() { return builder.market; }, get hand() { return builder.hand; }, pieceTray: (id) => PIECE[id].tray, get world() { return g.world; }, get film() { return film; }, play, front, step(seconds, each = 0.1, draw = 1) { const real = g.world.stage.draw; if (!draw) g.world.stage.draw = () => {}; for (let t = 0; t < seconds - 1e-6; t += each) advance(each); g.world.stage.draw = real; } };
  requestAnimationFrame((t) => { last = t; tick(t); if (robot) advance(0.016); });
}
document.readyState === "loading" ? addEventListener("DOMContentLoaded", start) : start();
