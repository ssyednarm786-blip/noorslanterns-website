"use client";
import Link from "next/link";
import { useState } from "react";
import { NAME_FIRST, NAME_SECOND } from "@/data/explorer";
import { setPanel, usePanel } from "@/lib/panel";
import { explorerName, setName, useExplorer } from "@/lib/store";
import { Avatar } from "./Avatar";
import { Dialog } from "./Dialog";

// Turn these on when family accounts exist (see docs/data.md). Until then nothing leaves this device.
const LATER = ["Continue with Google", "Continue with Apple", "Email me a log in link"];

/** Children pick their explorer. Grown-ups open the dashboard. Testers go to the full game. */
export function LogInDialog() {
  const open = usePanel() === "login";
  const s = useExplorer();
  const [picked, setPicked] = useState<[string, string] | null>(null);
  const [first, second] = picked ?? s.name ?? [NAME_FIRST[0], NAME_SECOND[0]];
  const close = () => { setPanel(null); setPicked(null); };

  return (
    <Dialog wide open={open} title={s.name ? `Salaam, ${explorerName(s)}!` : "Welcome"} onClose={close}>
      <div className="mt-2 grid gap-x-12 gap-y-9 md:grid-cols-2">
        <form className="flex flex-col gap-3" onSubmit={(e) => { e.preventDefault(); setName([first, second]); close(); }}>
          <h3>I&rsquo;m a kid</h3>
          <div className="flex items-center gap-4">
            <span className="size-20 shrink-0 overflow-hidden bg-sky"><Avatar look={s.look} view="head" className="size-full" /></span>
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
          <button type="submit" className="btn btn-green btn-big">Let&rsquo;s go</button>
          <Link href="/avatar/" className="link flex min-h-11 items-center self-start" onClick={close}>Dress up my explorer</Link>
        </form>

        <div className="flex flex-col gap-3">
          <h3>I&rsquo;m a grown-up</h3>
          <Link href="/parents/dashboard/" className="btn btn-blue" onClick={close}>Open the parent dashboard</Link>
          <a href="/play/kanzquestqa/" className="btn">I&rsquo;m a VIP tester</a>
          <p id="later" className="mt-3 font-bold">Family accounts are coming soon</p>
          {LATER.map((name) => <button key={name} type="button" className="btn" disabled aria-describedby="later">{name}</button>)}
          <button type="button" className="link flex min-h-11 items-center self-start" onClick={close}>Just look around</button>
        </div>
      </div>
    </Dialog>
  );
}
