"use client";
import type { Game } from "@/data/games";
import { useExplorer } from "@/lib/store";
import { Gem } from "./icons";

export function QuestList({ game }: { game: Game }) {
  const done = useExplorer().quests[game.slug] ?? {};
  if (!game.quests.length)
    return (
      <div className="self-start rounded-[20px] border-2 border-dashed border-[#3b5c74] p-6">
        <h2 className="text-[1.6rem]">Quests</h2>
        <p className="mt-2">The quests in this game are still being made. They will pay Noor Gems like all the others.</p>
      </div>
    );
  return (
    <div>
      <h2 className="text-[1.6rem]">Quests and rewards</h2>
      <ul className="mt-3 divide-y-2 divide-[#1d3a54]">
        {game.quests.map((q) => {
          const finished = !!done[q.id];
          return (
            <li key={q.id} className="flex items-center gap-4 py-3">
              <img src="/images/lamp.svg" alt={finished ? "Finished" : "Not finished yet"} width={22} height={45} className={finished ? "drop-shadow-[0_0_8px_rgba(255,207,92,.9)]" : "opacity-55 grayscale"} />
              <span className="leading-snug"><span className="font-display text-[1.15rem] font-bold">{q.name}</span><span className="block text-mist">{q.learns}</span></span>
              <span className="ml-auto flex items-center gap-1.5 font-display text-[1.15rem] font-bold leading-none"><Gem className="size-5" /><span className="pt-1">{q.gems}</span></span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
