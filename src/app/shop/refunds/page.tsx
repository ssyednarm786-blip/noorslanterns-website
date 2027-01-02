import type { Metadata } from "next";
import Link from "next/link";
import { ShopFrame } from "@/components/shop/ShopFrame";
import { CONTACT_EMAIL } from "@/data/plans";

export const metadata: Metadata = { title: "Refunds", description: "How refunds work for downloads, classes and sessions." };

// Plain words only on this page. Every line here is a promise.
export default function Refunds() {
  const mail = <a href={`mailto:${CONTACT_EMAIL}?subject=Refund`}>{CONTACT_EMAIL}</a>;
  return (
    <ShopFrame narrow>
      <div className="sheet !m-0 !w-full">
        <h1>Refunds</h1>
        <p>To ask for a refund, email {mail} from the address you paid with. We answer within 3 working days. The money goes back to the card or account you paid with, and banks usually take 5 to 10 days to show it.</p>
        <h2>Downloads</h2>
        <p>You get a full refund within 30 days if a file doesn&rsquo;t open or print, if it isn&rsquo;t what the page described, or if you bought it twice or by mistake. Tell us what went wrong, because we may be able to fix it the same day. After a refund, the links in that order stop working.</p>
        <h2>Classes</h2>
        <p>You get a full refund within 14 days of buying if the class isn&rsquo;t right for your teen. After a refund, the lessons in that order close.</p>
        <h2>1-on-1 sessions</h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-6">
          <li>You can move your session for free up to 24 hours before it starts.</li>
          <li>You get a full refund if no open time works for you.</li>
          <li>You get a full refund if we have to cancel.</li>
          <li>If you cancel at least 24 hours before, your payment stays good for another time, or for a full refund if no open time works.</li>
          <li>In the last 24 hours, please email us.</li>
        </ul>
        <h2>Bundles</h2>
        <p>A bundle is one purchase, so it is refunded as a whole.</p>
        <p>These are our promises to you. They do not take away any rights that the law gives you. The <Link href="/terms/">terms</Link> have the rest.</p>
      </div>
    </ShopFrame>
  );
}
