"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { PLAIN, WORDS } from "@/data/market-words";
import { basketNow, takeOut } from "@/lib/basket";
import { allGentle } from "@/lib/market";
import { shop, ShopError } from "@/lib/shop-api";

type Answer = { state: "waiting" | "refunded" | "later" | "session" | "paid"; k?: string; entries?: string[]; gentle?: boolean; email?: string; items?: { id: string; name: string; files: { name: string; url: string }[] }[]; everything?: string; until?: number };

/** Asks the server for the order until Stripe has confirmed it. Nothing opens before that. */
export function useOrder() {
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [slow, setSlow] = useState(false);
  const [problem, setProblem] = useState("");
  useEffect(() => {
    const id = new URLSearchParams(location.search).get("session_id");
    if (!id) return setProblem("This page opens after a payment. If you have paid, your files are in your email.");
    let on = true, tries = 0;
    const ask = async () => {
      try {
        const a = await shop<Answer>(`order?session_id=${encodeURIComponent(id)}`);
        if (!on) return;
        setAnswer(a);
        if (a.state !== "waiting") return;
      } catch (error) { if (on && error instanceof ShopError && error.code !== "offline") return setProblem(error.message); }
      if (++tries > 8) setSlow(true);
      if (on && tries < 120) setTimeout(ask, tries < 8 ? 1500 : 5000);
    };
    ask();
    return () => { on = false; };
  }, []);
  return { answer, slow, problem };
}

export function ThankYou() {
  const { answer, slow, problem } = useOrder();
  const [quiet, setQuiet] = useState<boolean | null>(null); // No joke while we wait for books about the prophets.
  const [word] = useState(() => WORDS.loading[Math.floor(Math.random() * WORDS.loading.length)]);
  useEffect(() => setQuiet(allGentle(basketNow())), []);
  useEffect(() => { if (answer?.state === "paid") takeOut(...answer.entries!, ...answer.items!.map((i) => i.id)); }, [answer]);

  if (problem) return <Note title="We can’t show that order">{problem} <Link className="link" href="/shop/my-links/">Get your links again</Link></Note>;
  if (!answer || answer.state === "waiting") {
    return <Note title={slow ? "Still checking your payment" : "One moment"}>{slow ? "This is taking longer than usual. You can close this page: as soon as the payment is confirmed, we will email your files." : quiet === null ? "\u00a0" : quiet ? "Getting your files ready." : word}</Note>;
  }
  if (answer.state === "refunded") return <Note title="This order was refunded">The money goes back to the card or account you paid with, so the links in this order are closed.</Note>;
  if (answer.state === "later") return <Note title="Your files are in your email">For privacy, this page shows them only on the first day. <Link className="link" href="/shop/my-links/">Get fresh links by email</Link></Note>;
  if (answer.state === "session") return <Note title="Thank you"><a className="link" href={`/shop/session/?k=${answer.k}`}>Pick a time for your session</a></Note>;
  return (
    <>
      <h1>Thank you!</h1>
      <p className="mt-4 text-[1.3rem]">{answer.gentle ? PLAIN.thanks : WORDS.thanks}</p>
      <p className="mt-3">We also sent these links to <strong className="break-all">{answer.email}</strong>.</p>
      <a href={answer.everything} className="btn btn-green btn-big mt-5">Download everything (ZIP)</a>
      <div className="card mt-6">
        {answer.items!.map((i) => (
          <section key={i.id} className="mb-6 last:mb-0">
            <h2 className="!text-[1.35rem]">{i.name}</h2>
            <ul className="mt-2 grid gap-2">{i.files.map((f) => <li key={f.url}><a className="link" href={f.url}>{f.name}</a></li>)}</ul>
          </section>
        ))}
      </div>
      <p className="mt-5">These links are private and work until {new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric" }).format(answer.until)}. After that, <Link className="link" href="/shop/my-links/">ask for fresh ones</Link> at any time. They are always free.</p>
    </>
  );
}
export const Note = ({ title, children }: { title: string; children: React.ReactNode }) => <div className="card"><h1 className="!text-[clamp(1.9rem,4vw,2.8rem)]">{title}</h1><p role="status" className="mt-4">{children}</p></div>;
