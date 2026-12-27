"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { WORDS } from "@/data/market-words";
import { shop } from "@/lib/shop-api";
import { Note } from "./ThankYou";

const SENT = "If that order is in our records, a fresh email is on its way. Please check your spam folder too.";

/** An old download link brings people here. One tap sends new links to the email that paid. */
export function LinkAsleep() {
  const [token, setToken] = useState<string | null>(null);
  const [state, setState] = useState<"start" | "going" | "sent">("start");
  const [problem, setProblem] = useState("");
  useEffect(() => { setToken(location.hash.slice(1)); }, []);
  if (token === null) return null;
  if (!token) return <Note title="This link doesn’t open anything">It may be cut off or from another order. <Link className="link" href="/shop/my-links/">Get your links again</Link></Note>;
  async function fresh() {
    setState("going"); setProblem("");
    try { await shop("resend", { token }); setState("sent"); } catch (error) { setProblem((error as Error).message); setState("start"); }
  }
  return (
    <div className="card text-center">
      <h1 className="!text-[clamp(1.9rem,4vw,2.8rem)]">Time for a fresh link</h1>
      {state === "sent" ? <p role="status" className="mt-5">{SENT}</p> : <button type="button" onClick={fresh} disabled={state === "going"} className="btn btn-green btn-big mt-6">{WORDS.expired}</button>}
      <p role="alert" className="mt-3 font-bold">{problem}</p>
      <p className="mt-3 text-soft">For your safety, new links go only to the email that paid.</p>
    </div>
  );
}

export function MyLinks() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"start" | "going" | "sent">("start");
  const [problem, setProblem] = useState("");
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setState("going"); setProblem("");
    try { await shop("resend", { email }); setState("sent"); } catch (error) { setProblem((error as Error).message); setState("start"); }
  }
  return (
    <div className="card">
      <h1 className="!text-[clamp(1.9rem,4vw,2.8rem)]">Get your links again</h1>
      {state === "sent" ? <p role="status" className="mt-4">{SENT}</p> : (
        <form onSubmit={submit} className="mt-4 max-w-[28rem]">
          <p>Type the email you paid with. We will send fresh links to your files, or the page for your session.</p>
          <label htmlFor="mine" className="mt-5 block font-bold">A grown-up&rsquo;s email</label>
          <input id="mine" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className="field mt-2" />
          <button type="submit" disabled={state === "going"} className="btn btn-green btn-big mt-4">Resend my links</button>
          <p role="alert" className="mt-3 font-bold">{problem}</p>
        </form>
      )}
    </div>
  );
}
