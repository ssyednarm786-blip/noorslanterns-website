"use client";
import { setPanel, usePanel } from "@/lib/panel";
import { setRoom, useExplorer } from "@/lib/store";
import { FooterLinks } from "../Footer";

const SWITCHES = [["Dim the lights", "dim"], ["Bigger words", "big"], ["Quiet games", "muted"]] as const;

/** The switches, Fanoos and the small links, at the foot of the pages in The Learning Shelf look. */
export function ShelfFoot() {
  const s = useExplorer();
  const panel = usePanel();
  return (
    <footer className="shelf-pad shelf-foot">
      <div role="group" aria-label="Make it feel right" className="shelf-switches">
        {SWITCHES.map(([label, key]) => <button key={key} type="button" className="chip" aria-pressed={s[key]} onClick={() => setRoom({ [key]: !s[key] })}>{label}</button>)}
        <button type="button" className="btn btn-blue" aria-expanded={panel === "fanoos"} onClick={() => setPanel(panel === "fanoos" ? null : "fanoos")}>Ask Fanoos</button>
      </div>
      <FooterLinks />
      <p>Noor&rsquo;s Lanterns and KanzQuest are made by NoorKanz.</p>
    </footer>
  );
}
