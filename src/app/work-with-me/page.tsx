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
  ["This website", "I direct and design it, and AI writes the code. It has four games for families and one for adults, all ready to play."],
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
    <div className="wrap pb-16 pt-6">
      <div className="grid items-center gap-x-14 gap-y-8 lg:grid-cols-[7fr_5fr]">
        <div className="max-w-[42rem]">
          <h1>Give the boring work to a bot.</h1>
          <p className="mt-5 text-[1.25rem] text-pretty">I&rsquo;m the founder, director and designer of Noor&rsquo;s Lanterns, and my background is in IT, as an automation engineer. I help businesses find the work AI can take over, then set it up. I also teach people how to use AI themselves.</p>
          <p className="mt-4 text-pretty">Every bot is tested before you rely on it. Testing software is my background, and AI can sound sure even when it&rsquo;s wrong.</p>
        </div>
        <div className="relative hidden aspect-[6/5] w-full lg:block">
          <div className="plot"><img src="/images/work-bot.svg" alt="A block robot carrying a tall stack of paperwork past a tray marked done." width={720} height={600} /></div>
        </div>
      </div>

      <section aria-labelledby="prices" className="card mt-9">
        <h2 id="prices">Starting prices</h2>
        <dl className="mt-4 grid gap-x-8 gap-y-5 md:grid-cols-3">
          {PRICES.map(({ name, from, what }) => (
            <div key={name}>
              <dt className="font-bold">{name}</dt>
              <dd className="mt-1"><span className="text-soft">Starts at </span><strong className="text-[1.7rem] leading-tight">${from.toLocaleString("en-US")}</strong></dd>
              <dd className="mt-1 text-pretty">{what}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 text-pretty text-soft">Your price depends on the work. You see it in writing before anything starts.</p>
      </section>

      <div className="mt-9 grid items-start gap-x-8 gap-y-8 lg:grid-cols-[7fr_4fr]">
        <div><WorkForm /></div>
        <div className="grid gap-5 lg:sticky lg:top-5">
          <section className="card">
            <h2>What I&rsquo;ve made</h2>
            <dl className="mt-3 grid gap-3">
              {MADE.map(([name, what]) => <div key={name}><dt className="font-bold">{name}</dt><dd className="text-pretty">{what}</dd></div>)}
            </dl>
          </section>
          <section className="card">
            <h2>What happens next</h2>
            <ol className="mt-3 grid list-decimal gap-3 pl-6 marker:font-bold">
              {NEXT.map(([step, more]) => <li key={step} className="text-pretty"><strong>{step}</strong> {more}</li>)}
            </ol>
            <p className="mt-4">Prefer email? Write to <a className="link break-words" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
