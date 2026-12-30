// The Bridge of Thanks: how its rules (bridge.js) and its pictures (bridgescene.js) are put together, heard and explained.
import { BridgeOfThanks, DECK, HARD } from "./bridge.js";
import { BridgeScene, LITALL, lit } from "./bridgescene.js";
import { RIM } from "./pictures.js";
import { makeBridgeRobot } from "./robot.js";
import { ASK, GOAL, HOW, NAME, OPENING, PLACE, SAY, WAKING, WHOOPS } from "./words.js";
import { clamp, mix, smooth } from "../../game-kit/shapes.js";

const NOTES = [392, 440, 494, 587, 659, 784, 880, 988, 1175, 1319, 1568, 1760, 1976], big = (s) => s[0].toUpperCase() + s.slice(1);
export function bridgePlace(g) {
  const { $, sound, tell, toast, caption, calm } = g; let steps = 0, falls = 0, shown = "", buttons = [];
  const T = () => g.rules, W = () => g.world, all = () => T().chain.length - 1, gold = ["#ffe6ae", "#ffd27a"], bright = () => lit(Math.max(T().far, T().chain.indexOf(T().last)), all());
  const part = () => { const s = T(), o = s.offer, on = s.last; if (on.id === "far") return "seat"; if (o && !o.slot && !o.hide) return "gate"; if (on.id === "gate" && !s.open) return "gate"; if (o && o.k > 0.3) return "choose"; if (s.front === on) return s.L.shy ? "shy" : "choose"; return "cross"; };
  /** The names under the three pictures. They are real buttons, so that a keyboard and a screen reader can use them too. */
  function labels() {
    const o = T().offer, box = $("#offer"), on = !!o && o.k > 0.5 && g.mode === "play", key = on ? o.key + o.pics.join() : ""; if (key !== shown) { shown = key; box.hidden = !on; $("#jump").classList.toggle("pick", on); document.body.classList.toggle("asking", on); if (on) { box.firstElementChild.textContent = ASK[o.ask]; box.lastElementChild.replaceChildren(...(buttons = o.pics.map((id, i) => Object.assign(document.createElement("button"), { textContent: NAME[id], onclick: () => { sound.wake(); T().input.pick = i; $("#view").focus({ preventScroll: true }); } })))); g.whisper(`${ASK[o.ask]} ${o.pics.map((id) => NAME[id]).join(", ")}.`); } }
    if (on) buttons.forEach((b, i) => { const a = W().scene.at[i], [x, y] = W().screen(a[0], a[1] - RIM * a[3] - 0.06, a[2]); b.style.left = (x * 100).toFixed(2) + "%"; b.style.top = (y * 100).toFixed(2) + "%"; b.classList.toggle("on", T().mark === i); });
  }
  const P = {
    id: "bridge", quest: "bridge-of-thanks", levels: HARD, robot: makeBridgeRobot,
    create(level, from) { W().use("bridge", (w) => new BridgeScene(w)); const s = new BridgeOfThanks(level, from || {}, g.robot ? 1 : (Math.random() * 1e6) | 0), S = W().scene; s.events.length = 0; S.chain = null; S.lev = undefined; S.near = S.close = 0; S.glow = lit(s.chain.indexOf(s.last), s.chain.length - 1); W().wake = -1; shown = ""; $("#offer").hidden = true; $("#jump").classList.remove("pick"); return s; },
    save: () => ({ picks: [...T().picks], extra: [...T().extra], round: T().round, seed: T().seed, on: T().chain.indexOf(T().last) }),
    hour: () => mix(0.95, 0.12, T().picks.length / T().planks.length),
    where: () => [PLACE[{ bank: "bridge", pier: "bridge", gate: "gate", far: "seat" }[T().last.id] || "bridge"], GOAL[part()]], canJump: () => true,
    begin() { const s = T(); if (!s.picks.length) setTimeout(() => g.mode === "play" && tell("thanks", true), 700); },
    spot(from) { const s = T(), m = s.me; return from === "after" ? { x: 0, y: DECK + 1, z: mix(s.star.z, 0, 0.35), a: 0.95, p: 0.2, d: 14, far: 30 } : { x: m.x, y: m.y + 0.7, z: m.z, a: 0.45, p: 0.28, d: 6, far: 18 }; },
    focus: () => [T().me.x, T().me.z - 4], fade: () => true,
    front(t) { const k = calm() ? 0 : Math.sin(t * 0.05) * 0.12, s = T(), w = W(), m = s.me, tall = w.tall, a = 0.5 + k, R = tall ? 9.4 : 7.6; w.look(m.x + Math.sin(a) * R, DECK + (tall ? 2.6 : 1.85), m.z + Math.cos(a) * R, m.x + (tall ? 0.1 : 1.7), DECK + (tall ? -0.6 : 1.05), m.z - 3.4); w.stage.focus = tall ? 9 : 7.4; },
    done: () => { const l = T().picks.map((p) => NAME[p]); return [SAY.done.bridge, SAY.shukr, SAY.thanked(l), SAY.next.bridge]; },
    /** Low over the river, past the broken arches, and up to Aksa on the old bridge. */
    opening() { const s = T(), w = W(), long = calm() ? 5 : 10.5, m = s.me, end = s.gate.z; return { long, lines: [[0.6, OPENING.bridge[0]], [long * 0.5, OPENING.bridge[1]]], tick(k) { const e = calm() ? 1 : smooth(0.02, 0.96, k), tall = w.tall ? 1.25 : 1, q = Math.sin(e * Math.PI); w.look(mix(9.5, 1.6, e) * tall + q * 1.5, mix(1.0, DECK + 2.3 * tall, smooth(0.25, 1, e)), mix(end + 1, m.z + 6.4 * tall, e), mix(-1.5, 0.1, e), mix(1.9, DECK + 0.95, e), mix(end * 0.45, m.z - 3, e)); w.stage.blur = calm() ? 0 : 0.35 * (1 - e); }, end() {} }; },
    /** The star is awake: the light runs along every plank, and finishes the old arches. */
    waking() {
      const s = T(), w = W(), mid = (s.star.z + 1) / 2, len = -s.star.z; g.glowTo = LITALL; const from = [w.pos.clone(), w.eye.clone()]; return { long: 11.8, lines: [[0.7, WAKING.bridge[0]], [6, WAKING.bridge[1]]], tick(k, t, dt) { const a = calm() ? 1 : smooth(0.04, 0.7, k), T2 = w.tall, x = T2 ? 2.4 : 6 + len * 0.56, y = T2 ? DECK + 7.4 : DECK + 1.2 + len * 0.045, z = T2 ? s.star.z - 13 : mix(s.star.z + 2, mid, 0.55), b = calm() ? 0 : (k - 0.5) * 4; w.look(mix(from[0].x, x, a), mix(from[0].y, y, a), mix(from[0].z, z + b, a), mix(from[1].x, T2 ? -0.2 : 0, a), mix(from[1].y, DECK + (T2 ? 2.4 : 1.1), a), mix(from[1].z, T2 ? s.star.z + 5 : mix(mid, s.star.z, 0.25), a)); w.stage.blur = 0; if (t < 5 && Math.random() < dt * 9) w.burst((Math.random() - 0.5) * 2.4, DECK + 3 + Math.random() * 1.5, s.star.z + (Math.random() - 0.5) * 2.4, ["#ffe6ae", "#ffd27a", "#fff6dd"], 3, { up: 0.6, out: 1.5, fall: 0.7, long: 3 }); }, end() { w.scene.up = 1; } };
    },
    do: {
      offer(e) { sound.tone(659, 0.9, 0.04, { soft: 0.04 }); sound.tone(988, 1.1, 0.03, { soft: 0.06, at: 0.12 }); g.where(); if (e.ask === "mine" || e.ask === "first") tell(e.ask === "mine" ? "gate" : "gate2", true); else if (T().picks.length === 0) return; else if (T().L.shy) tell("shy"); },
      thanks(e) { const n = NOTES[(e.n - 1) % NOTES.length]; sound.tone(n, 1.4, 0.09, { soft: 0.02 }); sound.tone(n * 1.5, 1.2, 0.045, { soft: 0.03, at: 0.1 }); sound.tone(n * 2, 1.2, 0.03, { soft: 0.03, at: 0.2 }); g.hourTo = P.hour(); caption(SAY.thanks(big(NAME[e.id])), 2.6); if (tell.once("alhamdulillah")) setTimeout(() => g.mode === "play" && caption(HOW.alhamdulillah, 4.2), 2900); },
      plank(e) { const p = T().planks[e.i]; sound.stone(e.i); sound.hiss(700, 0.9, 0.25, 0.06); W().burst(p.x, DECK + 0.3, p.z, gold, 16, { up: 1.5, out: 1.6, fall: 1.3, wide: 0.6 }); g.remember(); g.where(); if (e.i === 0) setTimeout(() => g.mode === "play" && tell("onto"), 700); else if (e.i === 1 && T().L.gap) tell("gaps"); },
      onto(e) { g.glowTo = Math.max(g.glowTo, bright()); g.remember(); g.where(); void e; }, stone(e) { g.glowTo = Math.max(g.glowTo, bright()); sound.glad(); g.remember(); g.where(); const m = T().me; W().burst(m.x, m.y + 0.9, m.z, gold, 12, { up: 1.4, fall: 1.2 }); if (e.id === "far") setTimeout(() => g.mode === "play" && tell("yours", true), 700); },
      yes() { sound.bell(0.13, 3); if (!T().open) toast(HOW.yes); g.remember(); }, gate() { for (let i = 0; i < 7; i++) sound.tone(95 + Math.random() * 30, 0.24, 0.06, { at: i * 0.18, type: "sawtooth", to: 80 }); setTimeout(() => sound.glad(), 1200); caption(HOW.gateopen, 3); g.remember(); g.where(); }, also() { sound.tone(587, 0.8, 0.06, { soft: 0.03 }); toast(HOW.also); g.remember(); }, later: () => toast(HOW.later), others() { sound.bell(0.06, 2); toast(HOW.others); },
      jump: () => sound.hop(), ground(e) { if (e.plank !== undefined && e.hard > 1) { sound.tone(170, 0.12, 0.1, { to: 110, type: "triangle" }); } else if (e.hard > 3) sound.tone(130, 0.09, 0.1, { to: 80, type: "triangle" }); },
      fall(e) { sound.tone(420, 0.5, 0.09, { to: 200, type: "triangle" }); sound.hiss(500, 0.5, 0.5, 0.1); W().waves.drop(e.x, e.z, 1, 0.25); W().burst(e.x, e.y, e.z, ["#ffffff", "#e6f4f1"], 14, { up: 1.6, out: 1.8, fall: 2, long: 1 }); toast(WHOOPS[falls++ % WHOOPS.length]); g.idle = 0; }, back() {}, far: () => toast(HOW.notyet), sit: () => tell("yours2", true), moved: () => toast(HOW.moved), awake: () => g.awake(),
    },
    step(dt) { const s = T(), m = s.me, v = Math.hypot(m.vx, m.vz); steps += m.on ? v * dt : 0; if (steps > 0.95) { steps = 0; if (m.on.plank !== undefined) sound.tone(150 + Math.random() * 30, 0.07, 0.045, { to: 100, type: "triangle" }); else sound.step(); } sound.wind(m.glide ? 0.12 : 0.03); g.idle = s.phase === "walk" && m.on && v < 0.1 && !s.fly && s.last.id !== "far" ? g.idle + dt : 0; },
    dial() { const s = T(); if (s.phase !== "walk") return null; if (s.last.id === "far" && s.calm > 0.05) return { still: true, shake: 0, full: clamp(s.calm / s.L.need), text: SAY.quiet }; if (s.L.shy && s.front === s.last && s.last.id !== "far" && !s.fly && !(s.offer?.k > 0.5)) return { still: s.hush > 0.3, shake: 0, full: 0, text: s.hush > 0.3 ? SAY.shycome : SAY.stop }; return null; },
    frame: labels, hint() { const s = T(); return s.others(); }, leave() { shown = ""; document.body.classList.remove("asking"); $("#offer").hidden = true; $("#jump").classList.remove("pick"); },
  };
  return P;
}
