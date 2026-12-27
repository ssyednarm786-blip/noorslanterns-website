"use client";
import Link from "next/link";
import { useState } from "react";
import type { Bundle, Product } from "@/data/market";
import { PLAIN, WORDS } from "@/data/market-words";
import { entry, inside, isBundle, money, product, sellable, separately } from "@/lib/market";
import { AddButton } from "./AddButton";
import { BiscuitCat } from "./Biscuit";
import { ItemCard } from "./Cards";
import { ShopFrame } from "./ShopFrame";

export function ItemPage({ id }: { id: string }) {
  const e = entry(id)!;
  return <ShopFrame>{isBundle(e) ? <BundlePage bundle={e} /> : <ProductPage item={e} />}</ShopFrame>;
}

function ProductPage({ item }: { item: Product }) {
  const pages = item.previews ?? [];
  const [big, setBig] = useState(0);
  const shown = pages[big] ?? { src: item.image, alt: item.alt };
  const soon = !sellable(item.id, [item.id]);
  return (
    <div className="grid items-start gap-x-12 gap-y-7 lg:grid-cols-2">
      <div>
        <img src={shown.src} alt={shown.alt} width={900} height={900} className="look" />
        {pages.length > 1 && <div role="group" aria-label="Preview pages" className="mt-3 flex gap-3">{pages.map((p, i) => <button key={p.src} type="button" aria-pressed={i === big} aria-label={`Preview ${i + 1}: ${p.alt}`} onClick={() => setBig(i)} className="look-small"><img src={p.src} alt="" width={200} height={200} /></button>)}</div>}
      </div>
      <div>
        <h1 className="!text-[clamp(2rem,4vw,3rem)]">{item.name}</h1>
        <p className="mt-3 text-[1.25rem] text-soft">{item.line}</p>
        <p className="mt-4 text-pretty">{item.about}</p>
        <p className="price mt-5">{money(item.price)}</p>
        <div className="mt-3 max-w-[22rem]"><AddButton id={item.id} big /></div>
        {soon && <p className="mt-3 flex items-center gap-3">{!item.gentle && <BiscuitCat className="w-20 shrink-0" />}{item.gentle ? PLAIN.soon : WORDS.soon}</p>}
        <dl className="facts">
          <div><dt>What&rsquo;s included</dt><dd>{item.includes}</dd></div>
          {item.needs && <div><dt>What you need</dt><dd><ul className="list-disc pl-5">{item.needs.map((n) => <li key={n}>{n}</li>)}</ul></dd></div>}
          {item.difficulty && <div><dt>How hard is it?</dt><dd>{PLAIN.difficulty[item.difficulty]}{!item.gentle && `: ${WORDS.difficulty[item.difficulty]}`}</dd></div>}
          {item.stall === "print" && <div><dt>Low-ink version</dt><dd>{item.gentle ? PLAIN.lowInk : WORDS.lowInk}</dd></div>}
          <div><dt>Use</dt><dd>For your family or one classroom. <Link className="link" href="/shop/license/">License</Link> and <Link className="link" href="/shop/refunds/">refunds</Link></dd></div>
        </dl>
      </div>
    </div>
  );
}

function BundlePage({ bundle }: { bundle: Bundle }) {
  const apart = separately(bundle), waiting = bundle.items.filter((i) => !sellable(i, inside(i))).length;
  return (
    <>
      <div className="grid items-start gap-x-12 gap-y-7 lg:grid-cols-2">
        <img src={bundle.image} alt={bundle.alt} width={900} height={900} className="look" />
        <div>
          <h1 className="!text-[clamp(2rem,4vw,3rem)]">{bundle.name}</h1>
          <p className="mt-3 text-[1.25rem] text-soft">{bundle.line}</p>
          <p className="price mt-5">{money(bundle.price)}</p>
          <p>Separately {money(apart)}. <strong>You save {money(apart - bundle.price)}.</strong></p>
          <div className="mt-3 max-w-[22rem]"><AddButton id={bundle.id} big /></div>
          {waiting > 0 && <p className="mt-3">{bundle.gentle ? PLAIN.soon : WORDS.soon} {waiting < bundle.items.length && `${bundle.items.length - waiting} of ${bundle.items.length} are finished.`}</p>}
          <p className="mt-5">One payment and one email, with a private link for each file and one ZIP with everything.</p>
        </div>
      </div>
      <h2 className="mt-11">What&rsquo;s inside</h2>
      <div className="goods-row mt-4">{bundle.items.map((i) => <ItemCard key={i} item={product(i)!} />)}</div>
    </>
  );
}
