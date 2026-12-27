"use client";
import Link from "next/link";
import type { Bundle, Product } from "@/data/market";
import { inside, money, product, sellable, separately } from "@/lib/market";
import { AddButton } from "./AddButton";

export function ItemCard({ item }: { item: Product }) {
  return (
    <article className="goods">
      <Link href={`/shop/item/${item.id}/`} className="goods-link">
        <img src={item.previews?.[0]?.src ?? item.image} alt={item.previews?.[0]?.alt ?? item.alt} width={480} height={480} loading="lazy" />
        <h3>{item.name}</h3>
      </Link>
      <p className="goods-line">{item.line}</p>
      <p className="goods-has">{item.includes}</p>
      <p className="price">{money(item.price)}</p>
      <AddButton id={item.id} />
    </article>
  );
}

export function BundleCard({ bundle }: { bundle: Bundle }) {
  const apart = separately(bundle), many = bundle.items.length > 6;
  const waiting = bundle.items.filter((i) => !sellable(i, inside(i)));
  return (
    <article className="goods goods-wide">
      <Link href={`/shop/item/${bundle.id}/`} className="goods-link">
        <img src={bundle.image} alt={bundle.alt} width={480} height={480} loading="lazy" />
        <h3>{bundle.name}</h3>
      </Link>
      <p className="goods-line">{bundle.line}</p>
      <div className="goods-has">
        <p className="font-bold">What&rsquo;s inside</p>
        {many ? <p>All {bundle.items.length} prophet picture books</p> : <ul className="list-disc pl-5">{bundle.items.map((i) => <li key={i}>{product(i)!.name.replace("(peace be upon him)", "(AS)")}</li>)}</ul>}
        {waiting.length > 0 && waiting.length < bundle.items.length && <p className="mt-1">{bundle.items.length - waiting.length} of {bundle.items.length} finished</p>}
      </div>
      <p className="price">{money(bundle.price)}</p>
      <p className="-mt-1 mb-3 text-[1rem]">Separately {money(apart)}. <strong>You save {money(apart - bundle.price)}.</strong></p>
      <AddButton id={bundle.id} />
    </article>
  );
}
