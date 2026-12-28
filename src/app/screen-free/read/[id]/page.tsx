import type { Metadata } from "next";
import Link from "next/link";
import { TRAYS, getTray } from "@/data/trays";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => TRAYS.map(({ id }) => ({ id }));
export const generateMetadata = async ({ params }: Props): Promise<Metadata> => ({ title: `Read aloud: ${getTray((await params).id)!.prophet}` });

/** Parent Guide mode: large, plain words and nothing that moves. It covers the rest of the site. */
export default async function ReadAloud({ params }: Props) {
  const t = getTray((await params).id)!;
  return (
    <div className="read-aloud">
      <div>
        <nav aria-label="Parent Guide"><Link href={`/screen-free/tray/${t.id}/`}>Close</Link><span>Waiting for a scholar&rsquo;s review</span></nav>
        <h1>{t.prophet}</h1>
        {t.story.map((l) => <p key={l.say}>{l.say}</p>)}
        <hr />
        <p>Ask, then wait: {t.question}</p>
        <nav aria-label="After the story"><Link href={`/screen-free/tray/${t.id}/`}>To the tray</Link></nav>
      </div>
    </div>
  );
}
