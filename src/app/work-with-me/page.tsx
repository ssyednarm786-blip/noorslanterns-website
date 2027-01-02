import type { Metadata } from "next";
import { WorkForm } from "@/components/WorkForm";
import { CONTACT_EMAIL } from "@/data/plans";
import { PRICES } from "@/data/work";

const description = "AI bots and automation for your business, and classes, sessions and talks about AI.";
export const metadata: Metadata = {
  title: "Work with me",
  description,
  openGraph: { type: "website", siteName: "Noor's Lanterns", title: "Give the boring work to a bot", description, images: [{ url: "/images/share.jpg", width: 1200, height: 630 }] },
};

// Say only what is true today, and never promise income, savings or results. The voice is professional and humble, with a light touch of humor and never about prices.
const MADE = [
  ["This website", "I direct and design it, and AI writes the code. It has games for families and one for adults, all ready to play."],
  ["A reel bot", "One run gives me 10 reels for social media."],
  ["AI workflows", "I run an AI automation agency for small businesses. It covers things like customer support, new leads and office work."],
];
const NEXT = [
  ["I read your request.", "I read each one myself, not a bot."],
  ["I reply by email.", "If it helps, we set up a call."],
  ["We agree in writing.", "You see the work and the price before anything starts. Sending a request costs nothing."],
];

/** The questions in both forms are in src/data/work.ts. */
export default function WorkWithMe() {
  return (
    <>
      <section className="opening">
        <div>
          <h1>Give the boring work to a bot.</h1>
          <p>I&rsquo;m the founder of Noor&rsquo;s Lanterns, and my background is in IT, as an automation engineer. I help businesses find the work AI can take over, then set it up. I also teach people how to use AI themselves.</p>
          <p>Every bot is tested before you rely on it. Testing software is my background, and AI can sound sure even when it&rsquo;s wrong.</p>
        </div>
        <img src="/images/pages/robot.webp" alt="A wooden toy robot carries a tall stack of paper. Beside it are a tidy paper tray and a hot cup of tea." width={1248} height={988} />
      </section>

      <section aria-labelledby="prices" className="band band-white">
        <h2 id="prices">Starting prices</h2>
        <dl className="three prices">
          {PRICES.map(({ name, from, what }) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>Starts at <strong>${from.toLocaleString("en-US")}</strong></dd>
              <dd>{what}</dd>
            </div>
          ))}
        </dl>
        <p>Your price depends on the work. You see it in writing before anything starts.</p>
      </section>

      <section className="band ask-me">
        <WorkForm />
        <div className="aside">
          <section>
            <h2>What I&rsquo;ve made</h2>
            <dl>{MADE.map(([name, what]) => <div key={name}><dt>{name}</dt><dd>{what}</dd></div>)}</dl>
          </section>
          <section>
            <h2>What happens next</h2>
            <ol className="steps">{NEXT.map(([step, more]) => <li key={step}><strong>{step}</strong> {more}</li>)}</ol>
            <p>Prefer email? Write to <a className="link break-words" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
          </section>
        </div>
      </section>
    </>
  );
}
