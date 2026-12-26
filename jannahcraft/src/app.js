import * as THREE from "three";
import { STAGES, refs } from "./content.js";
import VERSES from "./verses.json";
import { World, person, moveLimbs, lanternMesh, noorMesh, block } from "./world.js";
import { LEVELS } from "./levels.js";
import { panels } from "./panels.js";
import { PIECES, PIECE, START, FAMILIES, PATTERNS } from "./pieces.js";
import { PLACES, DEEDS, CARDS, STORIES, DUA, KIND_SOURCES, KEEPSAKES, BREAKS, GARDEN_NAMES } from "./craft.js";
import { activities, FAMILY } from "./deeds.js";
import { VILLAGE, LOOKS, NIGHT, GUESTS, prints, kiteMesh } from "./village.js";
import { Garden, BUILDS, LIMIT, sample, patternPic, dims } from "./garden.js";
import { piecePic, personPic, itemPic } from "./thumb.js";
import { I, tr, begin, language, voiceId } from "./i18n.js";
import { Around, noises } from "./sounds.js";

const $ = (s) => document.querySelector(s), el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.textContent = h; return e; };
const KEY = "jannahcraft-1", quietOs = matchMedia("(prefers-reduced-motion: reduce)").matches, calm = () => quietOs || S.still;
begin($("#game"));
const fresh = () => ({ v: 2, band: null, deeds: [], pats: [], seen: [], stories: [], take: null, last: null, flowers: 0, rounds: 0, night: false, g: 0, gardens: [0, 1, 2].map((i) => ({ n: GARDEN_NAMES[i], p: [] })), done: [], light: 3.6, flags: {}, bag: [], mode: "", road: false, voice: false, sound: true, open: false, lang: /^ar/i.test(navigator.language || "") ? "ar" : "en", left: false, still: false });
let S = fresh();
const good = (s) => s?.v === 2 && Array.isArray(s.deeds) && Array.isArray(s.gardens) && s.gardens.length === 3;
// Three saves are kept. A damaged one falls back to the one before it.
const load = (d) => { if (good(d)) return (S = { ...fresh(), ...d }); for (const k of ["", "b", "c"]) try { const s = JSON.parse(localStorage.getItem(KEY + k)); if (good(s)) return (S = { ...fresh(), ...s }); } catch {} try { const o = JSON.parse(localStorage.getItem("path-of-light-1")); if (o?.v === 1) S = { ...fresh(), done: o.done || [], light: o.light || 3.6, flags: o.flags || {}, bag: o.bag || [], mode: o.mode || "", road: !!o.mode, voice: !!o.voice, sound: o.sound !== false }; } catch {} };
let kept = 0; const save = () => { try { const now = Date.now(); if (now - kept > 240000) { const a = localStorage.getItem(KEY), b = localStorage.getItem(KEY + "b"); if (b) localStorage.setItem(KEY + "c", b); if (a) localStorage.setItem(KEY + "b", a); kept = now; } localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
const pcs = (n) => `${n} piece${n === 1 ? "" : "s"}`;
const quest = (id) => { try { window.NoorBridge?.completeQuest(id); } catch {} };

// ---- sound: wind, steps and soft bells made in the browser. No instruments. ----
const A = { ctx: null, around: null, spot: "title",
  start() { if (this.ctx || !S.sound) return; try { const c = (this.ctx = new (window.AudioContext || webkitAudioContext)()); this.around = new Around(c, noises(c)); this.around.place(this.spot); } catch {} },
  place(k) { this.spot = k; try { this.around?.place(k); } catch {} },
  mute() { if (!this.ctx) return; S.sound && !paused && !document.hidden ? this.ctx.resume() : this.ctx.suspend(); },
  tone(f, d = 1.2, v = 0.08, t = 0, type = "sine") { if (!this.ctx || !S.sound) return; const c = this.ctx, o = c.createOscillator(), g = c.createGain(), w = c.currentTime + t; o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0, w); g.gain.linearRampToValueAtTime(v, w + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, w + d); o.connect(g).connect(c.destination); o.start(w); o.stop(w + d); },
  chime() { [523, 659, 784, 1047].forEach((f, i) => { this.tone(f, 1.8, 0.06, i * 0.11); this.tone(f * 2.76, 0.6, 0.012, i * 0.11); }); },
  tap() { this.tone(330, 0.14, 0.05, 0, "triangle"); }, step() { this.tone(90 + Math.random() * 30, 0.07, 0.05, 0, "triangle"); }, soft() { this.tone(220, 0.35, 0.05); this.tone(196, 0.5, 0.04, 0.1); } };
// A recorded voice when there is one for every line (see jannahcraft/voices), and the device's own voice when there is not.
// The sound around gets quieter while it speaks.
const REC = new Set(), tape = new Audio(); if (/^http/.test(location.protocol) && !window.claude) fetch("voices/index.json").then((r) => r.json()).then((l) => l.forEach((x) => REC.add(x))).catch(() => {});
const play = (ids) => { const next = () => { const id = ids.shift(); if (!id) return A.around?.duck(false); tape.src = `voices/${id}.mp3`; tape.play().catch(() => A.around?.duck(false)); }; tape.onended = next; A.around?.duck(true); next(); };
const utter = (t) => { hush(); const L = [].concat(t).map(tr), ids = L.map(voiceId); if (ids.every((q) => REC.has(q))) return play(ids); const s = window.speechSynthesis; if (!s) return; const x = L.join(" "), ar = /[\u0621-\u064a]/.test(x), u = new SpeechSynthesisUtterance(x.replace(/ﷺ/g, ar ? "صلى الله عليه وسلم" : "peace be upon him")), v = s.getVoices().find((q) => (ar ? /^ar/i : /^en[-_](US|GB)/i).test(q.lang)); u.lang = ar ? "ar-SA" : "en-US"; if (v) u.voice = v; u.rate = 0.92; u.onstart = () => A.around?.duck(true); u.onend = u.onerror = () => A.around?.duck(false); s.speak(u); };
const speak = (t) => { if (S.voice) utter(t); };
const hush = () => { window.speechSynthesis?.cancel(); tape.onended = null; tape.pause(); A.around?.duck(false); };
// Text with the salawat sign in the Quran font, never as markup.
const put = (e, t0) => { const t = tr(t0); e.dataset.put = ""; e.__t = t0; e.textContent = ""; t.split("ﷺ").forEach((p, i) => { if (i) { const s = el("span", "saw", "ﷺ"); s.setAttribute("aria-label", I.on ? "صلى الله عليه وسلم" : "peace be upon him"); e.append(s); } e.append(p); }); return e; };

// English or Arabic, everywhere.
const lang = () => { const ar = S.lang === "ar"; if (I.on === ar && $("#game").dir) return; language(ar); document.querySelectorAll("[data-put]").forEach((e) => { if (e.__t && !e.closest("[data-en]")) put(e, e.__t); }); };
const layout = () => { const c = $("#game").classList; c.toggle("lefty", !!S.left); c.toggle("still", calm()); };

const W = new World($("#view"));
let garden = null, view = "world";
let G = null, run = 0, paused = false, target = null, path = [], keys = {}, stepT = 0, busy = 0, waiters = [], hintAt = 0;

// ---- dialogue ----
const free = (ok, v) => { const my = run; setTimeout(() => { ok(v); setTimeout(() => { if (my === run) busy = Math.max(0, busy - 1); }, 0); }, 30); };
const say = (who, text) => new Promise((ok) => { busy++; const b = $("#talk"); b.hidden = false; $("#who").textContent = who; $("#who").hidden = !who; put($("#line"), text); $("#picks").textContent = ""; $("#more").hidden = false; speak(text); b.onclick = () => { A.tap(); hush(); b.onclick = null; b.hidden = true; free(ok); }; $("#more").focus({ preventScroll: true }); });
const choose = (who, text, picks) => new Promise((ok) => { busy++; const b = $("#talk"); b.hidden = false; b.onclick = null; $("#who").textContent = who; $("#who").hidden = !who; put($("#line"), text); $("#more").hidden = true; speak(text); const p = $("#picks"); p.textContent = "";
  picks.forEach((t, i) => { const q = el("button", "pick", t); q.onclick = (e) => { e.stopPropagation(); A.tap(); hush(); b.hidden = true; free(ok, i); }; p.append(q); }); });
const toast = (t) => { const e = $("#toast"); e.textContent = t; e.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => (e.hidden = true), 2600); };

// ---- a level ----
const HIDE = ["#bag", "#talk", "#panel", "#title", "#tell", "#menu", "#gate", "#road", "#map", "#garden", "#reward", "#levels", "#cards", "#gmenu", "#snap", "#hud"];
const clean = (cls) => { hush(); busy = 0; waiters = []; path = []; target = null; keys = {}; for (const q of HIDE) $(q).hidden = true; document.body.className = cls; if (garden) { garden.show = false; garden.hold(null); garden.pick(null); garden.raise = 0; } };
const sky = (a, b, stars) => { const d = document.documentElement.style; d.setProperty("--sky1", a); d.setProperty("--sky2", b); $("#stars").style.opacity = stars; };
const playing = (on) => { try { window.NoorBridge?.busy(on); } catch {} }; // the site asks before Back leaves
function scene(lv, i, label, radius) {
  playing(true);
  const my = ++run, st = STAGES[i], ents = new Map(), dead = () => my !== run; view = "world";
  clean("play"); $("#hud").hidden = false; A.place(label === "The Night of Lanterns" ? "night" : VILLAGE.includes(lv) ? ["well", "baker", "orchard", "harbor", "school"][VILLAGE.indexOf(lv)] : "road");
  W.radius = radius; W.build(lv.map, lv.theme); W.zoom = 1; W.shift = 0;
  sky(...lv.theme.sky, lv.theme.stars ?? 1);
  const hero = person({ robe: "#1f9e94", trim: "#e0b45c", hat: "hood", hatC: "#167a72", skin: "#a56c42", belt: "#7a5230", cloak: "#145f59" }); const lan = lanternMesh(0.8); lan.position.set(0, -0.86, 0.05); hero.userData.R.add(lan); hero.userData.hold = true;
  W.put(hero, lv.start[0], lv.start[1]); W.hero = hero; W.follow = hero.position; W.snap();
  const noor = noorMesh(); W.put(noor, lv.start[0] - 1, lv.start[1]);
  $("#chap").textContent = label; $("#goal").textContent = "";
  G = { S, W, ents, i, st, flags: S.flags, hero, noor, done: false,
    say, choose, toast, panel: panels(() => G), speak, tap: () => A.tap(), prints, kite: () => { G.carry(kiteMesh()); }, chime: () => A.chime(), soft: () => A.soft(), burst: (x, z, y = 1) => W.burst(x, y, z), hints: lv.hints || {},
    noorSays: (t) => say("Noor", t),
    goal(t, id) { $("#goal").textContent = t; G.want = id; G.next = false; hintAt = performance.now(); },
    add(e) { const o = { r: 1.05, on: true, y: 1.75, ...e }; if (o.mesh) W.put(o.mesh, o.x, o.z, o.my || 0, o.ry || 0); if (o.solid !== false && o.mesh) W.solid(Math.round(o.x), Math.round(o.z)); ents.set(o.id, o); return o; },
    folk(id, name, x, z, look, use, act = "Talk") { const m = person(look); m.rotation.y = look.ry ?? 0; return G.add({ id, x, z, mesh: m, name, act, use, folk: true }); },
    get: (id) => ents.get(id), off(id) { const e = ents.get(id); if (e) e.on = false; }, on(id) { const e = ents.get(id); if (e) e.on = true; },
    remove(id) { const e = ents.get(id); if (!e) return; e.on = false; e.gone = true; W.root.remove(e.mesh); W.solid(Math.round(e.x), Math.round(e.z), true); },
    move: (id, x, z, sp = 2.6) => new Promise((ok) => { const e = ents.get(id); if (e.solidCell !== false) W.solid(Math.round(e.x), Math.round(e.z), true); const r = W.path(e, { x, z }); e.route = r.cells.length ? r.cells : [{ x, z }]; e.speed = sp; e.arrived = () => { e.x = Math.round(e.mesh.position.x); e.z = Math.round(e.mesh.position.z); if (!e.ghost) W.solid(e.x, e.z); ok(); }; }),
    face(id, x, z) { const m = ents.get(id).mesh; m.rotation.y = Math.atan2(x - m.position.x, z - m.position.z); },
    carry(mesh) { if (G.held) hero.remove(G.held); G.held = mesh || null; hero.userData.lift = !!mesh; if (mesh) { mesh.position.set(0, 1.45, 0.1); mesh.rotation.y = 0; hero.add(mesh); } },
    brighter(n = 0.55) { W.radius = Math.min(13, W.radius + n * 0.44); A.chime(); W.burst(hero.position.x, 1.2, hero.position.z, 20); },
    until: (f) => new Promise((ok) => waiters.push({ f, ok })), wait: (ms) => new Promise((ok) => setTimeout(ok, ms)), dead,
    near: (id) => { const e = ents.get(id); return !!e && Math.hypot(e.x - hero.position.x, e.z - hero.position.z) < 2.2; }, busyNow: () => busy > 0, acting: 0, async scene(f) { path = []; target = null; const my = run; busy++; await f(); setTimeout(() => { if (my === run) busy = Math.max(0, busy - 1); }, 0); }, hold: () => { busy++; }, free: (ok, v) => free(ok, v), light(k) { W.clearMist(k); }, place(x, z) { hero.position.set(x, 0, z); path = []; target = null; } };
  return dead;
}
function level(i) {
  lang(); const st = STAGES[i], lv = LEVELS[st.id], dead = scene(lv, i, st.title, Math.max(3.6, S.light || 0));
  const ends = async () => {
    try {
      await lv.play(G); if (dead()) return;
      const [cx, cz] = lv.fire, fire = G.fire || W.campfire(cx, cz); let sat = false;
      G.add({ id: "fire", x: cx, z: cz, name: "Campfire", act: "Sit by the fire", mesh: null, use: async () => { sat = true; }, y: 1.3 });
      G.goal("Rest at the campfire", "fire"); fire.userData.set(false);
      await G.until(() => sat); if (dead()) return; G.off("fire"); fire.userData.set(true); A.chime();
      await finish(i, dead);
    } catch (e) { if (!dead()) { console.error(e); throw e; } }
  };
  ends();
}
const reach = (e) => Math.hypot(e.x - G.hero.position.x, e.z - G.hero.position.z);
async function act(e) { if (busy || G.acting || !e?.on || !e.use) return; path = []; target = null; e.busy = true; const g = G; g.acting++; G.hero.rotation.y = Math.atan2(e.x - G.hero.position.x, e.z - G.hero.position.z); if (e.folk && e.mesh && !e.stay) e.mesh.rotation.y = Math.atan2(G.hero.position.x - e.x, G.hero.position.z - e.z); A.tap(); try { await e.use(g, e); } finally { e.busy = false; g.acting--; hintAt = performance.now(); } }
const nearest = () => { let b = null, d = 1.65; for (const e of G.ents.values()) if (e.on && !e.gone && e.use) { const q = reach(e) - (e.r - 1.05); if (q < d) { d = q; b = e; } } return b; };
function goTo(e) { const r = W.path(G.hero.position, e, e.r); target = e; path = r.cells; if (!path.length && reach(e) <= e.r + 0.65) act(e); else if (r.dist > e.r + 0.75) { target = null; toast("The way is not open yet"); } }

// ---- after the chapter: the campfire telling ----
async function finish(i, dead) {
  const st = STAGES[i]; let fresh1 = false; busy++; $("#hud").hidden = true; W.zoom = 0.62; W.shift = 1.4; W.follow = { x: LEVELS[st.id].fire[0], z: LEVELS[st.id].fire[1] + 0.2 };
  G.noor.userData.at = { x: LEVELS[st.id].fire[0] + 1.15, z: LEVELS[st.id].fire[1] + 0.15, y: 0.85 }; W.th = { ...W.th, lampK: Math.min(0.3, W.th.lampK ?? 1) }; G.carry(null); path = []; target = null; G.hero.position.set(LEVELS[st.id].fire[0] - 1.05, -0.14, LEVELS[st.id].fire[1] + 0.2); G.hero.rotation.y = 1.35;
  if (!S.done.includes(st.id)) { S.done.push(st.id); S.light = Math.max(S.light, +W.radius.toFixed(2)); save(); quest(st.id); fresh1 = true; }
  if (S.mode !== "play") await telling(st, dead); if (dead()) return; if (fresh1) { const k = await reward([KEEPSAKES[st.id]], "A keepsake from the road", "It is waiting in My Garden."); if (dead()) return; if (k) return openGarden(KEEPSAKES[st.id]); } busy = 0;
  if (i === STAGES.length - 1) ending(); else road(i + 1, true);
}
function telling(st, dead) {
  return new Promise((ok) => {
    const T = $("#tell"), lines = st.tell.filter((l) => S.mode === "full" || !l[1]); let k = st.verse ? -1 : 0;
    const hud = !$("#hud").hidden; $("#hud").hidden = true; T.hidden = false; $("#tellStage").textContent = st.stage; const A0 = $("#ayah"), M = $("#mean"), L = $("#tellLine"), dots = $("#dots");
    dots.textContent = ""; for (let j = 0; j <= lines.length; j++) dots.append(el("i"));
    if (!st.verse) dots.lastChild.remove(); $("#tellAll").hidden = $("#tellWorry").hidden = !st.verse; if (st.dua) { $("#ayah").textContent = st.dua.ar; } const show = () => { [...dots.children].forEach((d, j) => (d.className = j <= (st.verse ? k + 1 : k) ? "on" : "")); const first = k < 0; A0.hidden = M.hidden = !first; L.hidden = first; if (st.dua) A0.hidden = false; $("#tellBack").disabled = k <= (st.verse ? -1 : 0);
      if (first) { A0.textContent = VERSES[st.id].join(" ۝ "); put(M, st.verse.say); const r = refs("Q" + st.verse.ref)[0], a = el("a", "ref", r.t); a.href = r.u; a.target = "_blank"; a.rel = "noopener"; M.append(" ", a); speak(st.verse.say); } else { put(L, lines[k][0]); speak(lines[k][0]); }
      $("#tellNext").textContent = k === lines.length - 1 ? "Finish" : "Next"; };
    $("#tellNext").onclick = () => { A.tap(); if (k < lines.length - 1) { k++; show(); } else end(); }; $("#tellBack").onclick = () => { A.tap(); if (k > (st.verse ? -1 : 0)) { k--; show(); } };
    $("#tellSkip").onclick = () => end(); $("#tellAll").onclick = () => accounts(st); $("#tellWorry").onclick = async () => { hush(); await say("Noor", "Allah's mercy is bigger than any mistake. He said: do not lose hope in the mercy of Allah. He forgives all sins."); await say("Noor", "Is there a grown-up you would like to talk to? You can stop here. The road will wait for you."); $("#tellNext").focus({ preventScroll: true }); }; $("#tellVoice").onclick = () => { S.voice = !S.voice; save(); voiceBtn(); S.voice ? show() : hush(); };
    const voiceBtn = () => { $("#tellVoice").textContent = S.voice ? "Stop reading aloud" : "Read aloud"; }; voiceBtn(); show(); $("#tellNext").focus({ preventScroll: true });
    const end = () => { hush(); T.hidden = true; if (hud && !dead()) $("#hud").hidden = false; if (!dead()) ok(); };
  });
}
function accounts(st) {
  const B = $("#book"), list = $("#bookList"); B.hidden = false; list.textContent = ""; $("#bookTitle").textContent = st ? st.stage : "Every account";
  $("#bookNote").textContent = S.mode === "full" ? "In plain words, with where each one comes from. A scholar has not reviewed these yet." : "The hardest accounts, about the Fire and punishment, are left out. A grown-up can turn them on. A scholar has not reviewed these yet.";
  for (const s of st ? [st] : STAGES) { if (!st) list.append(el("h3", "", `${s.n}. ${s.stage}`)); const ol = el("ul");
    for (const a of s.all) { if (a[2] && S.mode !== "full") continue; const li = el("li"); li.append(put(el("p"), a[0])); const r = el("p", "refs"); refs(a[1]).forEach((x) => { const q = el("a", "ref", x.t); q.href = x.u; q.target = "_blank"; q.rel = "noopener"; r.append(q, " "); }); li.append(r); ol.append(li); } list.append(ol); }
  $("#bookBox").scrollTop = 0; $("#bookClose").focus({ preventScroll: true });
}
$("#bookClose").onclick = () => ($("#book").hidden = true);

// ---- the Village ----
const got = (id) => S.deeds.includes(id), placeDeeds = (k) => DEEDS.filter((d) => d.place === k), lit = (k) => placeDeeds(k).filter((d) => got(d.id)).length, whole = (k) => lit(k) === 6, openPlace = (k) => S.open || k === 0 || whole(k - 1) || lit(k) > 0;
const half = () => 8 + 2 * PLACES.filter((_, k) => whole(k)).length;
const owned = () => new Set([...START, ...DEEDS.filter((d) => got(d.id)).flatMap((d) => d.gives), ...S.done.map((id) => KEEPSAKES[id])]);
const mixc = (a, b, k) => { const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), x = p(a), y = p(b); return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * k)).join()})`; };
function warmth(k, dur) { const n = lit(k) / 6; W.hemi.intensity = 0.8 + n * 0.75; W.moon.intensity = 0.85 + n * 0.6; W.moon.color.set(mixc("#b8c6ff", "#ffd9a0", n)); W.hemi.color.set(mixc("#9fb0ea", "#ffe4c0", n)); sky(mixc("#0f1840", "#3a4688", n), mixc("#38478a", "#f0a873", n), 0.9 - n * 0.6); }
function village(k) {
  lang();   const lv = VILLAGE[k], pl = PLACES[k], dead = scene(lv, 0, pl.name, 7.5); G.village = k; const mk = lv.marks; const acts = activities(() => G); lv.dress(W, mk); warmth(k);
  const lamps = {}; placeDeeds(k).forEach((d, i) => { const [x, z] = mk["jklmnp"[i]]; lamps[d.id] = W.lampPost(x, z, got(d.id)); const look = LOOKS[d.id], [px, pz] = mk[d.at], m = typeof look === "function" ? look() : person(look); if (look.sad || (typeof look !== "function" && !got(d.id) && i % 2)) m.userData.sad = !got(d.id); const e = G.add({ id: d.id, x: px, z: pz, mesh: m, name: d.who, act: d.act, folk: typeof look !== "function", r: typeof look === "function" ? 1.25 : 1.05, y: typeof look === "function" ? 1.15 : 1.75, use: () => talk(d) }); if (typeof look === "function") e.stay = true; if (got(d.id)) { e.quiet = true; e.act = "Say salam"; } });
  G.add({ id: "gate", x: mk.q[0], z: mk.q[1], name: "My Garden", act: "Go in", y: 2.2, mesh: gateMesh(), solid: false, r: 1.3, use: async () => openGarden() });
  // The nearest person who still needs help gets the big golden light. Anyone else can be helped first.
  const next = () => { const d = placeDeeds(k).filter((q) => !got(q.id)).map((q) => G.get(q.id)).sort((a, b) => reach(a) - reach(b))[0]; G.goal(d ? "Somebody needs a hand. Look for a golden light." : "Every lantern is lit", d?.id ?? null); G.next = !!d; };
  const talk = async (d) => { const e = G.get(d.id);
    if (G.quest) { if (G.quest === d.id && G.back === 0) { G.back = 1; return; } return G.say("Noor", "One thing at a time. Let's finish this one first."); }
    if (got(d.id)) { const c = await G.choose(d.by || (d.who === "A coin on the ground" ? "Noor" : d.who), "Assalamu alaikum! Would you like to help again?", ["Yes", "Just saying salam"]); if (c) return; } else { await G.noorSays(d.see); await G.say(d.by || d.who, d.ask); }
    const [kind, c] = d.run, lvl = S.band ?? 1; if (["search", "tracks", "friend", "peace"].includes(kind)) { G.quest = d.id; setTimeout(async () => { const ok = await acts[kind](c, lvl, mk, d.id); if (dead() || !ok) return; G.quest = null; G.back = undefined; await done(d); }, 0); return; }
    await acts[kind](c, lvl); if (!dead()) setTimeout(() => done(d), 0); };
  const done = async (d) => { const first = !got(d.id), e = G.get(d.id); G.goal("", null); e.mesh.userData.sad = false; if (e.folk) e.mesh.userData.lift = true; lamps[d.id].userData.set(true); A.chime(); G.burst(e.x, e.z, 1.4); e.quiet = true; e.act = "Say salam"; if (first) { S.deeds.push(d.id); S.last = d.id; S.rounds++; save(); quest(d.id); warmth(k); }
    await G.scene(async () => { await G.say(d.by || (d.id === "the-missing-coin" ? "Neighbor" : d.who), d.thanks); if (e.folk) e.mesh.userData.lift = false; await G.noorSays(d.feel); }); if (dead()) return;
    if (!first) return next(); const build = await reward(d.gives, "Two new pieces", d.name); if (dead()) return;
    if (whole(k)) { await finished(k, dead); return; } if (build) return openGarden(d.gives[0]); if (S.rounds % 2 === 0) await G.noorSays(`Time to move! ${BREAKS[(S.rounds / 2) % BREAKS.length | 0]}`); if (!dead()) next(); };
  next(); (async () => { if (!S.seen.includes("v" + k)) { S.seen.push("v" + k); save(); if (k === 0) { await G.noorSays("Assalamu alaikum. That means: peace be upon you. I'm Noor."); await G.noorSays("Our lanterns went dim. People got busy, and stopped noticing each other."); await G.noorSays("A lantern lights when somebody is helped. Who can you see?"); } else await G.noorSays(["", "Can you smell the bread? This is Baker's Square.", "The Orchard. Mind the goats.", "The Harbor. Listen to the gulls.", "Hilltop School. You can see every lantern you lit from here."][k]); } })();
}
const gateMesh = () => { const g = new THREE.Group(); for (const z of [-0.8, 0.8]) g.add(block(0, 0.9, z, 0.4, 1.8, 0.4, "#f1e8d6"), block(0, 1.86, z, 0.5, 0.14, 0.5, "#e0b45c")); g.add(block(0, 2.02, 0, 0.36, 0.24, 2.2, "#f1e8d6"), block(0, 2.18, 0, 0.46, 0.1, 2.4, "#2f8f86"), block(0, 0.95, 0, 0.05, 1.8, 1.2, "#ffe9b8", 1)); return g; };
async function finished(k, dead) {
  const p = PLACES[k]; quest(p.quest); A.chime(); await G.noorSays(`Look! Every lantern in ${p.name} is shining.`); await G.noorSays("And your garden has grown wider. There is more room to build."); if (dead()) return;
  if (p.story && !S.stories.includes(p.story)) { const s = STORIES[p.story]; const c = await G.choose("Noor", `Would you like to hear about ${s.title}, ${s.sub}?`, ["Yes, please", "Later"]); if (dead()) return; if (!c) { await story(p.story, dead); if (dead()) return; } }
  if (k === 4 && !S.night) return night(); map(k + 1);
}
const story = (id, dead = () => false) => { const s = STORIES[id]; if (!S.stories.includes(id)) { S.stories.push(id); save(); } return telling({ id, stage: `${s.title}, ${s.sub}`, tell: s.tell.map((t) => [t]) }, dead); };
async function night() {
  lang();   const dead = scene(NIGHT, 0, "The Night of Lanterns", 8), mk = NIGHT.marks; for (const q of "jklmnp") W.lampPost(...mk[q], true); GUESTS.forEach(([m, look, n]) => G.folk(m, n, ...mk[m], look, null).quiet = true); G.goal("", null); W.zoom = 0.9; W.follow = { x: 12, z: 4 };
  await G.scene(async () => { await G.noorSays("The whole village has walked up the hill tonight."); for (const [m, , n, t] of GUESTS) { const e = G.get(m); e.mesh.userData.lift = true; G.burst(e.x, e.z, 1.4); await G.say(n, t); e.mesh.userData.lift = false; if (dead()) return; } await G.noorSays("Do you remember Asiyah? She lived in a palace, and this is what she asked for."); }); if (dead()) return;
  await telling({ id: "dua", stage: "Asiyah's dua", dua: DUA, tell: [[DUA.say]] }, dead); if (dead()) return; S.night = true; save(); openGarden(null, true);
}

// ---- what a deed gives: two pieces, and a card for the ones we were told about ----
function reward(ids, head, sub) { return new Promise((ok) => { const b = $("#rewardBody"); b.textContent = ""; $("#rewardHead").textContent = head; $("#rewardSub").textContent = sub; const row = el("div", "gifts"); ids.forEach((id) => { const f = el("figure"), im = el("img"); im.src = piecePic(id); im.alt = ""; f.append(im, el("figcaption", "", PIECE[id].n)); row.append(f); }); b.append(row); const cards = ids.filter((id) => CARDS[id]); cards.forEach((id) => { const c = el("div", "jcard"); c.append(el("b", "", PIECE[id].n), put(el("p"), CARDS[id][0])); const r = el("p", "refs"); refs(CARDS[id][1]).forEach((x) => r.append(el("span", "ref", x.t), " ")); c.append(r); b.append(c); }); speak(cards.length ? cards.map((id) => CARDS[id][0]) : ids.map((id) => PIECE[id].n + ".")); busy++; $("#reward").hidden = false; $("#rewardBox").scrollTop = 0; const end = (v) => { hush(); A.tap(); $("#reward").hidden = true; busy = Math.max(0, busy - 1); ok(v); }; $("#rewardBuild").onclick = () => end(true); $("#rewardStay").onclick = () => end(false); $("#rewardBuild").focus({ preventScroll: true }); }); }

// ---- the picture map ----
function map(k = 0) {
  playing(false);
  lang(); clean("menu"); A.place("title"); run++; view = "world"; G = null; sky("#101a44", "#5a5a9a", 1); $("#map").hidden = false; const b = $("#places"); b.textContent = "";
  PLACES.forEach((p, i) => { const can = openPlace(i), q = el("button", `stop big${whole(i) ? " done" : ""}${i === k ? " next" : ""}`); q.disabled = !can; const im = el("img"); im.src = personPic("p" + i, [LOOKS["dates-at-the-well"], LOOKS["bread-before-sunset"], LOOKS["the-little-lost-goat"], LOOKS["patch-the-boat"], LOOKS["books-up-the-hill"]][i]); im.alt = ""; const d = el("span", "lamps6"); for (let n = 0; n < 6; n++) d.append(el("i", n < lit(i) ? "on" : "")); d.setAttribute("aria-label", `${lit(i)} of 6 lanterns lit`); q.append(im, el("span", "name", p.name), el("span", "sub", can ? p.about : `Opens when ${PLACES[i - 1].name} is lit`), d); q.onclick = () => { A.start(); A.tap(); village(i); }; b.append(q); });
  $("#mapNight").hidden = !S.night; $("#mapNight").onclick = () => night(); $("#mapHome").onclick = () => title(); $("#mapGarden").onclick = () => openGarden(); $("#mapBox").scrollTop = 0;
}

// ---- Path of Light: the night road that a grown-up opens ----
function road(next, after) {
  playing(false);
  lang(); clean("menu"); A.place("road"); run++; view = "world"; G = null; sky("#0a1030", "#1d2a5c", 1); $("#road").hidden = false;
  const box = $("#stops"); box.textContent = ""; $("#roadHead").textContent = after ? "Your light is wider now" : "Path of Light";
  $("#ask").hidden = !after; if (after) $("#ask").textContent = `To talk about together: ${STAGES[next - 1].ask}`; $("#break").hidden = !(after && next % 2 === 0);
  STAGES.forEach((s, i) => { const done = S.done.includes(s.id), can = S.open || done || i === 0 || S.done.includes(STAGES[i - 1].id), b = el("button", `stop${done ? " done" : ""}${i === next ? " next" : ""}`); b.disabled = !can; b.append(el("span", "num", s.n), el("span", "name", s.title), el("span", "sub", done ? s.stage : can ? "Ready" : "Dark")); b.onclick = () => { A.start(); A.tap(); level(i); }; box.append(b); });
  const n = STAGES[next], go = $("#roadGo"); go.hidden = !n; if (n) { go.textContent = `Walk on: ${n.title}`; go.onclick = () => { A.start(); A.tap(); level(next); }; } $("#roadGarden").hidden = !!n; $("#roadGarden").onclick = () => openGarden("table");
  $("#onward").hidden = !!n; $("#onwardGo").onclick = () => { A.tap(); save(); window.NoorBridge?.openGame("before-the-bridge"); }; // when the whole road is walked $("#roadBox").scrollTop = 0;
}
function ending() { road(-1, false); $("#roadHead").textContent = "You are home"; $("#ask").hidden = false; $("#ask").textContent = `The road ends at a garden gate. It is the garden you have been building. To talk about together: ${STAGES[9].ask}`; }
const toRoad = () => { A.start(); A.tap(); if (!S.road) return gate(() => intro()); const n = STAGES.findIndex((s) => !S.done.includes(s.id)); road(n); };

// ---- the front page ----
function title(first) {
  playing(false);
  lang(); layout(); clean("menu"); A.place("title"); run++; G = null; view = "garden"; sky("#8fc3dc", "#f7dca6", 0); $("#title").hidden = false; const own = S.gardens[S.g].p; garden.resize(W.w, W.h); garden.load(own.length > 40 ? own : sample(), own.length > 40 ? half() : 8, S.flowers); garden.leave(); garden.gateM.visible = false; garden.show = !calm(); garden.yaw = garden.yawTo = -0.25; garden.pitch = 0.5; garden.want.set(0, 1, 0); garden.focus.copy(garden.want); { let r = 8, x = 0, z = 0; if (own.length > 40) { const X = own.map((p) => p[1]), Z = own.map((p) => p[3]), mm = (a) => [Math.min(...a), Math.max(...a) + 1], [a, b] = mm(X), [c, d] = mm(Z); r = Math.max(6, (b - a) / 2, (d - c) / 2); x = (a + b) / 2; z = (c + d) / 2; } garden.want.set(x, 1, z); garden.focus.copy(garden.want); garden.dist = garden.distTo = r * 2.9; } garden.raise = W.w / W.h < 0.8 ? 3.4 : 0;
  const cards = [["#goVillage", itemPic("well"), () => (S.band === null ? levels(() => village(0)) : PLACES.some((_, i) => lit(i)) ? map(Math.max(0, PLACES.findIndex((_, i) => !whole(i)))) : village(0))], ["#goGarden", piecePic("pearldome"), () => (S.band === null ? levels(() => openGarden()) : openGarden())], ["#goRoad", piecePic("lantern"), toRoad]]; for (const [id, pic, go] of cards) { const q = $(id); q.querySelector("img").src = pic; q.onclick = () => { A.start(); A.tap(); go(); }; }
  $("#goRoad small").textContent = S.road ? `${S.done.length} of 10 chapters` : "Open it with a grown-up"; $("#goVillage small").textContent = S.deeds.length ? `${S.deeds.length} of 30 good deeds` : "Help somebody, and light a lantern"; $("#goGarden small").textContent = own.length ? `${pcs(own.length)} in ${S.gardens[S.g].n}` : "Build anything you like";
  $("#goBook").onclick = () => book(); $("#goToday").hidden = !S.last; $("#goToday").onclick = today; $("#grown").onclick = () => gate(() => parents()); { const q = $("#goLang"); q.textContent = S.lang === "ar" ? "English" : "العربية"; q.lang = S.lang === "ar" ? "en" : "ar"; q.onclick = () => { A.tap(); hush(); S.lang = S.lang === "ar" ? "en" : "ar"; save(); title(); }; }
  if (first === true && S.take) { const d = DEEDS.find((q) => q.id === S.take); S.take = null; save(); if (d) setTimeout(async () => { const c = await choose("Noor", `Welcome back. Did you get to try it? ${d.home}`, ["Yes, I did", "Not yet"]); if (!c) { S.flowers++; save(); await say("Noor", "Alhamdulillah. That means: all praise is for Allah."); await say("Noor", "A small flower has opened beside your garden gate."); } else await say("Noor", "That's all right. There is always somebody to help."); }, 400); }
}
async function today() { const d = DEEDS.find((q) => q.id === S.last); S.take = d.id; S.last = null; save(); $("#goToday").hidden = true; await say("Noor", `Here is something to take home. ${d.home}`); await say("Noor", "Everything you built is safe. Assalamu alaikum."); }
function levels(then) { $("#levels").hidden = false; document.querySelectorAll("#levels [data-band]").forEach((q) => { const i = +q.dataset.band; q.querySelector(".lamps").replaceChildren(...Array.from({ length: i + 1 }, () => { const im = el("img"); im.alt = ""; im.src = piecePic("lantern"); return im; })); q.onclick = () => { A.start(); A.tap(); S.band = i; if (!i) S.voice = true; save(); $("#levels").hidden = true; then(); }; }); }

// ---- the grown-ups' part ----
function gate(then) {
  const a = 12 + Math.floor(Math.random() * 7), b = 6 + Math.floor(Math.random() * 3), g = $("#gate"); g.hidden = false; $("#gateQ").textContent = `${a} × ${b} = ?`; const inp = $("#gateIn"); inp.value = ""; $("#gateMsg").textContent = ""; inp.focus({ preventScroll: true });
  const go = () => { if (+inp.value === a * b) { g.hidden = true; then(); } else { $("#gateMsg").textContent = "Not quite. Please ask a grown-up."; inp.select(); } }; $("#gateGo").onclick = go; inp.onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); go(); } }; // no form: the website's frame does not allow them
  $("#gateBack").onclick = () => (g.hidden = true);
}
const syncMenu = () => { document.querySelectorAll("[name=mode]").forEach((r) => { r.checked = r.value === (S.mode || "full"); r.onchange = () => { S.mode = r.value; save(); }; }); document.querySelectorAll("[name=band]").forEach((r) => { r.checked = +r.value === S.band; r.onchange = () => { S.band = +r.value; save(); }; }); document.querySelectorAll("[name=lang]").forEach((r) => { r.checked = r.value === S.lang; r.onchange = () => { S.lang = r.value; save(); lang(); }; }); for (const [id, k, f] of [["#setVoice", "voice"], ["#setSound", "sound", () => (S.sound ? (A.start(), A.mute()) : A.mute())], ["#setOpen", "open"], ["#setRoad", "road"], ["#setLeft", "left", layout], ["#setStill", "still", layout]]) { const q = $(id); q.checked = S[k]; q.onchange = () => { S[k] = q.checked; if (k === "road" && !S.mode) S.mode = "full"; save(); f?.(); }; } };
function intro() { const m = $("#menu"); m.hidden = false; $("#menuBox").classList.add("roadOnly"); $("#menuHead").textContent = "Path of Light, for grown-ups"; if (!S.mode) S.mode = "full"; syncMenu(); $("#menuBox").scrollTop = 0; $("#seeAll").onclick = () => accounts(null); $("#reset").hidden = true; const c = $("#menuClose"); c.textContent = "Open the road"; c.onclick = () => { S.road = true; save(); m.hidden = true; road(Math.max(0, STAGES.findIndex((s) => !S.done.includes(s.id)))); }; $("#menuBack").hidden = false; $("#menuBack").onclick = () => (m.hidden = true); }
function parents() {
  const m = $("#menu"); m.hidden = false; $("#menuBox").classList.remove("roadOnly"); $("#menuHead").textContent = "For grown-ups"; $("#menuBox").scrollTop = 0; syncMenu(); $("#menuBack").hidden = true;
  $("#seeAll").onclick = () => accounts(null); $("#seeSrc").onclick = sources; $("#seeHome").onclick = homeCards; $("#seePrint").onclick = printable; const rs = $("#reset"); rs.hidden = false; rs.textContent = "Clear everything and start again"; let sure = 0; rs.onclick = () => { if (!sure++) return (rs.textContent = "Tap again to erase every garden and all progress"); const k = S; S = { ...fresh(), voice: k.voice, sound: k.sound }; save(); m.hidden = true; title(); };
  const c = $("#menuClose"); c.textContent = "Done"; c.onclick = () => { save(); m.hidden = true; if (!$("#title").hidden) title(); };
}
const sheet = (h, note, fill) => { const L = $("#bookList"); $("#book").hidden = false; L.textContent = ""; $("#bookTitle").textContent = h; $("#bookNote").textContent = note; fill(L); $("#bookBox").scrollTop = 0; $("#bookClose").focus({ preventScroll: true }); };
const li = (ul, text, ref, pic, child) => { const q = el("li"); if (pic) { const i = el("img", "lipic"); i.src = pic; i.alt = ""; q.append(i); } q.append(put(el("p"), text)); if (ref) { const r = el("p", "refs"); refs(ref).forEach((x) => { const a = el(child ? "span" : "a", "ref", x.t); if (!child) { a.href = x.u; a.target = "_blank"; a.rel = "noopener"; } r.append(a, " "); }); q.append(r); } ul.append(q); return q; };
function sources() { sheet("Where the words come from", "In plain words. A scholar has not reviewed these yet. The Village and My Garden never mention the Fire or punishment.", (L) => { let u = el("ul"); L.append(el("h3", "", "Behind the good deeds"), u); KIND_SOURCES.forEach(([t, r]) => li(u, t, r)); u = el("ul"); L.append(el("h3", "", "The Jannah cards"), u); Object.entries(CARDS).forEach(([id, c]) => li(u, `${PIECE[id].n}: ${c[0]}${id === "clearwall" ? " (Al-Albani graded this good, Zubair Ali Zai weak.)" : ""}`, c[1])); u = el("ul"); L.append(el("h3", "", "The four stories"), u); Object.values(STORIES).forEach((s) => li(u, `${s.title}, ${s.sub}.${s.also ? ` ${s.also}` : ""}`, s.refs)); li(u, `The dua at the Night of Lanterns: ${DUA.say}`, DUA.ref); }); }
function homeCards() { sheet("Take it home", "One small thing for real life after each good deed. The game never counts these, and never asks for proof.", (L) => PLACES.forEach((p, k) => { const u = el("ul"); L.append(el("h3", "", p.name), u); placeDeeds(k).forEach((d) => li(u, `${d.name}: ${d.home}`)); })); }
// The child's own book: cards and stories they have earned
function book() { const have = owned(), cs = Object.keys(CARDS).filter((id) => have.has(id)); sheet("My card book", cs.length || PLACES.some((p, k) => p.story && whole(k)) ? "Things we were told about Jannah, and stories Noor has told you." : "Your cards will collect here when you earn a piece the Quran or the Prophet ﷺ told us about.", (L) => { put($("#bookNote"), $("#bookNote").textContent); const told = PLACES.filter((p, k) => p.story && (whole(k) || S.stories.includes(p.story))).map((p) => p.story); if (told.length) { L.append(el("h3", "", "Stories")); const r = el("div", "row"); told.forEach((id) => { const q = el("button", "quiet", STORIES[id].title); q.onclick = () => { $("#book").hidden = true; const t = $("#title").hidden; $("#title").hidden = true; story(id).then(() => { if (!t) $("#title").hidden = false; }); }; r.append(q); }); L.append(r); } if (cs.length) { const u = el("ul"); L.append(el("h3", "", "Jannah cards"), u); cs.forEach((id) => li(u, CARDS[id][0], CARDS[id][1], piecePic(id), true)); } }); }
$("#home").onclick = () => (G?.village !== undefined ? map(G.village) : title()); $("#roadHome").onclick = () => title(); $("#hudGrown").onclick = () => gate(() => parents());
$("#hint").onclick = () => { if (!G || busy) return; const e = G.want && G.ents.get(G.want); if (G.village !== undefined && (!G.want || G.next)) { const n = [...G.ents.values()].filter((q) => q.on && !q.quiet && q.id !== "gate").sort((a, b) => reach(a) - reach(b))[0]; if (!n) return say("Noor", "Everyone here is smiling. The gate to your garden is at the end of the lane."); G.want = n.id; return say("Noor", `I think ${n.name === "A coin on the ground" ? "something is on the ground" : /^(A |Two |Stuck|Thirsty)/.test(n.name) ? n.name.toLowerCase().replace(/^(stuck|thirsty)/, "the $1") + " could use some help" : n.name + " could use some help"}. Look for the golden light.`); } say("Noor", G.hints[G.want] || (e?.name ? `Look for the golden light above ${/^(the|your|a) /i.test(e.name) ? e.name.toLowerCase() : e.name}.` : $("#goal").textContent + ".")); };

// ---- My Garden ----
let hand = null, turn = 0, pat = 0, fam = 0, mirror = false, wipe = 0, moving = null, tidy = 0;
const store = () => { clearTimeout(store.t); store.t = setTimeout(() => { S.gardens[S.g].p = garden.save(); save(); }, 350); };
function openGarden(piece, finale) {
  playing(true);
  const from = S.gardens[S.g]; lang(); clean("garden"); A.place("garden"); run++; G = null; view = "garden"; sky("#9fd0e2", "#f8dfa8", 0); $("#garden").hidden = false; garden.resize(W.w, W.h); garden.load(from.p, half(), S.flowers); garden.leave(); if (garden.hero) garden.hero.userData.in = 0; garden.yaw = garden.yawTo = 0.35; garden.pitch = 0.74; garden.want.set(0, 0, 1); garden.focus.copy(garden.want); garden.dist = 30; garden.distTo = 19; hand = null; moving = null; turn = 0; mirror = false; if (piece) fam = PIECE[piece].fam; bars(); if (piece) take(piece);
  if (finale) { $("#garden").classList.add("quietui"); garden.show = true; garden.distTo = garden.half * 2.2; setTimeout(async () => { await say("Noor", "What you built is beautiful."); await say("Noor", "What you did was better."); $("#garden").classList.remove("quietui"); garden.show = false; }, 2600); return; }
  if (!S.seen.includes("g")) { S.seen.push("g"); save(); setTimeout(async () => { await say("Noor", "Salam. This is your garden. You can build anything here."); await say("Noor", "Tap a piece below. Then tap the grass. Nothing you make can break."); }, 500); } else toast("Salam. Your garden is just as you left it.");
}
const icon = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true">${{ undo: '<path d="M9 7L4 12l5 5M4 12h10a6 6 0 0 1 0 12"/>', spin: '<path d="M4 12a8 8 0 1 1 3 6.2M4 20v-5h5"/>', near: '<path d="M12 5v14M5 12h14"/>', far: '<path d="M5 12h14"/>', walk: '<circle cx="12" cy="5" r="2.4"/><path d="M12 8v7l-3.5 6M12 15l3.5 6M7.5 12l4.5-3 4 3.5"/>', build: '<path d="M4 20h16v-6H4zM7 14V8h10v6M10 8V4h4v4"/>', cards: '<path d="M5 4h11v16H5zM16 7l4 1.5-3 11"/>', more: '<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>', home: '<path d="M4 11l8-7 8 7M6 10v10h12V10"/>', people: '<circle cx="8" cy="8" r="3"/><circle cx="16.5" cy="9" r="2.4"/><path d="M3 20c0-5 2-7 5-7s5 2 5 7M14 14c3-1 6 1 6 6"/>', turn: '<path d="M20 12a8 8 0 1 0-3 6.2M20 20v-5h-5"/>', off: '<path d="M6 6l12 12M18 6L6 18"/>', move: '<path d="M12 3v18M3 12h18M12 3l-3 3M12 3l3 3M12 21l-3-3M12 21l3-3M3 12l3-3M3 12l3 3M21 12l-3-3M21 12l-3 3"/>', again: '<path d="M8 8h12v12H8zM4 16V4h12"/>', paint: '<path d="M4 4h16v6H4zM12 10v4M10 14h4v6h-4z"/>', mirror: '<path d="M12 3v18M9 7L3 17h6zM15 7l6 10h-6z"/>' }[k]}</svg>`;
document.querySelectorAll("[data-icon]").forEach((b) => { const t = b.textContent; b.innerHTML = icon(b.dataset.icon); b.append(el("span", "", t)); });
const take = (id, t = 0, p = 0) => { hand = id; turn = t; if (p !== undefined) pat = p; garden.pick(null); garden.hold(id, t); bars(); if (id) speak(PIECE[id].n); };
function bars() {
  const have = owned(), tabs = $("#fams"), tray = $("#tray"), walk = garden.mode === "walk"; $("#gname").textContent = S.gardens[S.g].n; $("#gcount").textContent = garden.pieces.size ? pcs(garden.pieces.size) : "Tap a piece, then tap the grass"; $("#gWalk").innerHTML = icon(walk ? "build" : "walk"); $("#gWalk").append(el("span", "", walk ? "Build" : "Walk")); $("#dock").hidden = walk; $("#gUndo").disabled = !garden.undo.length; $("#gUndo").hidden = walk;
  if (tabs.children.length !== FAMILIES.length) { tabs.textContent = ""; const show = ["block", "lantern", "roundarch", "smalldome", "fountain", "fruittree", "tent"]; FAMILIES.forEach((n, i) => { const q = el("button", "fam"), im = el("img"); im.src = piecePic(show[i]); im.alt = ""; q.append(im); q.setAttribute("aria-label", n); q.title = n; q.onclick = () => { A.tap(); fam = i; tray.scrollLeft = 0; bars(); }; tabs.append(q); }); }
  [...tabs.children].forEach((q, i) => { q.setAttribute("aria-pressed", i === fam); q.hidden = i === 6 && !S.road; });
  const list = PIECES.filter((p) => p.fam === fam), key = fam + ":" + list.filter((p) => have.has(p.id)).length; if (tray.dataset.k !== key) { tray.dataset.k = key; tray.textContent = ""; list.sort((a, b) => have.has(b.id) - have.has(a.id)).forEach((p) => { const ok = have.has(p.id), q = el("button", ok ? "tile" : "tile shut"), im = el("img"); im.src = piecePic(p.id); im.alt = ""; im.draggable = false; q.append(im, el("span", "", ok ? p.n : p.road ? "From the road" : PLACES[DEEDS.find((d) => d.gives.includes(p.id)).place].name)); q.dataset.id = p.id; if (!ok) { q.onclick = () => { const d = DEEDS.find((x) => x.gives.includes(p.id)); toast(p.road ? `${p.n}: from the road, in ${STAGES.find((s) => s.id === p.road).title}` : `${p.n}: from ${d.name}, in ${PLACES[d.place].name}`); }; } else { q.onclick = () => { if (q.dragged) return (q.dragged = 0); A.tap(); hand === p.id ? take(null) : take(p.id, 0, pat); }; q.onpointerdown = (e) => drag(e, p.id, q); } tray.append(q); }); }
  [...tray.children].forEach((q) => q.setAttribute("aria-pressed", hand === q.dataset.id)); const sel = garden.sel; $("#held").hidden = !hand || walk; $("#picked").hidden = !sel || walk || !!hand; $("#heldName").textContent = hand ? (moving ? `Moving: ${PIECE[hand].n}` : PIECE[hand].n) : ""; $("#pickedName").textContent = sel ? PIECE[sel.id].n : ""; $("#gMirror").hidden = S.band !== 2 || !hand; $("#gMirror").setAttribute("aria-pressed", mirror);
  const can = (id) => id && S.pats.length && PIECE[id].box().some((b) => b[7] === "s" || b[7]?.s), pw = $("#pats"), on = hand ? pat : sel?.p || 0; pw.hidden = walk || !can(hand || sel?.id); if (!pw.hidden) { pw.textContent = ""; for (const n of [0, ...S.pats]) { const q = el("button", "swatch"); if (n) q.style.backgroundImage = `url(${patternPic(n)})`; q.setAttribute("aria-label", n ? PATTERNS[n - 1][0] : "Plain"); q.title = n ? PATTERNS[n - 1][0] : "Plain"; q.setAttribute("aria-pressed", on === n); q.onclick = () => { A.tap(); if (hand) { pat = n; bars(); } else { const o = garden.sel, c = { id: o.id, x: o.x, y: o.y, z: o.z, t: o.t, p: n }; garden.act([c], [o]); garden.pick(c); store(); bars(); } }; pw.append(q); } }
}
const clack = (id) => { const f = PIECE[id].fam, w = PIECE[id].water; w ? (A.tone(520, 0.2, 0.05), A.tone(390, 0.3, 0.04, 0.07)) : f === 5 ? A.tone(300, 0.16, 0.05, 0, "triangle") : f === 1 ? A.tone(880, 0.4, 0.04) : A.tone(170 + Math.random() * 30, 0.1, 0.09, 0, "triangle"); };
function setDown(px, py) { const hit = garden.hit(px, py, moving); if (!hit) return false; if (moving) { const s = garden.spot(hand, turn, hit, moving); if (!s) return false; const c = { id: hand, ...s, t: turn, p: moving.p }; garden.act([c], [moving]); moving = null; clack(hand); take(null); garden.pick(c); store(); bars(); return true; }
  const n = garden.pieces.size; if (n >= LIMIT) { say("Noor", "This garden is full, and it is lovely. Shall we start another one?"); return false; } const got = garden.place(hand, turn, pat, hit, mirror); if (!got) { toast("It is as high as it can go"); return false; } clack(hand); store(); bars(); if (n < 2300 && garden.pieces.size >= 2300) say("Noor", "Your garden is nearly full. You can start another one from the three dots."); clearTimeout(tidy); tidy = setTimeout(judge, 700); return true; }
function judge() { if (view !== "garden" || $("#garden").hidden || busy) return; const i = BUILDS.findIndex(([, , f], k) => !S.pats.includes(k + 1) && f(garden)); if (i >= 0) earn(i); }
async function earn(i, own) { S.pats.push(i + 1); save(); A.chime(); await say("Noor", own ? "I can see it now. That counts." : `${BUILDS[i][0]}! You made it.`); await say("Noor", `Here is a new pattern for you: ${PATTERNS[i][0]}.`); bars(); }
function drag(e, id, q) { const x0 = e.clientX, y0 = e.clientY; let on = 0; const mv = (m) => { const b = $("#view").getBoundingClientRect(); if (!on && y0 - m.clientY > 26 && Math.abs(m.clientY - y0) > Math.abs(m.clientX - x0) * 0.8) { on = 1; q.dragged = 1; $("#tray").classList.add("drag"); if (hand !== id) take(id, 0, pat); } if (on) { m.preventDefault(); garden.aim(garden.hit(m.clientX - b.left, m.clientY - b.top - (m.pointerType === "touch" ? 34 : 0))); } }, up = (m) => { removeEventListener("pointermove", mv); removeEventListener("pointerup", up); removeEventListener("pointercancel", up); $("#tray").classList.remove("drag"); if (on) { const b = $("#view").getBoundingClientRect(); if (m.type === "pointerup" && m.clientY < $("#dock").getBoundingClientRect().top) setDown(m.clientX - b.left, m.clientY - b.top - (m.pointerType === "touch" ? 34 : 0)); setTimeout(() => (q.dragged = 0), 60); } }; addEventListener("pointermove", mv, { passive: false }); addEventListener("pointerup", up); addEventListener("pointercancel", up); }
{ const V = $("#view"), P = new Map(); let start = null, two = null; const at = (e) => { const b = V.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
  V.addEventListener("pointerdown", (e) => { if (view !== "garden" || $("#garden").hidden || busy || paused) return; A.start(); V.setPointerCapture?.(e.pointerId); P.set(e.pointerId, at(e)); start = P.size === 1 ? { p: at(e), last: at(e), far: 0 } : null; two = null; });
  V.addEventListener("pointermove", (e) => { if (view !== "garden" || $("#garden").hidden) return; const p = at(e); if (!P.has(e.pointerId)) { if (hand && e.pointerType === "mouse") garden.aim(garden.hit(...p, moving), moving); return; } P.set(e.pointerId, p); if (P.size === 2) { const [a, b] = [...P.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]), r = Math.atan2(b[1] - a[1], b[0] - a[0]); if (two) { garden.zoom(two.d / d); let q = r - two.r; q = Math.atan2(Math.sin(q), Math.cos(q)); garden.yawTo += q; garden.yaw += q; } two = { d, r }; return; } if (!start) return; const dx = p[0] - start.last[0], dy = p[1] - start.last[1]; start.last = p; start.far = Math.max(start.far, Math.hypot(p[0] - start.p[0], p[1] - start.p[1])); if (start.far > 9) { if (garden.mode === "walk") { garden.yawTo -= dx * 0.006; garden.yaw = garden.yawTo; } else if (e.shiftKey || e.buttons === 2) { garden.yawTo -= dx * 0.008; garden.yaw = garden.yawTo; garden.pitch = Math.max(0.25, Math.min(1.35, garden.pitch + dy * 0.005)); } else garden.pan(dx, dy); } else if (hand && e.pointerType === "mouse") garden.aim(garden.hit(...p, moving), moving); });
  const up = (e) => { if (!P.delete(e.pointerId) || !start || start.far > 9 || e.type !== "pointerup") return; const p = start.p; start = null; if (garden.mode === "walk") return garden.go(...p); if (hand) { setDown(...p); return; } const h = garden.hit(...p); garden.pick(h?.piece || null); if (h?.piece) { A.tap(); speak(PIECE[h.piece.id].n); } bars(); }; V.addEventListener("pointerup", up); V.addEventListener("pointercancel", up); V.addEventListener("contextmenu", (e) => view === "garden" && e.preventDefault()); V.addEventListener("wheel", (e) => { if (view === "garden" && !$("#garden").hidden) { e.preventDefault(); garden.zoom(e.deltaY > 0 ? 1.1 : 0.91); } }, { passive: false }); }
const doTurn = () => { A.tap(); if (hand) { turn = (turn + 1) % 4; const g = garden.ghost, v = g?.visible, q = g?.position.clone(); garden.hold(hand, turn); if (v) { garden.ghost.visible = true; garden.ghost.position.copy(q); } } else if (garden.sel) { const o = garden.sel, t = (o.t + 1) % 4, s = garden.spot(o.id, t, { x: o.x + Math.floor((dims(o.id, t)[0] - 1) / 2), y: o.y, z: o.z + Math.floor((dims(o.id, t)[2] - 1) / 2) }, o); if (s) { const c = { id: o.id, ...s, t, p: o.p }; garden.act([c], [o]); garden.pick(c); store(); bars(); } } };
const doOff = () => { if (!garden.sel) return; A.soft(); garden.act([], [garden.sel]); garden.pick(null); store(); bars(); }, doUndo = () => { garden.pick(null); if (moving) { moving = null; take(null); } if (garden.back()) { A.soft(); store(); } bars(); }, putAway = () => { A.tap(); moving = null; take(null); };
$("#hTurn").onclick = $("#pTurn").onclick = doTurn; $("#pOff").onclick = doOff; $("#gUndo").onclick = doUndo; $("#hAway").onclick = putAway; $("#pMove").onclick = () => { const o = garden.sel; if (!o) return; moving = o; take(o.id, o.t, pat); toast("Tap where it should go"); }; $("#pAgain").onclick = () => { const o = garden.sel; if (o) take(o.id, o.t, o.p); }; $("#gMirror").onclick = () => { mirror = !mirror; A.tap(); bars(); if (mirror) toast("Everything you place is matched on the other side"); };
$("#gSpin").onclick = () => { A.tap(); garden.spin(1); }; $("#gNear").onclick = () => garden.zoom(0.8); $("#gFar").onclick = () => garden.zoom(1.25); $("#gVillage").onclick = () => { A.tap(); S.band === null ? levels(() => village(0)) : map(Math.max(0, PLACES.findIndex((_, i) => !whole(i)))); }; $("#gHome").onclick = () => { A.tap(); title(); };
$("#gWalk").onclick = () => { A.start(); A.tap(); if (garden.mode === "walk") garden.leave(); else { moving = null; take(null); garden.enter(); toast("Tap where you want to walk"); } bars(); };
function gardenKey(e, k) { if ($("#garden").hidden || busy) return false; const walk = garden.mode === "walk"; if (k === "z" && (e.ctrlKey || e.metaKey)) return doUndo(), true; if (e.ctrlKey || e.metaKey) return false; if (k === "q" || k === "e") return garden.spin(k === "q" ? 1 : -1), true; if (k === "+" || k === "=") return garden.zoom(0.85), true; if (k === "-") return garden.zoom(1.18), true; if (walk) return false; if (k === "r") return doTurn(), true; if (k === "Delete" || k === "Backspace") return doOff(), true; if (k === "Escape") return putAway(), garden.pick(null), bars(), true; const m = { ArrowUp: [0, 40], ArrowDown: [0, -40], ArrowLeft: [40, 0], ArrowRight: [-40, 0] }[k]; if (m && !e.target.closest("button")) return garden.pan(...m), true; return false; }
$("#gCards").onclick = () => { A.tap(); const b = $("#cardList"); b.textContent = ""; BUILDS.forEach(([n, how], i) => { const ok = S.pats.includes(i + 1), q = el("div", `bcard${ok ? " done" : ""}`), sw = el("i", "swatch"); if (ok) sw.style.backgroundImage = `url(${patternPic(i + 1)})`; const t = el("div"); t.append(el("b", "", n), el("p", "", ok ? `Pattern: ${PATTERNS[i][0]}` : how)); q.append(sw, t); if (!ok) { const m = el("button", "quiet", "I made it"); m.onclick = async () => { const f = BUILDS[i][2](garden); $("#cards").hidden = true; if (!f) { if (garden.pieces.size < 3) return say("Noor", "Show me! Put a few pieces down first."); await choose("Noor", "Show me. What did you make?", ["It's right there", "It's a different kind"]); } earn(i, !f); }; q.append(m); } b.append(q); }); $("#cards").hidden = false; }; $("#cardsClose").onclick = () => ($("#cards").hidden = true);
$("#gMore").onclick = () => { A.tap(); const L = $("#gslots"); const draw = () => { L.textContent = ""; S.gardens.forEach((g, i) => { const q = el("button", `stop${i === S.g ? " next" : ""}`); q.append(el("span", "num", i + 1), el("span", "name", g.n), el("span", "sub", g.p.length ? pcs(g.p.length) : "Empty")); q.onclick = () => { S.gardens[S.g].p = garden.save(); S.g = i; save(); openGarden(); }; L.append(q); }); }; S.gardens[S.g].p = garden.save(); draw(); $("#gmenu").hidden = false; $("#gRename").onclick = () => { const used = S.gardens.map((g) => g.n), free = GARDEN_NAMES.filter((n) => !used.includes(n)), at = GARDEN_NAMES.indexOf(S.gardens[S.g].n); S.gardens[S.g].n = GARDEN_NAMES.slice(at).concat(GARDEN_NAMES).find((n) => free.includes(n)); save(); draw(); bars(); }; $("#gClear").onclick = () => gate(() => { $("#gmenu").hidden = true; garden.act([], [...garden.pieces.values()]); garden.pick(null); store(); bars(); toast("The garden is empty. Undo brings it back."); }); $("#gSnap").onclick = () => gate(() => { $("#gmenu").hidden = true; snapshot(); }); $("#gPhoto").onclick = () => { $("#gmenu").hidden = true; $("#garden").classList.add("quietui"); garden.hold(null); garden.pick(null); hand = null; $("#unhide").hidden = false; }; }; $("#gmenuClose").onclick = () => ($("#gmenu").hidden = true); $("#unhide").onclick = () => { $("#unhide").hidden = true; $("#garden").classList.remove("quietui"); bars(); };

// ---- a picture of the garden, and a page to print. Nothing is sent anywhere. ----
const saver = window.claude?.use && Promise.resolve(window.claude.use("downloads")).catch(() => null);
async function keep(name, blob) { // true: saved, false: this place cannot save, null: the grown-up said no
  if (saver) { const d = await saver; if (!d) return false; try { await d.save({ filename: name, data: blob }); return true; } catch (e) { return e?.code === "declined" ? null : false; } }
  const a = el("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); return true;
}
function snapshot() {
  garden.hold(null); garden.pick(null); hand = null; moving = null; bars(); const R = W.r, w = W.w, h = W.h, pr = R.getPixelRatio(); R.setPixelRatio(Math.min(3, Math.max(pr, 1800 / Math.max(w, h)))); R.setSize(w, h, false); garden.tick(0);
  const v = $("#view"), c = document.createElement("canvas"), q = c.getContext("2d"), k = v.width / w; c.width = v.width; c.height = v.height; const g = q.createLinearGradient(0, 0, 0, c.height); g.addColorStop(0, "#9fd0e2"); g.addColorStop(1, "#f8dfa8"); q.fillStyle = g; q.fillRect(0, 0, c.width, c.height); q.drawImage(v, 0, 0);
  R.setPixelRatio(pr); R.setSize(w, h, false); garden.tick(0);
  const t = tr(S.gardens[S.g].n), f = 26 * k; q.font = `700 ${f}px "Baloo Bhaijaan 2",sans-serif`; q.direction = I.on ? "rtl" : "ltr"; const tw = q.measureText(t).width; q.fillStyle = "#fbf2dce6"; q.beginPath(); const X = (c.width - tw) / 2 - f, Y = c.height - f * 2.6; q.roundRect ? q.roundRect(X, Y, tw + f * 2, f * 1.8, f * 0.7) : q.rect(X, Y, tw + f * 2, f * 1.8); q.fill(); q.fillStyle = "#2a2147"; q.textAlign = "center"; q.textBaseline = "middle"; q.fillText(t, c.width / 2, Y + f * 0.98);
  A.tone(1200, 0.05, 0.04, 0, "triangle"); const im = $("#snapPic"); im.src = c.toDataURL("image/jpeg", 0.92); im.alt = tr(S.gardens[S.g].n); $("#snapMsg").textContent = ""; $("#snap").hidden = false; $("#snapSave").hidden = false; $("#snapSave").focus({ preventScroll: true });
  $("#snapSave").onclick = () => c.toBlob(async (b) => { const ok = await keep("my-garden.jpg", b); if (ok === false) $("#snapSave").hidden = true; if (ok !== null) $("#snapMsg").textContent = ok ? "The picture is saved" : "It could not be saved here. Press and hold the picture instead."; }, "image/jpeg", 0.92); $("#snapClose").onclick = () => { $("#snap").hidden = true; im.removeAttribute("src"); };
}
const PRINT = (r, p) => `${r}{font:15px/1.4 "Alegreya Sans","Baloo Bhaijaan 2","Amiri Quran","Segoe UI",Tahoma,sans-serif;color:#251c3d;background:#fff}${p}h1{font-size:26px;margin:0 0 4px}${p}h2{font-size:19px;margin:18px 0 8px;color:#0f6e69;break-after:avoid}${p}p{margin:0}${p}.lead{max-width:44em;font-weight:400;font-size:15px;text-shadow:none}${p}.cardsp{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}${p}.cardp{border:1.5px dashed #a08a5c;border-radius:10px;padding:9px 11px;break-inside:avoid}${p}.cardp b{display:block;font-size:16px}${p}.cardp p{font-size:16px;margin:3px 0 5px}${p}.cardp small{color:#5d5470;font-size:12.5px;display:block}`;
function sheetOf() { // the words of the printed page, in the language on the screen
  const box = el("div"), names = (r) => refs(r).map((x) => tr(x.t)).join(I.on ? "، " : ", "), kinds = ["B2989", "T1956", "B2518", "Q76:8-9", "B652 T1956", "B2363"]; box.append(el("h1", "", tr("JannahCraft: take it home cards and sources")), el("p", "lead", tr("One small thing for real life after each good deed, with the source behind it. Cut the cards out, or keep the page on the fridge. A scholar has not reviewed these yet.")));
  const grid = (title, list) => { const g = el("div", "cardsp"); box.append(el("h2", "", tr(title)), g); list.forEach(([n, t, small]) => { const c = el("div", "cardp"); c.append(el("b", "", n), el("p", "", t)); small.forEach((x) => c.append(el("small", "", x))); g.append(c); }); };
  PLACES.forEach((p, k) => grid(p.name, placeDeeds(k).map((d, i) => [tr(d.name), tr(d.home), [`${tr(d.learns)}. ${tr(d.skill)}.`, names(d.id === "plant-a-tree" ? "B2320" : kinds[i])]])));
  grid("The Jannah cards", Object.entries(CARDS).map(([id, c]) => [tr(PIECE[id].n), tr(c[0]), [names(c[1])]])); grid("The four stories", Object.values(STORIES).map((s) => [tr(s.title), tr(s.sub), [names(s.refs)]])); return box;
}
function printable() {
  const box = sheetOf(); let old = $("#printed"); if (old) old.remove(); old = el("div"); old.id = "printed"; old.dir = I.on ? "rtl" : "ltr"; old.append(box); document.body.append(old);
  sheet("Take it home", "One small thing for real life after each good deed. The game never counts these, and never asks for proof.", (L) => { const row = el("div", "row"), a = el("button", "main", "Print"), b = el("button", "quiet", "Save as a page"), m = el("p", "note"); m.setAttribute("role", "status"); a.onclick = () => { try { window.print(); } catch {} }; b.onclick = async () => { const page = `<!doctype html><html lang="${I.on ? "ar" : "en"}" dir="${I.on ? "rtl" : "ltr"}"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>JannahCraft</title><style>${PRINT("body", "")}body{margin:24px}@media(max-width:640px){.cardsp{grid-template-columns:1fr}}@page{margin:13mm}</style><body>${box.innerHTML}</body></html>`, ok = await keep("jannahcraft-cards.html", new Blob([page], { type: "text/html" })); if (ok !== null) m.textContent = ok ? "The page is saved" : "It could not be saved here."; }; row.append(a, b); L.append(row, m); PLACES.forEach((p, k) => { const u = el("ul"); L.append(el("h3", "", p.name), u); placeDeeds(k).forEach((d) => li(u, `${d.name}: ${d.home}`)); }); });
}
document.head.append(el("style", "", `#printed{display:none}@media print{html,body{height:auto!important;overflow:visible!important;background:#fff!important}#game{display:none!important}${PRINT("#printed", "#printed ")}#printed{display:block}}@page{margin:13mm}`));

// ---- Noor offers help by herself after a quiet while: 10 seconds on easy, 20 on medium, never on tricky ----
let touch = 0, offered = -1; const wet = () => { const k = garden.uid + ":" + garden.pieces.size; if (wet.k !== k) { wet.k = k; wet.n = [...garden.pieces.values()].filter((p) => PIECE[p.id].water).length; } return wet.n; };
for (const k of ["pointerdown", "keydown"]) addEventListener(k, () => { touch = performance.now(); document.querySelectorAll(".offer").forEach((e) => e.classList.remove("offer")); }, true);
function offer() {
  const wait = [10000, 20000][S.band ?? 2]; if (!wait || offered === touch || paused || view !== "world" || G?.village === undefined || performance.now() - touch < wait) return; const help = $("#panelHelp");
  if (!$("#panel").hidden && !help.hidden) { help.classList.add("offer"); const t = "Stuck? Noor can show you a step."; if (!$("#panelMsg").textContent) $("#panelMsg").textContent = t; speak(t); } else if (!busy && !G.acting && !path.length && !$("#hud").hidden && $("#gate").hidden && $("#menu").hidden) { $("#hint").classList.add("offer"); toast('Noor can help. Tap "Hint".'); speak('Noor can help. Tap "Hint".'); } else return; offered = touch;
}
// Every word can be heard: tap it, or tap the small speaker beside a line that moves on when it is tapped.
$("#game").addEventListener("click", (e) => { if (e.target.closest("button,a,input,label,#talk,#view,#pins,#printed")) return; const q = e.target.closest("p,h1,h2,h3,li,b,figcaption,legend,small,span"), t = q?.textContent.trim(); if (t && q.id !== "gateQ") utter(t); });
$("#hear").onclick = (e) => { e.stopPropagation(); utter([$("#line").__t, ...[...document.querySelectorAll("#picks button")].map((q) => q.textContent + ".")]); }; $("#panelHear").onclick = () => utter([$("#panelTitle").textContent + ".", $("#panelNote").textContent, $("#panelMsg").textContent].filter(Boolean));
document.addEventListener("visibilitychange", () => A.mute());

// ---- hands: touch, mouse, keys ----
$("#view").addEventListener("pointerdown", (ev) => { if (view !== "world" || !G || busy || G.acting || paused) return; A.start(); const b = $("#view").getBoundingClientRect(), x = ev.clientX - b.left, y = ev.clientY - b.top; let best = null, bd = 46;
  for (const e of G.ents.values()) if (e.on && !e.gone) { for (const h of [0.5, e.y * 0.6]) { const p = W.project(e.x, h, e.z), d = Math.hypot(p.x - x, p.y - y); if (d < bd) { bd = d; best = e; } } }
  if (best) return goTo(best); const p = W.pick(x, y); if (!p) return; target = null; path = W.path(G.hero.position, { x: Math.round(p.x), z: Math.round(p.z) }).cells; W.mark = { x: Math.round(p.x), z: Math.round(p.z), t: 1 }; });
const DIR = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], w: [0, -1], s: [0, 1], a: [-1, 0], d: [1, 0] };
addEventListener("keydown", (e) => { if (/INPUT|TEXTAREA/.test(e.target.tagName)) return; const k = e.key.length === 1 ? e.key.toLowerCase() : e.key; if (view === "garden") { if (gardenKey(e, k)) return e.preventDefault(); if (DIR[k] && garden.mode === "walk") { keys[k] = 1; e.preventDefault(); } return; } if (DIR[k] && G && !busy) { keys[k] = 1; e.preventDefault(); } if ((k === "e" || k === "Enter" || k === " ") && G && !busy && !$("#hud").hidden && !e.target.closest("button,a")) { e.preventDefault(); const n = nearest(); if (n) act(n); } if (k === "Escape") { $("#book").hidden = true; $("#gate").hidden = true; } });
addEventListener("keyup", (e) => { delete keys[e.key.length === 1 ? e.key.toLowerCase() : e.key]; }); addEventListener("blur", () => (keys = {}));
$("#act").onclick = () => { const n = nearest(); if (n) act(n); };

// ---- every frame ----
const pins = new Map();
function frame(dt) {
  A.around?.tick(dt); offer();
  if (view === "garden") { if (A.around && !$("#garden").hidden) A.around.water(wet()); let x = 0, z = 0; for (const k in keys) { x += DIR[k]?.[0] || 0; z += DIR[k]?.[1] || 0; } garden.tick(dt, { x, z }); return; }
  if (G) {
    const h = G.hero, p = h.position; let mv = null;
    if (!busy && !paused) { let dx = 0, dz = 0; for (const k in keys) { dx += DIR[k]?.[0] || 0; dz += DIR[k]?.[1] || 0; }
      const sp = 3.7 * dt; if (dx || dz) { path = []; target = null; const l = Math.hypot(dx, dz), nx = p.x + (dx / l) * sp, nz = p.z + (dz / l) * sp, ok = (x, z) => [-0.22, 0.22].every((a) => [-0.22, 0.22].every((b) => W.free(Math.round(x + a), Math.round(z + b)))); if (ok(nx, p.z)) p.x = nx; if (ok(p.x, nz)) p.z = nz; mv = [dx, dz]; }
      else if (path.length) { const c = path[0], d = Math.hypot(c.x - p.x, c.z - p.z); if (d <= sp) { p.x = c.x; p.z = c.z; path.shift(); } else { p.x += ((c.x - p.x) / d) * sp; p.z += ((c.z - p.z) / d) * sp; } mv = d > 0.001 ? [c.x - p.x, c.z - p.z] : null; if (!path.length && target) { const e = target; target = null; if (reach(e) <= e.r + 0.75) act(e); } } }
    if (mv && (mv[0] || mv[1])) { let r = Math.atan2(mv[0], mv[1]) - h.rotation.y; r = Math.atan2(Math.sin(r), Math.cos(r)); h.rotation.y += r * Math.min(1, dt * 12); stepT += dt; if (stepT > 0.3) { stepT = 0; A.step(); } }
    moveLimbs(h, dt, mv ? 1 : 0);
    const n = G.noor, at = n.userData.at || { x: p.x - 0.75, z: p.z - 0.35, y: 1.35 }, t = W.t, k = Math.min(1, dt * 3); n.position.x += (at.x - n.position.x) * k; n.position.z += (at.z - n.position.z) * k; n.position.y = at.y + Math.sin(t * 2.1) * 0.1; n.userData.wings.forEach((w, i) => (w.rotation.z = (i ? -1 : 1) * (Math.sin(t * 13) * 0.35 - 0.1)));
    for (const e of G.ents.values()) if (e.folk && !e.gone) { let go = 0; if (e.route) { const c = e.route[0], m = e.mesh.position, d = Math.hypot(c.x - m.x, c.z - m.z), s = e.speed * dt; go = 1; if (d <= s) { m.x = c.x; m.z = c.z; e.route.shift(); if (!e.route.length) { e.route = null; e.arrived?.(); } } else { m.x += ((c.x - m.x) / d) * s; m.z += ((c.z - m.z) / d) * s; e.mesh.rotation.y = Math.atan2(c.x - m.x, c.z - m.z); } } moveLimbs(e.mesh, dt, go); }
    waiters = waiters.filter((w) => { if (!busy && !G.acting && w.f()) { w.ok(); return false; } return true; });
    const near = !busy && !G.acting && !paused && nearest(), b = $("#act"); b.hidden = !near; if (near) { const s = `${near.act}${near.name ? `: ${near.name}` : ""}`; if (b._s !== s) { b._s = s; b.textContent = s; } }
    // golden pins over things you can use
    const box = $("#pins"), show = !$("#hud").hidden && !busy, seen = new Set(); if (show) for (const e of G.ents.values()) { if (!e.on || e.gone || e.quiet) continue; const d = reach(e), want = e.id === G.want; if (d > W.radiusNow + 1.2 && !want) continue; const q = W.project(e.x, e.y, e.z); let far = 0; if (want) { const x = Math.max(86, Math.min(W.w - 86, q.x)), y = Math.max(128, Math.min(W.h - 96, q.y)); if (x !== q.x || y !== q.y) { far = Math.atan2(q.y - y, q.x - x) || 0.001; q.x = x; q.y = y; } } else if (!q.on) continue; let u = pins.get(e.id); if (!u) { u = el("div", "pin"); u._s = e.name || ""; u.append(el("i"), el("s"), el("b", "", u._s)); box.append(u); pins.set(e.id, u); } u.className = `pin${want ? " want" : ""}${d < 3 || want ? " near" : ""}${far ? " far" : ""}${q.y < 190 ? " under" : ""}`; if (far) u.children[1].style.transform = `rotate(${far}rad)`; u.style.transform = `translate(${q.x}px,${q.y}px)`; if (u._s !== (e.name || "")) { u._s = e.name || ""; u.lastChild.textContent = u._s; } seen.add(e.id); }
    for (const [id, u] of pins) if (!seen.has(id)) { u.remove(); pins.delete(id); }
  }
  W.tick(dt);
}
let last = 0; const loop = (t) => { const dt = Math.min(0.05, (t - last) / 1000 || 0.016); last = t; requestAnimationFrame(loop); if (!paused) frame(dt); };
const size = () => { const b = $("#game").getBoundingClientRect(); W.resize(Math.max(1, b.width), Math.max(1, b.height)); garden?.resize(Math.max(1, b.width), Math.max(1, b.height)); };
new ResizeObserver(size).observe($("#game")); size();
{ const s = $("#stars"), c = s.getContext("2d"); s.width = 1400; s.height = 700; for (let i = 0; i < 260; i++) { c.globalAlpha = 0.25 + Math.random() * 0.75; c.fillStyle = Math.random() > 0.8 ? "#ffe2a8" : "#fff"; const r = Math.random() ** 3 * 1.7 + 0.5; c.beginPath(); c.arc(Math.random() * 1400, Math.random() ** 1.5 * 700, r, 0, 7); c.fill(); } }
try { window.NoorBridge?.onMessage((k, a) => { if (k === "pause") { paused = !!a; $("#rest").hidden = !a; if (a) { hush(); save(); } A.mute(); } }); } catch {}
garden = new Garden(W.r); size();
const start = (d) => { load(d?.S); touch = performance.now(); title(true); requestAnimationFrame(loop); $("#boot").remove(); };
try { window.claude?.hot?.snapshot(() => ({ S })); } catch {}
if (window.claude?.hot?.ready) window.claude.hot.ready(start); else start(window.claude?.hot?.data);
window.__pol = { get G() { return G; }, get S() { return S; }, set S(v) { S = v; }, W, get garden() { return garden; }, BUILDS, sample, view: () => view, village, openGarden, title, road, DEEDS, PLACES, PIECES, act: (id) => act(G.ents.get(id)), go: (id) => goTo(G.ents.get(id)), get busyWalk() { return path.length > 0; }, level, I, A, night, map, tell: (i) => telling(STAGES[i], () => false), step: frame, get busy() { return busy; } };
