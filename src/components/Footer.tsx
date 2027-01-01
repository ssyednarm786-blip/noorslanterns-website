import Link from "next/link";
import { CONTACT_EMAIL } from "@/data/plans";
import { BusinessLink } from "./BusinessLink";
import { ReportButton } from "./ReportButton";
import { SubscribeLink } from "./SubscribeLink";
import { WorkLink } from "./WorkLink";

// The site opened in 2026. The second year is set each time the site is published.
const YEAR = new Date().getFullYear();
const YEARS = YEAR > 2026 ? `2026\u2013${YEAR}` : "2026";

export function Footer() {
  return (
    <footer className="grass turf flex-1 pb-28 pt-10 text-[1.0625rem]">
      <div className="wrap flex flex-wrap justify-between gap-x-8 gap-y-3">
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 font-medium *:underline *:underline-offset-4">
          <Link href="/about/">About</Link>
          <Link href="/screen-free/">Screen-Free</Link>
          <Link href="/privacy/">Privacy policy</Link>
          <Link href="/terms/">Terms</Link>
          <Link href="/cookies/">Cookies</Link>
          <Link href="/support/">Support</Link>
          <SubscribeLink />
          <WorkLink />
          <BusinessLink />
          <ReportButton />
        </nav>
        <p className="w-full">
          Made with care by NoorKanz <span aria-hidden="true">&middot;</span>{" "}
          <a className="underline underline-offset-4" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>{" "}
          <span aria-hidden="true">&middot;</span> &copy; {YEARS} Noor&rsquo;s Lanterns
        </p>
      </div>
    </footer>
  );
}
