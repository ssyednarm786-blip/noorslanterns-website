"use client";
import { useEffect, useRef, useState } from "react";
import type { Product } from "@/data/market";
import { PLAIN, WORDS } from "@/data/market-words";
import { money } from "@/lib/market";
import { mailLink, missing, MOST_COPIES, sendPreOrder } from "@/lib/pre-order";
import { Dialog } from "../Dialog";
import { GrownUpGate } from "../GrownUpGate";

/** The Pre-order button of a printed book. It sends a message to the owner. Nobody pays here. */
export function PreOrder({ item }: { item: Product }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className="btn btn-blue" aria-haspopup="dialog" onClick={() => setOpen(true)}>Pre-order</button>
      <Dialog open={open} onClose={() => setOpen(false)} title="Pre-order the hardcover">
        <p className="mt-3 font-bold">{item.name}, {money(item.hardcover!)} each</p>
        <p className="mt-2">{PLAIN.preOrder}</p>
        <GrownUpGate reason={WORDS.grownUp}><Form item={item} /></GrownUpGate>
      </Dialog>
    </>
  );
}

function Form({ item }: { item: Product }) {
  const [order, setOrder] = useState({ name: "", email: "", copies: 1 });
  const [wrong, setWrong] = useState<ReturnType<typeof missing>>({});
  const [trap, setTrap] = useState("");
  const [state, setState] = useState<"writing" | "sending" | "sent">("writing");
  const [problem, setProblem] = useState("");
  const thanks = useRef<HTMLDivElement>(null);
  useEffect(() => { if (state === "sent") thanks.current?.focus(); }, [state]);
  const all = { ...order, book: item.name, price: money(item.hardcover!) };
  const change = (part: Partial<typeof order>) => { setOrder((o) => ({ ...o, ...part })); setWrong({}); setProblem(""); };

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const found = missing(order);
    setWrong(found);
    const first = Object.keys(found)[0];
    if (first) return document.getElementById(`pre-${first}`)?.focus();
    setState("sending");
    try { await sendPreOrder(all, trap); setState("sent"); } catch (error) { setProblem((error as Error).message); setState("writing"); }
  }

  if (state === "sent") return (
    <div ref={thanks} tabIndex={-1} role="status" className="mt-5 outline-none">
      <p className="text-[1.25rem] font-bold">Your pre-order is saved. JazakAllah khair!</p>
      <p className="mt-2">We&rsquo;ll write to <strong className="break-all">{order.email.trim()}</strong> when the book is ready.</p>
    </div>
  );
  const box = (id: "name" | "email", label: string) => (
    <div>
      <label htmlFor={`pre-${id}`} className="font-bold">{label}</label>
      <input id={`pre-${id}`} type={id === "email" ? "email" : "text"} autoComplete={id} maxLength={200} value={order[id]} aria-invalid={!!wrong[id]} aria-describedby={wrong[id] && `pre-${id}-wrong`} onChange={(e) => change({ [id]: e.target.value })} className="field mt-1.5" />
      {wrong[id] && <p id={`pre-${id}-wrong`} className="mt-1.5 font-bold">{wrong[id]}</p>}
    </div>
  );
  return (
    <form onSubmit={submit} noValidate className="relative mt-5 grid gap-5">
      {box("name", "Your name")}
      {box("email", "Your email")}
      <div>
        <label htmlFor="pre-copies" className="font-bold">How many copies?</label>
        <select id="pre-copies" value={order.copies} onChange={(e) => change({ copies: Number(e.target.value) })} className="field mt-1.5">{Array.from({ length: MOST_COPIES }, (_, i) => <option key={i} value={i + 1}>{i + 1}</option>)}</select>
      </div>
      <input className="absolute -left-[9999px]" tabIndex={-1} autoComplete="off" aria-hidden="true" value={trap} onChange={(e) => setTrap(e.target.value)} />
      <div role="alert">{problem && <><p className="font-bold">{problem}</p><p className="mt-1">You can also <a className="link" href={mailLink(all)}>send it from your own email</a>.</p></>}</div>
      <button type="submit" className="btn btn-blue" disabled={state === "sending"}>{state === "sending" ? "Sending" : "Send my pre-order"}</button>
      <p className="text-[1rem] text-soft">We use your answers only to tell you about this book. See the <a className="link" href="/privacy/">privacy policy</a>.</p>
    </form>
  );
}
