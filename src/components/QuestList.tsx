"use client";
import type { Game } from "@/data/games";
import { useExplorer } from "@/lib/store";
import { Gem } from "./icons";

export function QuestList({ game }: { game: Game }) {
  const done = useExplorer().quests[game.slug] ?? {};
  return (
    <section className="card">
      <h2>Quests and rewards</h2>
      {game.quests.length ? <ul className="mt-3 divide-y-2 divide-tint">
        {game.quests.map((q) => {
          const finished = !!done[q.id];
          return (
            <li key={q.id} className="flex items-center gap-4 py-3">
              <img src="/images/lamp.svg" alt={finished ? "Finished" : "Not finished yet"} width={22} height={45} className={finished ? "drop-shadow-[0_0_7px_#f5c542]" : "opacity-45 grayscale"} />
              <span className="leading-snug"><span className="font-extrabold">{q.name}</span><span className="block text-soft">{q.learns}</span></span>
              <span className="ml-auto flex items-center gap-1.5 font-extrabold tabular-nums"><Gem className="size-5" />{q.gems}<span className="sr-only"> Noor Gems</span></span>
            </li>
          );
        })}
      </ul> : <p className="mt-2">The quests in this game are still being made. They will pay Noor Gems like all the others.</p>}
    </section>
  );
}
