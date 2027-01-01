import Link from "next/link";
import { SHOW_PLANS } from "@/data/plans";
import { subscribeLink } from "@/lib/subscribe";

/**
 * The founder's note to grown-ups, at the bottom of the home page: why the games are free, and two ways to help or hire her.
 * It goes away while plans are on, because the games are not all free then. Both buttons open pages that ask for a grown-up.
 */
export function WhyFree() {
  if (SHOW_PLANS) return null;
  return (
    <section aria-labelledby="why-free" className="md:col-span-2">
      <h2 id="why-free">A note for grown-ups</h2>
      <div className="mt-4 grid gap-5 lg:grid-cols-3 *:flex *:flex-col *:items-start">
        <div className="card">
          <h3>Why are the games free?</h3>
          <p className="mt-2 text-pretty">Because sharing knowledge is sadaqah. Come in, play, learn, and bring the kids. The only thing we ask you to pay is attention.</p>
        </div>
        {subscribeLink() && (
          <div className="card">
            <h3>Would you like more games?</h3>
            <p className="mb-5 mt-2 text-pretty">I direct and design these games, and AI writes the code. It never sleeps, never complains when I change my mind, and never forgets to send its monthly bill. If your family enjoys playing, please subscribe. It keeps the AI running and new Islamic games coming. If you can&rsquo;t right now, that&rsquo;s perfectly fine. Keep playing, and keep us in your duas.</p>
            <Link href="/subscribe/" className="btn mt-auto">See how subscribing helps</Link>
          </div>
        )}
        <div className="card">
          <h3>Need a hand with your own work?</h3>
          <p className="mb-5 mt-2 text-pretty">I also build AI agents for people and small businesses. Tell me how you like to work, and I&rsquo;ll make one to your preference, so it can handle the repetitive tasks while you drink your tea hot for once.</p>
          <Link href="/work-with-me/" className="btn mt-auto">Work with me</Link>
        </div>
      </div>
    </section>
  );
}
