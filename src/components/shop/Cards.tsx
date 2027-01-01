"use client";
import Link from "next/link";
import type { Bundle, Product } from "@/data/market";
import { PLAIN } from "@/data/market-words";
import { entry, inside, money, picture, product, sellable, separately } from "@/lib/market";
import { AddButton } from "./AddButton";

/** Lists use the short form of the prayer for peace. */
export const shortName = (id: string) => entry(id)!.name.replace("(peace be upon him)", "(AS)");

export function ItemCard({ item }: { item: Product }) {
  const { src, alt } = picture(item);
  // The paper sizes are the same for every printable, so the page says them once.
  const has = item.stall === "print" ? item.includes.split(", US Letter")[0] : item.stall === "classes" ? item.includes : "";
  const making = item.stall === "print" && !item.ready;
  return (
    <article className="goods">
      <Link href={`/shop/item/${item.id}/`} className="goods-link">
        {making ? <span className="goods-hold">{PLAIN.soon}</span> : <img src={src} alt={alt} width={960} height={item.photo ? 720 : 960} loading="lazy" />}
        <h3>{item.name}</h3>
      </Link>
      <p>{item.line}</p>
      {has && !making && <p className="goods-has">{has}.</p>}
      <div className="goods-buy"><p className="price">{money(item.price)}</p><AddButton id={item.id} /></div>
    </article>
  );
}

/** Small pictures of what is in a bundle, side by side. */
export const Pack = ({ bundle }: { bundle: Bundle }) => (
  <div className="pack" aria-hidden="true">{bundle.items.slice(0, 4).map((i) => <img key={i} src={picture(product(i)!).src} alt="" width={480} height={480} loading="lazy" />)}</div>
);

export function BundleCard({ bundle }: { bundle: Bundle }) {
  const apart = separately(bundle), many = bundle.items.length > 6;
  const waiting = bundle.items.filter((i) => !sellable(i, inside(i)));
  return (
    <article className="goods goods-pack">
      <Link href={`/shop/item/${bundle.id}/`} className="goods-link"><Pack bundle={bundle} /><h3>{bundle.name}</h3></Link>
      <p>{bundle.line}</p>
      {many ? <p className="goods-has">All {bundle.items.length} prophet picture books.</p> : <ul className="goods-has" aria-label="What’s inside">{bundle.items.map((i) => <li key={i}>{shortName(i)}</li>)}</ul>}
      {waiting.length > 0 && waiting.length < bundle.items.length && <p>{bundle.items.length - waiting.length} of {bundle.items.length} finished</p>}
      <p>Separately {money(apart)}. <strong>You save {money(apart - bundle.price)}.</strong></p>
      <div className="goods-buy"><p className="price">{money(bundle.price)}</p><AddButton id={bundle.id} /></div>
    </article>
  );
}
