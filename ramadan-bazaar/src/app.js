// Ramadan Bazaar: the game itself. The pictures are in world.js, the building rules in market.js, the words in words.js.
import { World, W, D } from "./world.js";
import { Market } from "./market.js";
import { People, NEIGHBORS } from "./people.js";
import { PIECES, PIECE, TRAYS } from "./pieces.js";
import { roadZ } from "./town.js";
import { CHECK, TRAYS_OPEN, START_HOUR, GUESTS, DEMO, darkLane } from "./evenings.js";
import { EVENINGS, OPENING, SUNSET, SAY, HINTS, FREE_HINTS } from "./words.js";
import { guessQuality } from "../../game-kit/stage.js";
import { Sound, readAloud, hushVoice } from "../../game-kit/sound.js";
import { Save } from "../../game-kit/save.js";
import { clamp, mix, smooth, hash } from "../../game-kit/shapes.js";

const $ = (s) => document.querySelector(s), el = (tag, o = {}, ...kids) => { const e = Object.assign(document.createElement(tag), o); for (const k in o) if (k.includes("-") || k === "role") e.setAttribute(k, o[k]); e.append(...kids.filter((k) => k !== null && k !== undefined)); return e; };
const params = new URLSearchParams(location.search), Bridge = window.NoorBridge || { completeQuest() {}, busy() {}, onMessage() {} };
const save = new Save("noor-ramadan-bazaar", { v: 1, evening: 0, done: [], story: [], free: [[], [], []], opened: false, seen: [], set: { sound: true, voice: false, calm: matchMedia("(prefers-reduced-motion: reduce)").matches, look: "auto", hour: 0 } });
const S = save.data, sound = new Sound(); sound.on = S.set.sound;

let world, people, market = new Market(DEMO), mode = "front", which = "demo", hand = null, picked = null, cursor = null, goals = [], tray = "stalls", film = null, frozen = false, shotOf = null;
const canvas = $("#view");

// ---- Small helpers ----
let toastTimer; function toast(text, loud = true) { const t = $("#toast"); t.textContent = text; t.classList.add("on"); $("#status").textContent = text; clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("on"), 2600 + text.length * 42); if (loud && S.set.voice) readAloud(text); }
const voice = (t) => S.set.voice && readAloud(t);
const keep = () => { if (which === "story") S.story = market.save(); else if (typeof which === "number") S.free[which] = market.save(); if (!save.keep() && !keep.told) { keep.told = true; toast(SAY.noSave); } };
const show = (id, on) => ($(id).hidden = !on);
const card = $("#card"); function open(...kids) { $("#cardBody").replaceChildren(...kids.filter(Boolean)); if (!card.open) card.showModal(); card.scrollTop = 0; }
const shut = () => card.open && card.close();
const button = (text, act, cls = "big") => el("button", { className: cls, textContent: text, onclick: () => { sound.wake(); sound.tap(); act(); } });
const calm = () => S.set.calm;

// ---- Going from place to place ----
function front() {
  mode = "front"; which = "demo"; drop(); film = null; people.clear(); people.park(); people.noor.visible = false; Bridge.busy(false); world.path = null; world.stage.blur = calm() ? 0 : 1.15;
  const mine = S.story.length > 24 ? S.story : DEMO; market = new Market(mine); world.arrange(market.items); world.setHour(0.8); world.marks([]); biscuit(); world.want = { ...HOME(), ...(world.tallScreen ? { d: 19, a: -0.3, x: 0.6, z: 1.4, p: 0.98 } : { d: 15.5, a: -0.34, x: -2.4, z: 2, p: 1.08 }) }; world.view = { ...world.want };
  show("#front", true); show("#hud", false); show("#film", false); show("#snap", false); measure(); $("#toStory").textContent = S.evening || S.story.length ? SAY.go : SAY.begin; sound.bed("day", 0); sound.bed("night", 0.8); sound.bed("water", 0.5); sound.bed("people", 0);
}
const HOME = () => (world.tallScreen ? { x: 0, z: 0.4, a: 0.05, p: 0.72, d: 25, y: 0.4 } : { x: 0, z: 0.5, a: 0.14, p: 0.84, d: 22.5, y: 0.4 });
function enter(w) {
  which = w; shut(); show("#front", false); show("#film", false); world.stage.blur = 0; people.clear(); people.park(); drop(); market = new Market(w === "story" ? S.story : S.free[w]); world.arrange(market.items); world.want = HOME(); biscuit(); Bridge.busy(true);
  if (w === "story" && S.evening === 0 && !S.opened) return opening(); build();
}
function build() {
  mode = "build"; film = null; world.path = null; world.stage.blur = 0; show("#film", false); show("#snap", false); show("#hud", true); const story = which === "story"; show("#ask", story); show("#ready", true); show("#hours", !story);
  const e = Math.min(5, S.evening); world.hourTo = undefined; world.setHour(story ? START_HOUR[e] : S.set.hour); if (!story) hourButtons("#hours"); trays(); if (story) { const w = EVENINGS[e]; $("#ask .who").textContent = w.who; $("#ask .say").textContent = w.ask; fold(innerHeight < 620 && S.seen.includes(w.quest)); ask(); } $("#ready").textContent = SAY.ready; changed(false); beds();
  people.noor.visible = true; people.noorTo.set(-3, 2.5, 3); if (!world.view || world.fresh) world.view = { ...world.want }; world.fresh = false;
}
const beds = () => { const h = world.hour; sound.bed("day", h < 0.6 ? 1 : 0); sound.bed("night", h > 0.4 ? 1 : 0); sound.bed("water", market.count((p) => p.water) ? 0.7 : 0); sound.bed("people", 0); };
function ask() { // the neighbor who asks tonight stands by the gate
  const w = EVENINGS[Math.min(5, S.evening)]; people.clear(); const p = people.add(w.kind, -10.6, 3.6, Math.PI / 2); people.walk(p, [[-9.6, 3.7], [-8.7, 3.4]], (q) => { q.face = 0.7; }); if (!S.seen.includes(w.quest)) { S.seen.push(w.quest); keep(); setTimeout(() => mode === "build" && toast(w.start), 5200); voice(w.ask); }
}
function biscuit() { // Biscuit sleeps on the first free cushion, or by a door
  const seat = market.items.find((i) => i.id === "cushions" && hash(i.x, i.z) > 0.4) || market.items.find((i) => i.id === "rug"), c = people.cat; c.visible = true; if (seat) { c.position.set(seat.x + 0.5 - W / 2, seat.y + (seat.id === "rug" ? 0.03 : 0.17), seat.z + 0.5 - D / 2 + 0.03); people.catSeat = seat; } else { c.position.set(6.6, 0, -6.6); people.catSeat = null; } c.rotation.y = 0.6; world.shade();
}

// ---- The trays ----
const thumbs = new Map();
function trays() {
  const story = which === "story", openNow = story ? TRAYS_OPEN[Math.min(5, S.evening)] : TRAYS.map((t) => t[0]), before = story && S.evening ? new Set(TRAYS_OPEN.slice(0, S.evening).flat()) : null; if (!openNow.includes(tray) || (story && trays.for !== S.evening)) tray = openNow[0]; trays.for = S.evening;
  $("#tabs").replaceChildren(...openNow.map((id) => el("button", { role: "tab", textContent: TRAYS.find((t) => t[0] === id)[1], className: before && !before.has(id) ? "new" : "", "aria-selected": String(id === tray), onclick: () => { sound.wake(); sound.tap(); tray = id; trays(); } })));
  $("#pieces").replaceChildren(...PIECES.filter((p) => p.tray === tray).map((p) => { const c = thumbs.get(p.id) || el("canvas", { width: 184, height: 136 }); thumbs.set(p.id, c); return el("button", { role: "option", "aria-selected": String(hand?.id === p.id && !hand.carry), "data-id": p.id, onclick: () => { sound.wake(); if (hand?.id === p.id && !hand.carry) return drop(); sound.tap(); hold(p.id); } }, c, p.name); })); $("#pieces").scrollLeft = 0; measure();
}
function paint() { const next = PIECES.find((p) => p.tray === tray && thumbs.has(p.id) && !thumbs.get(p.id).done); if (!next) return; const c = thumbs.get(next.id); c.done = true; world.thumb(next.id, c); }
const measure = () => { const h = $("#hud").hidden ? 0 : $("#tray").offsetHeight; document.documentElement.style.setProperty("--trayH", h + "px"); world.lift(h / 2); };

// ---- Building ----
function hold(id, r = 0) { if (hand?.carry) cancelMove(); pick(null); hand = { id, r }; mark(); showGrid(); if (innerWidth < 560) fold(true); }
function drop() { if (hand?.carry) cancelMove(); hand = null; world?.ghost(null); if (world) { mark(); showGrid(); } }
function mark() { document.querySelectorAll("#pieces button").forEach((b) => b.setAttribute("aria-selected", String(!!hand && !hand.carry && b.dataset.id === hand.id))); }
function cancelMove() { hand = null; market.undo(); market.ahead = []; refresh(); }
function showGrid() { const list = []; if (mode === "build") { if (hand && PIECE[hand.id].layer !== "top") list.push({ x: 0, z: 0, w: W, d: D, kind: 2 }); if (which === "story" && S.evening === 1) darkLane(world.field).forEach(([x, z]) => list.push({ x, z, kind: 0 })); if (picked) { const c = picked.on ? [[Math.round(picked.x * 2) / 2, Math.round(picked.z * 2) / 2]] : market.cells(picked), x = Math.min(...c.map((k) => k[0])), z = Math.min(...c.map((k) => k[1])); list.push({ x, z, w: Math.max(...c.map((k) => k[0])) - x + 1, d: Math.max(...c.map((k) => k[1])) - z + 1, kind: 1 }); } if (cursor) list.push({ x: cursor[0], z: cursor[1], kind: 1 }); } world.marks(list); }
/** Where the piece in the hand would go, for a point on the ground given in squares. */
function aim(cx, cz) { const p = PIECE[hand.id]; if (p.layer === "top") { const s = market.slot(cx, cz); return s && { ...s, ok: true }; } return market.near(p, cx, cz, hand.r); }
function spot(u, v) { const g = world.pick(u, v, hand && PIECE[hand.id].layer === "top" ? 0.62 : 0); return g && [g[0] + W / 2, g[1] + D / 2]; }
function preview(cx, cz) { if (!hand) return; const a = aim(cx, cz); if (!a) return world.ghost(null); const t = { id: hand.id, r: hand.r, x: a.x, z: a.z, y: 0, ...a }; if (a.on) { const probe = { id: hand.id, r: hand.r, on: a.on, slot: a.slot }; market.items.push(probe); market.settle(); market.items.pop(); Object.assign(t, probe); } world.ghost(hand.id, t, a.ok); }
function place(cx, cz, quiet) {
  const a = aim(cx, cz), p = PIECE[hand.id]; if (!a) { sound.no(); toast(SAY.needsTable); return false; } if (!a.ok) { if (!quiet) { sound.no(); toast(SAY.full); } return false; } if (quiet && (a.x !== Math.floor(cx) || a.z !== Math.floor(cz))) return false;
  if (hand.carry) { const [i, ...rest] = hand.carry; delete a.ok; if (a.on) Object.assign(i, a); else Object.assign(i, { x: a.x, z: a.z }); i.r = hand.r; i.born = world.time; market.items.push(i, ...rest); market.settle(); hand = null; world.ghost(null); }
  else { if (market.items.length >= 260) { toast(SAY.most); return false; } market.mark(); market.put(hand.id, a, hand.r, world.time); }
  sound.put(p.tray); changed(true); mark(); showGrid(); return true;
}
function pick(i) { picked = i; show("#bar", !!i); if (i) { $("#bar b").textContent = PIECE[i.id].name; sound.tap(); $("#status").textContent = PIECE[i.id].name; } showGrid(); }
function act(what) {
  const i = picked; if (!i) return; if (what === "close") return pick(null); market.mark();
  if (what === "turn") { if (market.turn(i, world.time)) sound.put(PIECE[i.id].tray); else { market.back.pop(); sound.no(); toast(SAY.full); } changed(true); showGrid(); }
  if (what === "away") { market.take(i); pick(null); sound.away(); changed(true); toast(SAY.taken, false); }
  if (what === "move") { const carry = market.take(i); pick(null); hand = { id: i.id, r: i.r, carry }; refresh(); showGrid(); toast(SAY.moved, false); }
}
function refresh() { world.arrange(market.items); if (people.catSeat && !market.items.includes(people.catSeat)) biscuit(); }
/** After every change: draw, count, save. */
function changed(mine) {
  refresh(); $("#bUndo").disabled = !market.back.length; $("#bRedo").disabled = !market.ahead.length; keep(); sound.bed("water", market.count((p) => p.water) ? 0.7 : 0); if (which !== "story") { $("#ready").className = "big gold"; show("#ready", market.items.length > 5); return showGrid(); }
  const was = goals, e = Math.min(5, S.evening); goals = CHECK[e](market, world.field); const all = goals.every((g) => g.done);
  $("#goals").replaceChildren(...goals.map((g) => el("li", { className: g.done ? "on" : "" }, el("i"), g.text, g.need > 1 && g.need < 30 ? el("b", { textContent: g.done ? "" : `${g.have} of ${g.need}` }) : g.need > 1 && !g.done ? el("b", { textContent: Math.round((g.have / g.need) * 100) + "%" }) : null))); $(".stars").replaceChildren(...goals.map((g) => el("i", { className: g.done ? "on" : "" })));
  $("#askFold").setAttribute("aria-label", `${EVENINGS[e].who}. ${goals.filter((g) => g.done).length} of ${goals.length} done`); $("#ready").className = all ? "big gold" : "big not"; if (mine) { const fresh = goals.filter((g) => g.done && was.find((w) => w.id === g.id && !w.done)); if (all && fresh.length) { sound.glad(); toast(HINTS.all); } else if (fresh.length) { sound.bell(0.12, goals.filter((g) => g.done).length); $("#status").textContent = fresh[0].text; } } showGrid();
}
const fold = (on) => { $("#ask").classList.toggle("folded", on); $("#askFold").setAttribute("aria-expanded", String(!on)); };
function hint() { sound.bell(0.07, 2); if (which !== "story") return toast(FREE_HINTS[(hint.n = (hint.n ?? -1) + 1) % FREE_HINTS.length]); const g = goals.find((k) => !k.done); if (!g) return toast(HINTS.all); toast(HINTS[g.id]); if (g.at) { const x = g.at[0] + 0.5 - W / 2, z = g.at[1] + 0.5 - D / 2; people.noorTo.set(x, 1.5, z); if (world.tallScreen) world.want.x = x; } }

// ---- Films: the opening, and iftar ----
let captionTimer; const caption = (t, read = true) => { const c = $("#caption"); c.classList.remove("on"); clearTimeout(captionTimer); captionTimer = setTimeout(() => { c.textContent = t; if (t) { c.classList.add("on"); if (read) voice(t); } }, c.textContent ? 480 : 30); };
function play(f) { $("#toast").classList.remove("on"); film = { t: 0, ...f }; mode = f.name; drop(); pick(null); world.marks([]); show("#hud", false); show("#front", false); show("#film", true); measure(); $("#skip").textContent = SAY.skip; $("#caption").textContent = ""; }
const aimCam = (px, py, pz, x, y, z) => { const c = world.stage.cam; c.position.set(px, py, pz); c.lookAt(x, y, z); world.center = { x, z }; world.stage.focus = Math.hypot(px - x, py - y, pz - z); };
function opening() {
  people.noor.visible = false; world.setHour(0.06); world.stage.blur = calm() ? 0 : 1; sound.bed("day", 1); const LONG = 11.5, end = () => { S.opened = true; keep(); people.park(); const h = world.want; world.view = { ...h }; film = null; caption(""); build(); }; let hoof = 0, step = 0, said = 0; const start = -37;
  play({ name: "opening", end, tick(t) {
    const k = clamp(t / LONG), x = start + (t * (Math.abs(start) - 6)) / LONG, z = x < -10 ? roadZ(x) : 3.5, x2 = x + 0.8, face = -Math.atan2((x2 < -10 ? roadZ(x2) : 3.5) - z, 0.8); step = t * 4.2; people.drive(x, 0.01, z, face, step); if (step > hoof) { hoof = step + 0.78; sound.hoof(); }
    // beside the cart, over the gate, and down to where the player builds
    const h = HOME(), r = Math.sin(h.p) * h.d, last = [h.x + Math.sin(h.a) * r, h.y + Math.cos(h.p) * h.d, h.z + Math.cos(h.a) * r, h.x, h.y, h.z], a = [x + 3.4, 1.5, z + 5.2, x - 0.6, 1.0, z], b = [x - 5.5, 3.7, z + 4.2, x + 3, 1.3, z - 0.3], m = calm() ? (k < 0.5 ? a : last) : a.map((v, i) => mix(mix(v, b[i], smooth(0.1, 0.52, k)), last[i], smooth(0.6, 1, k))); aimCam(...m); if (!calm()) world.stage.blur = mix(1, 0, smooth(0.6, 0.95, k)); const due = [0.7, 4.2, 8][said]; if (t > due) caption(OPENING[said++]); if (t > LONG + 0.2) end();
  } });
}
function iftar() {
  const story = which === "story", e = Math.min(5, S.evening), w = EVENINGS[e]; if (story && !goals.every((g) => g.done)) { fold(false); sound.no(); return toast(SAY.readyNo); } const from = world.hour, night = 1; if (story && !S.done.includes(w.quest)) { S.done.push(w.quest); keep(); }
  // look at what was made tonight: the stalls, the lane, the table, the shady seats, the fountain or the long table
  const lane = story && e === 1, food = market.items.filter((i) => i.on), shade = market.shaded(), has = (list) => list.length && list, made = story && [market.stalls().filter((k) => market.on(k).length), [], market.items.filter((i) => i.id === "table"), market.seats().filter((k) => !k.rug && shade.has(k.x + "," + k.z)).map((k) => k.item), market.items.filter((i) => i.id === "fountain"), market.longTable()][e], heart = has(made || []) || has(food) || market.items;
  const middle = (axis, k, size) => heart.reduce((sum, i) => { const c = i.on ? [[i.x, i.z]] : market.cells(i); return sum + c.reduce((q, v) => q + v[k] + 0.5, 0) / c.length; }, 0) / Math.max(1, heart.length) - size / 2, cx = lane ? 0 : clamp(middle("x", 0, W), -6, 6), cz = lane ? 3.3 : clamp(middle("z", 1, D), -3.6, 4.6), near = lane ? 9.5 : story && e === 5 ? 12 : story && e === 3 ? 8.6 : 10.5;
  // who comes, and where they sit
  people.clear(); const seats = market.seats().filter((s) => s.item !== people.catSeat || s.rug).sort((a, b) => Math.hypot(a.x - W / 2 - cx, a.z - D / 2 - cz) - Math.hypot(b.x - W / 2 - cx, b.z - D / 2 - cz)), walls = market.walls(), taken = new Set(), stand = []; for (const i of [...market.stalls(), ...market.items.filter((k) => ["table", "cart", "fountain"].includes(k.id))]) for (const [x, z] of market.cells(i)) for (const [a, b] of [[0, 1], [1, 0], [-1, 0], [0, -1]]) { const c = [x + a, z + b]; if (c[0] >= 0 && c[1] >= 0 && c[0] < W && c[1] < D && !walls.has(c + "") && !taken.has(c + "") && !market.items.some((k) => PIECE[k.id].seats && k.x === c[0] && k.z === c[1])) { taken.add(c + ""); stand.push({ x: c[0], z: c[1], y: 0, face: Math.atan2(-a, -b), up: true }); } }
  const walkers = lane ? [2, 4, 5, 8, 10, 11, 13].map((x, i) => ({ x, z: 8 + (i % 2), y: 0, up: true, face: [0.4, 2.6, 0.9, -0.6, 2.2, -0.9, 0.2][i] })).filter((c) => !walls.has(c.x + "," + c.z)) : []; const n = story ? GUESTS[e] : clamp(4 + seats.length, 5, 14), spots = [...walkers, ...seats, ...stand.sort((a, b) => hash(a.x, a.z) - hash(b.x, b.z)).filter((_, i) => i % 2 === 0)].slice(0, n), table = (x, z) => { let best = null, far = 9; for (const i of market.items) if (PIECE[i.id].slots.length || i.id === "fountain") for (const [a, b] of market.cells(i)) { const d = Math.hypot(a - x, b - z); if (d < far) { far = d; best = [a - x, b - z]; } } return best && far < 4 ? Math.atan2(...best) : 0; };
  spots.forEach((s, i) => { const p = people.add(story && i === 0 ? w.kind : i % NEIGHBORS.length, -11.5 - i * 0.1, 3.5 + (hash(i) - 0.5) * 0.8, Math.PI / 2); p.wait = 0.4 + i * 0.75; p.speed *= 1.35; const path = market.path([-3, 8 + (i % 2)], [s.x, s.z]); const at = [s.x + 0.5 - W / 2, s.z + 0.5 - D / 2], sit = (q) => { q.x = at[0]; q.z = at[1]; q.sit = s.up ? 0 : 1; q.y = s.up ? 0 : s.y - 0.02; q.face = s.face ?? table(s.x, s.z); }; p.goal = sit; people.walk(p, path ? path.map(([x, z], k) => (k === path.length - 1 ? at : [x + 0.5 - W / 2 + (hash(i, k) - 0.5) * 0.3, z + 0.5 - D / 2 + (hash(k, i) - 0.5) * 0.3])) : [at], sit); });
  // lanterns come on one after another, from the gate inward
  const lamps = market.items.filter((i) => PIECE[i.id].lamps.length).sort((a, b) => a.x - b.x), wait = from < 0.5; if (wait) { lamps.forEach((i) => (i.lit = 0)); refresh(); } let on = wait ? 0 : lamps.length; const relight = () => { world.arrange(market.items); };
  const LONG = 23, lines = [[1.2, SUNSET[0]], [7.5, SUNSET[1]], ...(story ? [[12, w.show[0]], [17.5, w.show[1]]] : [])], h0 = { ...world.view }; let line = 0; beds(); sound.bed("people", 0.15);
  const end = () => { film = null; caption(""); lamps.forEach((i) => delete i.lit); people.list.forEach((p) => { p.wait = 0; p.path = null; p.goal?.(p); }); people.show(); world.setHour(night); relight(); world.path = null; world.view = { x: cx, z: cz + 0.2, a: 0.24, p: 1.02, d: world.tallScreen ? 16 : 13.5, y: 0.5 }; world.want = { ...world.view }; show("#film", false); if (story) finished(e); else after(); };
  people.noor.visible = true; people.noorTo.set(cx - 1.6, 2.1, cz + 0.6);
  play({ name: "iftar", end, tick(t) {
    world.setHour(mix(from, night, smooth(0.5, 13, t))); const k = smooth(0, 9, t), a = calm() ? 0.24 : mix(h0.a, -0.36 + t * 0.026, k), p = mix(h0.p, 1.1, k), d = mix(h0.d, world.tallScreen ? near * 1.3 : near, k), x = mix(h0.x, cx, k) + (lane && !calm() ? mix(-4.6, 4.6, smooth(5, 23, t)) * k : 0), z = mix(h0.z, cz, k), y = 0.55; world.view = { x, z, a, p, d, y }; const r = Math.sin(p) * d; aimCam(x + Math.sin(a) * r, y + Math.cos(p) * d, z + Math.cos(a) * r, x, y, z); world.stage.blur = calm() ? 0 : smooth(2, 9, t) * 1.2;
    const due = Math.floor(smooth(4, 13, t) * lamps.length + 0.001); if (on < due) { while (on < due) lamps[on++].lit = 1; relight(); sound.bell(0.045, on); } if (line < lines.length && t > lines[line][0]) caption(lines[line++][1]); sound.bed("people", 0.15 + 0.6 * smooth(6, 14, t)); if (t > 9 && !this.dusk) { this.dusk = true; sound.bed("day", 0); sound.bed("night", 1); } if (t > (story ? LONG : 15)) end();
  } });
}
function finished(e) {
  const w = EVENINGS[e], last = e === 5; Bridge.completeQuest(w.quest); if (S.evening === e) { S.evening = Math.min(6, e + 1); keep(); } sound.glad(); mode = "after"; Bridge.busy(false);
  const links = el("p", { className: "from" }, SAY.source + ": ", ...w.from.flatMap(([name, href], i) => [i ? ", " : "", el("a", { href, target: "_blank", rel: "noopener", textContent: name })]));
  open(el("h2", { textContent: w.name }), el("div", { className: "keep" }, el("h3", { textContent: SAY.keep }), el("p", { textContent: w.keep }), links), el("div", {}, el("h3", { textContent: SAY.today }), el("p", { textContent: w.today })), last ? el("p", { innerHTML: "" }, el("strong", { textContent: SAY.done + ". " }), SAY.doneText) : null, el("div", { className: "doors" }, last ? button(SAY.free, () => freeMenu(), "big gold") : button(SAY.next, () => enter("story"), "big gold"), button(SAY.stay, after)), last ? button(SAY.home, () => { shut(); front(); }, "plain") : null); voice(w.keep);
}
/** After iftar: look around the finished market for as long as you like. */
function after() { shut(); hushVoice(); mode = "after"; Bridge.busy(true); photo(); }

// ---- Pictures ----
function photo() {
  drop(); pick(null); if (mode !== "after") { photo.back = mode; mode = "photo"; } else photo.back = "after"; show("#hud", false); show("#film", false); show("#snap", true); measure(); world.stage.blur = $("#snapBlur").getAttribute("aria-pressed") === "true" ? 1.1 : 0; world.marks([]); $("#snap p").textContent = SAY.photoTip; $("#snapClose").textContent = photo.back === "after" ? (which === "story" && S.evening < 6 ? SAY.next : SAY.again) : SAY.close; hourButtons("#snapHours"); $("#shutter").focus();
}
function closePhoto() { show("#snap", false); world.stage.blur = 0; if (photo.back === "after") { if (which === "story" && S.evening >= 6) return front(); return enter(which); } mode = "build"; build(); }
const HOURS = [0, 0.5, 1]; function hourButtons(where) { $(where).replaceChildren(...SAY.hours.map((t, i) => el("button", { textContent: t, "aria-pressed": String(Math.abs(world.hour - HOURS[i]) < 0.26), onclick: () => { sound.tap(); world.hourTo = HOURS[i]; if (where === "#hours") { S.set.hour = HOURS[i]; keep(); } for (const [k, b] of [...$(where).children].entries()) b.setAttribute("aria-pressed", String(k === i)); } }))); }
function shoot() {
  sound.bell(0.1, 3); const blur = $("#snapBlur").getAttribute("aria-pressed") === "true", s = world.stage, w = s.w, h = s.h, k = Math.min(2.5, 1920 / Math.max(w, h)); const ratio = s.ratio; if (s.q.post) s.size(w, h, k); world.frame(0); const c = el("canvas", { width: s.r.domElement.width, height: s.r.domElement.height }), g = c.getContext("2d"); g.drawImage(s.r.domElement, 0, 0);
  if (blur && !s.q.post) { // phones: the same tiny-world blur, made in 2D, for the top and the bottom of the picture
    const cut = 5, a = el("canvas", { width: c.width >> cut, height: c.height >> cut }), b = el("canvas", { width: c.width, height: c.height }), m = b.getContext("2d"), q = el("canvas", { width: c.width >> 2, height: c.height >> 2 }); q.getContext("2d").drawImage(c, 0, 0, q.width, q.height); a.getContext("2d").imageSmoothingQuality = "high"; a.getContext("2d").drawImage(q, 0, 0, a.width, a.height); const z = q.getContext("2d"); z.imageSmoothingQuality = "high"; z.drawImage(a, 0, 0, q.width, q.height); m.imageSmoothingQuality = "high"; m.drawImage(q, 0, 0, b.width, b.height); m.globalCompositeOperation = "destination-in"; const f = m.createLinearGradient(0, 0, 0, b.height); f.addColorStop(0, "#000f"); f.addColorStop(0.3, "#0000"); f.addColorStop(0.68, "#0000"); f.addColorStop(1, "#000f"); m.fillStyle = f; m.fillRect(0, 0, b.width, b.height); g.drawImage(b, 0, 0);
  }
  if (s.q.post) s.size(w, h, ratio); c.toBlob((blob) => { if (!blob) return; const url = URL.createObjectURL(blob); shotOf && URL.revokeObjectURL(shotOf); shotOf = url; open(el("img", { src: url, alt: "Your market" }), el("div", { className: "doors" }, button(SAY.save, () => { const a = el("a", { href: url, download: "My Ramadan Bazaar.jpg" }); document.body.append(a); a.click(); a.remove(); }, "big gold"), button(SAY.another, shut))); }, "image/jpeg", 0.92);
}

// ---- Menus ----
function storyMenu() {
  if (!S.done.length) return enter("story");
  const at = Math.min(6, S.evening); open(el("h2", { textContent: SAY.evenings }), at > 5 ? el("p", { textContent: SAY.doneText }) : null, el("div", { className: "steps" }, ...EVENINGS.map((w, i) => { const done = S.done.includes(w.quest); const b = el("button", { className: done ? "on" : "", disabled: i > at, onclick: () => { sound.wake(); if (i < at) S.evening = i; enter("story"); } }, el("i"), w.name, el("small", { textContent: w.who })); return b; })), el("div", { className: "doors" }, at < 6 ? button(SAY.go, () => enter("story"), "big gold") : null, button(SAY.close, shut)));
}
function freeMenu() { open(el("h2", { textContent: SAY.free }), el("div", { className: "steps" }, ...S.free.map((m, i) => el("button", { className: m.length ? "on" : "", onclick: () => { sound.wake(); enter(i); } }, el("i"), SAY.markets[i], el("small", { textContent: m.length ? SAY.pieces(m.length) : SAY.empty })))), el("div", { className: "doors" }, button(SAY.close, shut))); }
function settings() {
  const pair = (label, key, then) => { const b = el("div", { className: "choice", role: "group", "aria-label": label }, ...[["On", true], ["Off", false]].map(([t, v]) => el("button", { textContent: t, "aria-pressed": String(S.set[key] === v), onclick: () => { S.set[key] = v; keep(); then?.(v); sound.tap(); settings(); } }))); return el("div", { className: "line" }, el("span", { textContent: label }), b); };
  const looks = el("div", { className: "choice", role: "group", "aria-label": SAY.looks }, ...Object.entries(SAY.look).map(([k, t]) => el("button", { textContent: t, "aria-pressed": String(S.set.look === k), onclick: () => { if (S.set.look === k) return; S.set.look = k; keep(); settings.again = true; settings(); } })));
  open(el("h2", { textContent: SAY.settings }), pair(SAY.sound, "sound", (v) => sound.set(v)), pair(SAY.voice, "voice", (v) => !v && hushVoice()), pair(SAY.calm, "calm"), el("div", { className: "line" }, el("span", { textContent: SAY.looks }), looks), settings.again ? el("p", { textContent: SAY.reload }) : null, el("ul", {}, ...SAY.help.map((t) => el("li", { textContent: t }))), typeof which === "number" && mode === "build" ? button(SAY.clear, () => open(el("p", { textContent: SAY.clearSure }), el("div", { className: "doors" }, button(SAY.no, shut, "big gold"), button(SAY.yes, () => { market.mark(); market.items = []; pick(null); changed(true); shut(); }))), "plain") : null, el("div", { className: "doors" }, button(settings.again ? SAY.go : SAY.close, () => { if (settings.again) return location.reload(); shut(); if (mode === "front") front(); }, "big gold")));
}

// ---- Fingers, mouse and keys ----
const fingers = new Map(); let drag = null;
const at = (e) => { const r = canvas.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
const free = () => ["build", "photo", "after"].includes(mode) && !film;
canvas.addEventListener("pointerdown", (e) => { sound.wake(); if (film) return; canvas.setPointerCapture(e.pointerId); fingers.set(e.pointerId, [e.clientX, e.clientY]); cursor = null; const one = fingers.size === 1; drag = one ? { x: e.clientX, y: e.clientY, far: 0, t: performance.now(), pan: e.button === 2 || e.shiftKey || (e.pointerType !== "mouse" && world.tallScreen && mode === "build"), // on a phone one finger moves along the square, and two fingers turn it
     paint: mode === "build" && hand && !hand.carry && PIECE[hand.id].layer === "ground" && e.button === 0, done: new Set() } : { ...drag, far: 99, pinch: spread(), paint: false }; });
const spread = () => { const [a, b] = [...fingers.values()]; return b ? { d: Math.hypot(a[0] - b[0], a[1] - b[1]), x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2, t: Math.atan2(b[1] - a[1], b[0] - a[0]), w: { ...world.want } } : null; };
const pan = (dx, dy) => { const v = world.want, k = (2 * v.d * Math.tan((world.stage.cam.fov * Math.PI) / 360)) / innerHeight, c = Math.cos(v.a), s = Math.sin(v.a), y = dy * Math.min(2, 1 / Math.cos(v.p)); v.x = clamp(v.x - (dx * c + y * s) * k, -7.5, 7.5); v.z = clamp(v.z - (-dx * s + y * c) * k, -5, 6); };
const turnTo = (da, dp) => { const v = world.want; v.a = clamp(v.a - da, -0.95, 0.82); v.p = clamp(v.p - dp, 0.32, 1.22); };
canvas.addEventListener("pointermove", (e) => {
  const was = fingers.get(e.pointerId); if (!was) { if (mode === "build" && hand && e.pointerType === "mouse") { const s = spot(...at(e)); if (s) preview(...s); } return; } const dx = e.clientX - was[0], dy = e.clientY - was[1]; fingers.set(e.pointerId, [e.clientX, e.clientY]); if (!drag || !free()) return; const v = world.want;
  if (fingers.size > 1 && drag.pinch) { const p = spread(); if (p) { v.d = clamp((drag.pinch.w.d * drag.pinch.d) / Math.max(20, p.d), 6, 28); pan(p.x - drag.pinch.x, p.y - drag.pinch.y); const twist = Math.atan2(Math.sin(p.t - drag.pinch.t), Math.cos(p.t - drag.pinch.t)); turnTo(-twist, 0); Object.assign(drag.pinch, { x: p.x, y: p.y, t: p.t }); } return; }
  drag.far += Math.abs(dx) + Math.abs(dy); if (drag.far < 9) return; if (drag.paint) { const s = spot(...at(e)); if (s && s[0] > 0 && s[1] > 0 && s[0] < W && s[1] < D) { const k = Math.floor(s[0]) + "," + Math.floor(s[1]); if (!drag.done.has(k)) { drag.done.add(k); if (market.fits(PIECE[hand.id], Math.floor(s[0]), Math.floor(s[1]), 0)) place(...s, true); } } return; }
  if (drag.pan) pan(dx, dy); else turnTo(dx * 0.0052, dy * 0.0042);
});
const up = (e) => { const had = fingers.delete(e.pointerId); if (!had || !drag) return; if (fingers.size) { drag.pinch = null; return; } const d = drag; drag = null; if (d.far > 9 || e.type === "pointercancel" || mode !== "build" || e.button === 2) { if (e.button === 2 && d.far <= 9) drop(); return; } tapAt(...at(e)); };
canvas.addEventListener("pointerup", up); canvas.addEventListener("pointercancel", up); canvas.addEventListener("contextmenu", (e) => e.preventDefault());
canvas.addEventListener("wheel", (e) => { e.preventDefault(); if (free()) world.want.d = clamp(world.want.d * Math.exp(clamp(e.deltaY, -90, 90) * 0.0016), 6, 28); }, { passive: false });
/** What a finger meant: the thing it touched, or the thing standing on that square. */
function found(u, v) { const hit = world.touch(u, v); if (hit) return hit; const g = world.pick(u, v, 0); if (!g) return null; const x = Math.floor(g[0] + W / 2), z = Math.floor(g[1] + D / 2); return market.items.find((i) => !i.on && PIECE[i.id].layer === "stand" && market.cells(i).some((c) => c[0] === x && c[1] === z)) || null; }
function tapAt(u, v) {
  if (hand) { const s = spot(u, v); if (!s) return; const inside = s[0] > -0.6 && s[1] > -0.6 && s[0] < W + 0.6 && s[1] < D + 0.6; const a = inside && aim(...s); if (a?.ok) return place(...s); const hit = !hand.carry && world.touch(u, v); if (hit && PIECE[hand.id].layer !== "top") { drop(); return pick(hit); } if (inside) place(...s); return; }
  if (picked) { const hit = found(u, v); return pick(hit === picked ? null : hit); } const hit = found(u, v); if (hit) return pick(hit); const g = world.pick(u, v, 0), n = people.noor.position; if (g && people.noor.visible) { const q = world.screen(n.x, n.y, n.z); if (Math.hypot(q[0] - u, q[1] - v) < 0.06) hint(); }
}
addEventListener("keydown", (e) => {
  if (card.open) return; if (film && (e.key === "Escape" || e.key === "Enter" || e.key === " ")) { e.preventDefault(); return film.end(); } if (!free()) return; const v = world.want, k = e.key.toLowerCase(), typing = document.activeElement !== canvas && document.activeElement !== document.body;
  if (k === "q") v.a = clamp(v.a - 0.16, -0.95, 0.82); else if (k === "e") v.a = clamp(v.a + 0.16, -0.95, 0.82); else if (k === "+" || k === "=") v.d = clamp(v.d * 0.88, 6, 28); else if (k === "-") v.d = clamp(v.d * 1.14, 6, 28); else if (mode !== "build") { if (k === "escape") closePhoto(); return; }
  else if ((e.ctrlKey || e.metaKey) && k === "z") { e.shiftKey ? redo() : undo(); } else if ((e.ctrlKey || e.metaKey) && k === "y") redo(); else if (k === "escape") { picked ? pick(null) : drop(); cursor = null; showGrid(); } else if (k === "r") { if (hand) { hand.r = (hand.r + 1) & 3; cursor && preview(cursor[0] + 0.5, cursor[1] + 0.5); } else act("turn"); } else if (k === "m" && picked) act("move"); else if ((k === "delete" || k === "backspace") && picked) act("away");
  else if (k.startsWith("arrow") && !typing) { cursor ||= [8, 6]; const d = { arrowleft: [-1, 0], arrowright: [1, 0], arrowup: [0, -1], arrowdown: [0, 1] }[k]; cursor = [clamp(cursor[0] + d[0], 0, W - 1), clamp(cursor[1] + d[1], 0, D - 1)]; if (hand) preview(cursor[0] + 0.5, cursor[1] + 0.5); showGrid(); }
  else if ((k === "enter" || k === " ") && !typing && cursor) { if (hand) place(cursor[0] + 0.5, cursor[1] + 0.5); else { const [x, z] = cursor, here = market.items.filter((i) => (i.on ? Math.abs(i.x - x) < 0.6 && Math.abs(i.z - z) < 0.6 : market.cells(i).some((c) => c[0] === x && c[1] === z))); const order = { over: 0, ground: 1, rug: 2, stand: 3, top: 4 }; here.sort((a, b) => order[PIECE[b.id].layer] - order[PIECE[a.id].layer]); pick(here[(here.indexOf(picked) + 1) % Math.max(1, here.length)] || null); } } else return; e.preventDefault();
});
function undo() { if (hand?.carry) return drop(); pick(null); if (market.undo()) { sound.away(); changed(false); } } function redo() { pick(null); if (market.redo()) { sound.tap(); changed(false); } }

// ---- Buttons ----
$("#intro").textContent = SAY.intro; $("#toFree").textContent = SAY.free; $("#toSettings").textContent = SAY.settings; $("#toStory").onclick = () => { sound.wake(); sound.tap(); storyMenu(); }; $("#toFree").onclick = () => { sound.wake(); sound.tap(); freeMenu(); }; $("#toSettings").onclick = () => { sound.wake(); settings(); };
$("#bHome").onclick = () => { sound.tap(); front(); }; $("#bUndo").onclick = undo; $("#bRedo").onclick = redo; $("#bHint").onclick = hint; $("#bPhoto").onclick = () => { sound.tap(); photo(); }; $("#bGear").onclick = () => { sound.tap(); settings(); }; $("#askFold").onclick = () => { sound.tap(); fold(!$("#ask").classList.contains("folded")); }; $("#ready").onclick = () => { sound.wake(); iftar(); };
for (const b of document.querySelectorAll("#bar button")) { b.textContent = SAY[b.dataset.do]; b.onclick = () => act(b.dataset.do); } $("#skip").onclick = () => film?.end(); $("#film").addEventListener("pointerdown", (e) => { sound.wake(); if (e.target.id !== "skip" && film?.name === "opening") film.end(); });
$("#snapClose").onclick = () => { sound.tap(); closePhoto(); }; $("#shutter").onclick = shoot; $("#snapBlur").textContent = SAY.blur; $("#snapBlur").onclick = (e) => { const on = e.currentTarget.getAttribute("aria-pressed") !== "true"; e.currentTarget.setAttribute("aria-pressed", String(on)); world.stage.blur = on ? 1.1 : 0; };
card.addEventListener("close", hushVoice); card.addEventListener("cancel", (e) => { if (mode === "after" && $("#snap").hidden) { e.preventDefault(); after(); } });

// ---- The clock ----
let last = 0, slow = 0, count = 0, step = 0;
function tick(now) {
  requestAnimationFrame(tick); if (frozen || document.hidden) { last = now; return; } const real = (now - last) / 1000; last = now; const dt = Math.min(0.1, real); if (robot) return; advance(dt); sound.beat(dt);
  // If the device cannot keep up, draw a little less, one step at a time.
  if (real < 0.5 && !card.open) { slow += real; if (++count === 70) { const each = slow / 70, want = world.q.name === "low" ? 1 / 27 : 1 / 34; if (each > want && step < 4) { step++; const s = world.stage; world.ratio = s.ratio * 0.84; world.resize(innerWidth, innerHeight); if (step === 2) world.q = s.q = { ...s.q, steam: 1 }; if (step === 4 && S.set.look === "auto" && s.q.name !== "low") { S.set.guess = s.q.name === "high" ? "medium" : "low"; keep(); } } slow = count = 0; } }
}
function advance(dt) { if (film) { film.t += dt; const f = film; f.tick(f.t); world.path = () => {}; } else world.path = null; if (world.hourTo !== undefined) { const d = world.hourTo - world.hour; if (Math.abs(d) < 0.004) { world.setHour(world.hourTo); world.hourTo = undefined; } else world.setHour(world.hour + Math.sign(d) * Math.min(Math.abs(d), dt * 0.4)); } if (mode === "front" && !calm()) { world.want.a = -0.34 + Math.sin(world.time * 0.07) * 0.2; } people.update(dt); if (mode === "build") paint(); world.frame(dt); }
const resize = () => { if (!world) return; const was = world.tallScreen; world.resize(innerWidth, innerHeight); measure(); if (was !== world.tallScreen && mode === "build") world.want = HOME(); };
addEventListener("resize", resize);
Bridge.onMessage((type, on) => { if (type === "pause") { frozen = on; sound.hold(on); if (on) { hushVoice(); keep(); } } });
document.addEventListener("visibilitychange", () => sound.hold(document.hidden || frozen));

const robot = params.has("robot");
function start() {
  const quality = params.get("q") || (S.set.look !== "auto" ? S.set.look : S.set.guess || guessQuality());
  try { world = new World(canvas, quality); } catch (e) { console.error(e); $("#front").hidden = false; $("#intro").textContent = SAY.no3d; $(".doors").hidden = $("#toSettings").hidden = true; return; }
  if (params.get("r")) world.ratio = +params.get("r"); people = new People(world); world.resize(innerWidth, innerHeight); for (const q of S.done) Bridge.completeQuest(q); front(); if (robot) window.BAZAAR = { get world() { return world; }, get market() { return market; }, get mode() { return mode; }, get goals() { return goals; }, get hand() { return hand; }, get film() { return film; }, people, S, pieceTray: (id) => PIECE[id].tray, step(seconds, each = 0.1, draw = 1) { const real = world.stage.draw; if (!draw) world.stage.draw = () => {}; for (let t = 0; t < seconds - 1e-6; t += each) advance(each); world.stage.draw = real; }, HOME, sound };
  requestAnimationFrame((t) => { last = t; tick(t); if (robot) advance(0.016); });
}
document.readyState === "loading" ? addEventListener("DOMContentLoaded", start) : start();
