// The Quiet Stair: how its rules (stair.js) and its pictures (stairscene.js) are put together, heard and explained.
import { HARD, QuietStair, STARUP, TOWER } from "./stair.js";
import { LITALL, StairScene, lit } from "./stairscene.js";
import { makeStairRobot } from "./robot.js";
import { CARRIED, GOAL, HOW, OPENING, PLACE, SAY, WAKING } from "./words.js";
import { clamp, mix, smooth } from "../../game-kit/shapes.js";

const NOTES = [392, 440, 494, 587, 659, 784, 880, 988, 1175, 1319, 1568];
export function stairPlace(g) {
  const { sound, tell, toast, calm } = g; let steps = 0, falls = 0, gone = 0, stops = 0;
  const T = () => g.rules, W = () => g.world, all = () => T().lands.length - 1, gold = ["#ffe6ae", "#ffd27a"], bright = () => (T().first.top ? 0.8 : lit(T().reached, all()));
  /** What kind of place she is in now: it gives the name, the goal and the explanation. */
  const part = () => { const s = T(), n = s.node; if (n.kind === "nest" || n.turn) return "last"; if (n.kind === "floor") return "open"; const l = s.lands[n.land ?? n.f]; return l.next === "top" ? "open" : l.next === "wide" ? "wide" : n.land === undefined ? "stair" : n.land === 0 ? "foot" : l.fork ? "fork" : "stair"; };
  const P = {
    id: "stair", quest: "quiet-stair", levels: HARD, robot: makeStairRobot,
    create(level, from) { W().use("stair", (w) => new StairScene(w)); const s = new QuietStair(level, from?.at || 0), S = W().scene; s.events.length = 0; stops = from?.stops || 0; S.up = 0; S.rise = undefined; S.open = 0; S.ahead = 0; S.out = undefined; S.glow = lit(s.reached, s.lands.length - 1); W().wake = -1; W().yaw = s.th; return s; },
    save: () => ({ at: T().reached, stops: stops + T().stops }),
    hour: () => mix(0.3, 1, T().reached / all()),
    where: () => [PLACE[part()], T().lands[T().node.land]?.fork && part() === "wide" ? GOAL.fork : GOAL[part()]], canJump: () => true,
    begin() { const s = T(); if (s.reached === 0) setTimeout(() => g.mode === "play" && g.place === P && T().node.i < 4 && tell("quiet", true), 700); },
    spot(from) { const s = T(), m = s.me; return from === "after" ? { x: 0, y: s.nest.y + 1.4, z: 0, a: W().yaw || 0, p: 0.12, d: 13, far: 24 } : { x: m.x, y: m.y + 0.7, z: m.z, a: (W().yaw || 0) + 0.3, p: 0.25, d: 6, far: 20 }; },
    focus: () => [0, 0], fade: () => true,
    front(t) { const k = calm() ? 0 : Math.sin(t * 0.05) * 0.12, s = T(), w = W(), a = s.th; if (s.reached === 0) { const tall = w.tall, b = a + (tall ? 0.1 : 0.34) + k, R = tall ? 15.5 : 13.4, side = tall ? 0 : -5.4; w.look(Math.sin(b) * R, tall ? 2.3 : 1.75, Math.cos(b) * R, Math.cos(b) * side, tall ? -4.3 : 2.35, -Math.sin(b) * side); w.stage.focus = tall ? 9 : 7.2; } else { w.scene.camera(w, s, 0, true); const p = w.pos, e = w.eye; w.look(p.x + k * 3, p.y - 0.4, p.z, e.x, e.y - (w.tall ? 0.7 : 0.2), e.z); } },
    done: () => [SAY.done.stair, SAY.stops(Math.max(1, stops + T().stops)), SAY.steady, SAY.next.stair],
    /** Down the whole tower, from the sleeping star to Aksa, who has just arrived. */
    opening() { const s = T(), w = W(), long = calm() ? 5 : 10, H = s.nest.y + STARUP; w.yaw = 0; return { long, lines: [[0.6, OPENING.stair[0]], [long * 0.5, OPENING.stair[1]]], tick(k) { const e = calm() ? 1 : smooth(0.05, 0.95, k), tall = w.tall ? 1.3 : 1, b = mix(-1.5, 0, e), R = mix(13, 12.9, e) * tall; w.look(Math.sin(b) * R, mix(H - 0.6, 2.5 * tall, e), Math.cos(b) * R, 0, mix(H, 0.75, smooth(0, 1, e)), mix(0, 5.2, e)); w.stage.blur = calm() ? 0 : 0.4 * (1 - e); }, end() {} }; },
    /** The star is awake, and the whole stair shows itself. It was there all the time. */
    /** Where the camera looks while a Name of Allah is in the sky: the star stays low, and the open sky is above it. */
    skyView(tall) { const H = T().nest.y, { x, z } = W().pos, R = tall ? 15 + H * 1.55 : 14 + H * 1.3, k = R / Math.hypot(x, z); return [x * k, H * 0.45, z * k, 0, H + 3 + R * (tall ? 0.16 : 0.1), 0]; },
    waking() {
      const s = T(), w = W(), H = s.nest.y; g.glowTo = LITALL; const from = [w.pos.clone(), w.eye.clone()], y0 = w.yaw || 0; return { long: 12, lines: [[0.7, WAKING.stair[0]], [6.2, WAKING.stair[1]]], tick(k, t, dt) { const a = calm() ? 1 : smooth(0.02, 0.72, k), b = y0 + (calm() ? 0 : k * 0.95), tall = w.tall, R = tall ? 15 + H * 1.55 : 14 + H * 1.3, Y = tall ? H * 0.62 : H * 0.58; w.look(mix(from[0].x, Math.sin(b) * R, a), mix(from[0].y, Y, a), mix(from[0].z, Math.cos(b) * R, a), mix(from[1].x, 0, a), mix(from[1].y, H * (tall ? 0.55 : 0.66), a), mix(from[1].z, 0, a)); w.stage.blur = 0; if (t < 5 && Math.random() < dt * 9) w.burst((Math.random() - 0.5) * 2.4, H + 3 + Math.random() * 1.5, (Math.random() - 0.5) * 2.4, ["#ffe6ae", "#ffd27a", "#fff6dd"], 3, { up: 0.6, out: 1.5, fall: 0.7, long: 3 }); }, end() { w.scene.up = 1; } };
    },
    do: {
      step(e) { const n = T().nodes[e.i], s = n.kind === "nest" ? 9 : (n.n - 1) % NOTES.length; sound.tone(NOTES[s], 1.1, 0.07, { soft: 0.02 }); sound.tone(NOTES[s] * 2.01, 0.8, 0.022, { soft: 0.03 }); if (e.d === 2) tell("climb"); }, gone(e) { if (e.under) return; if (gone <= 0) { sound.tone(300, 0.6, 0.035, { to: 180, soft: 0.12 }); gone = 0.3; } if (T().rush > 1) tell("fade"); },
      jump: () => sound.hop(), ground(e) { if (e.hop) sound.stone(T().nodes[e.i].n); else if (e.hard > 3) sound.tone(130, 0.09, 0.1, { to: 80, type: "triangle" }); },
      top() { sound.glad(); g.glowTo = 0.8; g.hourTo = 1; setTimeout(() => g.mode === "play" && g.place === P && tell("top", true), 500); }, last: () => tell("last", true), end(e) { sound.bell(0.14, 4); W().scene.ring = 1; const n = T().nodes[e.i]; void n; toast(HOW.bell); },
      fall(e) { sound.tone(420, 0.5, 0.09, { to: 200, type: "triangle" }); sound.hiss(500, 0.5, 0.5, 0.1); W().burst(e.x, e.y, e.z, ["#ffffff", "#e6f4f1"], 14, { up: 1.6, out: 1.8, fall: 2, long: 1 }); toast(CARRIED[falls++ % CARRIED.length]); g.idle = 0; }, back() { if (falls % 3 === 1) setTimeout(() => g.mode === "play" && g.place === P && tell("fade", falls > 3), 1500); },
      edge: () => toast(HOW.edge2), soon: () => toast(HOW.soon), far: () => toast(HOW.soon), sit: () => tell("sit2", true), moved: () => toast(HOW.moved), awake: () => g.awake(),
    },
    step(dt) {
      const s = T(), m = s.me, v = Math.hypot(m.vx, m.vz); gone -= dt; steps += m.on ? v * dt : 0; if (steps > 0.95) { steps = 0; sound.step(); } sound.wind(m.glide ? 0.13 : 0.035 + 0.03 * clamp(m.y / 14)); const now = part() + (s.node.land ?? "");
      if (s.node.land > s.reached) { s.reached = s.node.land; g.glowTo = Math.max(g.glowTo, bright()); g.hourTo = P.hour(); g.remember(); sound.glad(); W().burst(m.x, m.y + 0.9, m.z, gold, 12, { up: 1.4, fall: 1.2 }); const l = s.node; setTimeout(() => g.mode === "play" && g.place === P && (l.fork ? tell("fork", l.next !== "wide") : l.next === "wide" && tell("wide")), 700); if (l.fork && l.next === "wide") setTimeout(() => g.mode === "play" && g.place === P && tell("wide"), 5200); } if (now !== P.now) { P.now = now; g.where(); }
      g.idle = !s.quiet && s.phase === "walk" && s.node.land === 0 ? g.idle + dt : s.ready && s.node.kind !== "nest" ? g.idle + dt : s.quiet ? g.idle : 0;
    },
    dial() { const s = T(); if (s.phase !== "walk") return null; if (s.node.kind === "nest") return { still: true, shake: 0, full: clamp(s.calm / s.L.need), text: HOW.sit.split(".")[0] + "…" }; const some = s.nodes.some((n) => !n.firm && n.k > 0.1 && s.far.has(n.i)); if (s.quiet) return { still: s.hush > 0.3, shake: 0, full: s.farthest ? clamp((s.hush - 0.25) / (0.3 + s.farthest * s.L.pace)) : 0, text: s.ready ? SAY.still : SAY.coming }; return some && s.rush > 0.5 ? { still: false, shake: 0.8, full: 0, text: SAY.fading } : { still: false, shake: 0, full: 0, text: SAY.stop }; },
  };
  void TOWER; return P;
}
