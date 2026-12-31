// The food stall: what a rush looks and sounds like. The rules are in rush.js, and every tap goes there.
import * as THREE from "three";
import { Rush, FOOD, menu } from "./rush.js";
import { PLATE, PAN, PANS, STATION, goatShape } from "./dishes.js";
import { PIECE, COLORS as C, lantern, awning, crate, planks } from "./pieces.js";
import { Market } from "./market.js";
import { grown, clearWay, comfort } from "./bazaar.js";
import { ELDERS, CROWD } from "./people.js";
import { RUSH, LINES, THANKS, TEACH } from "./words.js";
import { instanced } from "../../game-kit/surfaces.js";
import { Shape, clamp, mix, smooth, hash } from "../../game-kit/shapes.js";
import { W, D } from "./world.js";

const V = (x, y, z) => new THREE.Vector3(x, y, z), TOP = 0.92;
// Raw colors, as "how much lighter or pinker than when it is cooked". Food in a pan moves from this to golden by itself.
const RAW = { paratha: [1.5, 2.6, 6], egg: [0.86, 0.93, 0.95], pakora: [1.7, 2.3, 4], samosa: [1.45, 2.6, 6], jalebi: [1.15, 2, 6], kebab: [4.2, 2.4, 2.6] };

export function makeStall(g) {
  const { $, el, sound, toast, S } = g, world = () => g.world, people = () => g.people; let rush = null, phase = "", clock = 0, group = null, wide = true, spots = [], pans = {}, foodIn = {}, plates = {}, flyers = [], folk = new Map(), seats = [], bubbles = new Map(), idle = 0, shoutT = 0, taught = {}, market = null, icons = new Map(), goat = null, chew = 0, camera = null, ended = null, tipFor = "", skyAt = 1;
  const shapes = new Map(), geometry = (key, make) => { if (!shapes.has(key)) { const s = new Shape(); make(s); shapes.set(key, s.geometry()); } return shapes.get(key); };
  const mesh = (geo, x, y, z, k = 1) => { const m = new THREE.Mesh(geo, world().mat); m.position.set(x, y, z); m.scale.setScalar(k); m.castShadow = m.receiveShadow = true; group.add(m); return m; };
  const plate = (f) => geometry("plate " + f, PLATE[f]);

  // ---- Small pictures of the food, for the orders ----
  function icon(f) { if (!icons.has(f)) icons.set(f, el("canvas", { width: 128, height: 112 })); const c = icons.get(f); if (!c.done) { c.done = true; world().thumb("plate", c, { geometry: plate(f), layer: "plate", back: "#f7ebcf" }); } const k = el("canvas", { width: 128, height: 112 }); k.getContext("2d").drawImage(c, 0, 0); return k; }

  const big = (f) => (FOOD[f].how === "pot" && !FOOD[f].flat) || f === "sheer";
  // ---- Setting up the counter ----
  function layout() {
    wide = innerWidth / innerHeight > 1.12; const back = [], front = []; for (const p in rush.pans) rush.pans[p].length && (p === "karahi" ? rush.pans[p].forEach((_, i) => back.push({ pan: p, i, w: PANS[p].w })) : back.push({ pan: p, i: -1, w: PANS[p].w })); const crowded = !wide && back.length > 1; for (const f of rush.foods.slice().sort((a, b) => crowded * (big(b) - big(a)))) ((big(f) && !crowded) || f === "sheer" ? back : front).push({ food: f, w: big(f) ? 0.95 : 0.9 });
    const CW = wide ? 6.2 : 3.75, two = !wide && front.length > 3, rows = wide ? [7.98, 8.95] : two ? [8.0, 9.08, 10.1] : [8.05, 9.5], sum = back.reduce((s, b) => s + b.w, 0), k = Math.min(wide ? 1.2 : two ? 1.2 : 1.45, (CW - 0.35) / (sum + 0.12 * back.length)); let x = (-(sum + 0.12 * (back.length - 1)) * k) / 2; for (const b of back) { b.x = x + (b.w * k) / 2; b.z = rows[0]; b.k = k; x += (b.w + 0.12) * k; }
    const per = wide ? front.length : Math.ceil(front.length / (rows.length - 1)); front.forEach((f, i) => { const row = Math.floor(i / per), n = Math.min(per, front.length - row * per), gap = Math.min(wide ? 1.12 : 1.5, (CW - 0.55 - (row ? 0.35 : 0)) / n); f.x = (i - row * per - (n - 1) / 2) * gap; f.z = rows[row + 1]; f.k = Math.min(wide ? 1.12 : 1.4, gap / 0.86); });
    // look so that the near edge of the counter sits at the bottom of the screen
    const end = rows[rows.length - 1] + (wide ? 0.62 : two ? 0.62 : 0.85), from = wide ? [0, 3.6, 12.35] : [0, 5.05, 13.55], shape = innerWidth / innerHeight, fov = wide ? 53 : 2 * Math.atan(Math.tan(0.55) * Math.min(1, Math.max(0.68, 0.57 / shape))) * (180 / Math.PI), pitch = (fov / 2 - 0.5) * (Math.PI / 180) - Math.atan2(from[1] - TOP, from[2] - end); camera = { from, fov, to: [0, from[1] + Math.tan(pitch) * 6, from[2] - 6] }; return { back, front, CW, end };
  }
  function set() {
    if (group) world().stage.scene.remove(group); group = new THREE.Group(); world().stage.scene.add(group); spots = []; pans = {}; for (const f of Object.values(foodIn)) f.dispose(); foodIn = {}; plates = {}; flyers = []; const L = layout();
    // the counter, its posts and the little striped roof edge
    const s = new Shape(), n = Math.round((L.end - 7.5) / 0.3); s.paint("plank", C.pale); for (let i = 0; i < n; i++) s.box(0, TOP - 0.07, 7.52 + ((i + 0.5) * (L.end - 7.52)) / n, L.CW, 0.07, (L.end - 7.52) / n - 0.012, { bevel: 0.012 }); planks(s, 0, 0, 7.56, L.CW - 0.1, TOP - 0.07, 0.05, 12, C.timber); s.paint("cloth", C.red).sheet((u, t) => [(u - 0.5) * (L.CW - 0.4), TOP - 0.02 - t * 0.55, 7.5 - 0.014 * Math.sin(u * 60)], 24, 3, {});
    const px = L.CW / 2 + 0.1; s.paint("plank", C.dark); for (const k of [-1, 1]) s.box(k * px, 0, 7.6, 0.1, 3.5, 0.1, { bevel: 0.012 }); s.box(0, 3.42, 7.6, L.CW + 0.4, 0.08, 0.08, { bevel: 0.012 }); s.place(0, 0, 7.62, () => awning(s, L.CW + 0.3, 0.3, 3.56, ...[[C.emerald, C.cream], [C.red, C.cream], [C.gold, C.cream], [C.teal, C.gold]][S.have.cloth || 0], { drop: 0.12, front: 0.12, stripes: wide ? 15 : 9 })); for (const k of [-1, 1]) lantern(s, k * (px - 0.02), 2.35, 7.82, 1.05); s.paint("brass", C.iron, { metal: 0.8 }); for (const k of [-1, 1]) s.rope([[k * px, 3.05, 7.6], [k * (px - 0.02), 3.06, 7.74], [k * (px - 0.02), 2.93, 7.82]], 0.014, 5);
    // Auntie Salma's crate of dates, for anybody who had to wait too long
    const sx = wide ? -4.3 : -2.55; s.place(sx, 0, 6.75, () => { crate(s, 0, 0, 1.5, 0.1); const d = new Shape(); PIECE.dates.make(d); s.add(d, 0, 0.42, 0, { k: 1.2 }); }); mesh(s.geometry(), 0, 0, 0);
    for (const b of L.back) { if (b.pan) { const P = PANS[b.pan]; mesh(geometry("pan " + b.pan, P.make), b.x, TOP, b.z, b.k); const at = P.spots(b.i < 0 ? rush.pans[b.pan].length : 1); at.forEach(([x, z], i) => { const n = b.i < 0 ? i : b.i; pans[`p:${b.pan}:${n}`] = { x: b.x + x * b.k, y: TOP + P.top * b.k, z: b.z + z * b.k, k: P.k * b.k * (b.pan === "tawa" && at.length > 2 ? 0.86 : 1), r: b.pan === "karahi" ? 0.46 * b.k : b.pan === "grill" ? 0.5 * b.k * Math.min(1, 2 / at.length) : 0.25 * b.k }; }); } else station(b); }
    for (const f of L.front) station(f); for (const f of rush.foods) if (FOOD[f].pan) { const m = instanced(geometry("in " + f, PAN[f]).clone(), world().mat, 4); m.setColorAt(0, new THREE.Color(1, 1, 1)); m.castShadow = m.receiveShadow = true; group.add(m); foodIn[f] = m; }
    // Chutney the goat waits at the end of the counter
    goat = mesh(geometry("goat", (q) => { const a = goatShape(); q.add(a); }), wide ? 4.2 : 2.35, 0, wide ? 6.7 : 6.9, 1.15); goat.rotation.y = Math.PI * 0.86; const lx = L.CW / 2; world().extra = [{ x: -lx, y: 2.55, z: 7.85, power: 1.25, reach: 5.5 }, { x: lx, y: 2.55, z: 7.85, power: 1.25, reach: 5.5 }, { x: 0, y: 2.2, z: 8.6, power: 1.7, reach: 5.5, glow: 0, soft: true }]; const slope = Math.tan((camera.fov * Math.PI) / 360) * (innerWidth / innerHeight), seen = world().q.name !== "low" ? market.items : market.items.filter((i) => { const [w, d] = PIECE[i.id].size, x = i.x + w / 2 - W / 2, z = i.z + d / 2 - D / 2; return PIECE[i.id].layer !== "top" && Math.abs(x) < (camera.from[2] - z) * slope + 1.4 + w / 2; }); world().arrange(seen); world().town_west.visible = world().q.name !== "low"; buttons(); view();
  }
  function station(f) { mesh(geometry("station " + f.food, STATION[f.food]), f.x, TOP, f.z, f.k); spots.push({ id: "s:" + f.food, food: f.food, x: f.x, y: TOP + (f.w > 0.92 ? 0.34 : 0.12) * f.k, z: f.z, r: (f.w > 0.92 ? 0.42 : 0.4) * f.k, k: f.k }); }

  // ---- Buttons lie over the food, so fingers, mice, keyboards and screen readers all work ----
  function buttons() {
    const layer = $("#spots"); layer.replaceChildren(); let n = 0; for (const s of spots) { const f = FOOD[s.food]; s.key = ++n; s.badge = el("i", { className: "badge" }); s.ring = el("i", { className: "ring" }); s.b = el("button", { className: "spot", "aria-label": (f.raw || f.name) + (f.raw && f.raw !== f.name ? ", for " + f.name : "") }, s.ring, s.badge, el("b", {}, el("kbd", { textContent: s.key }), f.raw || f.name)); s.b.addEventListener("pointerdown", (e) => { e.preventDefault(); tap(s.id); }); s.b.addEventListener("click", (e) => { if (e.detail === 0) tap(s.id); }); layer.append(s.b); }
    for (const id in pans) { const p = pans[id]; p.ring = el("i", { className: "ring" }); p.b = el("button", { className: "spot pan", "aria-label": "Pan" }, p.ring, (p.sign = el("i", { className: "sign" }))); p.b.addEventListener("pointerdown", (e) => { e.preventDefault(); tap(id); }); p.b.addEventListener("click", (e) => { if (e.detail === 0) tap(id); }); layer.append(p.b); }
  }
  /** Puts the camera behind the counter and every button over its food. */
  function view() {
    const w = world(); w.fov = camera.fov; w.up = 0; w.resize(innerWidth, innerHeight); aim(camera.from, camera.to); w.stage.cam.updateMatrixWorld(); const put = (b, x, y, z, r, least) => { const [u, v] = w.screen(x, y, z), [a] = w.screen(x + r, y, z), px = Math.max(least, (a - u) * innerWidth * 2); b.style.cssText = `left:${(u * innerWidth).toFixed(1)}px;top:${(v * innerHeight).toFixed(1)}px;width:${px.toFixed(0)}px;height:${(px * 0.92).toFixed(0)}px`; };
    for (const s of spots) put(s.b, s.x, s.y, s.z, s.r, 58); for (const id in pans) { const p = pans[id]; put(p.b, p.x, p.y + 0.03, p.z, p.r, 46); }
  }
  function aim(p, t) { const w = world(), c = w.stage.cam; c.position.set(...p); c.lookAt(...t); w.center = { x: 0, z: Math.min(5, t[2]) }; w.stage.focus = Math.hypot(p[1] - 1.2, p[2] - 7.2); }

  // ---- Starting and ending ----
  function start(day, kind, done, cooked) {
    ended = done; g.go("stall"); rush = new Rush({ kind, day, speed: S.speed, have: S.have, comfort: S.free[0].length > 5 ? comfort(new Market(S.free[0]).items) : comfort(new Market(grown(day)).items) * 0.6, seed: Date.now() % 1e6, cooked }); phase = "intro"; clock = 0; idle = 0; tipFor = ""; people().clear(); people().park(); people().noor.visible = false; folk = new Map(); bubbles.forEach((b) => b.remove()); bubbles = new Map(); $("#bubbles").replaceChildren(); $("#stall").classList.remove("over"); $("#stall").classList.toggle("four", rush.places > 3);
    market = new Market(clearWay(S.free[0].length > 5 ? S.free[0] : grown(day))); world().marks([]); g.biscuit(market); world().stage.blur = 0; set(); steam(); sky(); seats = market.seats().filter((s) => s.item !== people().catSeat || s.rug).map((s) => ({ x: s.x + 0.5 - W / 2, z: s.z + 0.5 - D / 2, y: s.y - 0.02, face: Math.atan2(-(s.x + 0.5 - W / 2) * 0.4, 1) })).filter((s) => Math.abs(s.x) > 1.8 || s.z < 0); for (let i = 0; i < 14; i++) seats.push({ x: (i % 2 ? 1 : -1) * (2.6 + (i % 7) * 0.75), z: 1.4 - Math.floor(i / 7) * 1.1, y: 0, face: 0 });
    const salma = people().add("salma", wide ? -4.3 : -2.6, 6.05, 0.5); salma.stay = true; if (S.have.cousin) { const z = people().add("bakr", wide ? 3.35 : 2.0, 7.0, Math.PI); z.stay = true; }
    const r = RUSH[kind]; shout(r.start, 2.6, r.name); sound.drum(); g.voice(r.start); g.show("#stall"); $("#skyName").textContent = r.prayer; $("#sky").className = kind; coins(); people().show(); g.beds();
    // the first people are already in the line
    rush.coming.slice(0, 3).forEach((c, i) => arrive(c, 0.3 + i * 0.3));
  }
  const coins = (n = rush.coins) => ($("#coins b").textContent = S.coins + n);
  function finish() {
    phase = "outro"; clock = 0; skyAt = rush.sky; const r = RUSH[rush.kind]; $("#stall").classList.add("over"); bubbles.forEach((b) => b.remove()); bubbles.clear(); shout("", 0); for (const [c, p] of folk) if (c.state !== "seated") leave(p, c, rush.kind === "iftari"); sound.sizzle(0); sound.bell(0.12, 0); g.caption(skyAt < 0.93 && rush.kind !== "iftari" && !rush.eid ? r.early : r.end);
    if (rush.kind === "iftari") for (const p of people().list) if (!p.stay && !p.sit) { const s = seats.shift(); if (s) seat(p, s); }
  }

  const few = () => world().q.name === "low"; // phones draw fewer people
  // ---- People ----
  const placeAt = (i) => [(i - (rush.places - 1) / 2) * (wide ? (rush.places > 3 ? 1.45 : 1.75) : rush.places > 3 ? 0.98 : 1.24), 6.85], lineAt = (i) => { const row = Math.floor(i / 3), gap = wide ? 1.25 : 0.95; return i < 9 ? [((i % 3) - 1) * gap + (row % 2 ? 0.42 : -0.3), 5.55 - row * 1.0] : [-3.2 - (i - 9) * 0.7, 3.5 + (i % 2) * 0.4]; };
  function arrive(c, soon) { const kind = c.special === "elder" ? ELDERS[c.look % 2] : c.special === "muezzin" ? "muezzin" : c.as === "child" ? ["child", "girl"][c.look % 2] : c.as || CROWD[c.look % CROWD.length], left = c.look % 3 > 0, p = people().add(kind, soon ? (c.look % 5) * 0.5 - 1 : left ? -9.6 : 9.9, soon ? 5.2 - soon : 3.5, 0); p.c = c; folk.set(c, p); send(p, ...lineAt(Math.min(9, rush.line.length + (soon ? soon * 3 - 1 : 2))), Math.max(0.6, soon || c.at - rush.t)); return p; }
  function send(p, x, z, time, then) { if (p.gx === x && p.gz === z) return; p.gx = x; p.gz = z; p.speed = clamp(Math.hypot(p.x - x, p.z - z) / Math.max(0.35, time), 1.3, 4.2); p.sit = 0; p.y = 0; people().walk(p, [[x, z]], (q) => { q.face = then ? q.face : 0; then?.(q); }); }
  const gone = (p) => { people().list = people().list.filter((k) => k !== p); };
  function seat(p, s) { p.c && (p.c.state = "seated"); p.gx = undefined; p.speed = 2; people().walk(p, [[clamp(s.x, -3, 3), Math.max(s.z, 2.6)], [s.x, s.z]], (q) => { q.sit = 1; q.x = s.x; q.z = s.z; q.y = s.y; q.face = s.face; }); }
  function leave(p, c, stay) { folk.delete(c); const room = !few() || people().list.length < 24; if (stay || (room && ( (rush.kind === "iftari" && c.done) || (c.done && rush.kind !== "sehri" && seats.length > 6 && c.look % 2)))) { const s = seats.shift(); if (s) return seat(p, s); } const side = c.look % 2 ? 1 : -1; p.speed = 2.2; p.gx = undefined; people().walk(p, [[side * (wide ? 3.1 : 2.3), 5.9], [side * 5, 3.6], [side * 10.4, 3.5]], gone); }

  // ---- Orders ----
  function bubble(c) {
    const b = el("div", { className: "order" + (c.special ? " " + c.special : ""), role: "group", "aria-label": "Order: " + c.want.map((w) => FOOD[w.food].name).join(", ") }, el("div", { className: "foods" }, ...c.want.map((w) => { const k = el("span", {}, icon(w.food)); w.k = k; return k; })), el("i", { className: "lamp" }, el("i"))); if (c.special === "gift") b.append(el("small", { textContent: LINES.gift })); if (c.special === "muezzin") b.append(el("small", { textContent: LINES.muezzin })); $("#bubbles").append(b); b.lamp = b.querySelector(".lamp i"); bubbles.set(c, b); return b;
  }
  function pop(x, y, z, text, cls = "") { const [u, v] = world().screen(x, y, z), t = el("div", { className: "pop " + cls, textContent: text }); t.style.left = u * 100 + "%"; t.style.top = v * 100 + "%"; $("#pops").append(t); setTimeout(() => t.remove(), 1300); }
  function shout(text, time = 1.4, big = "") { const s = $("#shout"); s.replaceChildren(...(big ? [el("strong", { textContent: big })] : []), text); s.classList.toggle("on", !!text); shoutT = time; }
  const from = (id) => { if (id === "shelf") return V(shelfAt(0)[0], TOP + 0.1, 7.75); const p = pans[id] || spots.find((s) => s.id === id); return p ? V(p.x, p.y + 0.1, p.z) : V(0, 1.2, 8); };
  const shelfAt = (i) => [(wide ? 2.82 : 1.62) - i * 0.4, TOP, 7.72];
  function fly(food, a, b, then, k = 1.15) { const m = new THREE.Mesh(plate(food), world().mat); m.castShadow = true; m.scale.setScalar(k); group.add(m); flyers.push({ m, a, b, t: 0, then }); }

  const later = (act, time) => { const r = rush; setTimeout(() => rush === r && act(), time); }; // nothing happens after the stall is closed
  function happened(e) {
    const { c } = e; const p = c && folk.get(c); if (e.type === "come") { if (!p) arrive(c, 0.8); if (c.special === "elder") tagElder(c); }
    if (e.type === "step") { const q = p || arrive(c, 0.5); send(q, ...placeAt(c.place), 0.85); untag(c); }
    if (e.type === "order") { bubble(c); sound.tap(); $("#status").textContent = "Order: " + c.want.map((w) => FOOD[w.food].name).join(", "); }
    if (e.type === "give") { const w = c.want.find((k) => k.food === e.food && k.done && !k.seen); if (w) w.seen = true; const q = placeAt(c.place); fly(e.food, from(e.from), V(q[0], 1.18, q[1] + 0.32), () => { w?.k?.classList.add("done"); sound.plate(); }); idle = 0; }
    if (e.type === "happy") { c.done = true; const q = placeAt(c.place), b = bubbles.get(c); later(() => { b?.classList.add("bye"); later(() => b?.remove(), 350); }, 260); bubbles.delete(c); later(() => { pop(q[0], 1.95, q[1], c.special === "gift" ? "♥" : rush.eid ? "Eid Mubarak!" : "+" + e.coins, c.special === "gift" ? "heart" : "coin"); c.special === "gift" ? sound.glad() : sound.coin(e.combo); coins(); }, 380); if (c.special === "gift") { shout(LINES.giftThanks, 2.6); g.quest("a-free-meal"); } else if ([3, 6, 10, 15, 20, 25, 30, 40].includes(e.combo)) shout(LINES.quick(e.combo), 1.3); else if (hash(c.look) > 0.72) pop(q[0], 2.35, q[1], THANKS[c.look % THANKS.length], "words"); if (e.combo >= 12) g.quest("quick-hands"); later(() => p && leave(p, c), 420); }
    if (e.type === "miss") { bubbles.get(c)?.remove(); bubbles.delete(c); untag(c); if (p && !e.late) { folk.delete(c); p.gx = undefined; p.speed = 2; pop(p.x, 1.9, p.z, LINES.miss, "words"); people().walk(p, [[wide ? -3.6 : -2.1, 5.9]], (q) => { q.wait = 1.2; people().walk(q, [[-5, 3.6], [-10.6, 3.5]], gone); }); sound.no(); } }
    if (e.type === "low") { bubbles.get(c)?.classList.add("low"); sound.tone(330, 0.12, 0.05, { to: 300 }); }
    if (e.type === "start") { sound.hiss(3200, 0.5, 0.35, 0.16); } if (e.type === "flip") sound.hiss(2600, 0.6, 0.25, 0.14); if (e.type === "ready") sound.ding(e.flip ? 0 : 2); if (e.type === "pour") sound.pour(FOOD[e.food].time * rush.pour); if (e.type === "full") sound.ding(1); if (e.type === "fill") { sound.pour(1.4); } if (e.type === "empty") pop(...Object.values(from(e.at)), LINES.empty, "words"); if (e.type === "chop") sound.chop(); if (e.type === "lift") sound.hiss(4200, 0.5, 0.3, 0.12); if (e.type === "cousin") pop(...Object.values(from(e.at)), LINES.cousin, "words");
    if (e.type === "burn") { const m = LINES.burn[rush.crispy % LINES.burn.length]; fly(e.food, from(e.at), V(goat.position.x, 0.95, goat.position.z + 0.3), () => { chew = 1.6; sound.bleat(); }, 0.9); shout(m, 2.2); }
    if (e.type === "shelf") { idle = 0; sound.plate(); } if (e.type === "elder") { untag(c); shout(LINES.elderThanks, 2); sound.glad(); S.elders = (S.elders || 0) + 1; if (S.elders >= 5) g.quest("elders-first"); if (p) p.gx = undefined; } if (e.type === "end") finish();
  }
  function tagElder(c) { const b = el("button", { className: "tag", textContent: LINES.elder }); b.addEventListener("pointerdown", (e) => { e.preventDefault(); tap("c:" + c.id); }); b.addEventListener("click", (e) => e.detail === 0 && tap("c:" + c.id)); $("#bubbles").append(b); c.tag = b; }
  const untag = (c) => { c.tag?.remove(); c.tag = null; };

  function tap(id) {
    sound.wake(); if (phase !== "run") return; const [kind, pan, at] = id.split(":"); if (kind === "p" && !(rush.pans[pan][+at]?.state !== "cook" && rush.pans[pan][+at])) { // a near miss still helps: the food in this pan that waits the longest
      const i = rush.pans[pan].map((s, i) => [s && s.state !== "cook" ? s.t / FOOD[s.food].burn : -1, i]).sort((a, b) => b[0] - a[0])[0]; if (i[0] >= 0) id = `p:${pan}:${i[1]}`; } const r = rush.tap(id); idle = 0; const b = pans[id]?.b || spots.find((s) => s.id === id)?.b; if (b && r && r !== "no" && r !== "full") { b.classList.remove("hit"); void b.offsetWidth; b.classList.add("hit"); } if (r === "pour" || r === "start") sound.tap(); if (r === "full") { sound.no(); shout(LINES.full, 1.2); } if (r === "no") { sound.no(); if (b) { b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake"); } if (rush.kind === "iftari" && Math.random() < 0.3) shout(LINES.tasting[rush.happy % 2], 1.6); else shout(LINES.no, 1.2); } drain();
  }
  const drain = () => rush.news().forEach(happened);

  // ---- Every frame ----
  function sky(k = rush.sky) { const w = world(); if (rush.kind === "sehri") w.setSky("night", "dawn", smooth(0.12, 1, k)); else if (rush.kind === "iftari") w.setSky("day", "sunset", smooth(0.05, 1, k)); else if (rush.kind === "eid") w.setSky("dawn", "day", 0.45 + 0.55 * smooth(0, 1, k)); else w.setSky("night", "night", 0); }
  function steam() { const list = []; for (const id in pans) { const [, p, i] = id.split(":"), s = rush.pans[p][+i]; if (s) list.push([pans[id].x, pans[id].y, pans[id].z, 0.36, 0.75]); } for (const s of spots) { const f = FOOD[s.food]; if (big(s.food)) list.push([s.x, s.y + 0.05, s.z, 0.5, 0.95]); if (s.food === "chai") list.push([s.x, s.y + 0.32, s.z, 0.26, 0.6]); } world().warm = list; }
  function advice() {
    const wait = rush.day === 1 && S.day === 1 ? 1.1 : rush.speed === "calm" ? 4 : 8, id = idle > wait ? rush.advise() : ""; if (id === tipFor) return; tipFor = id; document.querySelectorAll(".tip").forEach((b) => b.classList.remove("tip")); if (!id) return; const [k, a, i] = id.split(":"), b = k === "p" ? pans[id]?.b : k === "s" ? spots.find((s) => s.id === id)?.b : rush.line.find((c) => c.id === +a)?.tag; b?.classList.add("tip"); if (rush.day > 3) return;
    const what = k === "c" ? "elder" : k === "p" ? (rush.pans[a][+i]?.state === "flip" ? "flip" : "ready") : a === "paratha" || a === "chai" ? a : FOOD[a].how; if ((taught[what] = (taught[what] || 0) + 1) < 3) { shout(TEACH[what] || "", 3.2); g.voice(TEACH[what]); }
  }
  function tick(dt) {
    if (!rush) return; clock += dt; const w = world(); if (shoutT > 0 && (shoutT -= dt) <= 0) $("#shout").classList.remove("on");
    if (phase === "intro" && clock > 1.5) { phase = "run"; clock = 0; }
    if (phase === "run") { rush.update(dt); idle += dt; drain(); if (phase === "run") { advice(); sky(); } }
    // people keep their places in the line
    if (phase !== "outro") { rush.line.forEach((c, i) => { const p = folk.get(c); if (p) send(p, ...lineAt(i), 0.8); }); for (const c of rush.coming) { if (c.at - rush.t > 3.6) break; if (!folk.has(c) && people().list.length < (few() ? 24 : 34)) arrive(c); } }
    for (const [c, b] of bubbles) { const p = folk.get(c); if (!p) continue; const [u, v] = w.screen(placeAt(c.place)[0], 1.86, 6.85); b.style.transform = `translate(calc(${(u * innerWidth).toFixed(1)}px - 50%), calc(${(v * innerHeight).toFixed(1)}px - 100%))`; b.lamp.style.transform = `scaleX(${clamp(c.lamp).toFixed(3)})`; if (c.lamp > 0.34) b.classList.remove("low"); }
    for (const c of rush.line) if (c.tag) { const p = folk.get(c); if (p) { const [u, v] = w.screen(p.x, 1.95, p.z); c.tag.style.transform = `translate(calc(${(u * innerWidth).toFixed(1)}px - 50%), calc(${(v * innerHeight).toFixed(1)}px - 100%))`; } }
    draw(dt); if (phase === "run") { $("#sun").style.left = rush.sky * 100 + "%"; const left = rush.total - rush.happy - rush.missed; $("#left").textContent = left; if (rush.sky > 0.8 && !rush.told && !rush.eid) { rush.told = true; shout(LINES.almost(RUSH[rush.kind].prayer), 2); sound.drum(); } }
    if (phase === "outro") { // the last light comes quickly when everybody was served early, then lift the view, so everybody who was served can be seen
      if (clock < 1.35) sky(mix(skyAt, 1, smooth(0, 1.3, clock))); const T = rush.kind === "iftari" || rush.eid ? 7 : 3.6, k = g.calm() ? (clock > 0.3 ? 1 : 0) : smooth(0.2, T * 0.75, clock), far = rush.kind === "iftari" || rush.eid; if (far) { const a = camera.from.map((v, i) => mix(v, wide ? [0, 6.2, 11.6][i] : [0, 8.6, 14][i], k)), b = camera.to.map((v, i) => mix(v, wide ? [0, 0.6, 0.6][i] : [0, 0, 1][i], k)); aim(a, b); w.stage.focus = 10; w.stage.blur = g.calm() ? 0 : 0.7 * k; if (rush.kind === "iftari" && clock > 1.3) w.setSky("sunset", "night", smooth(1.3, 5.4, clock) * 0.8); } else aim(camera.from, camera.to); if (clock > T) { phase = "done"; $("#caption").classList.remove("on"); sound.bed("people", 0.2); ended?.(rush); } } else if (phase !== "done") aim(camera.from, camera.to);
  }
  const tint = new THREE.Color(), m4 = new THREE.Matrix4(), q4 = new THREE.Quaternion(), UP = V(0, 1, 0);
  function draw(dt) {
    let sizzling = 0; const n = {}, time = world().time; for (const id in pans) {
      const [, a, i] = id.split(":"), s = rush.pans[a][+i], p = pans[id]; if (!s) { if (p.is !== "") { p.is = ""; p.b.className = "spot pan"; p.b.setAttribute("aria-label", "Empty pan"); } continue; } const f = FOOD[s.food], whole = f.cook.length, m = foodIn[s.food], at = (n[s.food] = (n[s.food] ?? -1) + 1), turn = s.state === "cook" ? s.t / f.cook[s.side] : 1, done = clamp((s.side + turn) / whole), hot = s.state !== "cook" ? s.t / f.burn : 0; sizzling++;
      const R = RAW[s.food], e = smooth(0, 1, done), dark = 1 - 0.8 * smooth(0.55, 1, hot); tint.setRGB(mix(R[0], 1, e) * dark, mix(R[1], 1, e) * dark, mix(R[2], 1, e) * dark); const flip = s.side && s.state === "cook" && s.t < 0.3 ? Math.sin((s.t / 0.3) * Math.PI) : 0, bob = a === "karahi" ? Math.sin(time * 9) * 0.008 : 0; m.setMatrixAt(at, m4.compose(V(p.x, p.y + 0.01 + flip * 0.42 + bob, p.z), q4.setFromAxisAngle(flip ? V(1, 0, 0) : UP, flip ? (s.t / 0.3) * Math.PI * 2 : +i * 1.7), V(p.k, p.k, p.k))); m.setColorAt(at, tint);
      const cls = "spot pan " + s.state + (hot > 0.55 ? " hurry" : ""); if (p.is !== cls) { p.is = cls; const tip = p.b.classList.contains("tip"); p.b.className = cls + (tip ? " tip" : ""); p.b.setAttribute("aria-label", `${f.name}: ${s.state === "cook" ? "cooking" : s.state === "flip" ? "turn it" : "ready"}`); } p.ring.style.setProperty("--p", (s.state === "cook" ? s.t / f.cook[s.side] : 1 - hot).toFixed(3));
    }
    for (const f in foodIn) { const m = foodIn[f]; m.count = (n[f] ?? -1) + 1; m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; } if (sizzling !== draw.n) { draw.n = sizzling; sound.sizzle(phase === "run" ? sizzling : 0); steam(); }
    // cups that are filling, plates that wait
    const want = new Map(); for (const s of spots) { const f = FOOD[s.food]; let ring = 0, badge = ""; if (f.how === "pour") { rush.cups[s.food].forEach((u, i) => { want.set(s.food + i, [s.food, s.x + 0.3 * s.k + i * 0.02, s.z + (i ? 0.26 : 0.08) * s.k, 0.95 * s.k]); if (!u.full) ring = Math.max(ring, u.t); else ring = 1; }); s.b.classList.toggle("ready", rush.cups[s.food].some((u) => u.full)); } if (f.how === "pot") { const p = rush.pots[s.food]; ring = p.fill > 0 ? 1 - p.fill / f.refill : 0; badge = p.fill > 0 ? "" : p.plates || "!"; s.b.classList.toggle("empty", !p.plates && !p.fill); } if (f.how === "chop") ring = rush.board[s.food] / f.taps; if (f.batch) { const k = rush.trays[s.food]; badge = k || ""; if (k) want.set(s.food + "t", [s.food, s.x + 0.24 * s.k, s.z - 0.2 * s.k, 0.95 * s.k]); s.b.classList.toggle("ready", k > 0 && !!rush.who(s.food)); } if (s.was !== badge) { s.was = badge; s.badge.textContent = badge; } s.ring.style.setProperty("--p", ring.toFixed(3)); s.b.classList.toggle("busy", ring > 0); const wanted = rush.speed === "calm" && !!rush.who(s.food); if (s.wanted !== wanted) s.b.classList.toggle("wanted", (s.wanted = wanted)); }
    rush.shelf.forEach((s, i) => want.set("shelf" + i, [s.food, shelfAt(i)[0], shelfAt(i)[2], 0.9])); for (const k in plates) if (!want.has(k) || plates[k].food !== want.get(k)[0]) { group.remove(plates[k]); delete plates[k]; } for (const [k, [f, x, z, s]] of want) if (!plates[k]) { plates[k] = mesh(plate(f), x, TOP, z, s); plates[k].food = f; }
    for (const f of [...flyers]) { f.t += dt / 0.36; const t = Math.min(1, f.t); f.m.position.lerpVectors(f.a, f.b, t); f.m.position.y += Math.sin(t * Math.PI) * 0.55; f.m.rotation.y = t * 3; if (t >= 1) { group.remove(f.m); flyers.splice(flyers.indexOf(f), 1); f.then?.(); } }
    if (goat) { chew = Math.max(0, chew - dt); goat.rotation.x = chew ? Math.sin(time * 16) * 0.05 : 0; goat.position.y = chew ? Math.abs(Math.sin(time * 9)) * 0.05 : 0; }
  }

  return {
    start, tick, tap, get rush() { return rush; }, get phase() { return phase; }, icon, get order() { return spots.map((s) => s.food); }, get panOrder() { return Object.keys(pans); },
    close() { if (group) world()?.stage.scene.remove(group); group = null; rush = null; phase = ""; sound.sizzle(0); $("#bubbles").replaceChildren(); $("#spots").replaceChildren(); bubbles.clear(); folk.clear(); if (world()) { world().fov = 0; world().warm = []; world().extra = null; world().town_west.visible = true; } },
    resize() { if (rush && group) { const keepFolk = folk; set(); folk = keepFolk; steam(); } },
    key(e) { const n = +e.key; if (n && spots[n - 1]) tap(spots[n - 1].id); else if (e.key === " ") { const id = Object.keys(pans).find((k) => { const [, a, i] = k.split(":"), s = rush.pans[a][+i]; return s && s.state !== "cook"; }); if (id) tap(id); } else return; e.preventDefault(); },
    foods: (kind, day) => menu(kind, day),
  };
}
