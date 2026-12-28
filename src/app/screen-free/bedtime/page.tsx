import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { Bedtime } from "@/components/screen-free/Bedtime";
import { Review } from "@/components/screen-free/Review";
import { TRAYS, aloud } from "@/data/trays";

export const metadata: Metadata = { title: "Audio bedtime", description: "The screen goes black while a story of a prophet plays, and then there is silence." };

/** A recording is used as soon as it is in public/audio/bedtime, named after the story: adam.mp3, nuh.mp3, hud.mp3, yunus.mp3 */
const recording = (id: string) => existsSync(join(process.cwd(), "public", "audio", "bedtime", `${id}.mp3`)) ? `/audio/bedtime/${id}.mp3` : undefined;

export default function BedtimePage() {
  // The last line of a tray's story leads to the activity, so at bedtime it is left out.
  const stories = TRAYS.map((t) => ({ id: t.id, name: t.prophet, lines: t.story.slice(0, -1).map((l) => aloud(l.say)), recording: recording(t.id) }));
  return (
    <div className="quiet-page">
      <p><Link href="/screen-free/">Back to Screen-Free</Link></p>
      <h1>Audio bedtime</h1>
      <p className="quiet-lead">Choose the stories, press start, and put the phone face down. The screen goes black, the stories play once, and then it is quiet.</p>
      <Bedtime stories={stories} />
      <Review />
      <h2>Good to know</h2>
      <ul className="quiet-list">
        <li>Touch the black screen twice to stop.</li>
        <li>Leave the phone unlocked. It stays awake for the stories, and can go to sleep by itself afterwards.</li>
        <li>For now, your phone or computer&rsquo;s own voice reads the stories, so it may sound a little like a polite lift. A real voice is planned.</li>
        <li>Turn on Do Not Disturb, or a message will join the story.</li>
      </ul>
    </div>
  );
}
