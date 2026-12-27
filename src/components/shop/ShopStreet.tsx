"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { BUNDLES, PRODUCTS, STALLS, type StallId } from "@/data/market";
import { PLAIN, WORDS } from "@/data/market-words";
import { wasDeclined } from "@/lib/shop-api";
import { GrownUpGate } from "../GrownUpGate";
import { Biscuit } from "./Biscuit";
import { BundleCard, ItemCard } from "./Cards";
import { SessionCard } from "./SessionCard";

const AWNING: Record<StallId, string> = { bundles: "#c8443a", print: "#1f4fbf", books: "#1c7f70", classes: "#6b48b5", grownups: "#33475c" };
const FIRST_BOOKS = ["book-adam", "book-nuh", "book-hud", "book-yunus", "jannah-book"];

/** The market street: a counter with Biscuit on it, then five stalls. */
export function ShopStreet() {
  const [allBooks, setAllBooks] = useState(false);
  const [left, setLeft] = useState("");
  useEffect(() => {
    if (!new URLSearchParams(location.search).has("left")) return;
    history.replaceState(null, "", location.pathname + location.hash);
    wasDeclined().then((declined) => setLeft(declined ? PLAIN.declined : "You left the payment page, so nothing was charged."));
  }, []);
  const books = PRODUCTS.filter((p) => p.stall === "books");
  const goods: Record<StallId, React.ReactNode> = {
    bundles: BUNDLES.map((b) => <BundleCard key={b.id} bundle={b} />),
    print: PRODUCTS.filter((p) => p.stall === "print").map((p) => <ItemCard key={p.id} item={p} />),
    books: (allBooks ? books : FIRST_BOOKS.map((id) => books.find((b) => b.id === id)!)).map((p) => <ItemCard key={p.id} item={p} />),
    classes: PRODUCTS.filter((p) => p.stall === "classes").map((p) => <ItemCard key={p.id} item={p} />),
    grownups: null,
  };
  return (
    <>
      {left && <p role="alert" className="practice font-bold">{left}</p>}
      <section aria-labelledby="shop-sign" className="counter">
        <div className="counter-sign"><h1 id="shop-sign">{WORDS.sign[0]}</h1><p>{WORDS.sign[1]}</p></div>
        <Biscuit />
      </section>
      <nav aria-label="Stalls" className="my-7 flex flex-wrap gap-2.5">{STALLS.map((s) => <a key={s.id} href={`#${s.id}`} className="btn">{s.name}</a>)}</nav>
      {STALLS.map((s) => (
        <section key={s.id} id={s.id} aria-labelledby={`${s.id}-name`} className="stall" style={{ "--awning": AWNING[s.id] } as React.CSSProperties}>
          <div className="awning" aria-hidden="true" />
          <div className="stall-inside">
            <h2 id={`${s.id}-name`}>{s.name}</h2>
            <p className="stall-line">{s.line}</p>
            {s.id === "grownups" ? <GrownUpGate reason={WORDS.grownUp}><SessionCard /></GrownUpGate> : <div className={`goods-row ${s.id === "bundles" || s.id === "classes" ? "goods-row-wide" : ""}`}>{goods[s.id]}</div>}
            {s.id === "books" && <button type="button" className="btn mt-5" aria-expanded={allBooks} onClick={() => setAllBooks(!allBooks)}>{allBooks ? "Show fewer books" : "Show all 25 prophet books"}</button>}
          </div>
        </section>
      ))}
      <p className="mt-9 font-medium">Downloads are for your family or one classroom. Read about <Link className="link" href="/shop/refunds/">refunds</Link>, the <Link className="link" href="/shop/license/">license</Link> and <Link className="link" href="/privacy/">privacy</Link>, or <Link className="link" href="/shop/my-links/">get your links again</Link>.</p>
    </>
  );
}
