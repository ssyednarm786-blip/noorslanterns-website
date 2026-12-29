// Running, jumping, gliding and standing on things. Every place in the game uses it, and it draws nothing.
//
// Forward is toward smaller z. All sizes are in meters. What can be stood on is a list of `solids`: round ones have r, and
// boxes have w and d. top is how high they are.
const RUN = 3.4, FLY = 3.8, UP = 5.7, FALL = 14, SINK = 1.5; export const STEP = 0.32, WIDE = 0.22;
/** How far a jump goes on level ground, without and with gliding. */
export const REACH = { jump: 2.75, glide: 4.2 };
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); }, turnTo = (a, b) => { let d = (b - a) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return d; };
export { SINK, FALL, RUN, FLY };

export class Walker {
  constructor() { this.events = []; this.t = 0; this.stir = 0; this.calm = 0; this.solids = []; this.me = { x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, a: Math.PI, on: null, glide: false, air: 0 }; this.input = { x: 0, z: 0, jump: false, to: null }; }
  say(type, more = {}) { this.events.push({ type, ...more }); }
  /** What a place adds: something she lands on, and help just before it. */
  touch() {} help() {}

  // ---- The ground ----
  static in(s, x, z, pad = 0) { return s.r ? Math.hypot(x - s.x, z - s.z) <= s.r + pad : Math.abs(x - s.x) <= s.w / 2 + pad && Math.abs(z - s.z) <= s.d / 2 + pad; }
  /** The highest thing under a place, no higher than one step above y. */
  ground(x, z, y) { let best = null; for (const s of this.solids) if (s.top <= y + STEP && (!best || s.top > best.top) && Walker.in(s, x, z, s.stone !== undefined ? 0.1 : 0.04)) best = s; return best; }
  /** Things taller than one step push the player out. */
  walls(m) {
    for (const s of this.solids) {
      if (s.top <= m.y + STEP || !Walker.in(s, m.x, m.z, WIDE)) continue;
      if (s.r) { const dx = m.x - s.x, dz = m.z - s.z, d = Math.hypot(dx, dz) || 1; m.x = s.x + (dx / d) * (s.r + WIDE); m.z = s.z + (dz / d) * (s.r + WIDE); }
      else { const px = s.w / 2 + WIDE - Math.abs(m.x - s.x), pz = s.d / 2 + WIDE - Math.abs(m.z - s.z); if (px < pz) { m.x += px * (Math.sign(m.x - s.x) || 1); m.vx = 0; } else { m.z += pz * (Math.sign(m.z - s.z) || 1); m.vz = 0; } }
      m.pushed = s;
    }
  }

  /** One moment on foot, or in the air. Returns how fast she goes. */
  move(dt) {
    const m = this.me, i = this.input; let x = i.x, z = i.z, hold = i.jump, press = i.pressed, top = RUN; if (Math.hypot(x, z) > 0.12 || press) i.to = null; else x = z = 0;
    if (i.to) { const a = this.aim(m, i); x = a.x; z = a.z; hold = a.hold; press = a.press; top = a.top ?? top; }
    const l = Math.hypot(x, z); if (l > 1) { x /= l; z /= l; }
    this.early = press ? 0.13 : Math.max(0, (this.early || 0) - dt); m.air = m.on ? 0 : m.air + dt; if (m.on) this.late = 0.11; else this.late = Math.max(0, (this.late || 0) - dt);
    if (this.early > 0 && this.late > 0) { m.vy = UP; m.on = null; this.early = this.late = 0; m.hop = true; this.say("jump"); }
    m.glide = !m.on && hold && m.vy < 0.2; const fast = m.glide ? FLY : top, k = 1 - Math.exp(-dt * (m.on ? 13 : 4.5)); m.vx += (x * fast - m.vx) * k; m.vz += (z * fast - m.vz) * k; if (Math.hypot(x, z) > 0.1) m.a += turnTo(m.a, Math.atan2(x, z)) * (1 - Math.exp(-dt * 12));
    if (!m.on && m.vy < 1.5) this.help(dt);
    const was = m.y; m.x += m.vx * dt; m.z += m.vz * dt; m.pushed = null; this.walls(m);
    if (!m.on) { m.vy -= FALL * dt * (m.vy > 0 && !hold ? 1.45 : 1); if (m.glide) m.vy = Math.max(m.vy, -SINK); m.y += m.vy * dt; }
    const g = this.ground(m.x, m.z, Math.max(was, m.y) - (m.on ? 0 : STEP - 0.02));
    if (m.on) { if (g && g.top > m.y - STEP) { m.y = g.top; m.on = g; } else { m.on = null; m.vy = 0; } }
    else if (g && m.vy <= 0 && m.y <= g.top) { m.y = g.top; const hard = -m.vy; m.vy = 0; m.on = g; m.glide = false; this.touch(g, hard); }
    return Math.hypot(m.vx, m.vz);
  }
  /** Walks, jumps and glides to the place that was tapped. */
  aim(m, i) {
    const t = i.to, dx = t.x - m.x, dz = t.z - m.z, d = Math.hypot(dx, dz), ux = dx / (d || 1), uz = dz / (d || 1), top = this.ground(t.x, t.z, t.y ?? 9)?.top ?? 0; t.time = (t.time || 0) + 1 / 60;
    if (m.on) {
      if (d < 0.14 || (d < 0.5 && m.pushed) || t.time > 9) { i.to = null; return { x: 0, z: 0 }; }
      const ahead = this.ground(m.x + ux * 0.34, m.z + uz * 0.34, m.y), wall = this.solids.find((s) => s.top > m.y + STEP && Walker.in(s, m.x + ux * 0.62, m.z + uz * 0.62, 0.12)), slow = clamp(d / 0.5, 0.3, 1);
      if (wall && !Walker.in(wall, t.x, t.z, 0.2) && m.pushed) return { x: ux * 0.4 - uz * 0.8, z: uz * 0.4 + ux * 0.8 }; // around it
      if (wall && wall.top - m.y < 1.1 && Walker.in(wall, t.x, t.z, 0.2)) return { x: ux, z: uz, press: true, hold: true };
      if (!ahead || ahead.top < m.y - STEP) { const high = m.y - top, reach = REACH.glide + Math.max(0, high) * 2.5; if (d > reach + 0.5) { i.to = null; this.say("far"); return { x: 0, z: 0 }; } return { x: ux, z: uz, press: true, hold: true }; }
      return { x: ux * slow, z: uz * slow };
    }
    const h = Math.max(0, m.y - top), fall = (m.vy + Math.sqrt(Math.max(0, m.vy * m.vy + 2 * FALL * h))) / FALL, slowFall = (m.vy > 0 ? m.vy / FALL : 0) + (h + (m.vy > 0 ? (m.vy * m.vy) / (2 * FALL) : 0)) / SINK, hold = m.vy > 0 || d > RUN * fall + 0.05, time = hold && m.vy < 0.2 ? slowFall : fall, v = clamp(d / Math.max(0.12, time), 0, FLY);
    return { x: ux * (v / (hold ? FLY : RUN)), z: uz * (v / (hold ? FLY : RUN)), hold, top: RUN };
  }
  /** A small cloud brings the player back to the last safe place. */
  lift(dt) { const m = this.me, f = this.from, s = this.safe, k = smooth(0.12, 1, (this.fallT += dt / 1.7)); m.x = f.x + (s[0] - f.x) * k; m.z = f.z + (s[2] - f.z) * k; m.y = f.y + (s[1] - f.y) * k + Math.sin(k * Math.PI) * 1.3 + 0.16 * (1 - k); m.vx = m.vy = m.vz = 0; if (this.fallT >= 1) { m.y = s[1]; m.x = s[0]; m.z = s[2]; m.on = this.ground(m.x, m.z, m.y); m.air = 0; this.phase = "walk"; this.say("back"); } }
}
