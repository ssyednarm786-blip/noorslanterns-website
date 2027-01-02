"use client";
import Link from "next/link";
import { useState } from "react";
import { PLAIN, WORDS } from "@/data/market-words";
import { addToBasket, useBasket } from "@/lib/basket";
import { entry, inside, isBundle, sellable } from "@/lib/market";
import { useShop } from "@/lib/shop-api";

/** "Add to basket", or the reason why not. It works before the Shop opens too: the basket waits, and only paying is closed.
 *   What it says back is real text, so screen readers hear it too. */
export function AddButton({ id, big }: { id: string; big?: boolean }) {
  const basket = useBasket();
  const status = useShop();
  const [added, setAdded] = useState(false);
  const e = entry(id)!, name = e.name;
  const finished = sellable(id, inside(id)); // Finished as far as this page knows. The server has the last word.
  const within = basket.find((other) => other !== id && inside(id).every((i) => inside(other).includes(i)));

  if (!finished || (status?.ready && !sellable(id, status.open))) return <p className="soon">Coming Soon</p>;
  if (basket.includes(id)) {
    return (
      <div className="add">
        <Link href="/shop/basket/" className={`btn ${big ? "btn-big" : ""}`}>In your basket<span className="sr-only">: {name}</span></Link>
        <p role="status">{added && (e.gentle ? PLAIN.added : WORDS.added)}</p>
      </div>
    );
  }
  if (within) return <p className="soon">Already in your {entry(within)!.name}</p>;
  return (
    <div className="add">
      <button type="button" onClick={() => { addToBasket(id); setAdded(true); }} className={`btn btn-blue ${big ? "btn-big" : ""}`}>Add to basket<span className="sr-only">: {name}{isBundle(e) ? ", bundle" : ""}</span></button>
      <p role="status" />
    </div>
  );
}
