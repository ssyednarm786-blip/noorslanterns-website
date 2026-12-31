// Digging, from the first stroke to the grown tree: fingers, mouse and keys, Noor's hints, and the film that follows the water.
import { Bed, toWorld, LOW } from "./bed.js";
import { MAPS, PLAY } from "./maps.js";
import { W, D, at } from "./dig.js";
import { TREE } from "./learn.js";
import { PETALS } from "./bits.js";
import { HOW, CHEER, POND, SAY } from "./words.js";
import { clamp, mix, smooth } from "../../game-kit/shapes.js";

const LOOKS = [1, 2, "blossom"];
export function makeDigger(g) {
  const { $, el, S, sound } = g, bed = new Bed(g.world), pick = (l) => l[Math.floor(Math.random() * l.length)]; let job = null, back = false, stroke = null, hand = null, keys = new Set(), idle = 0, film = null, says = [], sayT = 0, still = 0;
  const plot = () => bed.plot, T = () => g.tree(job.id), free = () => !!job?.play;

  function start(id, step) {
    job = { id, step, play: id === "play", again: id !== "play" && S.trees[id]?.n > step }; g.go("bed"); g.show("#bed"); const map = job.play ? PLAY : MAPS[id][step], saved = job.play ? S.play : job.again ? "" : T().dig; bed.calm = g.calm(); bed.open(map, job.play ? "al-fatihah" : id, step, saved); if (job.play) bed.setTree(null);
    const w = g.world; w.setHour(job.play ? 0.6 : g.terraceOf(id)); w.speed = 5; Object.assign(w.want, bed.home()); Object.assign(w.view, bed.home(), g.calm() ? {} : { d: bed.home().d * 1.25, p: bed.home().p + 0.25 }); w.path = null; w.stage.blur = 0;
    $("#bName").textContent = job.play ? SAY.playTitle : TREE[id].name; $("#bStep").textContent = job.play ? SAY.playText : SAY.water(step); $("#after").hidden = true; $("#bed footer").hidden = false; $("#bHint").hidden = job.play; tool(false); flowers(); idle = 0; stroke = null; hand = [toWorld(...map.s)[0] + 1, toWorld(...map.s)[1]]; keys.clear(); film = null; still = 0; sound.bed("water", 0.3); sound.bed(g.world.dark > 0.5 ? "night" : "day", 0.7);
    // tell about what is new here, one thing at a time
    says = []; const tell = (k) => { if (!S.seen[k]) { S.seen[k] = 1; says.push(HOW[k]); } }; if (!job.play) tell("dig"); if (map.rain) tell("rain"); for (const k of ["rocks", "old", "hills", "pond", "gates", "tunnel", "wheel", "share"]) if (map[k]?.length) tell(k); if (says.length < 2) tell("flower"); sayT = 0.4; if (!S.seen.first && !job.play) { S.seen.first = 1; setTimeout(() => g.mode === "bed" && hint(true), g.robot ? 0 : 1600); } g.keep();
  }
  function tool(b) { back = b; $("#bDig").setAttribute("aria-pressed", String(!b)); $("#bFill").setAttribute("aria-pressed", String(b)); }
  function flowers() { const f = plot().flowers; $("#bFlowers").replaceChildren(...f.map((x) => el("i", { className: x.open ? "on" : "" }))); $("#bFlowers").setAttribute("aria-label", `${f.filter((x) => x.open).length} of ${f.length} flowers are open`); }
  function hint(quiet) { const p = plot(), r = p.roots.find((x) => !x.full) || p.roots[0], way = p.way(r); if (!way) return; bed.hint(way); if (!quiet) { sound.bell(0.07, 2); S.hints = (S.hints || 0) + 1; } }
  const save = () => { if (!job) return; if (job.play) S.play = plot().pack(); else if (!job.again && !plot().done) T().dig = plot().pack(); g.keep(); };
  function over() { g.open(el("h2", { textContent: SAY.over }), el("p", { textContent: SAY.overSure }), el("div", { className: "doors" }, g.button(SAY.no, g.shut, "big gold"), g.button(SAY.yes, () => { g.shut(); if (job.play) S.play = ""; else if (!job.again) T().dig = ""; start(job.id, job.step); }))); }

  // ---- What happens in the bed ----
  function heard() {
    const p = plot(); for (const [what, x] of p.events.splice(0)) {
      if (what === "flower") { const [X, Z] = toWorld(x.x, x.z), n = p.flowers.indexOf(x); sound.bell(0.1, n + 1); g.world.burst(X, bed.high(X, Z) + 0.5, Z, [bed.flowers[n].c, "#fff2cf"], 9, { up: 1.5, out: 0.9 }); flowers(); if (!job.play) T().f[job.step] |= 1 << n; save(); }
      if (what === "pond") { sound.quack(); g.toast(pick(POND), false); }
      if (what === "full") { sound.bell(0.12, 0); if (!job.play && p.roots.length > 1 && !p.done) g.toast(pick(CHEER), false); }
      if (what === "done" && !job.play) finish();
    }
  }
  /** The film: the camera runs beside the water, along the way the player dug, and the tree grows. */
  function finish() {
    stroke = null; bed.trowel.visible = false; const w = g.world, raw = plot().route().map(([x, z]) => toWorld(x, z)); let way = raw.filter((_, i) => i % 3 === 0 || i === raw.length - 1); for (let k = 0; k < 3; k++) way = way.map((p, i) => (i && i < way.length - 1 ? [(way[i - 1][0] + p[0] * 2 + way[i + 1][0]) / 4, (way[i - 1][1] + p[1] * 2 + way[i + 1][1]) / 4] : p));
    const on = (t) => { const k = clamp(t) * (way.length - 1), i = Math.min(way.length - 2, Math.floor(k)); return way.length < 2 ? way[0] : [mix(way[i][0], way[i + 1][0], k - i), mix(way[i][1], way[i + 1][1], k - i)]; };
    const run = g.calm() ? 0.6 : clamp(way.length * 0.085, 2.2, 4.4), cam = w.stage.cam, from = cam.position.clone(), look = w.center.clone(), t = bed.treeAt; $("#bed footer").hidden = true; g.caption(""); sound.bed("water", 1); let popped = false; const base = [0, 0, 0]; void base;
    film = { t: 0, tick(dt) { film.t += dt; const a = film.t; if (g.calm()) { w.path = null; } else {
      const k = smooth(0.2, run, a) * 0.84, p = on(k), q = on(k + 0.12), dx = q[0] - p[0], dz = q[1] - p[1], l = Math.hypot(dx, dz) || 1, y = bed.high(p[0], p[1]), T = [p[0] - (dx / l) * 2.9 + 0.4, y + 2.15, p[1] - (dz / l) * 2.9 + 1.5], L = [q[0], y + 0.1, q[1]], e = smooth(run - 0.9, run + 0.9, a), tall = w.tall ? 1.35 : 1, E = [t[0] - 2.7 * tall, t[1] + 1.9 * tall, t[2] + 4.3 * tall], Lt = [t[0], t[1] + 1.15, t[2]], s = smooth(0, 0.9, a); const P = T.map((v, i) => mix(v, E[i], e)), O = L.map((v, i) => mix(v, Lt[i], e)); const C = [from.x, from.y, from.z], K = [look.x, look.y, look.z]; w.path = () => {}; w.look(...P.map((v, i) => mix(C[i], v, s)), ...O.map((v, i) => mix(K[i], v, s))); w.stage.blur = 0.85 * s; }
      if (!popped && a > run + 0.7) { popped = true; bed.setTree(LOOKS[job.step], !g.calm()); sound.glad(); w.burst(t[0], t[1] + (job.step === 0 ? 0.4 : 1.6), t[2], job.step === 2 ? ["#fff2e6", "#fbd9d2", "#f3d27a"] : ["#8aa04a", "#f3d27a", "#a9c46a"], 40, { up: 2.2, out: 1.6, long: 2.4, fall: 1.5, wide: 0.5 }); } if (a > run + 2.5) ended(); } };
  }
  function ended() {
    film = null; const w = g.world, left = plot().flowers.filter((f) => !f.open).length; g.watered(job); sound.bed("water", 0.35); w.stage.blur = 0; if (w.path) { const c = w.stage.cam.position, v = w.center; Object.assign(w.view, { x: v.x, y: v.y, z: v.z, d: c.distanceTo(v), a: Math.atan2(c.x - v.x, c.z - v.z), p: Math.acos(clamp((c.y - v.y) / c.distanceTo(v), -1, 1)) }); w.path = null; } w.speed = 1.6; Object.assign(w.want, bed.home());
    const a = $("#after"); a.hidden = false; a.firstElementChild.replaceChildren(el("strong", { textContent: g.grown(job).title }), " ", g.grown(job).text, " ", left ? SAY.more(left) : SAY.all3); $("#aGo").textContent = SAY.leave; $("#aStay").textContent = SAY.stay; $("#aGo").focus({ preventScroll: true });
  }

  // ---- Fingers, mouse and keys ----
  const spot = (e) => { const r = g.canvas.getBoundingClientRect(); return g.world.pick((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height, (x, z) => bed.high(x, z)); };
  const inBed = ([x, z]) => Math.abs(x) < W / 2 + 0.6 && Math.abs(z) < D / 2 + 0.6;
  function touchGate(p, reach) { const x = plot().gate(p[0] + W / 2, p[1] + D / 2, reach); if (!x) return false; sound.gate(x.open); save(); return true; }
  function down(e) { if (film || g.card.open) return; const p = spot(e); if (!p || !inBed(p)) return; sound.wake(); idle = 0; const gate = plot().gates.some((x) => Math.hypot(x.x - p[0] - W / 2, x.z - p[1] - D / 2) < 0.62); stroke = { id: e.pointerId, at: p, gate }; if (!gate) act(p, p); } // on a gate, a tap opens it and a drag digs
  function move(e) { if (film || !job) return; const p = spot(e); if (!p) return; if (!stroke) { hand = p; bed.trowel.visible = e.pointerType === "mouse" && inBed(p); return; } if (e.pointerId !== stroke.id) return; if (stroke.gate) { if (Math.hypot(p[0] - stroke.at[0], p[1] - stroke.at[1]) < 0.3) return; stroke.gate = false; } act(stroke.at, p); stroke.at = p; }
  function up(e) { if (stroke && (!e || e.pointerId === stroke.id)) { if (stroke.gate && e) touchGate(stroke.at, 0.62); stroke = null; bed.trowel.visible = false; save(); } }
  function act(a, b) { hand = b; bed.trowel.visible = true; const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = l > 6 ? 0 : bed.dig(a, b, back); idle = 0; bed.hintT = Math.max(bed.hintT, 4.2); if (n) { still += l; if (still > 0.28 || l === 0) { still = 0; sound.scrape(back); } } }
  const KEYS = { arrowleft: [-1, 0], arrowright: [1, 0], arrowup: [0, -1], arrowdown: [0, 1] };
  function key(e, on) { const k = e.key.toLowerCase(); if (!job || film) return; if (KEYS[k] || k === " ") { if (k === " " && e.target.tagName === "BUTTON") return; e.preventDefault(); on ? keys.add(k) : keys.delete(k); if (!on && k === " ") save(); return; } if (!on) return; if (k === "g") touchGate(hand, 1.6); if (k === "b") tool(!back); if (k === "h" && !free()) hint(); if (k === "escape") leave(); }
  function hold(dt) { let x = 0, z = 0; for (const k of keys) if (KEYS[k]) { x += KEYS[k][0]; z += KEYS[k][1]; } if (!x && !z && !keys.has(" ")) return; const s = 3.1 * dt, a = g.world.view.a, c = Math.cos(a), n = Math.sin(a), to = [clamp(hand[0] + (x * c + z * n) * s, -W / 2 + 0.2, W / 2 - 0.2), clamp(hand[1] + (-x * n + z * c) * s, -D / 2 + 0.2, D / 2 - 0.2)], was = hand; hand = to; bed.trowel.visible = true; if (keys.has(" ")) act(was, to); }

  function tick(dt) {
    if (!job) return; bed.tick(dt); heard(); if (film) return film?.tick(dt); hold(dt);
    if (hand) { const t = bed.trowel, y = bed.high(...hand) + (stroke || keys.has(" ") ? -0.12 : 0.12); t.position.set(hand[0], y, hand[1]); t.rotation.set(-0.45, g.world.view.a + 0.5, 0.35 + (stroke ? Math.sin(g.world.time * 22) * 0.12 : 0)); t.scale.setScalar(1.6); }
    sayT -= dt; if (says.length && sayT <= 0) { g.caption(says.shift(), 5.2); sayT = 5.6; } else if (!says.length && sayT < -0.3 && sayT > -0.6) g.caption("");
    idle += dt; $("#bHint").classList.toggle("glow", idle > 16 && !plot().done && !free()); const run = plot(); let v = 0; for (let i = 0; i < run.fx.length; i += 97) v += Math.abs(run.fx[i]) + Math.abs(run.fz[i]); sound.bed("water", clamp(0.22 + v * 1.1));
  }
  function leave() { save(); const j = job; close(); g.back(j); }
  function close() { up(); film = null; job = null; g.caption(""); bed.trowel.visible = false; g.world.path = null; g.world.speed = 5; g.world.stage.blur = 0; sound.bed("water", 0.25); }
  $("#bDig").textContent = SAY.dig; $("#bFill").textContent = SAY.fill; $("#bHint span").textContent = SAY.hint; $("#bOver span").textContent = SAY.over; $("#bOver").setAttribute("aria-label", SAY.over); $("#bBack").setAttribute("aria-label", SAY.leave);
  $("#bDig").onclick = () => { sound.tap(); tool(false); }; $("#bFill").onclick = () => { sound.tap(); tool(true); }; $("#bHint").onclick = () => { sound.wake(); hint(); idle = 0; }; $("#bOver").onclick = () => { sound.tap(); over(); }; $("#bBack").onclick = () => { sound.tap(); leave(); };
  $("#aGo").onclick = () => { sound.tap(); leave(); }; $("#aStay").onclick = () => { sound.tap(); $("#after").hidden = true; $("#bed footer").hidden = false; g.world.speed = 5; };
  return { start, tick, down, move, up, key, close, save, resize() { if (job && !film) { Object.assign(g.world.want, bed.home()); Object.assign(g.world.view, bed.home()); } }, skip() { if (film) { film.t = Math.max(film.t, 3.2); } }, get film() { return film; }, get job() { return job; }, get bed() { return bed; }, get back() { return back; }, LOW, at, PETALS };
}
