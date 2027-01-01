// Game rules and movement. No graphics here, so it can also be tested without a browser.
{
const F = FIL, DIRS = [[0, -1], [1, 0], [0, 1], [-1, 0]];
const R = 0.3, FOOT = 0.22, TALL = 1.45;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// How far a jump really carries you, edge to edge, when landing dy higher.
F.jumpReach = (M, dy, grav = 1, jumpMul = 1) => {
  const g = M.gravity * grav, v = M.jump * jumpMul, q = v * v - 2 * g * dy;
  return q < 0 ? 0 : M.speed * (v + Math.sqrt(q)) / g + FOOT * 2;
};

const smooth = v => { v = clamp(v, 0, 1); return v * v * (3 - 2 * v); };

F.World = class {
  constructor(L) {
    this.L = L; this.M = L.M; this.g = L.M.gravity * L.grav;
    this.t = 0; this.lavaOn = false; this.lavaY = -0.05; this.lavaT = 0; this.events = [];
    this.cp = L.start; this.reached = 0; this.clock = 0; this.nearCd = 0; this.escape = false;
    this.me = { x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, ground: null, face: 0, coyote: 0, buf: 0, lastG: null, air: 0, minClear: 9, climb: 0, padT: 0 };
    this.spawn(L.start);
  }
  emit(type, data) { this.events.push({ type, ...data }); }
  spawn(p) {
    const m = this.me;
    for (const q of this.L.solids) { q.st = 0; q.fall = 0; q.solid = true; q.press = 0; q.tiltX = q.tiltZ = 0; q.gone = 0; }
    this.pose(0);
    Object.assign(m, { x: p.x, y: p.y, z: p.z, vx: 0, vy: 0, vz: 0, ground: p, lastG: p, coyote: 0, buf: 0, air: 0, minClear: 9, climb: 0, padT: 0 });
    m.face = this.faceNext(p);
  }
  faceNext(p) {
    const n = this.L.route[p.idx + 1]; if (!n) return p.yaw;
    return Math.atan2(-(n.bx - p.bx), -(n.bz - p.bz));
  }
  startLava() { this.lavaOn = true; this.lavaY = 0.02; if (this.me.ground === 'floor') this.me.ground = null; }

  pose(dt) {
    const t = this.t, m = this.me, M = this.M;
    for (const p of this.L.solids) {
      if (p.type === 'static' && !p.bounce) continue;
      const ox = p.x, oy = p.y, oz = p.z, oyaw = p.yaw, on = m.ground === p;
      const [fx, fz] = DIRS[p.heading];
      if (p.bounce) p.press += ((on ? 1 : 0) - p.press) * Math.min(1, dt * 10);
      if (p.type === 'move') {
        let s = Math.sin(t / p.per * Math.PI * 2 + p.ph);
        if (p.o.hold) s = clamp(s * 1.9, -1, 1);
        s *= p.amp;
        const a = p.o.axis || 'lat';
        if (a === 'lat') { p.x = p.bx - fz * s; p.z = p.bz + fx * s; }
        if (a === 'fwd') { p.x = p.bx + fx * s; p.z = p.bz + fz * s; }
        if (a === 'up') p.y = p.by + s;
      } else if (p.type === 'swing') {
        const a = p.a = p.amp * Math.sin(t / p.per * Math.PI * 2 + p.ph);
        p.x = p.bx + fx * Math.sin(a) * p.len; p.z = p.bz + fz * Math.sin(a) * p.len;
        p.y = p.by + (1 - Math.cos(a)) * p.len;
      } else if (p.type === 'spin') {
        p.yaw = p.byaw + t * p.spd;
      } else if (p.type === 'wobble') {
        if (on) { if (!p.st) this.emit('wobble', { p }); p.st += dt; } else if (!p.gone) p.st = Math.max(0, p.st - dt * 1.5);
        const a = Math.min(1, p.st * 1.2) * (M.deskTips ? 1 : 0.6);
        p.x = p.bx - fz * Math.sin(t * 5) * 0.13 * a; p.z = p.bz + fx * Math.sin(t * 5) * 0.13 * a;
        p.tiltZ = -Math.sin(t * 5) * 0.09 * a; p.tiltX = Math.cos(t * 3.7) * 0.05 * a;
        if (M.deskTips) this.drop(p, dt, 2.3, on);
      } else if (p.type === 'fall') {
        if (on) { if (!p.st) this.emit('crumble', { p }); p.st += dt; } else if (p.st && !p.gone) p.st += dt * 0.6;
        const k = p.st / M.crumbleTime;
        p.tiltX = k ? Math.sin(t * 38) * 0.02 * Math.min(1, k * 1.5) : 0; p.tiltZ = k ? Math.cos(t * 43) * 0.02 * Math.min(1, k * 1.5) : 0;
        this.drop(p, dt, M.crumbleTime, on);
      } else if (p.type === 'sink') {
        const max = p.o.sink || 0.7;
        p.st = clamp(p.st + (on ? dt * (M.deskTips ? 0.6 : 0.3) : -dt * 0.5), 0, 1);
        p.y = p.by - p.st * max + Math.sin(t * 1.6 + p.bx) * 0.05;
      }
      if (dt > 0) { p.vx = (p.x - ox) / dt; p.vy = (p.y - oy) / dt; p.vz = (p.z - oz) / dt; p.dyaw = p.yaw - oyaw; }
      p.dx = p.x - ox; p.dy = p.y - oy; p.dz = p.z - oz; p.py = oy;
    }
  }
  drop(p, dt, delay) { // falls after a delay, comes back later
    if (p.st > delay) {
      if (!p.gone) this.emit('collapse', { p });
      p.gone = (p.gone || 0) + dt; p.solid = p.gone < 0.12;
      p.y = p.by - 9 * p.gone * p.gone;
      if (p.gone > 2.8) { p.gone = 0; p.st = 0; p.solid = true; p.y = p.by; }
    } else p.y = p.by;
  }
  local(p, x, z) {
    const dx = x - p.x, dz = z - p.z, c = Math.cos(p.yaw), s = Math.sin(p.yaw);
    return [dx * c - dz * s, dx * s + dz * c];
  }
  over(p, x, z, r) { // is a circle at x,z touching the top of p
    if (p.r) return Math.hypot(x - p.x, z - p.z) < p.r + r;
    const [lx, lz] = this.local(p, x, z);
    const ex = Math.max(0, Math.abs(lx) - p.w / 2), ez = Math.max(0, Math.abs(lz) - p.d / 2);
    return ex * ex + ez * ez < r * r;
  }
  land(p) {
    const m = this.me, v = m.vy;
    m.y = p === 'floor' ? 0 : p.y;
    if (p !== 'floor' && p.bounce && v < -7 && m.buf <= 0) {
      m.vy = 5.4; m.ground = null; m.lastG = p; m.padT = 0.45; this.emit('boing', { p, small: true }); return;
    }
    m.vy = 0; m.ground = p; m.lastG = p;
    if (m.air > 0.15) {
      this.emit('land', { v });
      if (this.lavaOn && m.minClear < 0.32 && this.nearCd <= 0) { this.nearCd = 12; this.emit('near'); }
    }
    m.air = 0; m.minClear = 9; m.padT = 0;
    if (p !== 'floor' && p.friend) this.emit('friend', { p });
    if (p !== 'floor' && p.idx >= 0) {
      if (p.idx > this.reached) { this.reached = p.idx; this.emit('progress', { i: p.idx }); }
      if (p.cp && p.idx > this.cp.idx) { this.cp = p; this.emit('checkpoint', { p }); }
    }
  }
  // inp: x,z = wished direction in the world (length up to 1), jump = pressed this step
  step(dt, inp) {
    this.t += dt; this.nearCd -= dt;
    const m = this.me, M = this.M, g = this.g;
    this.pose(dt);
    let gr = m.ground;
    if (gr && gr !== 'floor') {
      if (!gr.solid) { m.ground = null; m.coyote = M.lateJump; }
      else if (gr.type !== 'static') {
        m.x += gr.dx || 0; m.z += gr.dz || 0; m.y = gr.y;
        if (gr.dyaw) {
          const c = Math.cos(gr.dyaw), s = Math.sin(gr.dyaw), rx = m.x - gr.x, rz = m.z - gr.z;
          m.x = gr.x + rx * c + rz * s; m.z = gr.z - rx * s + rz * c; m.face += gr.dyaw;
        }
      }
    }
    // running
    const wl = Math.hypot(inp.x, inp.z), k = wl > 1 ? 1 / wl : 1, wx = inp.x * k * M.speed, wz = inp.z * k * M.speed;
    gr = m.ground;
    const slip = gr && gr !== 'floor' ? gr.slip : 0, going = wl > 0.05;
    let acc = gr ? (going ? 55 : 48) : (going ? 26 * Math.max(0.6, Math.sqrt(this.L.grav)) : 5);
    if (slip === 1) acc = going ? 17 : 6; if (slip === 2) acc = going ? 16 : 4.2;
    const ax = wx - m.vx, az = wz - m.vz, al = Math.hypot(ax, az), mv = acc * dt;
    if (al <= mv) { m.vx = wx; m.vz = wz; } else { m.vx += ax / al * mv; m.vz += az / al * mv; }
    if (going) { let d = Math.atan2(-inp.x, -inp.z) - m.face; d = Math.atan2(Math.sin(d), Math.cos(d)); m.face += d * Math.min(1, dt * 14); }
    // jumping
    m.buf -= dt; if (inp.jump) m.buf = M.earlyJump;
    if (gr) m.coyote = M.lateJump; else { m.coyote -= dt; m.air += dt; m.padT -= dt; }
    if (m.buf > 0 && (gr || m.coyote > 0 || m.padT > 0)) {
      const p = m.lastG, pad = p && p !== 'floor' && p.bounce && (gr || m.padT > 0 || m.coyote > 0);
      m.vy = M.jump * (pad ? 1.36 : 1);
      if (gr && gr !== 'floor' && gr.type !== 'static') { m.vx += gr.vx; m.vz += gr.vz; }
      m.ground = null; m.buf = 0; m.coyote = 0; m.padT = 0; m.air = 0.001; m.minClear = 9;
      this.emit(pad ? 'boing' : 'jump', { p });
    }
    // move
    const py = m.y;
    m.x += m.vx * dt; m.z += m.vz * dt;
    if (!m.ground) { m.y += m.vy * dt - 0.5 * g * dt * dt; m.vy = Math.max(-24, m.vy - g * dt); }
    // still standing?
    if (m.ground && m.ground !== 'floor' && !this.over(m.ground, m.x, m.z, FOOT)) {
      let nxt = null;
      for (const p of this.L.solids) if (p.solid && p !== m.ground && Math.abs(p.y - m.y) < 0.3 && this.over(p, m.x, m.z, FOOT)) nxt = p;
      if (nxt) { m.ground = nxt; m.lastG = nxt; m.y = nxt.y; if (nxt.idx > this.reached || nxt.cp) this.land(nxt); }
      else { m.ground = null; m.vy = 0; m.coyote = M.lateJump; }
    }
    for (const p of this.L.solids) {
      if (!p.solid) continue;
      const near = Math.hypot(p.x - m.x, p.z - m.z) < Math.hypot(p.w, p.d) / 2 + 1;
      if (!near) continue;
      const top = p.y, bot = p.y - p.h, ptop = p.type === 'static' ? top : top - (p.dy || 0);
      if (!m.ground && m.vy <= 0.01 && py >= ptop - 0.06 && m.y <= top + 0.002 && this.over(p, m.x, m.z, FOOT)) { this.land(p); continue; }
      if (m.ground === p || m.y >= top - 0.02 || m.y + TALL <= bot) continue;
      if (m.vy > 0 && py + TALL <= bot + 0.05 && this.over(p, m.x, m.z, 0.05)) { m.vy = 0; m.y = bot - TALL; continue; }
      // push out of the side
      let nx, nz, pen;
      if (p.r) {
        const dx = m.x - p.x, dz = m.z - p.z, l = Math.hypot(dx, dz) || 1e-6;
        pen = p.r + R - l; if (pen <= 0) continue; nx = dx / l; nz = dz / l;
      } else {
        const [lx, lz] = this.local(p, m.x, m.z), hx = p.w / 2, hz = p.d / 2;
        const cx = clamp(lx, -hx, hx), cz = clamp(lz, -hz, hz); let ex = lx - cx, ez = lz - cz, l = Math.hypot(ex, ez);
        if (l >= R) continue;
        if (l > 1e-6) { ex /= l; ez /= l; pen = R - l; }
        else if (hx - Math.abs(lx) < hz - Math.abs(lz)) { ex = Math.sign(lx) || 1; ez = 0; pen = hx - Math.abs(lx) + R; }
        else { ez = Math.sign(lz) || 1; ex = 0; pen = hz - Math.abs(lz) + R; }
        const c = Math.cos(p.yaw), s = Math.sin(p.yaw); nx = ex * c + ez * s; nz = -ex * s + ez * c;
      }
      const dh = top - m.y, into = -(inp.x * nx + inp.z * nz);
      if (m.ground && dh <= 0.32 && into > 0) { m.y = top; m.ground = null; m.vy = 0; this.land(p); continue; }
      m.x += nx * pen; m.z += nz * pen;
      const vn = m.vx * nx + m.vz * nz; if (vn < 0) { m.vx -= vn * nx; m.vz -= vn * nz; }
      const need = Math.sqrt(2 * g * (dh + 0.18));
      if (!m.ground && into > 0.25 && dh <= M.climb && m.vy < need * 0.6) { m.vy = need; m.climb = 0.3; this.emit('climb'); }
    }
    m.climb -= dt;
    if (!this.lavaOn) {
      if (m.y <= 0 && m.ground !== 'floor') this.land('floor');
      const s = this.L.start, dx = m.x - s.bx, dz = m.z - s.bz, d = Math.hypot(dx, dz); // safety tape
      if (d > F.TAPE) { m.x = s.bx + dx / d * F.TAPE; m.z = s.bz + dz / d * F.TAPE; }
    } else {
      this.clock += dt; this.lavaT += dt;
      if (this.wave != null) this.wave -= this.M.waveSpeed * dt;
      if (!m.ground) m.minClear = Math.min(m.minClear, m.y - this.lavaY);
      if (m.y <= this.lavaY + 0.03 || (this.wave != null && m.z > this.wave - 0.4)) { this.emit('burn'); return; }
    }
    for (const s of this.L.stars) if (!s.got && Math.hypot(s.x - m.x, s.y - m.y - 0.7, s.z - m.z) < 1) { s.got = true; this.emit('star', { s }); }
    const e = this.L.exit;
    if (this.lavaOn && m.ground === e) this.emit('win');
  }
  danger() { // 0..1, used for music speed
    return this.wave == null ? 0 : clamp(1 - (this.wave - this.me.z) / 16, 0.3, 1);
  }
  predict() { // where the current jump will land
    const m = this.me; if (m.ground) return null;
    let x = m.x, y = m.y, z = m.z, vy = m.vy; const h = 1 / 40;
    for (let i = 0; i < 140; i++) {
      const py = y; x += m.vx * h; z += m.vz * h; y += vy * h - 0.5 * this.g * h * h; vy -= this.g * h;
      if (vy < 0) for (const p of this.L.solids) if (p.solid && py >= p.y - 0.01 && y <= p.y && this.over(p, x, z, FOOT)) return { x, y: p.y, z, ok: true };
      const f = this.lavaOn ? this.lavaY : 0; if (y <= f) return { x, y: f, z, ok: !this.lavaOn };
    }
    return null;
  }
  under(x, y, z) { // height of whatever is below
    let b = this.lavaOn ? this.lavaY : 0;
    for (const p of this.L.solids) if (p.solid && p.y <= y + 0.05 && p.y > b && this.over(p, x, z, 0.1)) b = p.y;
    return b;
  }
};
F.TAPE = 7; F.DIRS = DIRS;
}
