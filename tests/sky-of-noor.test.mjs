import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import test from "node:test";
import { getGame } from "../src/data/games.ts";
import { BridgeOfThanks, GROUPS, LEVELS as BRIDGES, PICTURES, build, stand } from "../sky-of-noor/src/bridge.js";
import { BLOCKS, HARD, ISLANDS, LEVELS, Lake, REACH, ROCKS } from "../sky-of-noor/src/lake.js";
import { RingHouse, LEVELS as RINGS, SLOTS } from "../sky-of-noor/src/rings.js";
import { makeBridgeRobot, makeRingRobot, makeRobot, makeStairRobot, makeWellRobot, robot } from "../sky-of-noor/src/robot.js";
import { LEVELS as STAIRS, MID, QuietStair, TOWER, polar } from "../sky-of-noor/src/stair.js";
import { LEVELS as WELLS, LIFT, RIM, StarWell, UP, build as buildWell, place } from "../sky-of-noor/src/well.js";
import { NAMES } from "../sky-of-noor/src/names.js";
import * as words from "../sky-of-noor/src/words.js";

const root = new URL("../", import.meta.url), read = (f) => readFileSync(new URL(f, root), "utf8"), DT = 1 / 60;
robot.rocks = ROCKS;
/** Plays until something is true. Returns the time it took and everything the game said. */
function playUntil(lake, done, most = 300) { const go = makeRobot(lake), said = []; let t = 0; for (; t < most && !done(lake); t += DT) { go(DT); lake.update(DT); said.push(...lake.events.splice(0)); } return [t, said]; }

for (const level of HARD) test(`Mirror Lake, ${level}: the star can be woken from the first screen, without one splash`, () => {
  const lake = new Lake(level), [t, said] = playUntil(lake, (l) => l.phase === "awake"), n = (type) => said.filter((e) => e.type === type).length;
  assert.equal(lake.phase, "awake", `stopped at ${lake.phase} after ${t.toFixed(0)} s`); assert.equal(n("splash"), 0); assert.equal(n("spark"), LEVELS[level].sparks.length); assert.equal(n("stone"), LEVELS[level].stones.length); assert.equal(n("ring"), 3); assert.deepEqual(said.filter((e) => e.type === "island").map((e) => e.id), Object.keys(ISLANDS));
});

test("every hidden stone can be reached from the one before it", () => {
  for (const level of HARD) { const way = LEVELS[level].stones; way.slice(1).forEach(([x, z], i) => { const d = Math.hypot(x - way[i][0], z - way[i][1]); assert.ok(d <= REACH.glide, `${level} ${i + 1}: ${d.toFixed(2)} m`); assert.ok(d > LEVELS[level].size * 2 + 0.4, `${level} ${i + 1}: the stones touch`); }); }
  for (const b of BLOCKS) assert.ok(b.top <= 4.2);
});

test("moving hides the stones, and waiting brings them back", () => {
  const lake = new Lake("medium", "arches"); Object.assign(lake.me, { x: 0, z: -16.5 }); const seen = () => Math.max(...lake.echoes().map((e) => e.k)); assert.ok(seen() > 0.9);
  lake.stir = 1; assert.equal(seen(), 0); let t = 0; while (seen() < 0.9 && t < 9) { lake.update(DT); t += DT; } assert.ok(t > 1 && t < 3, `it took ${t.toFixed(1)} s`);
});

test("a boat in a hurry pushes the sparks away, and a gentle one catches them", () => {
  for (const [speed, caught] of [[3.2, false], [1.2, true]]) { const lake = new Lake("tricky"), s = lake.sparks[0]; Object.assign(lake.boat, { x: s.x, z: s.z + 4, a: Math.PI, v: speed }); for (let t = 0; t < 2.4; t += DT) { lake.boat.v = speed; lake.boat.a = Math.PI; lake.update(DT); } assert.equal(s.lit, caught, `at ${speed} m/s`); }
});

test("falling never hurts: a cloud brings her back to the last safe place", () => {
  const lake = new Lake("easy", "arches"), m = lake.me; lake.update(DT); const safe = [...lake.safe]; Object.assign(m, { x: 5, z: -14, y: 1, on: null }); for (let t = 0; t < 4; t += DT) lake.update(DT);
  assert.equal(lake.phase, "walk"); assert.equal(m.on.id, "arches"); assert.ok(Math.hypot(m.x - safe[0], m.z - safe[2]) < 0.01);
});

test("a child who points roughly the right way and holds the button lands on the stone", () => {
  for (const [level, least] of [["easy", 0.97], ["medium", 0.94], ["tricky", 0.78]]) {
    let good = 0, all = 0; const way = new Lake(level).stones;
    for (let i = 0; i + 1 < way.length; i++) for (const run of [0, 0.5, 1]) for (const off of [-0.14, 0, 0.14]) {
      const lake = new Lake(level, "arches"), m = lake.me, a = lake.stones[i], b = lake.stones[i + 1], far = Math.hypot(b.x - a.x, b.z - a.z) > 3, w = Math.atan2(b.x - a.x, b.z - a.z) + off; Object.assign(m, { x: a.x, z: a.z, y: a.top, on: a }); let since = -1, end = "";
      for (let t = 0; t < 6 && !end; t += DT) { if (since < 0 && Math.hypot(m.x - a.x, m.z - a.z) >= run * a.r * 0.9) { since = t; lake.input.pressed = true; } Object.assign(lake.input, { x: Math.sin(w), z: Math.cos(w), jump: since >= 0 && t - since < (far ? 9 : 0.42) }); lake.update(DT); for (const e of lake.events.splice(0)) if (e.type === "stone" || e.type === "splash") end = e.type; }
      all++; if (end === "stone") good++;
    }
    assert.ok(good / all >= least, `${level}: ${Math.round((100 * good) / all)}%`);
  }
});

// ---- The Ring House ----
const ringUntil = (house, done, most = 240) => { const go = makeRingRobot(house), said = []; for (let t = 0; t < most && !done(house); t += DT) { go(DT); house.update(DT); said.push(...house.events.splice(0)); } return said; };
for (const level of HARD) test(`Ring House, ${level}: from the first cloud to the star, through every ring`, () => {
  const house = new RingHouse(level), said = ringUntil(house, (h) => h.phase === "awake"), n = (type) => said.filter((e) => e.type === type).length; assert.equal(house.phase, "awake", `stopped in region ${house.region}`); assert.equal(n("ring"), 8, "rings of light"); assert.equal(n("bounce"), 0); assert.equal(n("beat"), 3); assert.equal(n("shut"), 0);
});

/** Every way the rings can stand, and how many turns it still takes to the star. Worked out backwards, apart from the game's own hint. */
function everyWay(L) {
  const mod = (v) => ((v % SLOTS) + SLOTS) % SLOTS, meet = (p, a, q, b) => p.some((i) => q.some((j) => mod(i + a) === mod(j + b))), D = L.doors, opens = (r, s) => (r === 1 ? meet(D.Ai, s[0], D.Bo, s[1]) : r === 2 ? meet(D.Bi, s[1], D.Co, s[2]) : meet(D.Ci, s[2], [0], 0)), by = [0, 1, 2].map((r) => L.stars.filter((k) => k[0] === r).map((k) => k[2])), turn = (s, t) => s.map((v, i) => mod(v + t[i])), key = (r, s) => r * 1728 + s[0] * 144 + s[1] * 12 + s[2], far = new Array(4 * 1728).fill(Infinity), all = [];
  for (let a = 0; a < 12; a++) for (let b = 0; b < 12; b++) for (let c = 0; c < 12; c++) all.push([a, b, c]);
  for (let more = true; more; ) { more = false; for (const s of all) for (const r of [3, 2, 1]) { const k = key(r, s); let d = far[k]; if (opens(r, s)) d = Math.min(d, r === 3 ? 0 : far[key(r + 1, s)]); if (r > 1 && opens(r - 1, s)) d = Math.min(d, far[key(r - 1, s)]); for (const t of by[r - 1]) d = Math.min(d, 1 + far[key(r, turn(s, t))]); if (d < far[k]) { far[k] = d; more = true; } } }
  const entries = []; let s = L.start; for (let i = 0; i < 48; i++) { if (D.Ao.some((o) => mod(o + s[0]) === 0)) entries.push(s); s = turn(s, by[0][0]); } return { mod, opens, by, turn, key, far, entries };
}
test("nobody can get stuck in the rings, and the hint always knows the shortest way", () => {
  for (const [level, least, most] of [["easy", 4, 8], ["medium", 7, 13], ["tricky", 7, 11]]) {
    const L = RINGS[level], w = everyWay(L), seen = new Set(), todo = w.entries.map((s) => [1, s]); assert.ok(todo.length); for (const s of w.entries) { const d = w.far[w.key(1, s)]; assert.ok(d >= least && d <= most, `${level}: ${d} turns`); const h = new RingHouse(level, "bridge", { s }); h.region = 1; const p = h.solve(); assert.ok(p.solved); assert.equal(p.turns, d, `${level}: the hint takes a longer way`); }
    while (todo.length) { const [r, s] = todo.pop(), k = w.key(r, s); if (seen.has(k)) continue; seen.add(k); assert.ok(w.far[k] < 99, `${level}: stuck in ring ${r} at ${s}`); for (const t of w.by[r - 1]) todo.push([r, w.turn(s, t)]); if (r < 3 && w.opens(r, s)) todo.push([r + 1, s]); if (r > 1 && w.opens(r - 1, s)) todo.push([r - 1, s]); }
  }
});
test("in Tricky, hurrying inward does not work. She has to think first", () => { const L = RINGS.tricky, w = everyWay(L); for (let s of w.entries) { let r = 1; for (let n = 0; n < 40 && r < 3; n++) if (w.opens(r, s)) r++; else s = w.turn(s, w.by[r - 1][0]); assert.equal(r, 3); assert.ok(!w.opens(3, s)); } });
test("every ring star on a ring turns the rings by the same pattern", () => { for (const L of Object.values(RINGS)) for (const r of [0, 1, 2]) { const t = L.stars.filter((k) => k[0] === r).map((k) => k[2].map(Math.abs).join()); assert.ok(new Set(t).size <= 1); if (t.length) assert.equal(+t[0].split(",")[r], 1, "a ring turns itself by 1"); } });
test("whoever does nothing in the sky still arrives, and the clouds are soft", () => { for (const level of HARD) { const h = new RingHouse(level); let t = 0, bounced = 0; for (; h.phase === "fly" && t < 60; t += DT) { h.update(DT); bounced += h.events.splice(0).filter((e) => e.type === "bounce").length; } assert.equal(h.phase, "walk"); assert.ok(t < 30); if (level === "tricky") assert.ok(bounced > 0); } });
test("a ring turns only while somebody stands still on its star", () => { const h = new RingHouse("easy", "bridge"), k = h.stars[0], [x, z] = h.starAt(k); const put = () => { Object.assign(h.me, { x, z, y: 1, vx: 0, vz: 0 }); h.region = 1; h.me.on = h.ground(x, z, 1.2); }; put(); const s = h.s.join(); for (let t = 0; t < 1; t += DT) { put(); h.input.x = 0.5; h.update(DT); } assert.equal(h.s.join(), s); h.input.x = 0; put(); for (let t = 0; t < 1.7; t += DT) h.update(DT); assert.notEqual(h.s.join(), s); });

// ---- The Quiet Stair ----
const stairUntil = (stair, done, most = 240) => { const go = makeStairRobot(stair), said = []; for (let t = 0; t < most && !done(stair); t += DT) { go(DT); stair.update(DT); said.push(...stair.events.splice(0)); } return said; }, lean = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a));
for (const level of HARD) test(`Quiet Stair, ${level}: from the foot of the tower to the star, without one fall`, () => {
  const stair = new QuietStair(level), said = stairUntil(stair, (s) => s.phase === "awake"), n = (type) => said.filter((e) => e.type === type).length; assert.equal(stair.phase, "awake", `stopped at ${stair.node.kind} ${stair.node.f} ${stair.node.n}`); assert.equal(n("fall"), 0); assert.equal(n("end"), 0, "the hint never takes a way that ends"); assert.ok(stair.stops >= STAIRS[level].flights.length * 2);
});
test("steps come while she stands still, and fade when she rushes", () => {
  for (const level of HARD) { const s = new QuietStair(level), there = () => s.nodes.filter((n) => !n.firm && s.solid(n)).length; assert.equal(there(), 0); for (let t = 0; t < 4; t += DT) s.update(DT); const all = there(); assert.ok(all >= 3 && all <= STAIRS[level].reach); for (let t = 0; t < STAIRS[level].fade + 1; t += DT) { s.input.x = Math.sin(t * 9); s.update(DT); } assert.equal(there(), 0, "they are gone"); s.input.x = 0; for (let t = 0; t < 4; t += DT) s.update(DT); assert.equal(there(), all, "and they come back"); }
});
test("whoever only rushes gets nowhere, and it never hurts", () => { for (const level of HARD) { const s = new QuietStair(level); let far = 0, falls = 0; for (let t = 0; t < 40; t += DT) { s.input.x = Math.cos(s.th); s.input.z = -Math.sin(s.th); s.update(DT); falls += s.events.splice(0).filter((e) => e.type === "fall").length; far = Math.max(far, s.main.indexOf(s.node)); } assert.ok(far <= 2, `${level}: step ${far}`); assert.equal(falls > 0, level !== "easy", "in Easy she stops where the steps stop"); } });
test("where the stair forks, one way ends and one goes on, and waiting shows which", () => {
  for (const level of HARD) { const L = STAIRS[level], s = new QuietStair(level), forks = s.lands.filter((n) => n.fork); assert.equal(forks.length, L.flights.filter((f) => f[3]).length); let long = 0;
    for (const n of forks) { const f = new QuietStair(level, n.land); for (let t = 0; t < 5; t += DT) f.update(DT); const seen = f.nodes.filter((k) => k.k > 0.9 && k.f === n.land && !k.firm), other = L.flights[n.land][3]; assert.ok(seen.some((k) => k.main) && seen.some((k) => !k.main)); if (other < L.reach) assert.ok(seen.some((k) => k.end), "the end of the other way can be seen from the landing"); else long++; assert.ok(seen.filter((k) => k.main).length > Math.min(other, L.reach - 1)); }
    assert.equal(long, level === "tricky" ? 1 : 0, "only Tricky has a way that must be tried"); const dirs = new Set(L.flights.filter((f) => f[3]).map((f) => f[0])); assert.ok(level === "tricky" ? dirs.size === 2 : dirs.size >= 1); }
});
test("the wide steps can be jumped, and one press never runs past them", () => {
  for (const [level, least] of [["easy", 0.93], ["medium", 0.93], ["tricky", 0.8]]) { const base = new QuietStair(level); let good = 0, all = 0; for (const a of base.main) { const b = base.main[base.main.indexOf(a) + 1]; if (!b || !(a.hop || b.hop)) continue; const dir = Math.sign(lean(a.a, b.a)), far = Math.abs(lean(a.a, b.a)) * MID - (a.hw + b.hw) * MID; assert.ok(far > 0.4 && far < REACH.jump - 1, `${level}: ${far.toFixed(2)} m`);
    for (const run of [0.5, 1]) for (const off of [-0.25, 0, 0.25]) for (const hold of [0.25, 0.42, 9]) { const s = new QuietStair(level), A = s.nodes[a.i], B = s.nodes[b.i], th = A.a - dir * 0.6 * A.hw, [x, z] = polar(th, MID); A.k = B.k = 1; Object.assign(s.me, { x, z, y: A.y, on: A }); Object.assign(s, { node: A, th, r: MID, safe: [x, A.y, z], safeNode: A }); s.look(); let since = -1, end = "";
      for (let t = 0; t < 5 && !end; t += DT) { if (since < 0 && (dir * lean(A.a, s.th)) / A.hw >= -0.6 + run * 1.4) { since = t; s.input.pressed = true; } const lx = dir * Math.cos(off), lz = Math.sin(off), c = Math.cos(s.th), q = Math.sin(s.th); s.input.x = lx * c + lz * q; s.input.z = lz * c - lx * q; s.input.jump = since >= 0 && t - since < hold; s.update(DT); for (const e of s.events.splice(0)) if (e.type === "ground" || e.type === "fall") end = e.type === "ground" && s.nodes[e.i] === B ? "yes" : "no"; }
      if (end === "yes") { B.k = 1; for (let t = 0; t < 1; t += DT) s.update(DT); assert.equal(s.me.on, B, "she stays on the step while the key is still held"); good++; } all++; } } assert.ok(good / all >= least, `${level}: ${Math.round((100 * good) / all)}%`); }
});
test("a child who presses everything never gets stuck on the stair", () => {
  for (const level of HARD) for (let seed = 1; seed <= 6; seed++) { let q = seed * 7919; const R = () => ((q = (q * 48271) % 2147483647) / 2147483647), s = new QuietStair(level, seed % (STAIRS[level].flights.length + 1)); let left = 0;
    for (let t = 0; t < 90 && s.phase !== "awake"; t += DT) { if ((left -= DT) < 0) { left = 0.2 + R() * 1.6; const a = R() * 6.28, on = R() < 0.62; s.input.x = on ? Math.sin(a) : 0; s.input.z = on ? Math.cos(a) : 0; s.input.jump = R() < 0.4; s.input.pressed = s.input.jump; if (R() < 0.15) { const n = s.nodes[(R() * s.nodes.length) | 0], [x, z] = s.spot(n); s.input.to = { x, z, y: n.y + 0.01 }; } } s.update(DT); const r = Math.hypot(s.me.x, s.me.z); assert.ok(Number.isFinite(r + s.me.y) && r < 8.5); if (s.phase === "walk" && s.me.on) assert.ok(s.me.on.kind === "floor" || s.me.on.kind === "nest" || s.me.on.turn || r > TOWER || (s.me.on.next === "top"), `inside the wall at ${r.toFixed(2)}`); }
    Object.assign(s.input, { x: 0, z: 0, jump: false, to: null }); stairUntil(s, (k) => k.phase === "awake"); assert.equal(s.phase, "awake", `${level}, child ${seed}: stopped at ${s.node.kind} ${s.node.f} ${s.node.n} ${s.phase}`); }
});

// ---- The Bridge of Thanks ----
const bridgeUntil = (b, done, most = 240, each) => { const go = makeBridgeRobot(b), said = []; for (let t = 0; t < most && !done(b); t += DT) { go(DT); each?.(b); b.update(DT); said.push(...b.events.splice(0)); } return said; }, random = (seed) => { let q = seed * 7919 + 1; return () => ((q = (q * 48271) % 2147483647) / 2147483647); };
for (const level of HARD) test(`Bridge of Thanks, ${level}: every plank grows from a thank-you, and nobody falls`, () => {
  for (const seed of [1, 2, 3, 4]) { const b = new BridgeOfThanks(level, {}, seed), said = bridgeUntil(b, (k) => k.phase === "awake"), n = (type) => said.filter((e) => e.type === type).length, planks = BRIDGES[level].planks.reduce((x, y) => x + y); assert.equal(b.phase, "awake", `stopped at ${b.last.id ?? b.last.plank}`); assert.equal(n("fall"), 0); assert.equal(n("thanks"), planks); assert.equal(n("plank"), planks); assert.equal(n("yes"), BRIDGES[level].gate.length); assert.equal(n("offer"), planks + BRIDGES[level].gate.length, "every question is asked once"); assert.equal(new Set(b.picks).size, planks, "no picture comes twice"); }
});
test("every choice is right: any of the three pictures becomes a plank", () => {
  for (const level of HARD) for (let seed = 1; seed <= 12; seed++) { const R = random(seed), b = new BridgeOfThanks(level, {}, seed); let asked = 0; bridgeUntil(b, (k) => k.phase === "awake", 240, (k) => { if (k.input.pick === undefined || !k.offer?.slot) return; asked++; assert.equal(new Set(k.offer.pics).size, 3); for (const p of k.offer.pics) assert.ok(PICTURES.includes(p) && !k.picks.includes(p) && !k.extra.includes(p)); k.input.pick = (R() * 3) | 0; const id = k.offer.pics[k.input.pick], was = k.picks.length; k.update(0); assert.equal(k.picks.length, was + 1); assert.equal(k.picks[was], id); }); assert.equal(b.phase, "awake"); assert.equal(asked, b.planks.length); }
});
test("the old gate only asks what can be found on the bridge, and a wrong guess is a thank-you too", () => {
  for (const level of HARD) for (let seed = 1; seed <= 10; seed++) { const R = random(seed), b = new BridgeOfThanks(level, {}, seed); let extra = 0; const said = bridgeUntil(b, (k) => k.phase === "awake", 400, (k) => { const o = k.offer; if (k.input.pick === undefined || !o || o.slot) return; assert.ok(k.picks.includes(o.right) && o.pics.includes(o.right)); if (o.ask === "mine") assert.equal(o.pics.filter((p) => k.picks.includes(p)).length, 1); else { assert.ok(o.pics.every((p) => k.picks.includes(p))); assert.equal(o.right, k.picks.find((p) => o.pics.includes(p))); } k.input.pick = (R() * 3) | 0; if (o.ask === "mine" && o.pics[k.input.pick] !== o.right) extra++; }); assert.equal(b.phase, "awake"); assert.equal(b.extra.length, extra, "it hangs on the gate"); assert.equal(said.filter((e) => e.type === "also").length, extra); }
});
test("nobody ever steps on a picture", () => {
  for (const L of Object.values(BRIDGES)) { const { chain, planks } = build(L); for (const p of planks) { const [x, , z] = stand(p), inner = Math.abs(x - p.x) - 0.48, walk = p.w / 2 - 0.24; assert.ok(inner - walk > 0.18, "it stands beside the plank, not on it"); for (const c of chain) if (c !== p) assert.ok(Math.abs(z - c.z) > c.d / 2 || Math.abs(x - c.x) - 0.48 > c.w / 2 - 0.24, "nor on what is next to it"); } }
});
test("the bridge is still there tomorrow", () => {
  for (const level of HARD) { const b = new BridgeOfThanks(level, {}, 5); let n = 0; bridgeUntil(b, (k) => k.phase === "awake", 240, (k) => { if (n++ % 90 || k.fly) return; const save = JSON.parse(JSON.stringify({ picks: k.picks, extra: k.extra, round: k.round, seed: k.seed, on: k.chain.indexOf(k.last) })), again = new BridgeOfThanks(level, save); assert.deepEqual(again.picks, k.picks); assert.equal(again.chain.indexOf(again.front), k.chain.indexOf(k.front)); assert.equal(again.open, k.open); assert.equal(again.last, again.chain[save.on]); again.update(DT); assert.ok(again.me.on, "she stands on something"); if (n % 3 === 1) { bridgeUntil(again, (q) => q.phase === "awake"); assert.equal(again.phase, "awake"); } }); }
});
test("a child who presses everything never gets stuck on the bridge", () => {
  for (const level of HARD) for (let seed = 1; seed <= 8; seed++) { const R = random(seed), made = PICTURES.slice(0, seed % 7), b = new BridgeOfThanks(level, { picks: made, on: seed % 3 }, seed); let left = 0;
    for (let t = 0; t < 90 && b.phase !== "awake"; t += DT) { if ((left -= DT) < 0) { left = 0.2 + R() * 1.6; const a = R() * 6.28, on = R() < 0.62; b.input.x = on ? Math.sin(a) : 0; b.input.z = on ? Math.cos(a) : 0; b.input.jump = R() < 0.4; b.input.pressed = b.input.jump; if (R() < 0.15) { const c = b.chain[(R() * b.chain.length) | 0]; b.input.to = { x: c.x + R() - 0.5, z: c.z + R() - 0.5, y: 3.01 }; } if (R() < 0.3) b.input.pick = (R() * 3) | 0; } b.update(DT); assert.ok(Number.isFinite(b.me.x + b.me.y + b.me.z) && Math.abs(b.me.x) < 13 && b.me.z < 19 && b.me.z > b.end - 11, `at ${b.me.x.toFixed(1)}, ${b.me.z.toFixed(1)}`); }
    Object.assign(b.input, { x: 0, z: 0, jump: false, to: null, pick: undefined }); bridgeUntil(b, (k) => k.phase === "awake"); assert.equal(b.phase, "awake", `${level}, child ${seed}: stopped at ${b.last.id ?? b.last.plank} ${b.phase}`); }
});
test("the planks that are apart can be jumped, also by somebody who points only roughly", () => {
  for (const [level, least] of [["medium", 0.95], ["tricky", 0.85]]) { const n = BRIDGES[level].planks.reduce((x, y) => x + y); let good = 0, all = 0; const base = new BridgeOfThanks(level, { picks: PICTURES.slice(0, n), round: 9 }); for (let i = 0; i + 1 < base.chain.length; i++) for (const off of [-0.2, 0, 0.2]) for (const hold of [0.25, 0.42, 9]) { const b = new BridgeOfThanks(level, { picks: PICTURES.slice(0, n), round: 9 }), A = b.chain[i], B = b.chain[i + 1], m = b.me, w = Math.atan2(B.x - A.x, B.z + B.d / 2 - (A.z - A.d / 2) - 1) + off; Object.assign(m, { x: A.x, z: A.z - A.d / 2 + 0.6, y: 3, on: A, vx: 0, vz: 0 }); b.last = A; b.was = null; let since = -1, end = ""; for (let t = 0; t < 5 && !end; t += DT) { if (since < 0 && m.z < A.z - A.d / 2 + 0.25) { since = t; b.input.pressed = true; } b.input.x = Math.sin(w); b.input.z = Math.cos(w); b.input.jump = since >= 0 && t - since < hold; b.update(DT); for (const e of b.events.splice(0)) if (e.type === "ground" || e.type === "fall") end = e.type === "ground" && m.on !== A ? "yes" : "no"; } all++; if (end === "yes") good++; } assert.ok(good / all >= least, `${level}: ${Math.round((100 * good) / all)}%`); }
});
test("every picture has a name and a drawing, and none of them shows what it should not", () => {
  const art = read("sky-of-noor/src/pictures.js"), review = read("sky-of-noor/REVIEW.md"); assert.equal(new Set(PICTURES).size, 28); assert.deepEqual(Object.keys(words.NAME).sort(), [...PICTURES].sort()); for (const [g, list] of Object.entries(GROUPS)) { assert.ok(words.ASK[g].endsWith("?")); assert.ok(list.length >= 3); for (const p of list) { assert.match(art, new RegExp(`\\n  ${p}: \\[`), `${p} has no drawing`); assert.ok(review.includes(words.NAME[p]), `REVIEW.md does not list: ${words.NAME[p]}`); } }
  const app = read("sky-of-noor/src/app.js"); assert.match(app, /readAloud\(t\.replace/, "the device never says Alhamdulillah by itself");
});

// ---- The Star Well ----
const wellUntil = (w, done, most = 260, each) => { const go = makeWellRobot(w), said = []; for (let t = 0; t < most && !done(w); t += DT) { go(DT); each?.(w); w.update(DT); said.push(...w.events.splice(0)); } return said; }, OWN = ["bread", "rain", "friends", "books", "cats", "moon", "trees"].filter((p) => PICTURES.includes(p));
for (const level of HARD) test(`Star Well, ${level}: from the pool to the last star, without one fall`, () => {
  for (const seed of [1, 2, 3]) { const w = new StarWell(level, { own: OWN }, seed), said = wellUntil(w, (k) => k.phase === "awake"), n = (type) => said.filter((e) => e.type === type).length, planks = w.planks.length; assert.equal(w.phase, "awake", `stopped at ${w.node.kind} ${w.node.i}`); assert.equal(n("fall"), 0); assert.equal(n("thanks"), planks); assert.equal(n("plank"), planks); assert.equal(n("ledge"), WELLS[level].plan.length); assert.ok(n("turn") >= 1); }
});
test("the well needs everything that the other places have shown", () => { for (const level of HARD) { const kinds = WELLS[level].plan.map((p) => p[0]); for (const k of ["still", "rings", "quiet", "thanks"]) assert.ok(kinds.includes(k), `${level}: ${k}`); assert.equal(kinds[0], "still"); assert.equal(kinds.includes("both"), level !== "easy"); } });
test("only still water shows the way up, and some steps end too soon", () => {
  for (const level of HARD) { const w = new StarWell(level), hidden = w.nodes.filter((n) => n.seen), there = () => hidden.filter((n) => w.solid(n)).length, ends = hidden.filter((n) => n.end); assert.equal(ends.length, { easy: 0, medium: 1, tricky: 2 }[level]); for (let t = 0; t < 8; t += DT) { w.input.x = Math.sin(t * 9); w.input.z = 0; w.update(DT); } assert.equal(there(), 0, "nothing comes while she runs"); for (const e of ends) assert.ok(!e.near.some((i) => w.nodes[i].kind === "ledge"), "they lead nowhere"); assert.ok(hidden.every((n) => n.main || n.y < w.ledges[1].y)); }
});
test("the platforms move only while she stands still, and always meet again", () => {
  for (const level of HARD) { const { rings, H } = buildWell(WELLS[level]); assert.ok(H > 9); const part = (r) => rings.filter((q) => q.part === r.part); for (const r of rings) { const next = part(r)[part(r).indexOf(r) + 1]; if (!next) continue; let met = 0; for (let n = 0; n < 24; n++) if (place(r, n) === r.hi2 && place(next, n) === next.lo2) met++; assert.ok(met >= 2, `${level}: ${r.lo2}-${r.hi2} meets ${next.lo2}-${next.hi2} ${met} times`); } for (const r of rings) assert.ok(Math.abs(r.at(r.hi2)[1] - r.at(r.lo2)[1] - LIFT * (r.hi2 - r.lo2)) < 1e-9); }
  const w = new StarWell("easy", { at: 1 }), r = w.rings[0], from = r.slot; for (let t = 0; t < 6; t += DT) { w.input.x = Math.sin(w.th) * 0.5 * Math.sin(t * 20); w.input.z = Math.cos(w.th) * 0.5 * Math.sin(t * 20); w.update(DT); } assert.equal(r.slot, from, "it waits while she walks"); w.input.x = w.input.z = 0; for (let t = 0; t < 4; t += DT) w.update(DT); assert.notEqual(r.slot, from);
});
test("nobody bumps her head: there is room above everything she stands on", () => {
  for (const level of HARD) { const { main } = buildWell(WELLS[level]), low = main.filter((n) => ["step", "plank", "ledge"].includes(n.kind)), turn = (a, b) => Math.abs(lean(a, b)); for (const n of low) for (const o of low) if (o.y > n.y + 0.9 && turn(n.a, o.a) < n.hw + o.hw) assert.ok(o.y - n.y > 1.6, `${level}: only ${(o.y - n.y).toFixed(2)} m over ${n.kind} ${n.i}`); }
});
test("her own thank-yous come along, every choice is right, and nobody steps on a picture", () => {
  for (const level of HARD) for (let seed = 1; seed <= 8; seed++) { const R = random(seed), w = new StarWell(level, { own: [...OWN, "nothing"] }, seed); assert.ok(!w.own.includes("nothing")); let asked = 0; const said = wellUntil(w, (k) => k.phase === "awake", 300, (k) => { if (k.input.pick === undefined || !k.offer) return; asked++; const left = OWN.filter((p) => !k.picks.includes(p)); if (left.length >= 3) assert.ok(k.offer.pics.every((p) => left.includes(p)), "they are from her bridge"); assert.equal(new Set(k.offer.pics).size, 3); assert.ok(k.offer.pics.every((p) => !k.picks.includes(p))); k.input.pick = (R() * 3) | 0; }); assert.equal(w.phase, "awake"); assert.ok(asked >= w.planks.length); assert.equal(said.filter((e) => e.type === "thanks").length, w.planks.length); assert.equal(new Set(w.picks).size, w.planks.length); }
  const scene = read("sky-of-noor/src/wellscene.js"); assert.match(scene, /hang\(p\)/, "the pictures hang on the wall");
});
test("the well is still the same tomorrow", () => {
  for (const level of HARD) { const w = new StarWell(level, { own: OWN }, 5); wellUntil(w, (k) => k.reached >= WELLS[level].plan.length - 1 && !k.fly); const save = JSON.parse(JSON.stringify({ at: w.reached, picks: w.picks, own: w.own, seed: w.seed })), again = new StarWell(level, save); assert.equal(again.reached, w.reached); assert.deepEqual(again.picks, w.picks); assert.equal(again.node.kind, "ledge"); assert.ok(Math.abs(again.me.y - again.ledges[again.reached].y) < 0.01); wellUntil(again, (k) => k.phase === "awake"); assert.equal(again.phase, "awake"); }
});
test("a child who presses everything never gets stuck in the well", () => {
  for (const level of HARD) for (let seed = 1; seed <= 10; seed++) { const R = random(seed), w = new StarWell(level, { at: seed % (WELLS[level].plan.length + 1), own: OWN.slice(0, seed % 7) }, seed); let left = 0;
    for (let t = 0; t < 90 && w.phase !== "awake"; t += DT) { if ((left -= DT) < 0) { left = 0.2 + R() * 1.6; const a = R() * 6.28, on = R() < 0.62; w.input.x = on ? Math.sin(a) : 0; w.input.z = on ? Math.cos(a) : 0; w.input.jump = R() < 0.4; w.input.pressed = w.input.jump; if (R() < 0.2) { const n = w.nodes[(R() * w.nodes.length) | 0], [x, z] = w.spot(n); w.input.to = { x, z, y: n.y + 0.01 }; } if (R() < 0.3) w.input.pick = (R() * 3) | 0; } w.update(DT); w.events.length = 0; const m = w.me; assert.ok(Number.isFinite(m.x + m.y + m.z) && Math.hypot(m.x, m.z) < RIM && m.y > -3 && m.y < w.H + 5, `${level}, child ${seed}: out of the well`); }
    Object.assign(w.input, { x: 0, z: 0, jump: false, to: null, pick: undefined }); wellUntil(w, (k) => k.phase === "awake"); assert.equal(w.phase, "awake", `${level}, child ${seed}: stopped at ${w.node.kind} ${w.node.i} ${w.phase}`); }
});
test("the last film comes when all five stars are awake, and only then", () => {
  const app = read("sky-of-noor/src/app.js"), film = read("sky-of-noor/src/place-well.js"); assert.match(app, /ORDER = \["lake", "rings", "stair", "bridge", "well"\], EVERY = "all-the-stars", complete = \(\) => ORDER\.every/); assert.match(app, /if \(complete\(\) && !S\.quests\.includes\(EVERY\)\) return whole\(\)/); assert.match(film, /quest: "star-well"/); assert.equal(words.WHOLE.length, 6); assert.equal(words.OPENING.well.length, 3); for (const k of ["lake", "rings", "stair", "bridge", "well"]) for (const o of [words.WAKING, words.SAY.places, words.SAY.levelText, words.SAY.done]) assert.ok(o[k], k);
  assert.doesNotMatch(JSON.stringify([words.PLACE, words.GOAL, words.HOW, words.OPENING]), /\bwish(es)?\b|\bcoins?\b/i, "it is not a wishing well"); assert.equal(UP, -1);
});

test("the site pays for exactly the quests that the game reports, and the build is in the site", () => {
  const code = ["lake", "rings", "stair", "bridge", "well"].map((k) => read(`sky-of-noor/src/place-${k}.js`).match(/quest: "([a-z-]+)"/)[1]), game = getGame("sky-of-noor"), folder = "public/games/sky-of-noor/"; assert.deepEqual(game.quests.map((q) => q.id), [...code, "all-the-stars"]); assert.ok(game.howToPlay.length >= 5);
  for (const f of ["index.html", "game.js", "style.css", "LICENSES.txt"]) assert.ok(existsSync(new URL(folder + f, root)), f); assert.match(read(folder + "index.html"), /sdk\/noor-bridge\.js/); assert.equal(read(folder + "LICENSES.txt"), read("sky-of-noor/LICENSES.txt"));
  const built = read(folder + "game.js"); for (const t of [...Object.values(words.OPENING).flat(), ...words.WHOLE, words.SAY.allText, ...Object.values(words.ASK)]) assert.ok(built.includes(t), `the build in public/games is old: run add-game.mjs again (${t})`);
  assert.match(read("src/app/about/page.tsx"), /\["sky-of-noor", "Sky of Noor"/); assert.match(read("src/app/terms/page.tsx"), /games\/sky-of-noor\/LICENSES\.txt/);
});

test("every star brings one of the Names of Allah, with care", () => {
  const places = ["lake", "rings", "stair", "bridge", "well"], src = "sky-of-noor/src/", app = read(src + "app.js"), naming = read(src + "naming.js"), css = read(src + "style.css"); assert.deepEqual(Object.keys(NAMES), places); assert.deepEqual(Object.keys(words.NAMING.lines), places); assert.equal(new Set(Object.values(NAMES).map((n) => n.id)).size, 5);
  for (const n of Object.values(NAMES)) { assert.match(n.arabic, /^\u0627\u0644[\u0621-\u064a]{3,6}$/, `${n.say}: only the letters, beginning with alif and lam`); assert.match(n.quran, /^\d{1,3}:\d{1,3}$/); assert.match(n.say, /^A[a-z]-/); assert.ok(n.mission.length > 10); }
  assert.match(read(src + "names.js"), /^\/\/ Made by make-names\.mjs/); for (const f of readdirSync(new URL(src, root))) if (f !== "names.js") assert.doesNotMatch(read(src + f), /[\u0621-\u06ff]/, `${f}: Arabic is never typed by hand`);
  assert.doesNotMatch(naming, /readAloud|whisper\(|voice\(|completeQuest|gems/, "a Name is not spoken by a computer, and it is not a prize"); assert.match(naming, /hushVoice\(\)/); assert.equal(app.match(/g\.mode === "name"\) return/g).length, 2, "nothing is written over a Name"); assert.match(app, /run\(P\.waking\(\), \(\) => \{ g\.mode = "name"/); assert.match(app, /names\.show\(id, \(\) => \{ Bridge\.completeQuest/, "the gems of the site come after the Name, never over it"); assert.match(words.NAMING.made, /^Allah made this star/); assert.match(css, /#name\.on > \*/);
  const game = getGame("sky-of-noor"); assert.ok(!game.quests.some((q) => /name/i.test(q.id))); assert.ok(existsSync(new URL("public/games/sky-of-noor/amiri-quran.woff2", root))); for (const n of Object.values(NAMES)) assert.ok(read("public/games/sky-of-noor/game.js").includes(n.arabic), n.say); assert.match(read("sky-of-noor/LICENSES.txt"), /Amiri/);
});

test("the game's words keep the house rules", () => {
  const all = JSON.stringify(words) + [words.SAY, words.GOAL].flatMap((o) => Object.values(o)).filter((f) => typeof f === "function").map((f) => f(3)).join(" ");
  assert.doesNotMatch(all, /\bages?\b|years? old|\d\+/i, "no ages"); assert.doesNotMatch(all, /jannah|seven heavens|paradise|\bheavens?\b/i, "this is an imagined sky"); assert.doesNotMatch(all, /[\u0600-\u06ff]/, "no Arabic script is typed by hand here"); assert.doesNotMatch(all, /\blose|lost the|game over|wrong/i, "nobody loses");
  const review = read("sky-of-noor/REVIEW.md"); assert.match(review, /Nobody has reviewed this game yet/); for (const t of [words.SAY.sabr, words.SAY.waited(6), ...Object.values(words.OPENING).flat(), ...Object.values(words.WAKING).flat(), ...words.WHOLE, words.SAY.remembered, words.SAY.allText, words.SAY.pattern([1, 2, 3]), words.SAY.steady, words.SAY.stops(12), words.SAY.shukr, words.HOW.alhamdulillah, words.HOW.yours, words.HOW.yours2, words.SAY.thanks("Water"), ...Object.values(words.ASK), words.NAMING.verse, words.SAY.knowFive, words.NAMING.made.replace("\n", " "), ...Object.values(words.NAMING.lines), ...Object.values(NAMES).flatMap((n) => [`${n.say}, ${n.means}`, n.mission, `Quran ${n.quran}`])]) assert.ok(review.includes(t), `REVIEW.md does not have: ${t}`);
});

test("nothing is purple, and nothing comes from another website", () => {
  const files = readdirSync(new URL("sky-of-noor/src/", root)); for (const f of files) { const code = read("sky-of-noor/src/" + f); for (const [hex] of code.matchAll(/#[0-9a-f]{6}\b/gi)) { const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)); assert.ok(Math.min(r, b) - g < 14, `${f}: ${hex} is purple`); } assert.doesNotMatch(code.replace("http://www.w3.org/2000/svg", ""), /https?:\/\/(?!localhost)/, f); assert.doesNotMatch(code, /getUserMedia|geolocation|fetch\(/, f); }
});
