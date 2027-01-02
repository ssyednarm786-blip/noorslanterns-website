import type { Metadata } from "next";
import Link from "next/link";
import { GrownUpButton } from "@/components/GrownUpDialog";
import { SandTimer } from "@/components/SandTimer";
import { GAMES } from "@/data/games";
import { PLANS, SHOW_PLANS } from "@/data/plans";
import { TRAYS } from "@/data/shelf";
import { APP_BUILD } from "@/lib/in-app";
import { money, picture, product } from "@/lib/market";
import { subscribeLink } from "@/lib/subscribe";

export const metadata: Metadata = { title: "For parents", description: "Set a sand timer, see what each game teaches, and find things to do without a screen." };

const PRINTABLES = ["blocks", "planes", "kit"].map((id) => product(id)!);
const { price, period } = PLANS["pass-monthly"];

/** For grown-ups, as in the design that the owner approved. The dashboard, with the daily limit and the PIN, has a page of its own. */
export default function ParentsPage() {
  const link = subscribeLink();
  return (
    <>
      <section className="parents-first">
        <div>
          <h1>You decide how much screen</h1>
          <p>Every game has an activity for real hands. Set a sand timer, and when it runs out the tray goes back gently. No ads, no tracking, no open chat, and the next game never starts by itself.</p>
          <Link href="/parents/dashboard/" className="btn btn-blue">Open the parent dashboard</Link>
        </div>
        <SandTimer />
      </section>

      <section className="parents-trays">
        <h2>What is on each tray</h2>
        {Object.entries(TRAYS).map(([slug, { alt, learns, hands }]) => hands && (
          <div key={slug}>
            <img src={`/images/shelf/small-${slug}.webp`} alt={alt} width={480} height={331} loading="lazy" />
            <h3>{GAMES.find((g) => g.slug === slug)?.title.replace("'", "’")}</h3>
            <p><strong>On screen:</strong> {learns}</p>
            <p><strong>Off screen:</strong> {hands.what.charAt(0).toLowerCase() + hands.what.slice(1)}</p>
          </div>
        ))}
      </section>

      {!APP_BUILD && (
        <section className="parents-print not-in-app members-only">
          <div className="parents-two">
            <h2>Print it, cut it, fold it</h2>
            <p>Printables are {money(PRINTABLES[0].price)} each, and bundles cost less. Print it once, or again when the glue goes wrong.</p>
          </div>
          <div className="parents-goods">
            {PRINTABLES.map((item) => (
              <div key={item.id}>
                <img src={picture(item).src} alt={picture(item).alt} width={1200} height={900} loading="lazy" />
                <h3>{item.name}</h3>
                <p>{item.line}</p>
              </div>
            ))}
          </div>
          <Link href="/shop/" className="btn btn-blue">Visit the shop</Link>
        </section>
      )}

      {/* While plans are on, the games are not all free, so those notes go away. */}
      <section className="parents-notes">
        {!SHOW_PLANS && <div>
          <h2>Why are the games free?</h2>
          <p>Because sharing knowledge is sadaqah. Come in, play, learn, and bring the kids. The only thing we ask you to pay is attention.</p>
          <Link href="/about/">Read &ldquo;Play, Learn, Remember&rdquo;</Link>
        </div>}
        {link && <div>
          <h2>Would you like more games?</h2>
          <p>A subscription keeps the games updated and helps new ones get made. It renews each month until you cancel, and you can cancel any time. Every game stays open to all families, subscribed or not.</p>
          <GrownUpButton label={`Subscribe, ${price} ${period}`} className="btn btn-blue">
            <p>You will pay {price} today, plus any sales tax, on Stripe&rsquo;s secure page. It renews every month until you cancel. By continuing, you agree to our <a className="link" href="/terms/">terms and conditions</a>.</p>
            <a href={link} className="btn btn-blue">Continue</a>
          </GrownUpButton>
        </div>}
        {GAMES.filter((g) => g.adultsOnly).map((g) => (
          <div key={g.slug}>
            <h2>{g.title}</h2>
            <p><strong>Adults only. This game is locked.</strong> {g.tagline}</p>
            <GrownUpButton label="I am an adult">
              <p>{g.title} opens next.</p>
              <Link href={`/play/${g.slug}/`} className="btn btn-blue">Continue</Link>
            </GrownUpButton>
          </div>
        ))}
        {!SHOW_PLANS && <div>
          <h2>Need a hand with your own work?</h2>
          <p>I also build AI agents for people and small businesses. Tell me how you like to work, and I&rsquo;ll make one that handles the repetitive tasks while you drink your tea hot for once.</p>
          <Link href="/work-with-me/" className="btn">Work with me</Link>
        </div>}
      </section>
    </>
  );
}
