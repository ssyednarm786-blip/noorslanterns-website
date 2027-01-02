"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { GAMES } from "@/data/games";
import { dayKey, explorerName, giveExtraTime, grownUpIn, removePin, resetExplorer, secondsLeft, setLimit, setPin, useExplorer } from "@/lib/store";
import { PLANS, SHOW_PLANS } from "@/data/plans";
import { subscribeLink } from "@/lib/subscribe";
import { PlansDialog } from "./PlansDialog";

const LIMITS: { value: number | null; label: string }[] = [
  { value: 15, label: "15 min" }, { value: 30, label: "30 min" }, { value: 45, label: "45 min" }, { value: 60, label: "1 hour" }, { value: 90, label: "1½ hours" }, { value: null, label: "No limit" },
];
const mins = (seconds: number) => Math.round(seconds / 60);
const date = (iso: string) => new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric" });

export function ParentDashboard() {
  const s = useExplorer();
  const [plans, setPlans] = useState(false);
  useEffect(grownUpIn, []); // The question before this page was answered, so a grown-up has logged in.

  const week = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return { key: dayKey(d), day: i === 6 ? "Today" : d.toLocaleDateString("en-US", { weekday: "short" }), minutes: mins(s.time.days[dayKey(d)] ?? 0) };
  });
  const most = Math.max(30, ...week.map((d) => d.minutes));
  const left = secondsLeft(s);

  const learned = GAMES.flatMap((g) => g.quests.filter((q) => s.quests[g.slug]?.[q.id]).map((q) => ({ ...q, game: g.title, on: s.quests[g.slug][q.id] })))
    .sort((a, b) => b.on.localeCompare(a.on));
  const next = GAMES.filter((g) => !g.adultsOnly).flatMap((g) => g.quests.filter((q) => !s.quests[g.slug]?.[q.id]).map((q) => ({ ...q, game: g.title })))[0];

  return (
    <div className="mt-8 grid items-start gap-6 lg:grid-cols-2">
      <section className="card">
        <h2>Play time</h2>
        <p className="mt-2">{explorerName(s)} has played {week[6].minutes} minutes today. {left !== null && (left > 0 ? `${Math.ceil(left / 60)} minutes are left.` : "Today’s time is used up.")}</p>

        <h3 className="mt-6">Limit for each day</h3>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {LIMITS.map((l) => (
            <button key={l.label} type="button" aria-pressed={s.time.limit === l.value} onClick={() => setLimit(l.value)} className="chip">{l.label}</button>
          ))}
        </div>
        {s.time.limit !== null && <button type="button" className="link mt-4" onClick={() => giveExtraTime(15)}>Allow 15 more minutes today</button>}

        <h3 className="mt-7">This week</h3>
        <dl className="mt-3 grid grid-cols-7 gap-2">
          {week.map((d) => (
            <div key={d.key} className="flex flex-col-reverse text-center">
              <dt className={`mt-1.5 text-[1rem] ${d.day === "Today" ? "font-bold" : "text-soft"}`}>{d.day}</dt>
              <dd>
                <span className="flex h-28 flex-col justify-end">
                  <span className="text-[1rem] leading-none">{d.minutes || <span className="text-soft">0</span>}</span>
                  <span className="mx-auto mt-1 w-full max-w-9 bg-blue" style={{ height: d.minutes ? `${Math.max(3, (d.minutes / most) * 86)}px` : "2px", opacity: d.minutes ? 1 : 0.3 }} />
                </span>
                <span className="sr-only"> minutes</span>
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-2 text-[1.0625rem] text-soft">Minutes played each day. The limit covers every game on this site, in this browser.</p>
      </section>

      <section className="card">
        <h2>What they have learned</h2>
        {learned.length === 0 ? (
          <p className="mt-2">Nothing yet. When your child finishes a quest, the value and skill it teaches will appear here.</p>
        ) : (
          <ul className="mt-3 divide-y-2 divide-tint">
            {learned.map((q) => (
              <li key={q.game + q.id} className="flex items-baseline justify-between gap-4 py-3">
                <span className="leading-snug"><span className="text-[1.1rem] font-bold">{q.learns}</span><span className="block text-soft">Skill: {q.skill.toLowerCase()}. From {q.name} in {q.game}.</span></span>
                <time dateTime={q.on} className="shrink-0 text-soft">{date(q.on)}</time>
              </li>
            ))}
          </ul>
        )}
        {next && <p className="mt-5 bg-field p-4"><span className="font-bold">Up next: </span>{next.name} in {next.game}. It is about {next.learns.charAt(0).toLowerCase() + next.learns.slice(1)}.</p>}
      </section>

      {SHOW_PLANS && (
        <section className="card lg:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-5">
            <div>
              <h2>Your plan: Chapter 1, free</h2>
              <p className="mt-1.5">The Full Story and the Family Pass add more chapters and quests.</p>
            </div>
            <button type="button" className="btn btn-blue" onClick={() => setPlans(true)}>See plans</button>
          </div>
        </section>
      )}

      {subscribeLink() && (
        <section className="card lg:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-5">
            <div>
              <h2>Keep new games coming</h2>
              <p className="mt-1.5">Subscribe for {PLANS["pass-monthly"].price} {PLANS["pass-monthly"].period} to keep the games updated and help more stories become games.</p>
            </div>
            <Link href="/subscribe/" className="btn btn-blue">See how it helps</Link>
          </div>
        </section>
      )}

      <PinPanel hasPin={!!s.pin} />
      <ResetPanel name={explorerName(s)} />
      {SHOW_PLANS && <PlansDialog open={plans} onClose={() => setPlans(false)} />}
    </div>
  );
}

function PinPanel({ hasPin }: { hasPin: boolean }) {
  const [pin, setValue] = useState("");
  const [saved, setSaved] = useState(false);
  return (
    <section className="card">
      <h2>Family PIN</h2>
      <p className="mt-2">{hasPin ? "Your PIN is on. It replaces the times-table question." : "Some children can solve the question. A 4-digit PIN keeps this page yours."}</p>
      <form className="mt-4 flex flex-wrap gap-3" onSubmit={async (e) => { e.preventDefault(); await setPin(pin); setValue(""); setSaved(true); }}>
        <input aria-label="New 4-digit PIN" type="password" inputMode="numeric" autoComplete="new-password" pattern="\d{4}" title="Four numbers" required maxLength={4} placeholder="0000" value={pin}
          onChange={(e) => { setValue(e.target.value.replace(/\D/g, "")); setSaved(false); }} className="field w-28 text-[1.3rem] font-bold" />
        <button type="submit" className="btn">{hasPin ? "Change PIN" : "Save PIN"}</button>
        {hasPin && <button type="button" className="btn" onClick={() => { removePin(); setSaved(false); }}>Remove PIN</button>}
      </form>
      <p role="status" className="mt-2 font-bold">{saved && "PIN saved."}</p>
      <p className="mt-1 text-[1.0625rem] text-soft">If you forget it, clear this website&rsquo;s data in your browser. That also clears progress.</p>
    </section>
  );
}

function ResetPanel({ name }: { name: string }) {
  const [asking, setAsking] = useState(false);
  return (
    <section className="card">
      <h2>Start again</h2>
      <p className="mt-2">Clears {name}&rsquo;s name, gems, items and finished quests. Your PIN, time limit and sand timer stay.</p>
      {asking ? (
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button type="button" className="btn border-[#8e2f22] bg-[#8e2f22] text-white hover:enabled:bg-[#74241a]" onClick={() => { resetExplorer(); setAsking(false); }}>Yes, clear everything</button>
          <button type="button" className="btn" onClick={() => setAsking(false)}>Keep it</button>
        </div>
      ) : (
        <button type="button" className="btn mt-4" onClick={() => setAsking(true)}>Clear progress</button>
      )}
      <p className="mt-4 text-[1.0625rem] text-soft">Games keep their own saves. To clear KanzQuest too, open its Parent Zone (the lock in the courtyard) and choose Reset progress.</p>
    </section>
  );
}
