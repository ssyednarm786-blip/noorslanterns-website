import type { Metadata } from "next";
import Link from "next/link";
import { BusinessLink } from "@/components/BusinessLink";
import { FanoosButton } from "@/components/FanoosButton";
import { ReportButton } from "@/components/ReportButton";
import { CONTACT_EMAIL } from "@/data/plans";
import { HELP_NAME } from "@/data/legal";
import { subscribeLink } from "@/lib/subscribe";

export const metadata: Metadata = { title: HELP_NAME, description: "The privacy policy, the terms and conditions, support, refunds and every other page for grown-ups, in one place." };

/** Everything that used to be in the foot of every page. A new link for grown-ups goes here, and never in the foot. */
export default function Help() {
  return (
    <>
      <section className="opening opening-words">
        <div>
          <h1>{HELP_NAME}</h1>
          <p>Everything for grown-ups, in one place.</p>
        </div>
      </section>
      <section className="band band-white">
        <div className="shelves">
          <nav aria-labelledby="help-privacy">
            <h2 id="help-privacy">Privacy and terms</h2>
            <ul>
              <li><Link href="/privacy/">Privacy policy</Link><p>What we keep, what we never do, and your choices.</p></li>
              <li><Link href="/terms/">Terms and conditions</Link><p>The rules for the site, the games and the Shop.</p></li>
              <li><Link href="/cookies/">Cookies</Link><p>What is saved in your browser, and why.</p></li>
            </ul>
          </nav>
          <nav aria-labelledby="help-help">
            <h2 id="help-help">Help</h2>
            <ul>
              <li><Link href="/support/">Support</Link><p>Answers about playing, sound, play time and the family PIN.</p></li>
              <li><ReportButton /><p>Tell us what went wrong, and we will fix it.</p></li>
              <li><FanoosButton /><p>Our robot helper can carry a note to us.</p></li>
              <li><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a><p>For anything else.</p></li>
            </ul>
          </nav>
          <nav aria-labelledby="help-shop" className="not-in-app">
            <h2 id="help-shop">The Shop</h2>
            <ul>
              <li><Link href="/shop/refunds/">Refunds</Link><p>If a file doesn&rsquo;t open or print, you get a full refund within 30 days.</p></li>
              <li><Link href="/shop/license/">License</Link><p>Downloads are for your family or one classroom.</p></li>
              <li><Link href="/shop/my-links/">Get your links again</Link><p>With the email you paid with.</p></li>
            </ul>
          </nav>
          <nav aria-labelledby="help-about">
            <h2 id="help-about">About us</h2>
            <ul>
              <li><Link href="/about/">About</Link><p>Why these games exist.</p></li>
              <li><Link href="/screen-free/">Screen-Free</Link><p>Stories and activities for real hands.</p></li>
              {subscribeLink() && <li><Link href="/subscribe/">Subscribe</Link><p>Help new games get made.</p></li>}
              <li><Link href="/work-with-me/">Work with me</Link><p>AI projects, classes and talks.</p></li>
              <li><BusinessLink /><p>Automations and bots from NoorKanz.</p></li>
            </ul>
          </nav>
        </div>
      </section>
    </>
  );
}
