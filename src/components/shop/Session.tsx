"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import { SESSION } from "@/data/market";
import { WORDS } from "@/data/market-words";
import { CONTACT_EMAIL } from "@/data/plans";
import { money } from "@/lib/market";
import { shop, ShopError } from "@/lib/shop-api";
import { Note, useOrder } from "./ThankYou";

type Page = { state: "refunded" } | { state: "booked"; start: number; zone: string; name: string; link: string | null; canChange: boolean; past: boolean; times: number[] } | { state: "choose"; email: string; times: number[] };
const HERE = () => Intl.DateTimeFormat().resolvedOptions().timeZone || "America/Chicago";
const say = (at: number, zone: string, how: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-US", { timeZone: zone, ...how }).format(at);
const FULL: Intl.DateTimeFormatOptions = { weekday: "long", month: "long", day: "numeric", hour: "numeric", minute: "2-digit", timeZoneName: "short" };
const OWNER = "America/Chicago";
const FIELDS = [["name", "Your name", "name"], ["email", "Your email", "email"], ["business", "What does your business do?", "off"], ["task", "Which task eats the most time?", "off"]] as const;

/** After payment: pick a time. Later, from the email: move it, cancel it or join the call. */
export function Session() {
  const [k, setK] = useState<string | null>(null);
  useEffect(() => { setK(new URLSearchParams(location.search).get("k") ?? ""); }, []);
  if (k === null) return null;
  return k ? <SessionPage k={k} /> : <AfterPaying onReady={setK} />;
}
function AfterPaying({ onReady }: { onReady: (k: string) => void }) {
  const { answer, slow, problem } = useOrder();
  useEffect(() => { if (answer?.state === "session") { history.replaceState(null, "", `?k=${answer.k}`); onReady(answer.k!); } }, [answer, onReady]);
  if (problem) return <Note title="We can’t show that booking">{problem}</Note>;
  if (answer?.state === "refunded") return <Refunded />;
  return <Note title={slow ? "Still checking your payment" : "One moment"}>{slow ? "This is taking longer than usual. You can close this page: as soon as the payment is confirmed, we will email you a link to pick your time." : "Checking your payment. Your open times come next."}</Note>;
}
const Refunded = () => <Note title="This session was refunded">The full amount goes back to the card or account you paid with. Banks usually take 5 to 10 days to show it.</Note>;

function SessionPage({ k }: { k: string }) {
  const [page, setPage] = useState<Page | null>(null);
  const [zone, setZone] = useState("America/Chicago");
  const [picked, setPicked] = useState<number | null>(null);
  const [moving, setMoving] = useState(false);
  const [asking, setAsking] = useState<"cancel" | "refund" | null>(null);
  const [going, setGoing] = useState(false);
  const [problem, setProblem] = useState("");
  const [done, setDone] = useState("");
  const [form, setForm] = useState<Record<string, string>>({ name: "", email: "", business: "", task: "" });

  const load = useCallback(async () => {
    try { const p = await shop<Page>("session", { k }); setPage(p); if (p.state === "choose") setForm((f) => ({ ...f, email: f.email || p.email })); }
    catch (error) { setProblem((error as Error).message); }
  }, [k]);
  useEffect(() => { setZone(HERE()); load(); }, [load]);

  async function act(what: string, body: object, said: string) {
    setGoing(true); setProblem("");
    try {
      const a = await shop<{ mailed?: boolean }>(what, { k, ...body });
      setDone(said + (a.mailed === false ? " We couldn’t send the email just now, so please keep this page." : ""));
      setMoving(false); setAsking(null); setPicked(null);
      await load();
      scrollTo({ top: 0 });
    } catch (error) {
      setProblem((error as Error).message);
      if (error instanceof ShopError && error.code === "taken") { setPicked(null); await load(); }
    }
    setGoing(false);
  }

  if (!page) return problem ? <Note title="We can’t show that booking">{problem}</Note> : <Note title="One moment">Looking up your session.</Note>;
  if (page.state === "refunded") return <Refunded />;
  const choosing = page.state === "choose" || moving;

  return (
    <>
      <h1 className="!text-[clamp(2rem,4.5vw,3.2rem)]">{page.state === "choose" ? "Pick a time for your session" : moving ? "Pick a new time" : page.past ? "Your session" : "Your session is booked"}</h1>
      <p role="status" className="mt-3 text-[1.15rem]">{done}</p>
      {page.state === "booked" && !moving && (
        <div className="card mt-3">
          <p className="text-[1.4rem] font-bold leading-snug">{say(page.start, zone, FULL)}</p>
          {zone !== OWNER && <p className="mt-1 text-soft">That is {say(page.start, OWNER, { weekday: "long", hour: "numeric", minute: "2-digit" })} Central Time.</p>}
          <p className="mt-4">{page.link ? <a href={page.link} className="btn btn-blue">Join the video call</a> : "Practice booking: the private video link appears here once a calendar is connected."}</p>
          {!page.past && (page.canChange ? (
            <div className="mt-5 flex flex-wrap gap-3 border-t-2 border-tint pt-5"><button type="button" className="btn" onClick={() => { setMoving(true); setDone(""); }}>Move my session</button><button type="button" className="btn" onClick={() => setAsking("cancel")}>Cancel my session</button></div>
          ) : <p className="mt-5 border-t-2 border-tint pt-5">Your session starts in less than 24 hours, so it can&rsquo;t be changed here. If something came up, <a className="link" href={`mailto:${CONTACT_EMAIL}`}>email us</a>.</p>)}
          {asking === "cancel" && <div className="swap"><p className="font-bold">Cancel this session?</p><p>Your payment stays good for one session, and you can pick another time. If no open time works for you, you can ask for a full refund.</p><div className="mt-3 flex flex-wrap gap-3"><button type="button" className="btn btn-blue" disabled={going} onClick={() => act("cancel", {}, "Your session is cancelled. You can pick another time here.")}>Yes, cancel it</button><button type="button" className="btn" onClick={() => setAsking(null)}>Keep it</button></div></div>}
        </div>
      )}
      {choosing && (
        <div className="card mt-3">
          <Times times={page.times} zone={zone} setZone={setZone} picked={picked} pick={(t) => { setPicked(t); setProblem(""); }} />
          {moving && page.state === "booked" && <div className="mt-6 flex flex-wrap gap-3"><button type="button" className="btn btn-green btn-big" disabled={going || !picked} onClick={() => act("move", { start: picked }, "Your session has moved. A new calendar invite is on its way.")}>{picked ? `Move to ${say(picked, zone, { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}` : "Pick a new time first"}</button><button type="button" className="btn" onClick={() => { setMoving(false); setPicked(null); setProblem(""); }}>Keep my old time</button></div>}
          {page.state === "choose" && page.times.length > 0 && (
            <form className="mt-8 border-t-2 border-tint pt-6" onSubmit={(e) => { e.preventDefault(); if (!picked) return setProblem("Please pick a time first."); act("book", { ...form, start: picked, zone }, WORDS.booked); }}>
              <h2 className="!text-[1.5rem]">Tell me a little about the work</h2>
              <p className="mt-2 font-medium">Please don&rsquo;t send passwords or your customers&rsquo; private information.</p>
              {FIELDS.map(([id, label, auto]) => (
                <div key={id} className="mt-5">
                  <label htmlFor={`s-${id}`} className="block font-bold">{label}</label>
                  {id === "task" ? <textarea id={`s-${id}`} required rows={3} maxLength={600} className="field mt-2" value={form[id]} onChange={(e) => setForm({ ...form, [id]: e.target.value })} />
                    : <input id={`s-${id}`} required type={id === "email" ? "email" : "text"} maxLength={id === "business" ? 300 : 120} autoComplete={auto} className="field mt-2" value={form[id]} onChange={(e) => setForm({ ...form, [id]: e.target.value })} />}
                </div>
              ))}
              <button type="submit" disabled={going} className="btn btn-green btn-big mt-6 max-sm:w-full">{picked ? `Book ${say(picked, zone, { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}` : "Book my session"}</button>
            </form>
          )}
        </div>
      )}
      <p role="alert" className="mt-4 font-bold">{problem}</p>
      {page.state === "choose" && (
        <div className="mt-6">
          <p>None of these times work for you? You can have a full refund instead.</p>
          {asking !== "refund" ? <button type="button" className="btn mt-3" onClick={() => setAsking("refund")}>No time works for me</button>
            : <div className="card mt-3"><p className="font-bold">Refund the full {money(SESSION.price)}?</p><p className="mt-1">This ends the booking and sends the money back to the card or account you paid with.</p><div className="mt-4 flex flex-wrap gap-3"><button type="button" className="btn btn-blue" disabled={going} onClick={() => act("refund", {}, "")}>Yes, refund me</button><button type="button" className="btn" onClick={() => setAsking(null)}>No, go back to the times</button></div></div>}
        </div>
      )}
    </>
  );
}

function Times({ times, zone, setZone, picked, pick }: { times: number[]; zone: string; setZone: (z: string) => void; picked: number | null; pick: (t: number) => void }) {
  const zones = useMemo(() => { const all: string[] = Intl.supportedValuesOf?.("timeZone") ?? []; return all.includes(zone) ? all : [zone, ...all]; }, [zone]);
  const days = useMemo(() => { const m = new Map<string, number[]>(); for (const t of times) { const d = say(t, zone, { weekday: "long", month: "long", day: "numeric" }); m.set(d, [...(m.get(d) ?? []), t]); } return [...m]; }, [times, zone]);
  const [more, setMore] = useState(false);
  return (
    <>
      <label htmlFor="zone" className="block font-bold">Times are shown in your time zone</label>
      <select id="zone" value={zone} onChange={(e) => setZone(e.target.value)} className="field mt-2 max-w-[24rem]">{zones.map((z) => <option key={z} value={z}>{z.replace(/_/g, " ")}</option>)}</select>
      {!days.length && <p className="mt-5 font-bold">There are no open times in the next few weeks.</p>}
      <div className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">
        {(more ? days : days.slice(0, 8)).map(([day, list]) => (
          <div key={day} role="group" aria-label={day}><h3>{day}</h3><div className="mt-2 flex flex-wrap gap-2.5">{list.map((t) => <button key={t} type="button" aria-pressed={picked === t} onClick={() => pick(t)} className="chip">{say(t, zone, { hour: "numeric", minute: "2-digit" })}</button>)}</div></div>
        ))}
      </div>
      {days.length > 8 && !more && <button type="button" className="btn mt-5" onClick={() => setMore(true)}>Show later days</button>}
    </>
  );
}

/** Only from the link in the owner's own email. */
export function Owner() {
  const [k, setK] = useState("");
  const [page, setPage] = useState<{ state: string; start: number | null; name: string | null; business: string | null; task: string | null; amount: number } | null>(null);
  const [problem, setProblem] = useState("");
  const [going, setGoing] = useState(false);
  const load = useCallback((token: string) => shop<NonNullable<typeof page>>("owner", { k: token }).then(setPage, (e: Error) => setProblem(e.message)), []);
  useEffect(() => { const token = new URLSearchParams(location.search).get("k") ?? ""; setK(token); load(token); }, [load]);
  if (problem && !page) return <Note title="This page is for the owner">{problem}</Note>;
  if (!page) return <Note title="One moment">Looking up the session.</Note>;
  if (page.state !== "booked") return <Note title="Nothing to cancel">{page.state === "refunded" ? "This session is cancelled, and the customer has a full refund." : "This session has no time booked."}</Note>;
  return (
    <div className="card">
      <h1 className="!text-[clamp(1.9rem,4vw,2.8rem)]">Cancel this session?</h1>
      <p className="mt-4 text-[1.2rem] font-bold">{say(page.start!, OWNER, FULL)}</p>
      <p className="mt-2">{page.name}. {page.business}</p><p className="mt-1">Takes the most time: {page.task}</p>
      <p className="mt-4">This refunds the full {money(page.amount)}, opens the time again and tells the customer by email.</p>
      <button type="button" className="btn btn-blue btn-big mt-5" disabled={going} onClick={async () => { setGoing(true); setProblem(""); try { await shop("owner-cancel", { k }); await load(k); } catch (e) { setProblem((e as Error).message); } setGoing(false); }}>Cancel and refund</button>
      <p role="alert" className="mt-3 font-bold">{problem}</p>
    </div>
  );
}
