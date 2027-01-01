import Link from "next/link";
import { SHOW_PLANS } from "@/data/plans";
import { subscribeLink } from "@/lib/subscribe";

/**
 * The founder's notes to grown-ups, at the bottom of the home page: why the games are free, and two ways to help or hire her.
 * They go away while plans are on, because the games are not all free then. Both buttons open pages that ask for a grown-up.
 * children are the games that are not on the shelf, such as Before the Bridge for adults.
 */
export function WhyFree({ children }: { children: React.ReactNode }) {
  return (
    <section aria-labelledby="why-free" className="shelf-pad shelf-blue">
      <h2 id="why-free">A note for grown-ups</h2>
      <div className="shelf-notes">
        {!SHOW_PLANS && (
          <>
            <div>
              <h3>Why are the games free?</h3>
              <p>Because sharing knowledge is sadaqah. Come in, play, learn, and bring the kids. The only thing we ask you to pay is attention.</p>
              <Link href="/about/" className="btn">Read the founder&rsquo;s story</Link>
            </div>
            {subscribeLink() && (
              <div>
                <h3>Would you like more games?</h3>
                <p>I direct and design these games, and AI writes the code. It never sleeps, never complains when I change my mind, and never forgets to send its monthly bill. If your family enjoys playing, please subscribe. It keeps the AI running and new Islamic games coming. If you can&rsquo;t right now, that&rsquo;s perfectly fine. Keep playing, and keep us in your duas.</p>
                <Link href="/subscribe/" className="btn">See how subscribing helps</Link>
              </div>
            )}
          </>
        )}
        {children}
        {!SHOW_PLANS && (
          <div>
            <h3>Need a hand with your own work?</h3>
            <p>I also build AI agents for people and small businesses. Tell me how you like to work, and I&rsquo;ll make one to your preference, so it can handle the repetitive tasks while you drink your tea hot for once.</p>
            <Link href="/work-with-me/" className="btn">Work with me</Link>
          </div>
        )}
      </div>
    </section>
  );
}
