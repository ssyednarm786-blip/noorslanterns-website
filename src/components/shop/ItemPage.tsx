"use client";
import Link from "next/link";
import { useState } from "react";
import type { Bundle, Product } from "@/data/market";
import { PLAIN, WORDS } from "@/data/market-words";
import { entry, inside, isBundle, money, picture, product, sellable, separately } from "@/lib/market";
import { AddButton } from "./AddButton";
import { ItemCard, Pack } from "./Cards";
import { Moved } from "./Envelopes";
import { PreOrder } from "./PreOrder";
import { ShopFrame } from "./ShopFrame";

export function ItemPage({ id }: { id: string }) {
  const e = entry(id)!;
  if (!isBundle(e) && e.within) return <Moved to={e.within} />;
  return <ShopFrame members>{isBundle(e) ? <BundlePage bundle={e} /> : <ProductPage item={e} />}</ShopFrame>;
}

function ProductPage({ item }: { item: Product }) {
  const pages = [picture(item), ...(item.previews ?? [])];
  const [big, setBig] = useState(0);
  const shown = pages[big];
  const soon = !sellable(item.id, [item.id]);
  const buy = soon && item.review ? <p className="soon">{PLAIN.review}</p> : <AddButton id={item.id} big />;
  return (
    <div className="shop-item">
      <div>
        <img key={shown.src} src={shown.src} alt={shown.alt} width={960} height={960} className={shown === item.photo ? "look look-photo" : "look"} />
        {pages.length > 1 && <div role="group" aria-label="Pictures" className="looks">{pages.map((p, i) => <button key={p.src} type="button" aria-pressed={i === big} aria-label={`Picture ${i + 1}: ${p.alt}`} onClick={() => setBig(i)}><img src={p.src} alt="" width={200} height={200} /></button>)}</div>}
      </div>
      <div>
        <h1>{item.name}</h1>
        <p className="shop-line">{item.line}</p>
        <p>{item.about}</p>
        {item.hardcover ? (
          <div className="formats">
            <section aria-labelledby="pdf"><h2 id="pdf">PDF file</h2><p className="price">{money(item.price)}</p><p>{PLAIN.pdf}</p>{buy}</section>
            <section aria-labelledby="hardcover"><h2 id="hardcover">Hardcover book</h2><p className="price">{money(item.hardcover)}</p><p>{PLAIN.hardcover}</p><PreOrder item={item} /></section>
          </div>
        ) : <><p className="price">{money(item.price)}</p>{buy}</>}
        {soon && !item.review && <p className="shop-soon">{!item.gentle && <img src="/images/shop/biscuit-parcel.webp" alt="" width={960} height={720} />}{item.gentle ? PLAIN.soon : WORDS.soon}</p>}
        <dl className="facts">
          {!item.hardcover && <div><dt>What&rsquo;s included</dt><dd>{item.includes}</dd></div>}
          {item.needs && <div><dt>What you need{item.hardcover && " for the PDF"}</dt><dd>{item.needs.length > 1 ? <ul>{item.needs.map((n) => <li key={n}>{n}</li>)}</ul> : item.needs[0]}</dd></div>}
          {item.difficulty && <div><dt>How hard is it?</dt><dd>{PLAIN.difficulty[item.difficulty]}{!item.gentle && `: ${WORDS.difficulty[item.difficulty]}`}</dd></div>}
          {item.stall === "print" && <div><dt>Low-ink version</dt><dd>{item.gentle ? PLAIN.lowInk : WORDS.lowInk}</dd></div>}
          <div><dt>Use</dt><dd>For your family or one classroom. <Link className="link" href="/shop/license/">License</Link> and <Link className="link" href="/shop/refunds/">refunds</Link></dd></div>
        </dl>
      </div>
    </div>
  );
}

function BundlePage({ bundle }: { bundle: Bundle }) {
  const apart = separately(bundle), review = bundle.items.some((i) => product(i)!.review), waiting = bundle.items.filter((i) => !product(i)!.ready).length;
  return (
    <>
      <div className="shop-item">
        <Pack bundle={bundle} />
        <div>
          <h1>{bundle.name}</h1>
          <p className="shop-line">{bundle.line}</p>
          <p className="price">{money(bundle.price)}</p>
          <p>Separately {money(apart)}. <strong>You save {money(apart - bundle.price)}.</strong></p>
          {review ? <p className="soon">{PLAIN.review}</p> : <AddButton id={bundle.id} big />}
          {waiting > 0 && !review && <p>{bundle.gentle ? PLAIN.soon : WORDS.soon} {waiting < bundle.items.length && `${bundle.items.length - waiting} of ${bundle.items.length} are finished.`}</p>}
          <p>One payment and one email, with a private link for each file and one ZIP with everything.</p>
        </div>
      </div>
      <h2 className="shop-inside">What&rsquo;s inside</h2>
      <div className={`goods-row ${bundle.items.length > 6 ? "goods-row-books" : bundle.items.length === 2 ? "goods-row-wide" : "goods-row-four"}`}>{bundle.items.map((i) => <ItemCard key={i} item={product(i)!} />)}</div>
    </>
  );
}
