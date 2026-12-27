"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { SESSION } from "@/data/market";
import { PLAIN } from "@/data/market-words";
import { money } from "@/lib/market";
import { goToPayment, shop, useShop } from "@/lib/shop-api";

/** The consulting session. It only ever appears after the grown-up question. */
export function SessionCard() {
  const status = useShop();
  const [next, setNext] = useState<number | null | undefined>(undefined);
  const [going, setGoing] = useState(false);
  const [problem, setProblem] = useState("");
  useEffect(() => { if (status?.session) shop<{ next: number | null }>("next").then((a) => setNext(a.next), () => setNext(undefined)); }, [status]);
  async function pay() {
    setGoing(true); setProblem("");
    try { await goToPayment([SESSION.id]); } catch (error) { setProblem((error as Error).message); setGoing(false); }
  }
  return (
    <article className="session">
      <img src={SESSION.image} alt={SESSION.alt} width={480} height={480} loading="lazy" />
      <div>
        <h3 className="!text-[1.6rem]">{SESSION.name}</h3>
        <p className="mt-1 text-soft">{SESSION.line}</p>
        <p className="mt-4">{SESSION.who}</p>
        <p className="mt-2">{SESSION.by}</p>
        <div className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2">
          <div><h4 className="font-bold">What you get</h4><ul className="mt-1 list-disc pl-5">{SESSION.gets.map((g) => <li key={g}>{g}</li>)}</ul></div>
          <div><h4 className="font-bold">What we can talk about</h4><ul className="mt-1 list-disc pl-5">{SESSION.topics.map((g) => <li key={g}>{g}</li>)}</ul></div>
        </div>
        <p className="price mt-5">{money(SESSION.price)} <span className="text-[1.1rem] font-medium">for {SESSION.minutes} minutes</span></p>
        <p className="mt-1">Monday to Friday, starting at 10:00 or 11:00 AM Central Time. {typeof next === "number" && <strong>First open time for you: {new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric", hour: "numeric", minute: "2-digit", timeZoneName: "short" }).format(next)}.</strong>} You pick your time right after you pay.</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <button type="button" className="btn btn-green btn-big" disabled={going || !status?.session || next === null} onClick={pay}>{going ? "Opening the payment page" : `Pay ${money(SESSION.price)} and pick a time`}</button>
          <Link href="/work-with-me/#ai-project" className="btn">Need it built for you?</Link>
        </div>
        {status && !status.session && <p className="mt-3 font-bold">{status.ready ? "Sessions aren’t open for booking yet." : PLAIN.closed}</p>}
        {next === null && <p className="mt-3 font-bold">Every time is taken for the next few weeks. Please check again soon.</p>}
        <p role="alert" className="mt-3 font-bold">{problem}</p>
        <p className="mt-1 text-[1rem] text-soft">For adults 18 and over. Move your session for free up to 24 hours before it starts. Full refund if no open time works for you, or if we have to cancel. We can&rsquo;t promise particular results. <Link className="link" href="/shop/refunds/">Read more about refunds</Link>.</p>
      </div>
    </article>
  );
}
