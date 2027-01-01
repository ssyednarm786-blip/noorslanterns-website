// Mirror Lake: how its rules (lake.js) and its pictures (scene.js) are put together, heard and explained.
import { ISLANDS, HARD, Lake, ROCKS } from "./lake.js";
import { LIT, Scene } from "./scene.js";
import { makeRobot, robot } from "./robot.js";
import { FISH, GOAL, HOW, OPENING, PLACE, SAY, SPLASH, WAKING } from "./words.js";
import { clamp, mix, smooth } from "../../game-kit/shapes.js";

export function lakePlace(g) {
  const { $, sound, tell, toast, caption, calm, S } = g; robot.rocks = ROCKS; let falls = 0, fishes = 0, bumped = 1, strokes = 0, steps = 0, wasStill = true, waited = 0;
  const L = () => g.rules, W = () => g.world, afloat = () => L().phase === "boat" || L().phase === "dock", at = () => (afloat() ? "boat" : L().reached);
  /** The boat pushes the water: a wake, and two rings for every stroke of the oars. */
  function wake(dt) { const b = L().boat, v = b.v; if (v < 0.08) return; const s = Math.sin(b.a), c = Math.cos(b.a), w = W().waves; w.drop(b.x + s * 1.1, b.z + c * 1.1, 0.62, v * dt * 0.5); w.drop(b.x - s * 1.2, b.z - c * 1.2, 0.55, -v * dt * 0.22); const st = Math.floor((b.row * 2.2) / (Math.PI * 2)); if (st !== strokes) { strokes = st; if ((b.push || 0) > 0.15) { sound.row(); for (const k of [-1, 1]) w.drop(b.x + c * k * 1.35, b.z - s * k * 1.35, 0.45, 0.1); } } }
  const P = {
    id: "lake", quest: "mirror-lake", levels: HARD, robot: makeRobot,
    create(level, from) {
      W().use("lake", (w) => new Scene(w)); const lake = new Lake(level, from?.at || "boat"), S1 = W().scene; lake.events.length = 0; waited = from?.waited || 0; if (from) { lake.sparks.forEach((s, i) => { s.lit = from.at !== "boat" || !!from.sparks?.[i]; if (s.lit) s.fly = 1; }); lake.stones.forEach((s, i) => (s.found = !!from.stones?.[i])); lake.lampLit = lake.sparks.every((s) => s.lit); }
      W().wake = -1; S1.starUp = 0; S1.rise = []; S1.glow = from && (from.at !== "boat" || lake.lampLit) ? LIT[from.at === "boat" ? "harbor" : from.at] : LIT.boat; W().level = undefined; return lake;
    },
    save: () => ({ at: at(), sparks: L().sparks.map((s) => s.lit), stones: L().stones.map((s) => s.found), waited }),
    hour: () => ({ boat: 0, harbor: 0.12, arches: 0.4, lookout: 0.7, star: 1 })[at()],
    where() { const left = L().sparks.filter((s) => !s.lit).length, id = at(); return [PLACE[id], id === "boat" ? (left ? GOAL.sparks(left) : GOAL.dock) : GOAL[id]]; }, canJump: () => !afloat(),
    begin() { if (L().phase === "boat") setTimeout(() => g.mode === "play" && g.place === P && L().phase === "boat" && tell("row", !L().sparks.some((s) => s.lit)), 500); },
    spot(from) { const m = L().me, o = afloat() ? L().boat : m; return from === "after" ? { x: 0, y: 1.6, z: -48.5, a: 0.3, p: 0.22, d: 9 } : { x: o.x, y: afloat() ? 0.6 : m.y + 0.7, z: o.z, a: 0.45, p: 0.3, d: 6 }; },
    focus() { const o = afloat() ? L().boat : L().me; return [o.x, o.z - 5]; }, fade: () => L().phase !== "boat",
    front(t) { const k = calm() ? 0 : t, b = L().boat, a = Math.sin(k * 0.06) * 0.14, w = W(); if (L().phase === "boat") { b.v = 0; const T = w.tall, r = T ? 9.5 : 7.4; w.look(b.x + Math.sin(0.62 + a) * r, T ? 2.1 : 1.35, b.z + Math.cos(0.62 + a) * r, b.x + (T ? -0.2 : 1.0), T ? 0.1 : 1.45, b.z - 3); w.stage.focus = 7.6; } else { const m = L().me; w.look(m.x + Math.sin(0.5 + a) * 7, m.y + 2.1, m.z + Math.cos(0.5 + a) * 7, m.x + (w.tall ? 0 : 0.9), m.y + (w.tall ? -0.6 : 0.9), m.z - 2); } if (!calm() && Math.random() < 0.006) w.waves.drop(b.x + (Math.random() - 0.5) * 9, b.z - 2 - Math.random() * 7, 0.4, 0.12); },
    done: () => [SAY.done.lake, SAY.waited(Math.max(1, waited)), SAY.sabr, SAY.next.lake],
    /** lake-wake: the boat crosses the still lake, and its wake spreads through the stars. */
    opening() {
      const b = L().boat, w = W(), long = calm() ? 5 : 11.2; b.z = 52; b.v = 2.4; b.push = 0.8;
      return { long, lines: [[0.6, OPENING.lake[0]], [long * 0.46, OPENING.lake[1]]], tick(k, t, dt) { const e = 1 - (1 - k) ** 1.35; b.z = mix(calm() ? 31 : 52, 26.5, e); b.v = 2.6 * (1 - k * 0.8); b.push = 0.9 * (1 - k); b.row += dt * 2.4; b.a = Math.PI; wake(dt); const a = calm() ? 1 : smooth(0.42, 1, k), q = Math.sin(k * 2) * 0.4, T = w.tall ? 1.28 : 1; w.look(mix(3.5 - q, b.x * 0.72, a), mix(0.85 + k * 0.9, 3.9 * T, a), mix(b.z - 4.2 + k * 5, b.z + 8.8 * T, a), mix(b.x - 0.4, 0, a), mix(0.55, 0.75, a), mix(b.z + 0.5 - k * 3, b.z - 3.4, a)); w.stage.blur = calm() ? 0 : 0.9 * (1 - a); }, end() { b.x = 0; b.z = 26.5; b.v = 0.6; } };
    },
    /** The star is awake: its light runs over the lake, and every hidden stone shows itself. */
    /** Where the camera looks while a Name of Allah is in the sky: the star stays low, and the open sky is above it. */
    skyView: (tall) => (tall ? [1.5, 1.2, -38.6, 0.4, 6.4, -50] : [3.4, 1.0, -40.6, 0.2, 5.9, -50]),
    waking() {
      const lake = L(), w = W(); lake.stones.forEach((s, i) => setTimeout(() => (s.found = true), 1800 + i * 160)); w.wake = 0; g.glowTo = LIT.awake; const from = [w.pos.clone(), w.eye.clone()];
      return { long: 9.5, lines: [[0.7, WAKING.lake[0]], [4.6, WAKING.lake[1]]], tick(k, t, dt) { const a = calm() ? 1 : smooth(0, 0.92, k), T = w.tall; w.look(mix(from[0].x, T ? 1.5 : 4.4, a), mix(from[0].y, 5.4, a), mix(from[0].z, T ? -34 : -36.4, a), mix(from[1].x, T ? 0.6 : -0.6, a), mix(from[1].y, 3.3, a), mix(from[1].z, -54, a)); w.stage.blur = calm() ? 0 : 0.35; if (t < 4 && Math.random() < dt * 9) w.burst((Math.random() - 0.5) * 3, 3.4, -49.6, ["#ffe6ae", "#ffd27a", "#fff6dd"], 3, { up: 1.2, out: 1.6, fall: 0.7, long: 3 }); }, end() { lake.stones.forEach((s) => (s.found = true)); } };
    },
    /** What the rules said, turned into sound, words, waves and light. */
    do: {
      spark(e) { const s = L().sparks[e.i]; sound.bell(0.12, 5 - e.left); W().burst(s.x, 0.6, s.z, ["#ffe6ae", "#ffd27a"], 14, { up: 1.8, fall: 1.4 }); if (e.left) g.whisper(GOAL.sparks(e.left)); g.where(); g.remember(); },
      flee: () => tell("flee") || toast(HOW.flee), harbor() { setTimeout(() => { g.glowTo = LIT.harbor; sound.glad(); tell("harbor", true); g.where(); }, 1300); }, asleep: () => toast(HOW.asleep), edge: () => toast(HOW.edge), bump() { if (bumped > 0.7) { sound.tone(120, 0.12, 0.14, { to: 80, type: "triangle" }); bumped = 0; } }, dock: () => g.where(),
      jump: () => sound.hop(), ground(e) { if (e.hard > 3) sound.tone(130, 0.09, 0.1, { to: 80, type: "triangle" }); },
      stone(e) { sound.stone(e.i); W().waves.drop(e.x, e.z, 1.1, 0.34); if (e.fresh) { W().burst(e.x, 0.5, e.z, ["#ffe6ae", "#9fd8d4"], 10, { up: 1.4 }); waited++; g.remember(); if (e.i === 0) tell("first"); } },
      splash(e) { sound.splash(); W().waves.drop(e.x, e.z, 1.3, 0.7); W().burst(e.x, 0.1, e.z, ["#bfe6e6", "#e6f7f4", "#7fc6cc"], 26, { up: 3.2, out: 1.7, fall: 7, long: 0.9 }); toast(e.fish !== undefined ? FISH[fishes++ % FISH.length] : SPLASH[falls++ % SPLASH.length]); g.idle = 0; },
      island(e) { g.glowTo = LIT[e.id]; g.hourTo = P.hour(); g.where(); g.remember(); setTimeout(() => sound.glad(), 250); const say = { harbor: "jump", arches: "hidden", lookout: "rings", star: "sit" }[e.id]; if (say) setTimeout(() => g.mode === "play" && g.place === P && tell(say, true), 900); },
      ring(e) { const m = L().me; sound.bell(0.13, e.n + 1); W().burst(m.x, m.y + 0.8, m.z, ["#ffe6ae", "#ffd27a"], 14, { up: 1, out: 2, fall: 0.8 }); }, moved: () => toast(HOW.moved), far: () => toast(HOW.far), awake: () => g.awake(),
    },
    step(dt) {
      const lake = L(), m = lake.me; bumped += dt; if (afloat()) wake(dt); else { const v = Math.hypot(m.vx, m.vz); steps += m.on ? v * dt : 0; if (steps > 0.95) { steps = 0; sound.step(); if (m.on?.stone !== undefined) W().waves.drop(m.x, m.z, 0.8, 0.07); } }
      const still = lake.still > 0.92; if (still && !wasStill && (lake.phase !== "walk" || m.on?.stone !== undefined || lake.reached === "arches")) sound.still(); wasStill = still; sound.wind(m.glide ? 0.13 : 0.03);
      if (m.on?.id === "h2" || m.on?.id === "h3") tell("glide"); if (lake.fish.length && m.on?.stone === 0 && lake.still > 0.6 && S.told.first) tell("fishy");
      g.idle = (lake.phase === "walk" && m.on && Math.hypot(m.vx, m.vz) < 0.1) || (lake.phase === "boat" && lake.boat.v < 0.2) ? g.idle + dt : 0; if (lake.reached === "star") g.idle = 0;
    },
    /** The small star at the bottom of the screen: is the lake still? And at the end: how awake is the star? */
    dial() { const lake = L(), m = lake.me, star = lake.phase === "walk" && m.on?.id === "star" && lake.sat, stones = lake.phase === "walk" && m.z < -15 && m.z > -29.6; if (!star && !stones) return null; const still = star || lake.still > 0.9; return { still, shake: lake.stir, full: star ? clamp(lake.calm / lake.L.need) : 0, text: star ? HOW.sit.split(".")[0] + "…" : still ? SAY.still : SAY.settling }; },
  };
  return P;
}
export { ISLANDS };
