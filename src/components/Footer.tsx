import Link from "next/link";
import { CONTACT_EMAIL } from "@/data/plans";
import { tipLink } from "@/lib/tip";

export function Footer() {
  return (
    <footer className="bg-[#081728] py-8 text-[1.0625rem]">
      <div className="wrap flex flex-wrap justify-between gap-x-8 gap-y-3">
        <p>Noor&rsquo;s Lanterns and KanzQuest are made by NoorKanz.</p>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
          <Link className="link" href="/privacy/">Privacy policy</Link>
          <Link className="link" href="/support/">Support</Link>
          {tipLink() && <Link className="link" href="/tip/">Leave a tip</Link>}
          <a className="link" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </nav>
      </div>
    </footer>
  );
}
