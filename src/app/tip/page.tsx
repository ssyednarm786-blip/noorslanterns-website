import type { Metadata } from "next";
import { GrownUpGate } from "@/components/GrownUpGate";
import { CONTACT_EMAIL } from "@/data/plans";
import { tipLink } from "@/lib/tip";

// The only place that asks for a tip. The footer and the parent dashboard link here once tip-link.js
// holds a live link. The games never ask.
export const metadata: Metadata = {
  title: "Leave a tip",
  description: "An optional way for grown-ups to support KanzQuest.",
  robots: tipLink() ? undefined : { index: false },
};

export default function Tip() {
  const link = tipLink();
  return (
    <div className="sheet">
      <h1>Did your family enjoy KanzQuest?</h1>
      <p>I&rsquo;m one person making a game where children step into the stories of the prophets, solve puzzles, and practice patience and kindness. There are no ads.</p>
      <p>If it brought a good moment to your home, you&rsquo;re welcome to leave a tip of any amount. It&rsquo;s completely optional and doesn&rsquo;t change anything in the game.</p>
      <section className="panel mt-8 !border-copper" aria-labelledby="tip-title">
        <h2 id="tip-title" className="!mt-0">Leave a tip</h2>
        {link ? (
          <GrownUpGate reason="Tips are for grown-ups. Please answer first.">
            <p>Thank you! You will pay on Stripe&rsquo;s secure page.</p>
            <a href={link} className="btn btn-gold mt-5 !text-ink !no-underline">Continue to Stripe</a>
          </GrownUpGate>
        ) : (
          <p>Tips are not open yet. Thank you for thinking of us.</p>
        )}
        <p className="text-[1.0625rem] text-mist">Tips support an independent business. They are not charitable donations and are not tax-deductible.</p>
      </section>
      <h2>Other ways to help</h2>
      <p>Tell another family about KanzQuest. Or <a href={`mailto:${CONTACT_EMAIL}`}>email us</a> about what your child enjoyed, and what could be better.</p>
    </div>
  );
}
