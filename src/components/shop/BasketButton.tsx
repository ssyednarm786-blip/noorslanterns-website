"use client";
import Link from "next/link";
import { useBasket } from "@/lib/basket";
import { count as linesIn } from "@/lib/market";

/** The way to the basket, at the top of every Shop page. */
export default function BasketButton() {
  const count = linesIn(useBasket());
  return <Link href="/shop/basket/" className="btn btn-blue shelf-basket not-in-app members-only" aria-label={`Your basket, ${count} ${count === 1 ? "thing" : "things"}`}>Basket ({count})</Link>;
}
