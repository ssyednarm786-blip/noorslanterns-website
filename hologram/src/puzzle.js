// The rules of the hologram: three rings with one door each. Turn them until the three doors make one path, and the star
// wakes. Nothing here draws anything. Nobody can lose, and there is no clock.
export const TAU = Math.PI * 2;
/** An angle between minus half a turn and half a turn. */
export const wrap = (a) => a - TAU * Math.round(a / TAU);

/** How close two doors must be to count as lined up, and for how long they must stay that way. */
export const CLOSE = (12 * Math.PI) / 180, HOLD = 0.7;
/** The rings never start closer together than this, so there is always something to do. */
export const APART = (55 * Math.PI) / 180;

export class Puzzle {
  constructor(rng = Math.random) { this.rng = rng; this.start(); }
  /** Every ring begins somewhere else. The outer door looks a little to the side, never away from the player. */
  start() {
    const r = this.rng, away = () => APART + r() * ((Math.PI * 2) / 3 - APART), side = r() < 0.5 ? -1 : 1;
    const outer = (r() - 0.5) * 1.2, middle = outer + side * away(), inner = outer - side * away();
    /** Where each ring should be, and where it is now: it follows softly, so a jump of a block never looks like a jump. */
    this.goal = [outer, middle, inner]; this.at = [...this.goal]; this.held = 0; this.awake = false; this.up = 0; this.spin = 0;
  }
  turn(ring, by) { if (!this.awake) this.goal[ring] += by; }
  /** How far apart the doors are: outer and middle, then middle and inner. */
  gaps() { return [Math.abs(wrap(this.at[0] - this.at[1])), Math.abs(wrap(this.at[1] - this.at[2]))]; }
  /** How brightly each ring's path shines, from 0 to 1. It grows as the door next to it comes closer. */
  light() { if (this.awake) return [1, 1, 1]; const [a, b] = this.gaps().map((g) => Math.max(0, 1 - Math.max(0, g - CLOSE) / 0.9)); return [a, Math.max(a, b), b]; }
  lined() { return this.gaps().every((g) => g < CLOSE); }
  update(dt) {
    const k = 1 - Math.exp(-9 * dt);
    for (let i = 0; i < 3; i++) this.at[i] += (this.goal[i] - this.at[i]) * k;
    if (this.awake) { this.up = Math.min(1, this.up + dt / 5.2); this.spin += dt * this.up; return; }
    this.held = this.lined() ? this.held + dt : 0;
    if (this.held >= HOLD) { // the middle ring's door is the place where all three meet
      this.awake = true; for (const i of [0, 2]) this.goal[i] = this.at[i] + wrap(this.at[1] - this.at[i]); this.goal[1] = this.at[1]; }
  }
}
