"use client";
import Link from "next/link";
import { useState } from "react";
import { FIRST_NAME, NAME_FIRST, NAME_SECOND } from "@/data/explorer";
import { setPanel, usePanel } from "@/lib/panel";
import { explorerName, setName, useExplorer } from "@/lib/store";
import { Dialog } from "./Dialog";
import { Doll } from "./Doll";

// The three ways to log in stay hidden until family accounts exist (see docs/data.md). Until then nothing leaves this device.
// To show them: give each button its log in action in place of "disabled", then set LOG_IN_READY to true. The note goes away by itself.
const LOG_IN_READY: boolean = false;
const LATER = ["Continue with Google", "Continue with Apple", "Email me a log in link"];

/** Children pick their explorer. Grown-ups open the dashboard. Testers have their own address (docs/publish.md), so nothing here leads to it. */
export function LogInDialog() {
  const open = usePanel() === "login";
  const s = useExplorer();
  const [picked, setPicked] = useState<[string, string] | null>(null);
  const [first, second] = picked ?? s.name ?? FIRST_NAME;
  const close = () => { setPanel(null); setPicked(null); };

  return (
    <Dialog wide open={open} title={s.name ? `Salaam, ${explorerName(s)}!` : "Welcome"} onClose={close}>
      <div className="mt-2 grid gap-x-12 gap-y-9 md:grid-cols-2">
        <form className="flex flex-col gap-3" onSubmit={(e) => { e.preventDefault(); setName([first, second]); close(); }}>
          <h3>I&rsquo;m a kid</h3>
          <div className="flex items-center gap-4">
            <Doll small look={s.look} view="head" className="size-20 shrink-0" />
            <p aria-live="polite" className="font-display text-[1.7rem] font-bold leading-tight">{first} {second}</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <label className="font-bold">First word
              <select className="field mt-1.5" value={first} onChange={(e) => setPicked([e.target.value, second])}>{NAME_FIRST.map((n) => <option key={n}>{n}</option>)}</select>
            </label>
            <label className="font-bold">Second word
              <select className="field mt-1.5" value={second} onChange={(e) => setPicked([first, e.target.value])}>{NAME_SECOND.map((n) => <option key={n}>{n}</option>)}</select>
            </label>
          </div>
          <p>Your explorer and gems are saved on this device.</p>
          <button type="submit" className="btn btn-blue">Let&rsquo;s go</button>
          <Link href="/avatar/" className="link flex min-h-11 items-center self-start" onClick={close}>Dress up my explorer</Link>
        </form>

        <div className="flex flex-col gap-3">
          <h3>I&rsquo;m a grown-up</h3>
          <Link href="/parents/dashboard/" className="btn btn-blue" onClick={close}>Open the parent dashboard</Link>
          {LOG_IN_READY ? LATER.map((name) => <button key={name} type="button" className="btn" disabled>{name}</button>) : (
            <div className="mt-3">
              <h4 className="text-[1.125rem] font-bold">One login for the whole family</h4>
              <p className="mt-1 text-pretty text-soft">We&rsquo;re still building this part, with care. You&rsquo;re welcome to play while we finish.</p>
            </div>
          )}
          <button type="button" className="link flex min-h-11 items-center self-start md:mt-auto" onClick={close}>Just look around</button>
        </div>
      </div>
    </Dialog>
  );
}
