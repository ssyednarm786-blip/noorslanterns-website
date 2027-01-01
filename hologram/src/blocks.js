// Wooden blocks turn the rings. Each block has its own printed marker on top, and the camera sees how the marker is turned.
// This file only does the sums. The picture from the camera is read in page memory and thrown away: nothing is kept or sent.
import { wrap } from "./puzzle.js";

/** The marker on each block, from the outer ring to the inner one. They come from the ArUco MIP 36h12 set, where every
 *  marker is so different from the others that one is almost never taken for another. */
export const DICTIONARY = "ARUCO_MIP_36h12", MARKERS = [10, 20, 30];
/** How long a hand may cover a block before the ring stops waiting for it, in seconds. */
export const PATIENCE = 1.5;

/** How a marker is turned in the picture. Two opposite edges are added, so one shaky corner matters less. */
export function angleOf(corners) {
  const [a, b, c, d] = corners, x = b.x - a.x + (c.x - d.x), y = b.y - a.y + (c.y - d.y);
  return Math.atan2(y, x);
}

/** Follows the three blocks. Feed it what the detector found, and it says how far each ring should turn. */
export class Blocks {
  constructor() { this.last = [null, null, null]; this.seen = [Infinity, Infinity, Infinity]; }
  /** markers: [{ id, corners }]. Returns a turn for each ring, in radians. A block seen for the first time turns nothing. */
  follow(markers, dt) {
    const by = [0, 0, 0];
    MARKERS.forEach((id, i) => {
      const m = markers.find((k) => k.id === id);
      if (!m) { this.seen[i] += dt; return; }
      const a = angleOf(m.corners);
      // The picture's y grows downward, and the rings are measured from above, so the sign turns around.
      if (this.last[i] !== null) by[i] = -wrap(a - this.last[i]);
      this.last[i] = a; this.seen[i] = 0;
    });
    return by;
  }
  /** Which blocks the camera can see, give or take a hand that covers one for a moment. */
  get found() { return this.seen.map((s) => s < PATIENCE); }
}
