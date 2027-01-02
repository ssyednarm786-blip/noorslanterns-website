"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HELP_NAME, POLICIES_UPDATED } from "@/data/legal";
import { setRoom, useExplorer } from "@/lib/store";
import { FanoosButton } from "../FanoosButton";

// The site opened in 2026. The second year is set each time the site is published.
const YEAR = new Date().getFullYear();
const YEARS = YEAR > 2026 ? `2026\u2013${YEAR}` : "2026";

const SWITCHES = [["Dim the lights", "dim"], ["Bigger words", "big"], ["Quiet games", "muted"]] as const;

/** The foot of every page: the switches, Fanoos and ONE link. Everything else for grown-ups is on the page behind that link
 *  (src/app/help). The owner asked for this on January 1, 2027, so never add a second link here. */
export function ShelfFoot() {
  const s = useExplorer();
  const home = usePathname() === "/";
  return (
    <footer className="shelf-foot">
      <div className="shelf-foot-row">
        <div role="group" aria-label="Make it feel right" className="shelf-switches">
          {SWITCHES.map(([label, key]) => <button key={key} type="button" className="chip" aria-pressed={s[key]} onClick={() => setRoom({ [key]: !s[key] })}>{label}</button>)}
        </div>
        <FanoosButton className="btn" />
        {/* The word Privacy stays in its name: a site for children has to show where its privacy policy is. */}
        <Link href="/help/">{HELP_NAME}</Link>
      </div>
      <p className="shelf-foot-line">
        {/* A visitor's own clock may already be in the next year. The published year stays. */}
        <span suppressHydrationWarning>&copy; {YEARS} Noor&rsquo;s Lanterns, made with care by NoorKanz.</span>
        {/* The policies promise a note on the home page whenever something important in them changes. */}
        {home && <span> Policies updated {POLICIES_UPDATED}.</span>}
      </p>
    </footer>
  );
}
