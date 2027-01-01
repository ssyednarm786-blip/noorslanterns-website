// The Ring House: how its rules (rings.js) and its pictures (ringscene.js) are put together, heard and explained.
import { HARD, RingHouse, RING, SLOT } from "./rings.js";
import { LIT, PAINT, RingScene } from "./ringscene.js";
import { makeRingRobot } from "./robot.js";
import { BOUNCE, GOAL, HOW, PLACE, SAY, WAKING, WAITING } from "./words.js";
import { clamp, mix, smooth } from "../../game-kit/shapes.js";

const deg = (a) => (a * 180) / Math.PI, NS = "http://www.w3.org/2000/svg";
export function ringPlace(g) {
  const { $, sound, tell, toast, caption, calm, S } = g; let steps = 0, bounces = 0, turns = 0, map = null, idleHint = 0;
  const H = () => g.rules, W = () => g.world, gold = ["#ffe6ae", "#ffd27a"];
  /** The little map: the rings from above, with her at the bottom, so that up is always inward. */
  function drawMap() {
    const box = $("#map"); map = null; box.replaceChildren(); const el = (n, o, to) => { const e = document.createElementNS(NS, n); for (const k in o) e.setAttribute(k, o[k]); to.append(e); return e; }, svg = el("svg", { viewBox: "-10.5 -10.5 21 21" }, box), all = el("g", {}, svg), D = H().L.doors;
    const arc = (to, R, doors, color, half) => { const cut = [...doors].sort((a, b) => a - b), w = (half + 0.12) / R; cut.forEach((d, i) => { const n = cut[(i + 1) % cut.length] + (i + 1 === cut.length ? 12 : 0), a = d * SLOT + w, b = n * SLOT - w, p = (t) => `${(Math.sin(t) * R).toFixed(2)} ${(Math.cos(t) * R).toFixed(2)}`; el("path", { d: `M${p(a)}A${R} ${R} 0 ${b - a > Math.PI ? 1 : 0} 0 ${p(b)}`, stroke: color, "stroke-width": 0.42, fill: "none", "stroke-linecap": "round" }, to); }); };
    const groups = RING.map((R, i) => { const e = el("g", {}, all), mid = (R.in + R.out) / 2; el("circle", { r: mid, fill: "none", stroke: PAINT[i], "stroke-width": R.out - R.in, "stroke-opacity": 0.5 }, e); const [o, n] = [["Ao", "Ai"], ["Bo", "Bi"], ["Co", "Ci"]][i]; arc(e, R.out, D[o], "#f3d9a0", 0.66); arc(e, R.in, D[n], "#f3d9a0", i === 2 ? 0.58 : 0.66); for (const s of H().L.stars) if (s[0] === i) el("circle", { cx: Math.sin(s[1] * SLOT) * mid, cy: Math.cos(s[1] * SLOT) * mid, r: 0.62, fill: "#ffd98a" }, e); return e; });
    arc(all, 1.75, [0], "#f3d9a0", 0.58); el("circle", { r: 0.8, fill: "#ffd98a" }, all); const me = el("circle", { r: 0.85, fill: "#fff", stroke: "#0a2530", "stroke-width": 0.35 }, svg); map = { all, groups, me };
  }
  const P = {
    id: "rings", quest: "ring-house", levels: HARD, robot: makeRingRobot,
    create(level, from) { W().use("rings", (w) => new RingScene(w)); const h = new RingHouse(level, from?.at === "hall" ? "bridge" : from?.at || "sky", from), s = W().scene; h.events.length = 0; turns = from?.turns || 0; s.up = 0; s.gone.fill(0); s.far1 = undefined; s.deep = 0; s.glow = LIT[from ? from.at : "sky"]; W().wake = -1; if (from?.at === "hall") for (const k of ["terrace", "bridge", ...["outer", "middle", "inner"].slice(0, h.region)]) h.seen[k] = true; return h; },
    save() { const h = H(); if (h.phase === "fly") return null; return { at: h.opened ? "hall" : "terrace", s: h.turning ? h.s.map((v, i) => v + h.turning.by[i]) : [...h.s], me: h.region ? [h.me.x, h.me.z] : null, turns }; },
    hour: () => ({ fly: 0.1 })[H().phase] ?? (H().opened ? 0.75 : 0.4),
    where() { const h = H(); if (h.phase === "fly") return [PLACE.sky, GOAL.sky]; if (!h.opened) return [PLACE.rings, GOAL.door]; if (h.region === 0) return [PLACE.rings, GOAL.bridge]; if (h.region === 4) return [PLACE.heart, GOAL.heart]; return [PLACE[["", "outer", "middle", "inner"][h.region]], h.stars.some((k) => k.ring === h.region - 1) ? GOAL.ring : GOAL.nostar]; }, canJump: () => H().phase !== "fly",
    begin() { drawMap(); const h = H(); if (h.phase === "fly") { g.flyIn = 0; setTimeout(() => g.mode === "play" && g.place === P && H().phase === "fly" && tell("steer", true), 900); } },
    spot(from) { const m = H().me; return from === "after" ? { x: 0, y: 5.2, z: 0, a: W().yaw || 0, p: 0.05, d: 14, far: 15 } : { x: m.x, y: m.y + 0.7, z: m.z, a: (W().yaw || 0) + 0.4, p: 0.3, d: 6, far: 13 }; },
    focus: () => [H().me.x * 0.4, H().me.z * 0.4], fade: () => H().phase === "walk",
    front(t) { const k = calm() ? 0 : Math.sin(t * 0.05) * 0.2, h = H(), w = W(), m = h.me; if (h.phase === "fly") { const T = w.tall; w.look(m.x + Math.sin(0.5 + k) * 5, m.y + 1.0, m.z + Math.cos(0.5 + k) * (T ? 6.4 : 5), m.x + (T ? 0 : 1.2), m.y + (T ? -0.4 : 0.5), m.z - 4); w.stage.focus = 5.6; } else { w.scene.camera(w, h, 0, true); const p = w.pos, e = w.eye; w.look(p.x + k * 3, p.y - 0.5, p.z, e.x + (w.tall ? 0 : 1.2), e.y, e.z); } },
    done: () => [SAY.done.rings, SAY.turned(Math.max(1, turns)), SAY.pattern(H().L.stars[0][2]), SAY.next.rings], opening: null,
    /** The rings rise around the star like an old astronomer's globe, and the dome opens. */
    /** Where the camera looks while a Name of Allah is in the sky: the star stays low, and the open sky is above it. */
    skyCut: true, skyView: (tall) => (tall ? [8, 6, 92, 0, 44, 0] : [18, 5, 84, 0, 38, 0]),
    waking() {
      const w = W(); g.glowTo = LIT.awake; const from = [w.pos.clone(), w.eye.clone()], y0 = w.yaw || 0;
      return { long: 11.5, lines: [[0.8, WAKING.rings[0]], [6, WAKING.rings[1]]], tick(k, t, dt) { const a = calm() ? 1 : smooth(0, 0.5, k), b = calm() ? 0 : k * 0.55, T = w.tall, r = T ? 15.6 : 15.2, x = Math.sin(y0 + b) * r, z = Math.cos(y0 + b) * r; w.look(mix(from[0].x, x, a), mix(from[0].y, 4.8, a), mix(from[0].z, z, a), mix(from[1].x, 0, a), mix(from[1].y, T ? 6.6 : 6.1, a), mix(from[1].z, 0, a)); w.stage.blur = 0; if (t > 1 && t < 7 && Math.random() < dt * 9) { const q = Math.random() * 6.28; w.burst(Math.sin(q) * 1.6, 7 + Math.random() * 3, Math.cos(q) * 1.6, ["#ffe6ae", "#ffd27a", "#fff6dd"], 3, { up: 0.3, out: 1.2, fall: 0.8, long: 3 }); } }, end() { w.scene.up = 1; } };
    },
    do: {
      ring(e) { sound.bell(0.13, e.n % 5); W().burst(e.x, e.y, e.z - 1.5, gold, 16, { up: 1, out: 2.6, fall: 0.8 }); }, bounce(e) { sound.tone(180, 0.35, 0.16, { to: 420, type: "triangle" }); sound.hiss(500, 0.5, 0.4, 0.12); W().burst(e.x, e.y, e.z - 1, ["#ffffff", "#e6f4f1"], 18, { up: 2.4, out: 2.2, fall: 3, long: 1 }); if (bounces++ < 3) toast(BOUNCE[(bounces - 1) % BOUNCE.length]); },
      landed() { sound.tone(130, 0.12, 0.12, { to: 80, type: "triangle" }); g.glowTo = LIT.terrace; g.hourTo = 0.4; g.where(); g.remember(); setTimeout(() => sound.glad(), 200); setTimeout(() => g.mode === "play" && g.place === P && tell("mat", true), 900); }, hush() {}, lamp(e) { sound.bell(0.11, e.n); },
      door() { g.glowTo = LIT.hall; g.hourTo = 0.75; for (let i = 0; i < 9; i++) sound.tone(95 + Math.random() * 30, 0.24, 0.07, { at: i * 0.18, type: "sawtooth", to: 80 }); sound.hiss(300, 0.8, 1.7, 0.12); setTimeout(() => sound.glad(), 1500); caption(HOW.opening, 4); g.where(); g.remember(); },
      region(e) { g.where(); g.remember(); g.idle = 0; }, place(e) { const id = { bridge: null, outer: "outer", middle: "middle", inner: "inner", heart: "heart" }[e.id]; if (e.id === "terrace" || e.id === "bridge") return; sound.bell(0.1, 2 + H().region); if (id === "inner" && !H().stars.some((k) => k.ring === 2)) return setTimeout(() => tell("nostar", true), 300); if (id) setTimeout(() => g.mode === "play" && g.place === P && tell(id, id === "heart"), 350); },
      turn(e) { if (e.why === "self") tell("watch"); if (e.why === "star") turns++; const f = [392, 440, 523, 587, 659, 784, 880, 988, 1047, 1175][(e.why === "star" ? e.n - 1 : e.why === "heart" ? H().beats + 3 : 0) % 10]; sound.tone(f, 0.5, e.why === "self" ? 0.05 : 0.11, { type: "triangle" }); sound.tone(f * 2, 0.5, 0.025); for (let i = 0; i < 5; i++) sound.hiss(240, 1.6, 0.09, 0.09, i * 0.19); W().waves.drop(0, 0, 2.2, 0.1); },
      settle() { sound.tone(147, 0.16, 0.12, { to: 110, type: "triangle" }); sound.hiss(900, 1.2, 0.05, 0.1); if (H().region && H().standing) g.remember(); }, open(e) { const h = H(); if (!h.region || (e.n !== h.region && e.n !== h.region - 1)) return; if (e.n === h.region) { sound.still(); tell("aligned"); } },
      shut: () => toast(HOW.shut), jump: () => sound.hop(), ground(e) { if (e.hard > 3) sound.tone(130, 0.09, 0.1, { to: 80, type: "triangle" }); }, beat(e) { g.whisper(WAITING[e.n - 1]); caption(WAITING[e.n - 1], 1.1); }, awake: () => g.awake(), far: () => toast(HOW.shut),
    },
    step(dt) { const h = H(), m = h.me, v = Math.hypot(m.vx, m.vz); sound.wind(h.phase === "fly" ? 0.17 : 0.03); if (h.phase === "walk") { steps += m.on ? v * dt : 0; if (steps > 0.95) { steps = 0; sound.step(); } } g.idle = h.phase === "walk" && h.region && h.region < 4 && v < 0.1 && !h.turning && !h.standing ? g.idle + dt : 0; idleHint = g.idle; void idleHint; },
    dial() { const h = H(); if (h.phase !== "walk") return null; if (!h.opened) return h.wait > 0.02 ? { still: true, shake: 0, full: h.wait / h.L.need, text: SAY.wait } : null; if (h.region === 4) return { still: true, shake: 0, full: h.beats / 3, text: SAY.wait }; if (h.region && h.standing) return { still: h.open.some((q) => q.n === h.region), shake: 0, full: 0, text: h.open.some((q) => q.n === h.region) && !h.turning ? SAY.lined : SAY.count(h.count) }; return null; },
    frame() { const h = H(), on = h.phase === "walk" && h.opened && h.region < 4 && g.mode === "play"; $("#map").hidden = !on; if (!on || !map) return; const y = deg(W().yaw || 0); map.all.setAttribute("transform", `rotate(${y.toFixed(1)})`); map.groups.forEach((e, i) => e.setAttribute("transform", `rotate(${(-deg(h.ang[i])).toFixed(1)})`)); const r = Math.min(9.6, Math.hypot(h.me.x, h.me.z)), a = Math.atan2(h.me.x, h.me.z) - (W().yaw || 0); map.me.setAttribute("cx", (Math.sin(a) * r).toFixed(2)); map.me.setAttribute("cy", (Math.cos(a) * r).toFixed(2)); },
  };
  void clamp; return P;
}
