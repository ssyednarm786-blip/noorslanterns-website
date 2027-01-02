// The sizes of the clear pyramid and the little stage, in millimeters. The pages to print and the picture on the screen both
// read them here, so they always fit each other.
/** A pyramid stands on its small end. Every side leans at 45 degrees, so its height is the same as how far it reaches out. */
export const PYRAMID = { top: 56, foot: 10 };
/** One clear sheet that leans at 45 degrees over a square picture. */
export const STAGE = { side: 62 };

export const run = ({ top, foot }) => (top - foot) / 2;
/** One side of the pyramid, flat on the table: how tall it is, and how long its slanted edges are. */
export const face = (p) => ({ tall: run(p) * Math.SQRT2, edge: run(p) * Math.sqrt(3) });

/** The four sides in one piece, like a fan. Returns the four faces as corners, around the point where the edges would meet. */
export function fan(p) {
  const { edge } = face(p), far = (edge * p.top) / (p.top - p.foot), near = far - edge, step = 2 * Math.asin(p.top / 2 / far);
  const at = (r, a) => [Math.sin(a) * r, -Math.cos(a) * r];
  return { far, near, step, faces: [0, 1, 2, 3].map((i) => { const a = (i - 2) * step, b = a + step; return [at(near, a), at(far, a), at(far, b), at(near, b)]; }) };
}
/** How long the leaning sheet of the little stage is. */
export const sheet = (s) => ({ wide: s.side, long: s.side * Math.SQRT2 });
