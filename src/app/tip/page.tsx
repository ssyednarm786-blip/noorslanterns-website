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
    <div className="wrap grid items-start gap-x-14 pb-16 pt-6 lg:grid-cols-[7fr_5fr]">
      <div className="max-w-[42rem]">
        <h1>Did your family enjoy KanzQuest?</h1>
        <p className="mt-5 text-[1.25rem]">I&rsquo;m one person making a game where children step into the stories of the prophets, solve puzzles, and practice patience and kindness. There are no ads.</p>
        <p className="mt-3 text-[1.25rem]">If it brought a good moment to your home, you&rsquo;re welcome to leave a tip. It&rsquo;s completely optional and doesn&rsquo;t change anything in the game.</p>
        <section className="card mt-7" aria-labelledby="tip-title">
          <h2 id="tip-title">Support KanzQuest</h2>
          {link ? (
            <GrownUpGate reason="Tips are for grown-ups. Please answer first.">
              <p className="mt-2">Thank you! You will pay on Stripe&rsquo;s secure page.</p>
              <a href={link} className="btn btn-blue btn-big mt-4">Leave a tip</a>
            </GrownUpGate>
          ) : (
            <p className="mt-2">Tips are not open yet. Thank you for thinking of us.</p>
          )}
          <p className="mt-5 text-[1.0625rem] text-soft">Tips support an independent business. They are not charitable donations and are not tax-deductible.</p>
        </section>
        <h2 className="mt-9">Other ways to help</h2>
        <p className="mt-2">Tell another family about KanzQuest. Or <a className="link" href={`mailto:${CONTACT_EMAIL}`}>email us</a> about what your child enjoyed, and what could be better.</p>
      </div>
      <div className="relative hidden aspect-square w-full lg:block">
        <div className="plot"><img src="/images/kanzquest.webp" alt="Noor, the winged lantern, shining over clay channels as water runs to a green palm tree." width={720} height={720} /></div>
      </div>
    </div>
  );
}
