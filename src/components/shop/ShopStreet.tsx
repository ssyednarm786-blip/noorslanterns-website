"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { BUNDLES, PRODUCTS, STALLS, type StallId } from "@/data/market";
import { PLAIN, WORDS } from "@/data/market-words";
import { money, product, sellable } from "@/lib/market";
import { wasDeclined } from "@/lib/shop-api";
import { GrownUpGate } from "../GrownUpGate";
import { Biscuit } from "./Biscuit";
import { BundleCard, ItemCard, shortName } from "./Cards";
import { SessionCard } from "./SessionCard";

/** The five books that stand on the ledge in books.webp, from left to right. */
const LEDGE = ["book-adam", "book-nuh", "book-hud", "book-yunus", "jannah-book"];
const from = (stall: StallId) => PRODUCTS.filter((p) => p.stall === stall);
/** Bundles of printables have a place of their own. A bundle of books or classes stands beside what is in it. */
const packs = (stall: StallId) => BUNDLES.filter((b) => product(b.items[0])!.stall === stall).map((b) => <BundleCard key={b.id} bundle={b} />);

/** The front of the Shop: a counter with Biscuit on it, then the printables, bundles, books and classes. */
export function ShopStreet() {
  const [allBooks, setAllBooks] = useState(false);
  const [left, setLeft] = useState("");
  useEffect(() => {
    if (!new URLSearchParams(location.search).has("left")) return;
    history.replaceState(null, "", location.pathname + location.hash);
    wasDeclined().then((declined) => setLeft(declined ? PLAIN.declined : "You left the payment page, so nothing was charged."));
  }, []);
  const books = from("books"), waiting = books.some((b) => b.review);

  const goods: Record<StallId, React.ReactNode> = {
    print: (
      <>
        <p>Each set prints on US Letter or A4, in color or with less ink.</p>
        <div className="goods-row">{from("print").map((p) => <ItemCard key={p.id} item={p} />)}</div>
      </>
    ),
    bundles: <div className="goods-row goods-row-wide">{packs("print")}</div>,
    books: (
      <>
        <p>One picture book for each of the 25 prophets (AS), and My Jannah Book. The prophets are never drawn, and every page shows where its words come from in the Quran or hadith.</p>
        <div className="ledge-view"><div className="ledge">
          <img src="/images/shop/books.webp" alt="Five picture books facing forward on a low wooden ledge: a green garden, an ark in the rain, tall pillars in the sand, a whale at night, and a garden with a palace." width={2736} height={836} loading="lazy" />
          <div>{LEDGE.map((id) => <Link key={id} href={`/shop/item/${id}/`}>{shortName(id)}</Link>)}</div>
        </div></div>
        <p className="ledge-note">{waiting ? <strong>Coming soon, after a scholar&rsquo;s review. </strong> : !books.every((b) => sellable(b.id, [b.id])) && <strong>Some are still being made, with care. </strong>}{money(books[0].price)} each.</p>
        <div className="goods-row goods-row-wide">{packs("books")}</div>
        <button type="button" className="btn" aria-expanded={allBooks} onClick={() => setAllBooks(!allBooks)}>{allBooks ? "Show fewer books" : "Show all 25 prophet books"}</button>
        {allBooks && <div className="goods-row goods-row-books">{books.map((p) => <ItemCard key={p.id} item={p} />)}</div>}
      </>
    ),
    classes: (
      <>
        <p>A parent buys the class and sets up any accounts.</p>
        <div className="goods-row goods-row-wide">{from("classes").map((p) => <ItemCard key={p.id} item={p} />)}{packs("classes")}</div>
      </>
    ),
    grownups: <GrownUpGate reason={WORDS.grownUp}><SessionCard /></GrownUpGate>,
  };

  return (
    <>
      {left && <p role="alert" className="practice font-bold">{left}</p>}
      <section aria-labelledby="shop-sign" className="shop-counter">
        <img src="/images/shop/counter.webp" alt="A long wooden counter in a bright room. Biscuit, an orange cat with a green bow tie, sleeps on a parcel between more parcels, a brass lantern and some books." width={2736} height={1064} fetchPriority="high" />
        <div className="shop-sign"><h1 id="shop-sign">{WORDS.sign[0]}</h1><p>{WORDS.sign[1]}</p></div>
        <Biscuit />
      </section>
      <nav aria-label="In the Shop" className="shop-nav">{STALLS.map((s) => <a key={s.id} href={`#${s.id}`}>{s.name}</a>)}</nav>
      {STALLS.map((s) => (
        <section key={s.id} id={s.id} aria-labelledby={`${s.id}-name`} className={`shelf-pad stall stall-${s.id}`}>
          <h2 id={`${s.id}-name`}>{s.name}</h2>
          <p>{s.line}</p>
          {goods[s.id]}
        </section>
      ))}
      <p className="shop-small">Downloads are for your family or one classroom. Read about <Link className="link" href="/shop/refunds/">refunds</Link>, the <Link className="link" href="/shop/license/">license</Link> and <Link className="link" href="/privacy/">privacy</Link>, or <Link className="link" href="/shop/my-links/">get your links again</Link>.</p>
    </>
  );
}
