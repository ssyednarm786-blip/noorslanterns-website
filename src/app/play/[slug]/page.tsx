import type { Metadata } from "next";
import Link from "next/link";
import { Difficulty } from "@/components/Difficulty";
import { NextQuests } from "@/components/NextQuests";
import { PlayerView } from "@/components/PlayerView";
import { QuestList } from "@/components/QuestList";
import { GAMES, getGame } from "@/data/games";
import { isPlayable } from "@/lib/playable";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => GAMES.map((g) => ({ slug: g.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const game = getGame((await params).slug)!;
  return { title: game.title, description: game.tagline };
}

export default async function PlayPage({ params }: Props) {
  const game = getGame((await params).slug)!;
  const at = GAMES.indexOf(game);
  const others = [...GAMES.slice(at + 1), ...GAMES.slice(0, at)];

  return (
    <>
      <PlayerView game={game} playable={isPlayable(game.slug)} />

      <div className="wrap grid items-start gap-6 pt-4 lg:grid-cols-2">
        <div className="grid gap-6">
          <section className="card">
            <h2>About {game.title}</h2>
            <p className="mt-3">{game.description}</p>
            <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
              <dt className="font-bold">For</dt><dd>{game.players}</dd>
              <dt className="font-bold">Difficulty</dt><dd><Difficulty level={game.difficulty} /><span className="mt-0.5 block text-soft">{game.difficultyNote}</span></dd>
            </dl>
          </section>
          <section className="card">
            <h2>What it teaches, for parents</h2>
            <ul className="mt-3 grid list-disc gap-2 pl-6 marker:text-link">{game.goals.map((g) => <li key={g}>{g}</li>)}</ul>
            {game.slug === "kanzquest" && <p className="mt-4">Prefer it quieter? <Link className="link" href="/calm/">Calm Mode</Link> has no gems, timers or pop-ups, and the <Link className="link" href="/screen-free/">Screen-Free activities</Link> need no screen.</p>}
          </section>
        </div>
        <QuestList game={game} />
      </div>

      <NextQuests games={others} playable={others.filter((g) => isPlayable(g.slug)).map((g) => g.slug)} />
    </>
  );
}
