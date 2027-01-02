import type { Metadata } from "next";
import Link from "next/link";
import { PrintButton } from "@/components/screen-free/PrintButton";
import { Review } from "@/components/screen-free/Review";
import { Thing } from "@/components/screen-free/Things";
import { AGE, TRAYS, getTray } from "@/data/trays";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => TRAYS.map(({ id }) => ({ id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = getTray((await params).id)!;
  return { title: `Lantern Tray: ${t.prophet}`, description: t.goal };
}

export default async function TrayPage({ params }: Props) {
  const t = getTray((await params).id)!;
  const next = TRAYS[(TRAYS.indexOf(t) + 1) % TRAYS.length];
  return (
    <article className="quiet-page quiet-tray">
      <p className="no-print"><Link href="/screen-free/">Back to Screen-Free</Link></p>
      <header className="quiet-hero">
        <div>
          <p className="quiet-soft">Lantern Tray: {t.prophet}</p>
          <h1>{t.title}</h1>
          <dl className="quiet-facts">
            <dt>Age</dt><dd>{AGE}</dd>
            <dt>Goal</dt><dd>{t.goal}</dd>
          </dl>
          <div className="quiet-buttons no-print">
            <Link className="btn btn-blue" href={`/screen-free/read/${t.id}/`}>Read the story aloud</Link>
            <PrintButton>Print this tray</PrintButton>
          </div>
        </div>
        <div className="quiet-still" aria-hidden="true">{t.things.map((id) => <Thing key={id} id={id} />)}</div>
      </header>

      <section>
        <h2>The story</h2>
        <div className="quiet-story">
          {t.story.map((l) => <p key={l.say}>{l.say}{l.from && <small>{l.from.map((s, i) => <span key={s.href}>{i > 0 && ", "}<a href={s.href} target="_blank" rel="noreferrer">{s.label}</a></span>)}</small>}</p>)}
        </div>
        <Review />
        {t.forParents && <p><strong>For you, not for reading aloud.</strong> {t.forParents}</p>}
      </section>

      <div className="quiet-two">
        <section><h2>Materials at home</h2><ul className="quiet-list">{t.materials.map((m) => <li key={m}>{m}</li>)}</ul></section>
        <section><h2>Setup, before the child comes</h2><ol className="quiet-list">{t.setup.map((m) => <li key={m}>{m}</li>)}</ol></section>
      </div>
      <section className="quiet-safety"><h2>Safety notes</h2><ul>{t.safety.map((s) => <li key={s.what}><strong>{s.what}.</strong> {s.how}</li>)}</ul></section>
      <section id="hands"><h2>Steps</h2><ol className="quiet-list">{t.steps.map((m) => <li key={m}>{m}</li>)}</ol></section>
      <section><h2>Tidying up</h2><p>{t.tidy}</p></section>
      <section><h2>How the child self-corrects</h2><p>{t.corrects}</p></section>
      <div className="quiet-two">
        <section><h2>One open question</h2><p className="quiet-question">{t.question}</p><p>{t.questionNote}</p></section>
        <section><h2>A real-life good deed</h2><p>{t.deed}</p></section>
      </div>
      <section><h2>Respect</h2><p>We never draw, model or act out a prophet, so please add no figures to this tray. The story has Allah&rsquo;s name in it: keep the page off the floor and out of the bin.</p></section>
      <details className="no-print"><summary>Where we made the story simpler</summary><ul className="quiet-list">{t.review.map((r) => <li key={r}>{r}</li>)}</ul></details>
      <p className="no-print">Next tray: <Link href={`/screen-free/tray/${next.id}/`}>{next.prophet}, {next.title.toLowerCase()}</Link></p>
    </article>
  );
}
