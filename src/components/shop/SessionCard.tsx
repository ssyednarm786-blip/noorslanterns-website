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
      <div>
        <h3>{SESSION.name}</h3>
        <p>{SESSION.line}</p>
        <p>{SESSION.who} {SESSION.by}</p>
        <p className="price">{money(SESSION.price)} <span>for {SESSION.minutes} minutes</span></p>
        <p>Monday to Friday, starting at 10:00 or 11:00 AM Central Time. {typeof next === "number" && <strong>First open time for you: {new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric", hour: "numeric", minute: "2-digit", timeZoneName: "short" }).format(next)}.</strong>} You pick your time right after you pay.</p>
        <div className="flex flex-wrap gap-3">
          <button type="button" className="btn btn-green btn-big" disabled={going || !status?.session || next === null} onClick={pay}>{going ? "Opening the payment page" : `Pay ${money(SESSION.price)} and pick a time`}</button>
          <Link href="/work-with-me/#ai-project" className="btn">Need it built for you?</Link>
        </div>
        {status && !status.session && <p className="font-bold">{status.ready ? "Sessions aren’t open for booking yet." : PLAIN.closed}</p>}
        {next === null && <p className="font-bold">Every time is taken for the next few weeks. Please check again soon.</p>}
        <p role="alert" className="font-bold empty:hidden">{problem}</p>
        <p className="text-soft">For adults 18 and over. Move your session for free up to 24 hours before it starts. Full refund if no open time works for you, or if we have to cancel. We can&rsquo;t promise particular results. <Link className="link" href="/shop/refunds/">Read more about refunds</Link>.</p>
      </div>
      <div>
        <h4>What you get</h4><ul>{SESSION.gets.map((g) => <li key={g}>{g}</li>)}</ul>
        <h4>What we can talk about</h4><ul>{SESSION.topics.map((g) => <li key={g}>{g}</li>)}</ul>
      </div>
    </article>
  );
}
