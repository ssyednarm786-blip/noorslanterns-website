"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { POLICIES_UPDATED } from "@/data/legal";
import { CONTACT_EMAIL } from "@/data/plans";
import { setPanel, usePanel } from "@/lib/panel";
import { setRoom, useExplorer } from "@/lib/store";
import { BusinessLink } from "../BusinessLink";
import { ReportButton } from "../ReportButton";
import { SubscribeLink } from "../SubscribeLink";
import { WorkLink } from "../WorkLink";

// The site opened in 2026. The second year is set each time the site is published.
const YEAR = new Date().getFullYear();
const YEARS = YEAR > 2026 ? `2026\u2013${YEAR}` : "2026";

const SWITCHES = [["Dim the lights", "dim"], ["Bigger words", "big"], ["Quiet games", "muted"]] as const;

/** The foot of every page: the switches, Fanoos and three links, with room around them.
 *  Every other link is one tap away, behind More. A new link goes there, so this stays calm. */
export function ShelfFoot() {
  const s = useExplorer();
  const panel = usePanel();
  const home = usePathname() === "/";
  const [more, setMore] = useState(false);
  return (
    <footer className="shelf-foot">
      <div className="shelf-foot-row">
        <div role="group" aria-label="Make it feel right" className="shelf-switches">
          {SWITCHES.map(([label, key]) => <button key={key} type="button" className="chip" aria-pressed={s[key]} onClick={() => setRoom({ [key]: !s[key] })}>{label}</button>)}
        </div>
        <nav aria-label="Footer" className="shelf-foot-links">
          <button type="button" className="btn" aria-expanded={panel === "fanoos"} onClick={() => setPanel(panel === "fanoos" ? null : "fanoos")}>Ask Fanoos</button>
          <Link href="/about/">About</Link>
          <Link href="/privacy/">Privacy policy</Link>
          <Link href="/support/">Support</Link>
          <button type="button" className="shelf-foot-more" aria-expanded={more} aria-controls="foot-more" onClick={() => setMore(!more)}>{more ? "Less" : "More"}</button>
        </nav>
      </div>
      {/* Always in the page, so search engines find the terms and the cookies policy. */}
      <nav id="foot-more" aria-label="More links" hidden={!more} className="shelf-foot-all">
        <Link href="/screen-free/">Screen-Free</Link>
        <Link href="/terms/">Terms</Link>
        <Link href="/cookies/">Cookies</Link>
        <SubscribeLink />
        <WorkLink />
        <BusinessLink />
        <ReportButton />
      </nav>
      <p className="shelf-foot-row shelf-foot-line">
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        <span>Made with care by NoorKanz</span>
        {/* A visitor's own clock may already be in the next year. The published year stays. */}
        <span suppressHydrationWarning>&copy; {YEARS} Noor&rsquo;s Lanterns</span>
        {/* The policies promise a note on the home page whenever something important in them changes. */}
        {home && <Link href="/privacy/">Policies updated {POLICIES_UPDATED}</Link>}
      </p>
    </footer>
  );
}
