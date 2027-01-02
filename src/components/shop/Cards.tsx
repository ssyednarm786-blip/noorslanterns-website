"use client";
import Link from "next/link";
import type { Bundle, Product } from "@/data/market";
import { PLAIN } from "@/data/market-words";
import { entry, inside, money, picture, product, sellable, separately } from "@/lib/market";
import { AddButton } from "./AddButton";

/** Lists use the short form of the prayer for peace. */
export const shortName = (id: string) => entry(id)!.name.replace("(peace be upon him)", "(AS)");
/** $10 and not $10.00, for the middle of a sentence */
export const short = (cents: number) => money(cents).replace(".00", "");

/** One thing on sale. While it is still being made, note says so in place of the price and the button. Something that comes only in a pack has neither. */
export function ItemCard({ item, note = "Coming Soon" }: { item: Product; note?: string }) {
  const { src, alt } = picture(item), done = sellable(item.id, [item.id]);
  return (
    <article className="goods">
      <Link href={item.within ?? `/shop/item/${item.id}/`} className="goods-link">
        {item.photo || item.stall === "books" ? <img src={src} alt={alt} width={960} height={item.photo ? 720 : 960} loading="lazy" /> : <span className="goods-hold">{PLAIN.soon}</span>}
        <h3>{item.name}</h3>
      </Link>
      <p>{item.line}</p>
      {item.brief && <p className="goods-has">{item.brief}</p>}
      {item.within ? null : done ? <div className="goods-buy"><p className="price">{money(item.price)}</p><AddButton id={item.id} /></div> : <p className="soon">{note}</p>}
    </article>
  );
}

/** Small pictures of what is in a bundle, side by side. */
export const Pack = ({ bundle }: { bundle: Bundle }) => (
  <div className="pack" aria-hidden="true">{bundle.items.slice(0, 4).map((i) => <img key={i} src={picture(product(i)!).src} alt="" width={480} height={480} loading="lazy" />)}</div>
);

export function BundleCard({ bundle }: { bundle: Bundle }) {
  const done = sellable(bundle.id, inside(bundle.id));
  return (
    <article className="goods goods-pack">
      <Link href={`/shop/item/${bundle.id}/`} className="goods-link"><Pack bundle={bundle} /><h3>{bundle.name}</h3></Link>
      <p>{bundle.brief ? `${bundle.line.slice(0, -1)}: ${bundle.brief}.` : bundle.line}</p>
      <div className="goods-buy"><p className="price">{money(bundle.price)}</p><p>You save {money(separately(bundle) - bundle.price)}.</p>{done ? <AddButton id={bundle.id} /> : <p className="soon">Coming Soon</p>}</div>
    </article>
  );
}
