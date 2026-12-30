// A robot player for the rules of Mirror Lake. It taps where Noor's hint points, and waits when the water is stirred.
// Used by the tests, and in the browser with ?robot to take pictures.
export function makeRobot(lake) {
  let last = "", rest = 0;
  return function play(dt) {
    const i = lake.input; if (lake.phase === "boat") { i.to = null; const g = lake.goal(), b = lake.boat, dx = g.x - b.x, dz = g.z - b.z, d = Math.hypot(dx, dz) || 1; let x = dx / d, z = dz / d; for (const [rx, rz, r] of robot.rocks) { const ax = b.x - rx, az = b.z - rz, q = Math.hypot(ax, az); if (q < r + 2 && (ax * x + az * z) < 0) { const s = Math.sign(ax * z - az * x) || 1; x += (z * s * (r + 2 - q)) * 0.9; z += (-x * s * (r + 2 - q)) * 0.9; } } const n = Math.hypot(x, z) || 1, k = d < 4.5 ? 0.36 : 1, brake = d < 5 && b.v > lake.L.gentle * 0.9; i.x = brake ? 0 : (x / n) * k; i.z = brake ? 0 : (z / n) * k; return; }
    i.x = i.z = 0; if (lake.phase !== "walk") return; const m = lake.me; if (!m.on || i.to) return; rest -= dt; if (rest > 0) return; const g = lake.goal();
    if (g.id === "star" && Math.hypot(g.x - m.x, g.z - m.z) < 0.6) return; // sit still
    if (g.stone !== undefined && lake.still < 0.9) return; // wait for the lake
    const key = JSON.stringify([g.x, g.z]); rest = key === last ? 0.5 : 0.12; last = key; i.to = { x: g.x, z: g.z, y: g.y };
  };
}
export const robot = { rocks: [] };
/** The same for the Ring House: steers to the next ring in the sky, stands on ring stars, and walks through doors that line up. */
export function makeRingRobot(house) {
  let last = "", rest = 0;
  return function play(dt) {
    const i = house.input, g = house.goal(); i.x = i.z = 0; if (house.phase === "fly") { i.to = { x: g.x, y: g.y + 0.1 }; return; } if (house.phase !== "walk") return; const m = house.me, d = Math.hypot(g.x - m.x, g.z - m.z);
    if (g.star !== undefined && d < 0.45) { i.to = null; return; } if (house.region === 4 || i.to) return; rest -= dt; if (rest > 0 || d < 0.2) return; const key = JSON.stringify([g.x.toFixed(1), g.z.toFixed(1)]); rest = key === last ? 0.4 : 0.08; last = key; i.to = { x: g.x, z: g.z, y: g.y + 0.01, gate: g.gate };
  };
}
/** The same for the Quiet Stair: stands still until every step is there, climbs to the last one, and stands still again. */
export function makeStairRobot(stair) {
  let rest = 0;
  return function play(dt) { const i = stair.input; i.x = i.z = 0; if (stair.phase !== "walk" || !stair.me.on || i.to || !stair.ready) return; rest -= dt; if (rest > 0) return; const g = stair.goal(); if (g.wait || g.id === "nest") return; rest = 0.1; i.to = { x: g.x, y: g.y + 0.01, z: g.z, node: g.node }; };
}
/** The same for the Bridge of Thanks: chooses a picture, waits for the plank, and walks on. */
export function makeBridgeRobot(bridge) {
  let rest = 0.4;
  return function play(dt) { const i = bridge.input, m = bridge.me; i.x = i.z = 0; if (bridge.phase !== "walk" || !m.on || i.to || bridge.fly) return; const g = bridge.goal(); if (g.pic !== undefined) { if (bridge.offer.k < 1 || (rest -= dt) > 0) return; rest = 0.4; i.pick = g.pic; return; } if (Math.hypot(g.x - m.x, g.z - m.z) < 0.3) return; i.to = { x: g.x, y: g.y + 0.01, z: g.z }; };
}
/** The same for the Star Well: looks into the pool, waits for platforms and steps, and chooses thank-yous. */
export function makeWellRobot(well) {
  let rest = 0.4;
  return function play(dt) { const i = well.input, m = well.me; i.x = i.z = 0; if (well.phase !== "walk" || !m.on || i.to || well.fly) return; const g = well.goal(); if (g.pic !== undefined) { if (well.offer.k < 1 || (rest -= dt) > 0) return; rest = 0.4; i.pick = g.pic; return; } if (g.wait || g.id === "star" || !well.ready) return; i.to = { x: g.x, y: g.y + 0.01, z: g.z, node: g.node }; };
}
