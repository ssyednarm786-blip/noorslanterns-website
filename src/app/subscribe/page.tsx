import type { Metadata } from "next";
import { GrownUpButton } from "@/components/GrownUpDialog";
import { CONTACT_EMAIL, PLANS } from "@/data/plans";
import { subscribeLink } from "@/lib/subscribe";

// The foot of the page and the Parents page link here once the monthly plan in src/data/plans.ts has a live
// checkoutUrl. The games never ask.
export const metadata: Metadata = {
  title: "Subscribe",
  description: "Keep the games updated and help more stories become games.",
  robots: subscribeLink() ? undefined : { index: false },
};

const { price, period } = PLANS["pass-monthly"];

// Say only what the money really goes to. Jokes are welcome, but never about the stories,
// the price or how to cancel.
const HELPS = [
  ["Games stay updated", "New chapters, better art and sound, and problems fixed as they come up."],
  ["New games to play", "More stories become games, and every new game will be ready for you to play here."],
  ["Stories you can trust", "It gives me more time to check every story against the Quran and authentic hadith."],
];

export default function Subscribe() {
  const link = subscribeLink();
  return (
    <>
      <section className="opening">
        <div>
          <h1>Want more stories turned into games?</h1>
          <p>I&rsquo;m the founder of Noor&rsquo;s Lanterns. Your subscription keeps the games updated and helps me keep adding new ones for your family to play.</p>
          {link ? (
            <>
              <GrownUpButton label={`Subscribe, ${price} ${period}`} className="btn btn-blue">
                <p>You will pay {price} today, plus any sales tax, on Stripe&rsquo;s secure page. It renews every month until you cancel. By continuing, you agree to our <a className="link" href="/terms/">terms and conditions</a>.</p>
                <a href={link} className="btn btn-blue">Continue</a>
              </GrownUpButton>
              <p>That&rsquo;s about one fancy coffee a month.</p>
              <p><strong>Renews every month until you cancel.</strong> Cancel any time at <a className="link" href="https://link.com">link.com</a>, or <a className="link" href={`mailto:${CONTACT_EMAIL}?subject=Cancel%20my%20subscription`}>email us</a> and we&rsquo;ll do it for you.</p>
              <p>Every game here is open to all families today, so you can keep playing without subscribing.</p>
            </>
          ) : <p><strong>Subscriptions are not open yet. Thank you for thinking of us.</strong></p>}
        </div>
        <img src="/images/pages/grow.webp" alt="Three clay pots in a row: a small sprout, a fuller one, and a little palm tree with a gold star. A brass watering can stands beside them." width={1248} height={988} />
      </section>

      <section className="band band-white">
        <h2>How does it help us?</h2>
        <div className="three">{HELPS.map(([title, text]) => <div key={title}><h3>{title}</h3><p>{text}</p></div>)}</div>
      </section>

      <section className="band band-tint two">
        <div>
          <h2>The rest of the team</h2>
          <p>AI writes the code for these games. It never sleeps, never complains when I change my mind, and never forgets to send its monthly bill. If your family enjoys playing, please subscribe. It keeps the AI running and new Islamic games coming. If you can&rsquo;t right now, that&rsquo;s perfectly fine. Keep playing, and keep us in your duas.</p>
        </div>
        <div>
          <h2>Other ways to help</h2>
          <p>Tell another family about KanzQuest. It&rsquo;s free, and there&rsquo;s no math question. Or <a className="link" href={`mailto:${CONTACT_EMAIL}`}>email us</a> about what your child enjoyed, and which story you would like to see next.</p>
          <p className="small-print">A subscription supports an independent business. It is not a charitable donation and is not tax-deductible.</p>
        </div>
      </section>
    </>
  );
}
