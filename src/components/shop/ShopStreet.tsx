"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { BUNDLES, PRODUCTS, STALLS, type StallId } from "@/data/market";
import { PLAIN, WORDS } from "@/data/market-words";
import { money, product, sellable } from "@/lib/market";
import { wasDeclined } from "@/lib/shop-api";
import { GrownUpGate } from "../GrownUpGate";
import { Biscuit } from "./Biscuit";
import { BundleCard, ItemCard, short, shortName } from "./Cards";
import { SessionCard } from "./SessionCard";

const LINE = Object.fromEntries(STALLS.map((s) => [s.id, s.line])) as Record<StallId, string>;
/** The five books that stand on the ledge in books.webp, from left to right. */
const LEDGE = ["book-adam", "book-nuh", "book-hud", "book-yunus", "jannah-book"];
const from = (stall: StallId) => PRODUCTS.filter((p) => p.stall === stall);
/** Bundles of printables have a part of their own. Books and classes only name theirs, until everything in one is finished. */
const packs = (stall: StallId) => BUNDLES.filter((b) => product(b.items[0])!.stall === stall);
const cards = (stall: StallId, all = false) => packs(stall).filter((b) => all || sellable(b.id, b.items)).map((b) => <BundleCard key={b.id} bundle={b} />);

/** The front of the Shop: a counter with Biscuit on it, then the printables, bundles, books and classes. It follows the design closely, so
 *  anything more about a thing belongs on its own page. */
export function ShopStreet() {
  const [left, setLeft] = useState("");
  const [asked, setAsked] = useState(false);
  useEffect(() => {
    if (!new URLSearchParams(location.search).has("left")) return;
    history.replaceState(null, "", location.pathname + location.hash);
    wasDeclined().then((declined) => setLeft(declined ? PLAIN.declined : "You left the payment page, so nothing was charged."));
  }, []);
  const books = from("books"), classes = from("classes"), [library, four] = packs("books"), [duo] = packs("classes");
  const each = short(classes[0].price), done = (stall: StallId) => cards(stall).length > 0 && <div className="goods-row goods-row-wide">{cards(stall)}</div>;

  const goods: Record<StallId, React.ReactNode> = {
    print: (
      <>
        <p>{LINE.print} Each set is {money(from("print")[0].price)}, and prints on US Letter or A4, in color or with less ink.</p>
        <div className="goods-row">{from("print").map((p) => <ItemCard key={p.id} item={p} />)}</div>
      </>
    ),
    bundles: <><p>{LINE.bundles}</p><div className="goods-row goods-row-wide">{cards("print", true)}</div></>,
    books: (
      <>
        <p>{LINE.books}</p>
        <p className="stall-aside">One picture book for each of the 25 prophets (AS), and My Jannah Book. The prophets are never drawn, and every page shows where its words come from in the Quran or hadith.</p>
        <div className="ledge-view"><div className="ledge">
          <img src="/images/shop/books.webp" alt="Five picture books facing forward on a low wooden ledge: a green garden, an ark in the rain, tall pillars in the sand, a whale at night, and a garden with a palace." width={2736} height={836} loading="lazy" />
          <div>{LEDGE.map((id) => <Link key={id} href={`/shop/item/${id}/`}>{shortName(id)}</Link>)}</div>
        </div></div>
        <p className="ledge-note">{books.some((b) => b.review) && <strong>Coming soon, after a scholar&rsquo;s review. </strong>}{money(books[0].price)} each, the first four for {money(four.price)}, or all 25 prophets&rsquo; books for {money(library.price)}.</p>
        {done("books")}
      </>
    ),
    classes: (
      <>
        <p>{LINE.classes} {classes[0].includes}. A parent buys the class and sets up any accounts.</p>
        <div className="goods-row goods-row-two">{classes.map((p, i) => <ItemCard key={p.id} item={p} note={`${each}${i ? `, or both classes for ${short(duo.price)}` : ""}. Coming soon`} />)}</div>
        {done("classes")}
      </>
    ),
    grownups: asked ? <><p>{LINE.grownups}</p><GrownUpGate reason={WORDS.grownUp}><SessionCard /></GrownUpGate></> : (
      <>
        <p>{LINE.grownups} Please answer one quick question first.</p>
        <button type="button" className="btn btn-blue" onClick={() => setAsked(true)}>I am a grown-up</button>
      </>
    ),
  };

  return (
    <>
      {left && <p role="alert" className="practice font-bold">{left}</p>}
      <section aria-labelledby="shop-sign" className="shop-counter">
        <img src="/images/shop/counter.webp" alt="A long wooden counter in a bright room. Biscuit, an orange cat with a green bow tie, sleeps on a parcel between more parcels, a brass lantern and some books." width={2736} height={1064} fetchPriority="high" />
        <div className="shop-sign"><h1 id="shop-sign">{WORDS.sign[0]}</h1><p>{WORDS.sign[1]}</p></div>
        <Biscuit />
      </section>
      <nav aria-label="In the Shop" className="shop-nav">{STALLS.map((s) => <a key={s.id} href={`#${s.id}`}>{s.name.replace(" for teens", "")}</a>)}</nav>
      {STALLS.map((s) => (
        <section key={s.id} id={s.id} aria-labelledby={`${s.id}-name`} className={`shelf-pad stall stall-${s.id}`}>
          <h2 id={`${s.id}-name`}>{s.name}</h2>
          {goods[s.id]}
        </section>
      ))}
      <div className="shop-small">
        <p>Downloads are for your family or one classroom. If a file doesn&rsquo;t open or print, you get a full refund within 30 days.</p>
        <Link href="/shop/refunds/">Refunds</Link>
        <Link href="/shop/license/">License</Link>
        <Link href="/shop/my-links/">Get your links again</Link>
      </div>
    </>
  );
}
