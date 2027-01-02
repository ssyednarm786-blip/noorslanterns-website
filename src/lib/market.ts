// The Shop's sums. The pages and the server both use these, so they always agree.
import { BUNDLES, PRODUCTS, type Bundle, type Product } from "../data/market.ts";

export type Entry = Product | Bundle;
export const isBundle = (e: Entry): e is Bundle => "items" in e;
const ALL = new Map<string, Entry>([...PRODUCTS, ...BUNDLES].map((e) => [e.id, e]));
export const entry = (id: string) => ALL.get(id);
export const product = (id: string) => { const e = ALL.get(id); return e && !isBundle(e) ? e : undefined; };

/** The picture to show: a photo if there is one. A bundle shows the first thing in it. */
export const picture = (e: Entry): { src: string; alt: string } => isBundle(e) ? picture(product(e.items[0])!) : e.photo ?? { src: e.image, alt: e.alt };

/** The single items inside a basket entry. */
export const inside = (id: string): string[] => { const e = ALL.get(id); return !e ? [] : isBundle(e) ? e.items : [e.id]; };
const sum = (ids: string[]) => ids.reduce((n, id) => n + (ALL.get(id)?.price ?? 0), 0);

export const money = (cents: number) => `$${(cents / 100).toFixed(2)}`;
export const total = sum;
/** What a bundle's items cost one by one. */
export const separately = (b: Bundle) => sum(b.items);

/** Can it be bought? open is the list of finished items the server says it has. */
export const sellable = (id: string, open: readonly string[]) => { const e = ALL.get(id); return !!e && inside(id).every((i) => product(i)?.ready && open.includes(i)); };

/** Everything that is finished. Before the Shop opens, this stands in for the list that the server gives. */
export const FINISHED = PRODUCTS.filter((p) => p.ready).map((p) => p.id);

/** A few more things to show beside the basket, the newest first. Never something the basket has already, alone or inside a pack. */
export function also(basket: string[], open: readonly string[], most = 3): Product[] {
  const has = new Set(basket.flatMap(inside));
  return PRODUCTS.filter((p) => !has.has(p.id) && sellable(p.id, open)).reverse().slice(0, most);
}

export type Swap = { bundle: Bundle; replaces: string[]; saves: number; extras: string[] };
/** The bundle that would save the most money, if the basket already costs more than it. */
export function swapFor(basket: string[], open: readonly string[]): Swap | null {
  let best: Swap | null = null;
  for (const bundle of BUNDLES) {
    if (basket.includes(bundle.id) || !sellable(bundle.id, open)) continue;
    const replaces = basket.filter((id) => inside(id).length && inside(id).every((i) => bundle.items.includes(i)));
    const saves = sum(replaces) - bundle.price;
    if (saves <= 0 || (best && best.saves >= saves)) continue;
    const had = replaces.flatMap(inside);
    best = { bundle, replaces, saves, extras: bundle.items.filter((i) => !had.includes(i)) };
  }
  return best;
}
export const applySwap = (basket: string[], swap: Swap) => [...basket.filter((id) => !swap.replaces.includes(id)), swap.bundle.id];

/** Entries that add nothing, because everything in them is already in another entry. These must go before checkout. */
export function doubles(basket: string[]): { id: string; within: string }[] {
  const out: { id: string; within: string }[] = [];
  const gone = new Set<string>();
  // Smallest first, so the single item is the one to remove, never the bundle around it.
  for (const id of [...basket].sort((a, b) => inside(a).length - inside(b).length)) {
    const within = basket.find((other) => other !== id && !gone.has(other) && inside(id).every((i) => inside(other).includes(i)));
    if (within) { out.push({ id, within }); gone.add(id); }
  }
  return out;
}
/** Items that two different bundles both contain. Allowed, but the basket says so before anybody pays. */
export function shared(basket: string[]): { item: string; bundles: string[] }[] {
  const bundles = basket.filter((id) => inside(id).length > 1 && !doubles(basket).some((d) => d.id === id));
  const items = [...new Set(bundles.flatMap(inside))];
  return items.map((item) => ({ item, bundles: bundles.filter((b) => inside(b).includes(item)) })).filter((x) => x.bundles.length > 1);
}

/** Only gentle things in this list? Then the pages use the warm line and no jokes. */
export const allGentle = (ids: string[]) => ids.length > 0 && ids.every((id) => ALL.get(id)?.gentle);
