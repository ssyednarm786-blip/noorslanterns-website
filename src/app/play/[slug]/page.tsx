import type { Metadata } from "next";
import Link from "next/link";
import { BeadList } from "@/components/play/BeadList";
import { PlayerView } from "@/components/play/PlayerView";
import { GAMES, getGame } from "@/data/games";
import { TRAYS } from "@/data/shelf";
import { isPlayable } from "@/lib/playable";

type Props = { params: Promise<{ slug: string }> };
const LEVELS = { 1: "Gentle", 2: "Medium", 3: "Tricky" };

export const dynamicParams = false;
export const generateStaticParams = () => GAMES.map((g) => ({ slug: g.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const game = getGame((await params).slug)!;
  return { title: game.title, description: game.tagline };
}

/** A game's page: the game in its tray, and under it how to play, what to do with real hands, the beads and what it teaches. */
export default async function PlayPage({ params }: Props) {
  const game = getGame((await params).slug)!;
  const tray = TRAYS[game.slug];
  return (
    <>
      <PlayerView game={game} playable={isPlayable(game.slug)} />

      <section className="band band-tint two">
        <div>
          <h2>On the screen</h2>
          <p>{game.description}</p>
          <p><strong>For:</strong> {game.players}</p>
          <p><strong>{LEVELS[game.difficulty]}:</strong> {game.difficultyNote}</p>
          {game.slug === "kanzquest" && <p>Prefer it quieter? <Link className="link" href="/calm/">Calm Mode</Link> has no beads, timers or pop-ups.</p>}
        </div>
        {game.howToPlay.length > 0 && <div>
          <h2>How to play</h2>
          <ol className="steps">{game.howToPlay.map((step) => <li key={step}>{step}</li>)}</ol>
        </div>}
      </section>

      {tray?.hands && (
        <section className="in-hands">
          <div><img src={tray.photo} alt={tray.alt} width={1800} height={1000} loading="lazy" /></div>
          <div>
            <h2>In your hands</h2>
            <p>{tray.hands.how}</p>
            <p>A grown-up stays nearby. <Link className="link" href="/screen-free/">More to do without a screen</Link></p>
          </div>
        </section>
      )}

      {game.quests.length > 0 && (
        <section className="band beads">
          <div>
            <h2>Beads to earn</h2>
            <p>Each bar is ten golden beads. Finish a quest for the first time and its bars join your string.</p>
          </div>
          <BeadList slug={game.slug} quests={game.quests} />
        </section>
      )}

      <section className="band band-white beads">
        <div><h2>What it teaches</h2><p>For parents, in plain words.</p></div>
        <ul className="dots">{game.goals.map((g) => <li key={g}>{g}</li>)}</ul>
      </section>

      <section className="band finished">
        <div>
          <h2>Finished?</h2>
          <p>{tray ? "Put the tray back on the shelf. Then choose again, or stop for today. Nothing starts by itself." : "Take your time. Nothing starts by itself."}</p>
        </div>
        <div>
          <a href="/" className="btn btn-blue">{tray ? "Put the tray back" : "Back to the shelf"}</a>
          {tray && <a href="/#move" className="btn">Take a move break</a>}
        </div>
      </section>
    </>
  );
}
