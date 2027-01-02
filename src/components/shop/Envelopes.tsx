"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ENVELOPES, PICK, type Envelope } from "@/data/envelopes";
import { setBasket, useBasket } from "@/lib/basket";
import { chosen, envelopePrice, goods, money, sellable, within } from "@/lib/market";
import { useShop } from "@/lib/shop-api";
import { ShopFrame } from "./ShopFrame";

const PARTS: { group: Envelope["group"]; name: string; line: string }[] = [
  { group: "games", name: "From the games", line: "Each one has something small to do before it opens." },
  { group: "stories", name: "Story pictures", line: "A picture from the story of each prophet (AS). The name is never on the envelope, so a child can look at the picture and tell the story." },
  { group: "first", name: "The Eidi Vault four", line: "The first ones we made. Each comes with its own receipt or thank-you card." },
];
const ALL = ENVELOPES.length, FOUR = money(PICK.first), MORE = `${PICK.more}¢`;
const HERE = "/shop/envelopes/";

/** Every Eid envelope on one page. People choose the ones they like, and the bar at the bottom adds them up. */
export function Envelopes() {
  const basket = useBasket(), status = useShop();
  // Until somebody taps something, this shows what is in the basket already.
  const [mine, setMine] = useState<string[] | null>(null);
  const inPack = ENVELOPES.filter((e) => within(e.id, basket)).map((e) => e.id); // These come with a pack in the basket, so nobody pays for them twice.
  const picks = (mine ?? chosen(basket)).filter((id) => !inPack.includes(id)), n = picks.length, most = ALL - inPack.length, left = PICK.least - n;
  const before = chosen(basket), added = n >= PICK.least && before.length === n && picks.every((id) => before.includes(id));
  const open = ENVELOPES.every((e) => sellable(e.id, status?.ready ? status.open : ENVELOPES.map((x) => x.id)));
  const toggle = (id: string) => setMine(picks.includes(id) ? picks.filter((x) => x !== id) : [...picks, id]);

  return (
    <ShopFrame back={false} members>
      <div className="picks">
        <div className="picks-top">
          <Link href="/shop/" className="btn shop-back">Back to the Shop</Link>
          <div>
            <div>
              <h1>Pick your envelopes</h1>
              <p>Every Eid envelope is here. Choose the ones you like, and pay once.</p>
              <ul>
                <li><strong>{FOUR}</strong> Any {PICK.least}</li>
                <li><strong>{MORE}</strong> Each one more</li>
                <li><strong>{money(PICK.most)}</strong> All {ALL}</li>
              </ul>
              <button type="button" className="btn" onClick={() => setMine(n === most ? [] : ENVELOPES.map((e) => e.id).filter((id) => !inPack.includes(id)))}>{n === most ? "Start again" : `Choose ${inPack.length ? `the other ${most}` : `all ${ALL}`}`}</button>
              <p className="text-soft">To print at home, on US Letter or A4, in color or with less ink. You need scissors and glue.</p>
            </div>
            <img src={PICK.photo.src} alt={PICK.photo.alt} width={1840} height={1030} fetchPriority="high" />
          </div>
        </div>
        {PARTS.map(({ group, name, line }) => (
          <section key={group} aria-labelledby={group} className={`picks-${group}`}>
            <h2 id={group}>{name}</h2>
            <p>{line}</p>
            <ul>
              {ENVELOPES.filter((e) => e.group === group).map((e) => {
                const on = picks.includes(e.id), has = inPack.includes(e.id);
                return (
                  <li key={e.id}>
                    <button type="button" aria-pressed={on || has} disabled={has} onClick={() => toggle(e.id)}>
                      <img src={`/images/shop/envelopes/${e.id.slice(9)}.webp`} alt="" width={780} height={360} loading="lazy" />
                      <strong>{e.name}</strong>
                      <span>{e.line}</span>
                      <span className="btn">{has ? "In your pack" : on ? "✓ Chosen" : "Choose"}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
        <div className="picks-bar">
          <div role="status">
            <p>{n === 0 ? "Nothing chosen yet" : n === ALL ? `All ${ALL} chosen` : `${n} chosen`}</p>
            <p>{added ? "Added to your basket." : n === 0 ? `Choose any ${PICK.least} for ${FOUR}.` : n < PICK.least ? `Choose ${left} more, and it is ${FOUR}.` : n === ALL ? "One of everything." : n === most ? `The other ${inPack.length} are in your pack.` : envelopePrice(n) === PICK.most ? `All ${most} are the same price.` : `Each one more is ${MORE}.`}</p>
          </div>
          {!open ? <p className="soon">Coming Soon</p>
            : added ? <Link href="/shop/basket/" className="btn picks-done">In your basket</Link>
              : <button type="button" className="btn btn-blue" disabled={n < PICK.least} onClick={() => setBasket([...goods(basket), ...picks])}>{n < PICK.least ? "Add to basket" : `Add to basket, ${money(envelopePrice(n))}`}</button>}
        </div>
      </div>
    </ShopFrame>
  );
}

/** The card in Print & Play */
export function EnvelopeCard() {
  return (
    <article className="goods">
      <Link href={HERE} className="goods-link">
        <img src={PICK.photo.src} alt={PICK.photo.alt} width={1840} height={1030} loading="lazy" />
        <h3>{PICK.name}</h3>
      </Link>
      <p>{PICK.line}</p>
      <p className="goods-has">{ALL} envelopes to choose from.</p>
      {PICK.ready ? <div className="goods-buy"><p className="price">{PICK.least} for {FOUR}</p><Link href={HERE} className="btn btn-blue">Choose<span className="sr-only"> your Eid envelopes</span></Link></div> : <p className="soon">Coming Soon</p>}
    </article>
  );
}

/** An old link to something that has a new page */
export function Moved({ to }: { to: string }) {
  const router = useRouter();
  useEffect(() => router.replace(to), [router, to]);
  return <ShopFrame members><Link href={to} className="link">Pick your envelopes</Link></ShopFrame>;
}
