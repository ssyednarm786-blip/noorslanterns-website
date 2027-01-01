// The Star Well: how its rules (well.js) and its pictures (wellscene.js, overlook.js) are put together, heard and explained.
// The last film of the game, when all five stars are awake, is made here too, because the well is the highest place.
import { HARD, STARUP, StarWell, UP, polar } from "./well.js";
import { LITALL, WellScene, lit } from "./wellscene.js";
import { NAMES, SPOTS } from "./overlook.js";
import { makeWellRobot } from "./robot.js";
import { offerLabels } from "./offer.js";
import { turnTo } from "./walker.js";
import { GOAL, HOW, NAME, OPENING, PLACE, SAY, WAKING, WELLFALLS, WHOLE } from "./words.js";
import { clamp, mix, smooth } from "../../game-kit/shapes.js";

const NOTES = [392, 440, 494, 587, 659, 784, 880, 988, 1175, 1319, 1568], gold = ["#ffe6ae", "#ffd27a"], big = (s) => s[0].toUpperCase() + s.slice(1);
export function wellPlace(g) {
  const { S, sound, tell, toast, caption, calm } = g, labels = offerLabels(g); let steps = 0, falls = 0, gone = 0, stops = 0, dust = 0;
  const T = () => g.rules, W = () => g.world, all = () => T().ledges.length - 1, bright = () => lit(T().reached, all()), later = (f, ms) => setTimeout(() => g.mode === "play" && g.place === P && f(), ms), awake = (k) => !!S.done[k]?.length;
  /** What kind of place she is in now. */
  const part = () => { const s = T(), n = s.node; if (n.kind === "floor") return "pool"; if (n.kind === "seat") return "wellseat"; if (["rim", "beam"].includes(n.kind) || n.peak) return "welltop"; const kind = s.L.plan[n.part][0]; return kind === "thanks" ? "carry" : kind === "quiet" ? "wellsteps" : kind === "still" ? "pool" : n.kind === "ring" ? "ride" : kind === "both" && n.kind === "step" ? "wellsteps" : kind === "both" ? "both" : "lift"; };
  const P = {
    id: "well", quest: "star-well", levels: HARD, robot: makeWellRobot,
    /** Her own thank-yous come along: the ones she chose on the bridge, the last time that she walked it to the end. */
    create(level, from) { W().use("well", (w) => new WellScene(w)); const s = new StarWell(level, { ...from, own: from?.own || S.thanks || S.places.bridge?.picks || [] }, g.robot ? 1 : (Math.random() * 1e6) | 0), C = W().scene; s.events.length = 0; stops = from?.stops || 0; C.up = 0; C.glow = lit(s.reached, s.ledges.length - 1); C.view.line = C.clear = 0; for (const k of ["lev", "over", "out", "pool"]) C[k] = undefined; C.open = C.ask = C.sit = 0; W().wake = -1; labels.clear(); g.rules = s; W().scene.camera(W(), s, 0, true); return s; },
    save: () => ({ at: T().reached, picks: [...T().picks], own: T().own, seed: T().seed, stops: stops + T().stops }),
    hour: () => mix(1, 0.3, T().reached / all()),
    where: () => [PLACE[part()], GOAL[part()]], canJump: () => true,
    begin() { if (T().reached === 0) later(() => tell("pool", true), 700); else P.arrive(T().ledges[T().reached].next); },
    arrive(next) { const key = { rings: "lift", quiet: "wellquiet", both: "both", thanks: T().own.length > 2 ? "carry" : "carry2", top: "welltop" }[next]; if (key) later(() => tell(key, next === "thanks" || next === "top"), 600); },
    spot(from) { const s = T(), m = s.me; if (W().scene.view.line > 0.5) return { x: 0, y: s.H - 6, z: 0, a: s.beam.a + 0.9, p: 0.52, d: W().tall ? 190 : 88, far: 200 }; return from === "after" ? { x: 0, y: s.H + 1.2, z: 0, a: s.beam.a + 0.6, p: 0.3, d: 17, far: 120 } : { x: m.x, y: m.y + 0.8, z: m.z, a: W().yaw + 0.2, p: 0.22, d: 7, far: ["rim", "beam", "seat"].includes(s.node.kind) ? 60 : 9.5 }; },
    focus: () => [0, 5], fade: () => W().scene.over > 0.5 || W().pos.y < T().H + 0.4,
    front(t) { const k = calm() ? 0 : Math.sin(t * 0.05) * 0.1, s = T(), w = W(), tall = w.tall; if (s.reached === 0) { const a = s.th + Math.PI + 0.12 + k, [x, z] = polar(a, tall ? 4.4 : 3.0), [lx, lz] = polar(s.th + (tall ? 0 : 0.6), 7); w.look(x, tall ? 2.6 : 1.75, z, lx, tall ? -1.6 : 1.7, lz); w.stage.focus = 8.4; } else { w.scene.camera(w, s, 0, true); const p = w.pos, e = w.eye; w.look(p.x, p.y, p.z, e.x + Math.cos(s.th) * (tall ? 0 : 2.2 + k), e.y - (tall ? 1.6 : 0.1), e.z - Math.sin(s.th) * (tall ? 0 : 2.2 + k)); } },
    done() { const asleep = NAMES.filter((k) => !awake(k)).length; return [SAY.done.well, SAY.remembered, SAY.steady, asleep ? SAY.asleep(asleep) : SAY.next.well]; },
    /** From the sleeping star at the top, down through the light, to Aksa at the pool. */
    opening() {
      const s = T(), w = W(), long = calm() ? 5 : 11, H = s.H, b = s.beam.a + 1.45; w.yaw = Math.PI; return { long, lines: [[0.6, OPENING.well[0]], [long * 0.52, OPENING.well[NAMES.every(awake) ? 1 : 2]]], tick(k) { const e = calm() ? 1 : smooth(0.16, 0.96, k), tall = w.tall ? 1.15 : 1, turn = b + turnTo(b, Math.PI + 0.05), a = mix(b, turn, smooth(0.1, 1, e)), r = mix(mix(9.5 * tall, 3.4, smooth(0, 0.3, e)), 4.3, smooth(0.6, 1, e)), y = mix(H + 4.6, 2.75 * tall, e), [x, z] = polar(a, r), q = smooth(0.05, 0.42, e), v = smooth(0.55, 1, e), [ex, ez] = polar(0, 5.4 * v); w.look(x, y, z, ex, mix(mix(H + STARUP - 0.3, y - 7, q), 1.2, v), ez + 0.01); w.stage.blur = calm() ? 0 : 0.35 * (1 - e); }, end() {} };
    },
    /** The star is awake, and the light runs down into the well and up over the rim. */
    /** Where the camera looks while a Name of Allah is in the sky: the star stays low, and the open sky is above it. */
    skyView(tall) { const H = T().H, { x, z } = W().pos, k = (tall ? 25 : 17.6) / Math.max(0.1, Math.hypot(x, z)); return [x * k, H + 3.4, z * k, 0, H + (tall ? 10.4 : 8.2), 0]; },
    waking() {
      const s = T(), w = W(), H = s.H, y0 = w.scene.yaw ?? s.beam.a; g.glowTo = LITALL; const from = [w.pos.clone(), w.eye.clone()]; return { long: 11.6, lines: [[0.7, WAKING.well[0]], [6, WAKING.well[1]]], tick(k, t, dt) { const a = calm() ? 1 : smooth(0.03, 0.6, k), b = y0 + (calm() ? 0 : k * 0.8), tall = w.tall, R = tall ? 24 : 18.5, [x, z] = polar(b, R); w.look(mix(from[0].x, x, a), mix(from[0].y, H + (tall ? 12 : 8.8), a), mix(from[0].z, z, a), mix(from[1].x, 0, a), mix(from[1].y, H + 1.6, a), mix(from[1].z, 0, a)); w.stage.blur = 0; P.sparkle(t, dt); }, end() { w.scene.up = 1; } };
    },
    sparkle(t, dt) { const H = T().H; if (t < 5 && Math.random() < dt * 9) W().burst((Math.random() - 0.5) * 2.4, H + 3 + Math.random() * 1.5, (Math.random() - 0.5) * 2.4, ["#ffe6ae", "#ffd27a", "#fff6dd"], 3, { up: 0.6, out: 1.5, fall: 0.7, long: 3 }); },
    /** Puts her beside the star at the top, for the last film. */
    crown() { const s = T(), m = s.me, C = W().scene; Object.assign(m, { x: 0, z: 0, y: s.H, vx: 0, vy: 0, vz: 0, on: s.seat, glide: false, a: s.beam.a + 0.6 }); s.node = s.seat; s.reached = all(); s.phase = "awake"; s.offer = s.fly = null; s.r = 0; C.up = 1; C.glow = g.glowTo = LITALL; labels.clear(); },
    /** All five stars. The camera visits every place, its star wakes, and at the end the whole sky lies below. */
    whole() {
      const s = T(), w = W(), C = w.scene, H = s.H, turn = s.beam.a, quick = calm(), tall = w.tall, each = quick ? 1.6 : 3.2, first = 1.8, last = quick ? 4 : 8.2, long = first + each * 4 + last, A = NAMES.map((k) => SPOTS[k][0] + turn), low = [16, 14.6, -12], tops = { lake: low, rings: [12.5, 7.6, -6.5], stair: [13.5, 6.4, 2.6], bridge: low }, k = tall ? 1.3 : 1, pose = NAMES.map((n, i) => [A[i] + Math.PI + (tall ? 0.125 : 0.24), tops[n][0] * k, H + tops[n][1] * k, A[i] - 0.02, 40, H + tops[n][2]]); pose.push([A[3] + Math.PI + (tall ? 0.8 : 1.15), tall ? 150 : 88, H + (tall ? 134 : 50), A[3] + 0.8, 0.5, H - (tall ? 9 : 7)]); const was = w.pos.clone().sub({ x: 0, y: 0, z: 0 }), a0 = Math.atan2(was.x, was.z), start = [pose[0][0] + turnTo(pose[0][0], a0), Math.max(5, Math.hypot(was.x, was.z)), was.y, A[0] - 0.4, 6, H + 1.6]; let rung = -1; C.view.star = NAMES.map(() => 0.02); C.view.line = 0; g.hourTo = 1.1;
      return { long, lines: [...WHOLE.slice(0, 4).map((t, i) => [first + each * i + 0.15, t]), [first + each * 4 + 0.7, WHOLE[4]], [first + each * 4 + last * 0.5, WHOLE[5]]], tick(k, t, dt) {
        const j = clamp((t - first) / each + 1, 0, 5), i = Math.min(4, Math.floor(j)), f = quick ? 1 : i < 1 ? smooth(0, 1, j) : i < 4 ? smooth(0.6, 1, j - i) : smooth(0, 0.62, (t - first - each * 4 + each * 0.4) / last), P0 = i < 1 ? start : pose[Math.min(3, i - 1)], P1 = i < 1 ? pose[0] : i < 4 ? pose[i] : pose[4], q = P0.map((v, n) => mix(v, P1[n], f)), [x, z] = polar(q[0], q[1]), [ex, ez] = polar(q[3], q[4]); w.look(x, q[2], z, ex, q[5], ez); w.stage.blur = 0; w.yaw = q[0];
        NAMES.forEach((_, n) => { const at = first + each * n + 0.15; if (t > at) C.view.star[n] = Math.max(C.view.star[n], smooth(at, at + 1.35, t)); if (t > at && rung < n) { rung = n; sound.bell(0.13, n + 1); sound.tone(NOTES[n * 2], 2.2, 0.06, { soft: 0.05 }); } }); const end = first + each * 4; if (t > end + 0.4 && rung < 4) { rung = 4; g.hourTo = 2; for (let n = 0; n < 5; n++) sound.bell(0.09, n), sound.tone(NOTES[n * 2], 2.6, 0.05, { at: n * 0.16, soft: 0.05 }); } C.view.line = smooth(end + 1.2, end + 5.2, t); C.clear = smooth(end - 0.5, end + 3, t); P.sparkle(t, dt);
      }, end() { C.view.star = NAMES.map(() => 1); C.view.line = 1; C.clear = 1; g.hourTo = 2; } };
    },
    do: {
      found(e) { const w = W(); sound.still(); w.waves.drop(0, 2, 0.4, 0.3); if (e.right) { sound.glad(); tell("found"); } else later(() => tell("nothere", true), 1500); g.idle = 0; },
      step(e) { const n = T().nodes[e.i], s = (n.n - 1) % NOTES.length; sound.tone(NOTES[s], 1.1, 0.07, { soft: 0.02 }); sound.tone(NOTES[s] * 2.01, 0.8, 0.022, { soft: 0.03 }); }, gone(e) { if (e.under || gone > 0) return; sound.tone(300, 0.6, 0.035, { to: 180, soft: 0.12 }); gone = 0.3; },
      turn(e) { sound.tone(82, 0.9, 0.09, { to: 74, type: "triangle", soft: 0.08 }); for (let i = 0; i < 5; i++) sound.tone(330 + i * 12, 0.05, 0.03, { at: i * 0.17, type: "triangle" }); if (e.on) tell("ride"); }, stop(e) { sound.tone(e.meet ? 784 : 196, e.meet ? 1.2 : 0.2, e.meet ? 0.08 : 0.07, { soft: 0.01 }); if (e.meet) sound.tone(1175, 1.2, 0.05, { at: 0.12, soft: 0.02 }); },
      offer() { sound.tone(659, 0.9, 0.04, { soft: 0.04 }); sound.tone(988, 1.1, 0.03, { soft: 0.06, at: 0.12 }); g.where(); }, others() { sound.bell(0.06, 2); toast(HOW.others); },
      thanks(e) { const n = NOTES[(e.n - 1) % NOTES.length]; sound.tone(n, 1.4, 0.09, { soft: 0.02 }); sound.tone(n * 1.5, 1.2, 0.045, { soft: 0.03, at: 0.1 }); caption(SAY.thanks(big(NAME[e.id])), 2.6); if (tell.once("alhamdulillah")) later(() => caption(HOW.alhamdulillah, 4.2), 2900); },
      plank(e) { const p = T().planks[e.i], [x, z] = polar(p.a, 6.4); sound.stone(e.i); sound.hiss(700, 0.9, 0.25, 0.06); W().burst(x, p.y + 0.3, z, gold, 16, { up: 1.5, out: 1.6, fall: 1.3, wide: 0.6 }); g.remember(); if (p.hop) tell("gaps"); },
      ledge(e) { g.glowTo = Math.max(g.glowTo, bright()); g.hourTo = P.hour(); g.remember(); g.where(); sound.glad(); const m = T().me; W().burst(m.x, m.y + 0.9, m.z, gold, 12, { up: 1.4, fall: 1.2 }); P.arrive(e.next); },
      jump: () => sound.hop(), ground(e) { const n = T().nodes[e.i]; if (n.kind === "step") sound.stone(n.n); else if (e.hard > 2) sound.tone(n.kind === "plank" ? 170 : 130, 0.1, 0.1, { to: 90, type: "triangle" }); if (n.kind === "floor") W().waves.drop(T().me.x * 0.5, T().me.z * 0.5, 0.7, 0.25); }, end() { sound.bell(0.14, 4); W().scene.ring = 1; toast(HOW.bell); },
      fall(e) { sound.tone(420, 0.5, 0.09, { to: 200, type: "triangle" }); sound.hiss(500, 0.5, 0.5, 0.1); W().burst(e.x, e.y, e.z, ["#ffffff", "#e6f4f1"], 14, { up: 1.6, out: 1.8, fall: 2, long: 1 }); toast(WELLFALLS[falls++ % WELLFALLS.length]); g.idle = 0; }, back() {},
      edge(e) { toast(e.next === "ring" ? HOW.waitlift : e.next === "plank" ? HOW.notyet2 : HOW.edge2); }, soon() { toast(T().ahead?.kind === "ring" || T().node.kind === "ring" ? HOW.waitlift : HOW.soon); }, far: () => toast(HOW.soon), sit: () => tell("wellsit", true), moved: () => toast(HOW.moved), awake: () => g.awake(),
    },
    step(dt) {
      const s = T(), m = s.me, v = Math.hypot(m.vx, m.vz), n = s.node; gone -= dt; steps += m.on ? v * dt : 0; if (steps > 0.95) { steps = 0; if (n.kind === "plank") sound.tone(150 + Math.random() * 30, 0.07, 0.045, { to: 100, type: "triangle" }); else sound.step(); if (n.kind === "floor" && s.r < 5.4) { const [x, z] = polar(s.th, 3.1); W().waves.drop(x, z, 0.5, 0.1); } } sound.wind(m.glide ? 0.13 : 0.025 + 0.05 * clamp(m.y / s.H));
      if ((dust -= dt) < 0 && !calm()) { dust = 0.7; const a = Math.random() * 6.28, r = Math.random() * 4.5; W().burst(Math.sin(a) * r, m.y + 4 + Math.random() * 3, Math.cos(a) * r, ["#ffe6ae", "#fff6dd"], 1, { up: 0, out: 0.25, fall: 0.16, long: 5, size: 0.6 }); }
      const now = part(); if (now !== P.now) { P.now = now; g.where(); } if (n.kind === "floor" && s.quiet && s.hush > 1.2 && s.nodes[1].shown !== undefined && Math.abs(turnTo(s.th, s.L.foot - UP * 1.9)) < 0.3) tell("bucket"); g.idle = s.phase === "walk" && m.on && v < 0.1 && !s.fly && !s.moving && n.kind !== "seat" ? g.idle + dt : 0;
    },
    dial() {
      const s = T(), n = s.node, next = s.ahead; if (s.phase !== "walk") return null; if (n.kind === "seat") return { still: true, shake: 0, full: clamp(s.calm / s.L.need), text: SAY.quiet }; if (n.kind === "floor" && !s.solid(s.main[1])) return s.quiet ? { still: s.still > 0.4, shake: 0, full: s.still, text: s.still >= 1 ? SAY.still : SAY.water } : { still: false, shake: s.still < 0.5 ? 0.6 : 0, full: 0, text: SAY.stop };
      if (n.kind === "ring" || next?.kind === "ring") { const meet = next && s.linked(n, next) && s.solid(next); if (meet && next.kind !== "step") return { still: true, shake: 0, full: 1, text: SAY.meets }; if (!(meet && next.kind === "step")) return s.quiet ? { still: true, shake: 0, full: s.moving ? 1 : clamp(s.wait / s.L.beat), text: s.moving ? SAY.moving : SAY.wait } : { still: false, shake: 0, full: 0, text: SAY.stop }; }
      if (s.farthest && next?.kind === "step") return s.quiet ? { still: s.hush > 0.3, shake: 0, full: clamp((s.hush - 0.25) / (0.3 + s.farthest * s.L.pace)), text: s.ready ? SAY.still : SAY.coming } : { still: false, shake: s.rush > 0.5 ? 0.8 : 0, full: 0, text: s.rush > 0.5 && s.loose?.length ? SAY.fading : SAY.stop }; return null;
    },
    /** The stars of the places that are awake already can be seen from the top. */
    frame() { labels.draw(); if (g.mode === "play" || g.mode === "front") W().scene.view.star = NAMES.map((k) => (awake(k) ? 0.7 : 0)); }, hint: () => T().others(), leave: () => labels.clear(),
  };
  return P;
}
