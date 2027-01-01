import Link from "next/link";
import { CONTACT_EMAIL } from "@/data/plans";
import { BusinessLink } from "./BusinessLink";
import { ReportButton } from "./ReportButton";
import { SubscribeLink } from "./SubscribeLink";
import { WorkLink } from "./WorkLink";

/** The same links at the foot of every page, in both looks. */
export const FooterLinks = () => (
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
    <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
  </nav>
);

export function Footer() {
  return (
    <footer className="grass turf flex-1 pb-28 pt-10 text-[1.0625rem]">
      <div className="wrap flex flex-wrap justify-between gap-x-8 gap-y-3">
        <p>Noor&rsquo;s Lanterns and KanzQuest are made by NoorKanz.</p>
        <FooterLinks />
      </div>
    </footer>
  );
}
