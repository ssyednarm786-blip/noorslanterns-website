import type { Metadata } from "next";
import Link from "next/link";
import { PrintButton } from "@/components/screen-free/PrintButton";
import { Review } from "@/components/screen-free/Review";
import { Thing } from "@/components/screen-free/Things";
import lists from "@/data/screen-free-lists.json";
import { CARDS } from "@/data/trays";

type Sheet = "matching" | "timeline" | "names";
type Props = { params: Promise<{ sheet: Sheet }> };

const SHEETS: Record<Sheet, { title: string; intro: string; steps: string[]; safety: string }> = {
  matching: {
    title: "Matching cards",
    intro: "Nine everyday things, three ways: a picture with its name, the picture alone, and the name alone. The cards with both show the child whether a match is right.",
    steps: [
      "Print the three pages on thick paper and cut along the lines.",
      "Ages 3 to 4: put a real spoon on the picture of a spoon. Real things first, always.",
      "Ages 4 to 5: match each picture to the card that has the picture and the name.",
      "Ages 5 to 6: put the name under the picture, then check with the card that has both.",
      "To finish, stack the three sets and put them back in their basket.",
    ],
    safety: "An adult does the cutting. The cards are too large to swallow whole, but keep them from any child who still chews paper.",
  },
  timeline: {
    title: "Prophets timeline",
    intro: "The 25 prophets named in the Quran, peace be upon them, as cards to put in order. For ages 6 and up.",
    steps: [
      "Print the cards and the control strip on thick paper. Cut out the cards, and keep the strip whole.",
      "Lay a long ribbon on a table, or fix a string along a wall at the child’s height.",
      "Mix up five cards and put them in order. Add more on another day. Nobody has to do all 25 at once.",
      "The child checks the order against the control strip.",
      "To finish, stack the cards in order and roll up the ribbon.",
    ],
    safety: "Fix the string at both ends, never at neck height, and take it down when nobody is using it. Pegs are a choking hazard for children under 3.",
  },
  names: {
    title: "99 Names bead chain cards",
    intro: "A chain of 99 beads, with a card for each Name of Allah a child has learned. For ages 6 and up. All 99 cards are here, 12 on a page, so you can print one page at a time.",
    steps: [
      "Thread 99 wooden beads on a strong cord: three groups of 33, each in its own colour. Tie a firm knot after each group.",
      "Print the cards on thick paper, cut them out, and punch the small circle at the top.",
      "Learn one Name. Read its meaning, and try the small good deed on the card.",
      "Count along the chain to the number on the card, and hang the card there. The number shows the child whether it is in the right place.",
      "To finish, lay the chain in its box. Keep the cards somewhere clean and high up.",
    ],
    safety: "Beads are a choking hazard, so keep the chain away from children under 3 and anyone who puts things in their mouth. A long cord can also catch around a neck: it is for the table, and never to be worn.",
  },
};

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(SHEETS).map((sheet) => ({ sheet }));
export const generateMetadata = async ({ params }: Props): Promise<Metadata> => ({ title: `Print: ${SHEETS[(await params).sheet].title}` });

const cut = <T,>(list: T[], size: number) => Array.from({ length: Math.ceil(list.length / size) }, (_, i) => list.slice(i * size, i * size + size));
const Paper = ({ title, note, children }: { title: string; note?: string; children: React.ReactNode }) => (
  <section className="paper" aria-label={title}><p className="paper-top"><span>{title}</span><span>{note}</span></p>{children}</section>
);
const DRAFT = "In our own plain words";
const honour = (id: string) => (id === "muhammad" ? "ﷺ" : "(AS)");

function Matching() {
  return <>
    <Paper title="Matching cards: picture and name">
      <div className="cards cards-9">{CARDS.map((c) => <div key={c.id}><Thing id={c.id} /><b>{c.name}</b></div>)}</div>
    </Paper>
    <Paper title="Matching cards: picture">
      <div className="cards cards-9">{CARDS.map((c) => <div key={c.id}><Thing id={c.id} name={`A picture of: ${c.name}`} /></div>)}</div>
    </Paper>
    <Paper title="Matching cards: name">
      <div className="cards cards-words">{CARDS.map((c) => <div key={c.id}><b>{c.name}</b></div>)}</div>
    </Paper>
  </>;
}

function Timeline() {
  return <>
    {cut(lists.prophets, 15).map((page, i) => (
      <Paper key={i} title={`Prophets timeline: cards, page ${i + 1} of 2`} note={DRAFT}>
        <div className="cards cards-15">{page.map((p) => <div key={p.id}><span className="arabic" lang="ar" dir="rtl">{p.arabic}</span><b>{p.name} <span className="whitespace-nowrap">{honour(p.id)}</span></b></div>)}</div>
      </Paper>
    ))}
    <Paper title="Prophets timeline: control strip" note={DRAFT}>
      <ol className="strip">{lists.prophets.map((p) => <li key={p.id}><b>{p.name} {honour(p.id)}</b><span className="arabic" lang="ar" dir="rtl">{p.arabic}</span></li>)}</ol>
      <p className="paper-note">For the grown-up: this is the order KanzQuest uses. It has no dates, because the Quran gives none. Some prophets lived at the same time, and for a few the order is not certain. Allah knows best.</p>
    </Paper>
  </>;
}

function Names() {
  return <>
    {cut(lists.names, 12).map((page, i, all) => (
      <Paper key={i} title={`99 Names bead chain cards, page ${i + 1} of ${all.length}`} note={DRAFT}>
        <div className="cards cards-12">{page.map((n) => <div key={n.n}><i aria-hidden="true" /><small>{n.n}</small><span className="arabic" lang="ar" dir="rtl">{n.arabic}</span><b>{n.latin}</b><span>{n.meaning}</span><em>{n.mission}</em></div>)}</div>
      </Paper>
    ))}
  </>;
}

export default async function PrintSheet({ params }: Props) {
  const { sheet } = await params;
  const s = SHEETS[sheet];
  return (
    <div className="quiet-page quiet-print">
      <div className="no-print">
        <p><Link href="/screen-free/">Back to Screen-Free</Link></p>
        <h1>{s.title}</h1>
        <p className="quiet-lead">{s.intro}</p>
        <div className="quiet-buttons"><PrintButton>Print the {sheet === "names" ? "cards" : "pages"}</PrintButton></div>
        <p className="quiet-soft">The pages fit A4 and US Letter. In the print window, choose 100% or &ldquo;actual size&rdquo;, and turn background graphics on.</p>
        <h2>How to use them</h2>
        <ol className="quiet-list">{s.steps.map((x) => <li key={x}>{x}</li>)}</ol>
        <div className="quiet-safety"><h2>Safety notes</h2><p>{s.safety}</p></div>
        {sheet === "timeline" && <Review>The Quran does not list the prophets in one order, so this is the order usually given in books of their stories. Found a mistake? Please tell us.</Review>}
        {sheet === "names" && <Review>That Allah has ninety-nine Names is in Sahih al-Bukhari (2736). The cards follow the best-known list, from Jami at-Tirmidhi (3507). That list is graded weak, and some lists are a little different. Al-Ahad, card 67, is not in it. It comes from Surah Al-Ikhlas (112:1). Found a mistake? Please tell us.</Review>}
        {sheet !== "matching" && <p>These cards carry Allah&rsquo;s Names or the names of His prophets. Keep them off the floor and out of the bin.</p>}
        <h2>The pages</h2>
      </div>
      <div className="papers">{sheet === "matching" ? <Matching /> : sheet === "timeline" ? <Timeline /> : <Names />}</div>
    </div>
  );
}
