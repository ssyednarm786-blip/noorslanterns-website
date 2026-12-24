import type { Metadata } from "next";
import { NextQuests } from "@/components/NextQuests";
import { PlayerView } from "@/components/PlayerView";
import { QuestList } from "@/components/QuestList";
import { Difficulty } from "@/components/GameBay";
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
  const playable = isPlayable(game.slug);
  const at = GAMES.indexOf(game);
  const others = [...GAMES.slice(at + 1), ...GAMES.slice(0, at)];

  return (
    <>
      <PlayerView game={game} playable={playable} />

      <section className="bg-panel py-12 sm:py-14">
        <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1fr]">
          <div>
            <h2 className="text-[2rem]">About {game.title}</h2>
            <p className="mt-3">{game.description}</p>
            <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
              <dt className="font-bold text-lamplight">For</dt><dd>{game.ages}, {game.players}</dd>
              <dt className="font-bold text-lamplight">Difficulty</dt><dd><Difficulty level={game.difficulty} /><span className="mt-0.5 block text-mist">{game.difficultyNote}</span></dd>
            </dl>
            <h2 className="mt-10 text-[1.6rem]">What it teaches, for parents</h2>
            <ul className="mt-3 grid list-disc gap-2 pl-6 marker:text-gold">
              {game.goals.map((g) => <li key={g}>{g}</li>)}
            </ul>
          </div>
          <QuestList game={game} />
        </div>
      </section>

      <NextQuests games={others} playable={others.filter((g) => isPlayable(g.slug)).map((g) => g.slug)} />
    </>
  );
}
