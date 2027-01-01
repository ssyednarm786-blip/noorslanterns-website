import Link from "next/link";
import { GAMES } from "@/data/games";
import { SHOW_PLANS } from "@/data/plans";
import { subscribeLink } from "@/lib/subscribe";
import { Lock } from "./icons";

/**
 * The founder's notes to grown-ups, on the Parents page: why the games are free, two ways to help or hire her, and the game for adults.
 * The first three go away while plans are on, because the games are not all free then. Their buttons open pages that ask for a grown-up.
 */
export function WhyFree() {
  const adults = GAMES.filter((g) => g.adultsOnly);
  return (
    <section aria-labelledby="why-free" className="mt-14">
      <h2 id="why-free">A note for grown-ups</h2>
      <div className="mt-4 grid gap-5 md:grid-cols-2 *:flex *:flex-col *:items-start">
        {!SHOW_PLANS && <div className="card">
          <h3>Why are the games free?</h3>
          <p className="mt-2 text-pretty">Because sharing knowledge is sadaqah. Come in, play, learn, and bring the kids. The only thing we ask you to pay is attention.</p>
          <Link href="/about/" className="link mt-4">Read &ldquo;Play, Learn, Remember&rdquo;</Link>
        </div>}
        {subscribeLink() && (
          <div className="card">
            <h3>Would you like more games?</h3>
            <p className="mb-5 mt-2 text-pretty">I direct and design these games, and AI writes the code. It never sleeps, never complains when I change my mind, and never forgets to send its monthly bill. If your family enjoys playing, please subscribe. It keeps the AI running and new Islamic games coming. If you can&rsquo;t right now, that&rsquo;s perfectly fine. Keep playing, and keep us in your duas.</p>
            <Link href="/subscribe/" className="btn mt-auto">See how subscribing helps</Link>
          </div>
        )}
        {adults.map((g) => (
          <div key={g.slug} className="card">
            <h3>{g.title}</h3>
            <p className="mb-5 mt-2 text-pretty"><strong>Adults only. This game is locked.</strong> {g.tagline}</p>
            <Link href={`/play/${g.slug}/`} className="btn mt-auto"><Lock className="size-5" />I am an adult</Link>
          </div>
        ))}
        {!SHOW_PLANS && <div className="card">
          <h3>Need a hand with your own work?</h3>
          <p className="mb-5 mt-2 text-pretty">I also build AI agents for people and small businesses. Tell me how you like to work, and I&rsquo;ll make one to your preference, so it can handle the repetitive tasks while you drink your tea hot for once.</p>
          <Link href="/work-with-me/" className="btn mt-auto">Work with me</Link>
        </div>}
      </div>
    </section>
  );
}
