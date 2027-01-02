import type { CSSProperties } from "react";
import { SKIN_TONES, type Slot } from "@/data/shop";
import type { Look } from "@/lib/store";

// The explorer: a wooden peg doll, made of pictures that lie on top of each other. Each picture is 990 x 1100, see-through around its one
// thing, and named after the thing's id in shop.ts. The folder "small" has the same pictures at 396 x 440.
// House rule: people never have a face.

/** The pictures, from the back to the front, each with the place it fills. Nothing is drawn for "none". */
const layers = (look: Look) => Object.entries({ mount: look.mount, body: `body-${look.outfit}`, cloak: look.cloak, skin: `skin-${Math.max(0, SKIN_TONES.indexOf(look.skin))}`, head: look.head, lantern: look.lantern, pet: look.pet }).filter(([, id]) => !id.endsWith("-none"));

/** The part of the picture that a small view shows: its middle (from the left and from the top) and its width, as parts of the picture's width. */
const VIEW: Record<Slot, [number, number, number]> = { head: [.475, .39, .34], cloak: [.475, .65, .6], lantern: [.58, .77, .26], pet: [.2, .76, .34], mount: [.62, .56, .76] };
const part = (n: number) => `${(n * 100).toFixed(1)}%`;

/** look = null is the empty table, until this browser's save is read. */
export function Doll({ look, view, small, label, className = "" }: { look: Look | null; view?: Slot; small?: boolean; label?: string; className?: string }) {
  const [x, y, w] = view ? VIEW[view] : [0, 0, 0];
  const style = view && { "--z": part(1 / w), "--l": part(-(x - w / 2) / w), "--t": part(-(y - w / 2) / w) } as CSSProperties;
  return (
    <span className={`doll ${view ? "doll-view" : ""} ${className}`} style={style} {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}>
      {/* The key is the place and not the picture. So the browser keeps the old color until the new one has loaded, and the doll never loses its head. */}
      {[["bg", "bg"], ...(look ? layers(look) : [])].map(([place, id]) => <img key={place} src={`/images/explorer/${small ? "small/" : ""}${id}.webp`} alt="" width={990} height={1100} />)}
    </span>
  );
}
