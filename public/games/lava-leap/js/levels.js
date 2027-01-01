// The 10 levels and how a course is laid out: islands with questions, and cushion runs between them.
{
const F = FIL;
// mix = what every second cushion in a run does; friend = who is waiting to be saved
F.LEVELS = {
  1: { name: 'Lantern Meadow', theme: 'meadow', mix: ['still'], friend: 'sheep' },
  2: { name: 'The Living Room', theme: 'living', mix: ['still', 'soft'], friend: 'tortoise' },
  3: { name: 'The Duck Boats', theme: 'pond', mix: ['boat'], friend: 'duck' },
  4: { name: 'The Palm Oasis', theme: 'oasis', mix: ['bounce'], friend: 'camel' },
  5: { name: 'The Bazaar', theme: 'bazaar', mix: ['carpet', 'lift'], friend: 'cat' },
  6: { name: 'The Snowy Pass', theme: 'snow', mix: ['ice'], friend: 'oryx' },
  7: { name: 'The Old Ruins', theme: 'ruins', mix: ['stone'], friend: 'tortoise' },
  8: { name: 'The Night of Lanterns', theme: 'night', mix: ['spin'], friend: 'cat' },
  9: { name: 'The Cloud Garden', theme: 'cloud', mix: ['cloud', 'lift'], friend: 'duck', grav: 0.5, gapMul: 1.55 },
  10: { name: 'The Great Lava Wave', theme: 'volcano', mix: ['stone', 'boat', 'bounce', 'spin', 'ice'], friend: 'sheep' }
};
F.COLS = ['teal', 'pink', 'blue', 'yellow', 'red'];
F.buildLevel = (n, mode) => {
  const def = F.LEVELS[n], M = F.MODES[mode], hard = mode == 13, H = 1.1;
  let seed = n * 7919 + mode * 131; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const L = { n, mode, def, M, grav: def.grav || 1, solids: [], route: [], stars: [], cps: [], islands: [], runs: [], time: 1e9 };
  const mk = (look, type, x, y, z, w, d, o = {}) => {
    const p = { look, type, x, y, z, bx: x, by: y, bz: z, w, d, r: o.round ? w / 2 : 0, yaw: 0, byaw: 0, heading: 0, h: o.thin ? 0.4 : y + 0.5, slip: o.slip || 0, bounce: !!o.bounce, thin: !!o.thin,
      idx: -1, solid: true, st: 0, o, vx: 0, vy: 0, vz: 0, dyaw: 0, fall: 0, tiltX: 0, tiltZ: 0, press: 0, gap: o.gap };
    if (type === 'move') { p.amp = (o.amp || 1.4) * M.moveSize; p.per = (o.per || 4.4) / M.moveSpeed; p.ph = rnd() * 6; }
    if (type === 'spin') p.spd = (o.spd || 0.8) * M.moveSpeed;
    L.solids.push(p); return p;
  };
  const route = p => { p.idx = L.route.length; L.route.push(p); return p; };
  let z = 0, mixI = 0;
  const run = (edge, no) => { // cushions from z = edge onwards; returns the new edge
    const count = M.runLength + (n > 4 ? 1 : 0) + (n > 8 ? 1 : 0), r = { from: L.route.length, wave: n >= M.waveFrom, z0: edge }; let y = H, x = 0, up = 0;
    for (let k = 0; k < count; k++) {
      const kind = k % 2 ? def.mix[mixI++ % def.mix.length] : 'still', c = F.COLS[(k + no * 2 + n) % 5]; let s = M.cushion, w = s, d = s, type = 'static', o = { col: c }, look = 'cushion';
      if (kind === 'soft' && hard) type = 'fall';
      if (kind === 'boat') { type = 'move'; look = 'boat'; o.thin = 1; w = s * 1.25; }
      if (kind === 'carpet') { type = 'move'; look = 'carpet'; o.thin = 1; o.amp = 1.6; }
      if (kind === 'lift') { type = 'move'; look = n === 9 ? 'cloud' : 'carpet'; o.thin = 1; o.axis = 'up'; o.amp = 0.45; }
      if (kind === 'cloud') { look = 'cloud'; o.thin = 1; if (hard) type = 'fall'; }
      if (kind === 'bounce') { o.bounce = 1; o.col = 'pink'; look = 'bouncy'; w = d = Math.max(2.1, s); }
      if (kind === 'ice') { look = 'ice'; o.slip = 2; d = s * 1.55; w = s * 1.15; }
      if (kind === 'stone') { look = 'stone'; type = 'fall'; }
      if (kind === 'spin') { look = 'beam'; type = 'spin'; w = 4; d = 1.5; }
      const g = (M.gap[0] + (0.25 + 0.5 * rnd() + n * 0.025) * (M.gap[1] - M.gap[0])) * (def.gapMul || 1), deep = kind === 'spin' ? w * 0.8 : d;
      if (up) { y = H + 1.8; up = 0; } else y = H + (type === 'static' && !o.bounce ? rnd() * 0.4 : kind === 'lift' ? 0.45 : 0);
      if (kind === 'bounce') up = 1;
      x = k ? Math.max(-1.6, Math.min(1.6, x + (rnd() - 0.5) * (hard ? 3 : 2))) : 0;
      if (type === 'move' && o.axis !== 'up') x = 0;
      const p = route(mk(look, type, x, y, edge - g - deep / 2, w, d, { ...o, gap: g })); edge -= g + deep; r.last = p;
      p.safe = type === 'static' && !o.bounce && !o.slip && (!hard || k === 0);
      if (no === 1 && k === 2) { // a friend waits to one side
        const sd = x > 0 ? -1 : 1, sg = hard ? 1.9 : 1, q = mk('cushion', 'static', x + sd * (w / 2 + sg * (def.gapMul || 1) + s / 2), H, p.z, s, s, { col: F.COLS[(k + n + 3) % 5], gap: sg }); q.friend = def.friend; q.from = p; q.sd = sd; L.friend = q;
      }
    }
    r.to = L.route.length; L.runs.push(r); return edge - (M.gap[0] + 0.3) * (def.gapMul || 1);
  };
  let runNo = 0;
  for (let q = 0; q < 5; q++) {
    const I = route(mk('island', 'static', 0, H, z, 4.4, 3.6, { gap: q ? M.gap[0] + 0.3 : 0 })); I.q = q; I.safe = true; L.islands.push(I);
    I.pads = [-1, 1].map(s => ({ s, x: s * 1.85, y: H, z: z - 3.35, w: 2.35, d: 2 }));
    let edge = z - 3.35 - 1; I.run = M.runsAfter.includes(q + 1);
    if (I.run) edge = run(edge, ++runNo); else edge -= 1.6;
    z = q < 4 ? edge - 1.8 : edge;
  }
  const E = route(mk('goal', 'static', 0, H, z - 6, 15, 12, { gap: M.gap[0] + 0.3 })); L.exit = E; L.start = L.route[0]; L.end = z - 12;
  return L;
};
}
