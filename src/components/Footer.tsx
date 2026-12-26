import Link from "next/link";
import { CONTACT_EMAIL } from "@/data/plans";
import { tipLink } from "@/lib/tip";
import { ReportButton } from "./ReportButton";

export function Footer() {
  return (
    <footer className="grass turf flex-1 pb-28 pt-10 text-[1.0625rem]">
      <div className="wrap flex flex-wrap justify-between gap-x-8 gap-y-3">
        <p>Noor&rsquo;s Lanterns and KanzQuest are made by NoorKanz.</p>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 font-medium *:underline *:underline-offset-4">
          <Link href="/privacy/">Privacy policy</Link>
          <Link href="/support/">Support</Link>
          {/* A plain link, so this short page always opens at the top, even on a tall screen. */}
          {tipLink() && <a href="/tip/">Leave a tip</a>}
          <ReportButton />
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </nav>
      </div>
    </footer>
  );
}
