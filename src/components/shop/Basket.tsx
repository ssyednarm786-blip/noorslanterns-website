"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { PLAIN, WORDS } from "@/data/market-words";
import { PICK } from "@/data/envelopes";
import { addToBasket, setBasket, takeOut, useBasket } from "@/lib/basket";
import { allGentle, also, applySwap, chosen, count, doubles, entry, envelopeLine, envelopePrice, FINISHED, goods, isBundle, money, picture, product, sellable, shared, swapFor, tooFew, total } from "@/lib/market";
import { goToPayment, useShop, wasDeclined } from "@/lib/shop-api";
import { Dialog } from "../Dialog";
import { GrownUpGate } from "../GrownUpGate";

export function Basket() {
  const basket = useBasket();
  const status = useShop();
  const [note, setNote] = useState("");
  const [left, setLeft] = useState("");
  const [paying, setPaying] = useState(false);
  const [going, setGoing] = useState(false);
  const [problem, setProblem] = useState("");
  useEffect(() => {
    if (!new URLSearchParams(location.search).has("left")) return;
    history.replaceState(null, "", location.pathname);
    wasDeclined().then((declined) => setLeft(declined ? PLAIN.declined : PLAIN.cancelled));
  }, []);
  // Coming back with the browser's Back button shows this page exactly as it was left.
  useEffect(() => { const again = (e: PageTransitionEvent) => { if (e.persisted) { setGoing(false); wasDeclined().then((declined) => setLeft(declined ? PLAIN.declined : PLAIN.cancelled)); } }; addEventListener("pageshow", again); return () => removeEventListener("pageshow", again); }, []);

  // Before the Shop opens, the page still shows how everything works. Only paying is closed.
  const open = status?.ready ? status.open : FINISHED;
  const twice = doubles(basket), both = shared(basket), swap = !twice.length ? swapFor(basket, open) : null;
  const gone = status?.ready ? basket.filter((id) => !sellable(id, open)) : [];
  const gentle = allGentle(basket), more = also(basket, open), lines = count(basket);
  const picks = chosen(basket), extra = twice.filter((d) => picks.includes(d.id)), few = tooFew(basket);

  function add(id: string) { addToBasket(id); setNote(`${entry(id)!.name}: ${(entry(id)!.gentle ? PLAIN.added : WORDS.added).toLowerCase().replace("biscuit", "Biscuit")}`); }
  function remove(id: string) { takeOut(id); setNote(entry(id)?.gentle ? PLAIN.removed : WORDS.removed); }
  async function pay() {
    setGoing(true); setProblem("");
    try { await goToPayment(basket); } catch (error) { setProblem((error as Error).message); setGoing(false); }
  }

  return (
    <>
      <h1>Your basket</h1>
      {left && <p role="alert" className="practice mt-4 font-bold">{left}</p>}
      <p role="status" className="mt-3 min-h-[1.5em]">{note}</p>
      {!basket.length ? (
        <div className="card mt-2 text-center">
          <img src="/images/shop/biscuit-basket.webp" alt="" width={960} height={720} className="basket-cat" />
          <p className="text-[1.2rem]">{WORDS.empty}</p>
          <Link href="/shop/" className="btn btn-blue mt-5">Look around the Shop</Link>
        </div>
      ) : (
        <div className="card mt-2">
          <ul>
            {goods(basket).map((id) => {
              const e = entry(id)!, double = twice.find((d) => d.id === id);
              return (
                <li key={id} className="basket-line">
                  <img src={picture(e).src} alt="" width={84} height={84} />
                  <div className="min-w-0 flex-1">
                    <p className="font-bold leading-tight"><Link href={`/shop/item/${id}/`} className="hover:underline">{e.name}</Link></p>
                    <p className="text-[1rem] text-soft">{isBundle(e) ? `Pack of ${e.items.length}` : e.stall === "classes" ? "Class" : "Download"}</p>
                    {double && <p className="mt-1 font-bold">This is already in your {entry(double.within)!.name}. Please remove it, so you don&rsquo;t pay twice.</p>}
                    {gone.includes(id) && <p className="mt-1 font-bold">This isn&rsquo;t for sale right now. Please remove it.</p>}
                  </div>
                  <div className="text-right"><p className="text-[1.2rem] font-bold tabular-nums">{money(e.price)}</p><button type="button" className="link min-h-11 px-1" onClick={() => remove(id)}>Remove<span className="sr-only"> {e.name}</span></button></div>
                </li>
              );
            })}
            {picks.length > 0 && (
              <li className="basket-line">
                <img src={PICK.photo.src} alt="" width={84} height={84} />
                <div className="min-w-0 flex-1">
                  <p className="font-bold leading-tight">{envelopeLine(picks.length)}</p>
                  <p className="text-[1rem] text-soft">Download</p>
                  <Link href="/shop/envelopes/" className="link inline-block py-2">Change<span className="sr-only"> which envelopes you chose</span></Link>
                  {extra.length > 0 && <><p className="mt-1 font-bold">{extra.length === 1 ? "One of these is" : `${extra.length} of these are`} already in your {entry(extra[0].within)!.name}. Please take {extra.length === 1 ? "it" : "them"} out, so you don&rsquo;t pay twice.</p><button type="button" className="link min-h-11" onClick={() => { takeOut(...extra.map((d) => d.id)); setNote(PLAIN.removed); }}>Take {extra.length === 1 ? "it" : "them"} out</button></>}
                  {few && !extra.length && <p className="mt-1 font-bold">Choose {PICK.least - picks.length} more, and it is {money(PICK.first)}.</p>}
                  {picks.some((id) => gone.includes(id)) && <p className="mt-1 font-bold">These aren&rsquo;t for sale right now. Please remove them.</p>}
                </div>
                <div className="text-right"><p className="text-[1.2rem] font-bold tabular-nums">{few ? "" : money(envelopePrice(picks.length))}</p><button type="button" className="link min-h-11 px-1" onClick={() => { takeOut(...picks); setNote(PLAIN.removed); }}>Remove<span className="sr-only"> the Eid envelopes</span></button></div>
              </li>
            )}
          </ul>
          {swap && (
            <section aria-label="A better price" className="swap">
              <p className="font-bold">Your {swap.replaces.length} items cost {money(total(swap.replaces))}. The {swap.bundle.name} has them all for {money(swap.bundle.price)}.</p>
              <p>You save {money(swap.saves)}{swap.extras.length > 0 && <> and also get {swap.extras.length > 3 ? `${swap.extras.length} more items` : swap.extras.map((i) => product(i)!.name).join(" and ")}</>}.</p>
              <button type="button" className="btn btn-blue mt-3" onClick={() => { setBasket(applySwap(basket, swap)); setNote(`Swapped. You now have the ${swap.bundle.name}.`); }}>Swap to the bundle</button>
            </section>
          )}
          {both.map(({ item, bundles }) => <p key={item} className="mt-4">{product(item)!.name}: this is in both {bundles.map((b) => entry(b)!.name).join(" and ")}. You only need it once, so please check that you want both packs.</p>)}
          <p className="mt-6 flex items-baseline justify-between"><span>Delivery</span><span>Free, by email</span></p>
          <p className="mt-1 flex items-baseline justify-between text-[1.5rem] font-bold"><span>Total</span><span className="tabular-nums">{money(total(basket))}</span></p>
          <button type="button" aria-haspopup="dialog" disabled={!status?.ready || twice.length > 0 || gone.length > 0 || few} onClick={() => setPaying(true)} className="btn btn-blue mt-4 w-full">Check out</button>
          {status && !status.ready && <p className="mt-3 font-bold">{PLAIN.waits}</p>}
          <p className="mt-4 text-[1rem] text-soft">You pay once, on Stripe&rsquo;s secure page. Your files arrive by email and on the next page. If a file doesn&rsquo;t open or print, you get a full refund within 30 days. See <Link className="link" href="/shop/refunds/">refunds</Link> and the <Link className="link" href="/shop/license/">license</Link>.</p>
        </div>
      )}
      {basket.length > 0 && more.length > 0 && (
        <section aria-labelledby="also" className="also">
          <h2 id="also">Also in the Shop</h2>
          <ul>
            {more.map((p) => (
              <li key={p.id}>
                <Link href={`/shop/item/${p.id}/`}><img src={picture(p).src} alt="" width={960} height={720} /><span>{p.name}</span></Link>
                <div><p className="price">{money(p.price)}</p><button type="button" className="btn" onClick={() => add(p.id)}>Add<span className="sr-only"> to basket: {p.name}</span></button></div>
              </li>
            ))}
          </ul>
          <Link href="/shop/" className="link">See everything in the Shop</Link>
        </section>
      )}
      <Dialog open={paying} onClose={() => setPaying(false)} title="For grown-ups">
        <GrownUpGate reason={gentle ? "This part is for grown-ups. Please answer first." : WORDS.grownUp}>
          <p className="mt-4">You will pay <strong>{money(total(basket))}</strong> for {lines} {lines === 1 ? "item" : "items"}, plus any sales tax. This is one payment, and nothing renews.</p>
          <p className="mt-3">We ask only for a grown-up&rsquo;s email, so we can send the files. By continuing, you agree to our <Link className="link" href="/terms/">terms</Link>.</p>
          <button type="button" className="btn btn-blue mt-5" disabled={going} onClick={pay}>{going ? "Opening the payment page" : "Continue to payment"}</button>
          <p role="alert" className="mt-3 font-bold">{problem}</p>
        </GrownUpGate>
      </Dialog>
    </>
  );
}
