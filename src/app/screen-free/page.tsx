import type { Metadata } from "next";
import Link from "next/link";
import { Review } from "@/components/screen-free/Review";
import { Thing } from "@/components/screen-free/Things";
import { BY_AGE, TRAYS } from "@/data/trays";

export const metadata: Metadata = { title: "Screen-Free", description: "Montessori-inspired activities about the stories of the prophets, for small hands and real objects. No screen for the child." };

const HOW = [
  ["Choose a tray", "Read it on your phone or print it. Then put the phone away."],
  ["Set it out", "Use what you already have at home. Show it once, slowly, with few words."],
  ["Step back", "Your child chooses, repeats and stops when they like. Finishing means tidying up together."],
];

export default function ScreenFree() {
  return (
    <div className="quiet-page">
      <header className="quiet-hero">
        <div>
          <h1>Screen-Free</h1>
          <p className="quiet-lead">Welcome. If you would rather your child did not play on a computer, this page is for you. We make a computer game, and we think that is a very reasonable thing to want.</p>
          <p>Here are the stories of the prophets, peace be upon them, with things to hold, sort and match. The activities are Montessori-inspired: one skill at a time, at your child&rsquo;s own pace, with no points and no prizes. Families of every faith are welcome.</p>
        </div>
        <div className="quiet-still" aria-hidden="true"><Thing id="bowl" /><Thing id="leaf" /><Thing id="spoon" /></div>
      </header>

      <section>
        <h2>How it works</h2>
        <ol className="quiet-how">{HOW.map(([name, how]) => <li key={name}><h3>{name}</h3><p>{how}</p></li>)}</ol>
      </section>

      <section id="trays">
        <h2>Lantern Trays</h2>
        <p>Four short stories, each with one activity. For ages 3 to 6, with a grown-up nearby.</p>
        <ul className="quiet-trays">
          {TRAYS.map((t) => (
            <li key={t.id}><Link href={`/screen-free/tray/${t.id}/`}>
              <span className="quiet-things" aria-hidden="true">{t.things.slice(0, 2).map((id) => <Thing key={id} id={id} />)}</span>
              <span><strong>{t.prophet}</strong><span>{t.title}</span><small>{t.skill}</small></span>
            </Link></li>
          ))}
        </ul>
        <Review>The stories are in our own plain words, and every story point shows its source. Found a mistake? Please tell us.</Review>
      </section>

      <section>
        <h2>Activities by age</h2>
        <div className="quiet-ages">
          {BY_AGE.map(({ age, screen, ideas }) => (
            <div key={age}>
              <h3>Ages {age}</h3>
              <p className="quiet-soft">{screen}</p>
              <ul>{ideas.map((i) => <li key={i.name}>{i.href ? <Link href={i.href}>{i.name}</Link> : <strong>{i.name}</strong>}<p>{i.how}</p></li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2>To print</h2>
        <ul className="quiet-links">
          <li><Link href="/screen-free/print/matching/">Matching cards</Link></li>
          <li><Link href="/screen-free/print/timeline/">Prophets timeline</Link></li>
          <li><Link href="/screen-free/print/names/">99 Names bead chain cards</Link></li>
        </ul>
        <p className="quiet-soft">They fit both A4 and US Letter paper.</p>
      </section>

      <section>
        <h2>A few things we keep to</h2>
        <ul className="quiet-list">
          <li>We never draw, model or act out a prophet or an angel. There are no people in these pictures at all.</li>
          <li>We write (AS) after a prophet&rsquo;s name. It is short for alayhis salam, &ldquo;peace be upon him&rdquo;.</li>
          <li>Pages with Allah&rsquo;s name or a story from the Quran are best kept off the floor and out of the bin.</li>
          <li>We are Montessori-inspired. We are not a Montessori school, and nobody here will inspect your shelves.</li>
        </ul>
      </section>
    </div>
  );
}
