"use client";
import { useState } from "react";
import { CATEGORIES, type CategoryId, type Game } from "@/data/games";
import { GameBay } from "./GameBay";

/** The courtyard wall of games. Choosing a category lights its lantern. */
export function GameArcade({ games, playable }: { games: Game[]; playable: string[] }) {
  const [category, setCategory] = useState<CategoryId | "all">("all");
  const shown = category === "all" ? games : games.filter((g) => g.categories.includes(category));
  const tabs = [{ id: "all" as const, name: "All games" }, ...CATEGORIES];

  return (
    <section id="games" className="bg-[linear-gradient(#1f6273,#2a7a84_260px)] pt-2">
      <div className="wrap">
        <h2 className="text-[clamp(2rem,4vw,2.9rem)]">Explore realms and quests</h2>
        <div role="group" aria-label="Show games by category" className="mt-5 flex flex-wrap gap-2.5 pb-8">
          {tabs.map((t) => {
            const on = t.id === category;
            return (
              <button key={t.id} type="button" aria-pressed={on} onClick={() => setCategory(t.id)}
                className={`flex items-center gap-2 rounded-full border-2 py-1.5 pl-3 pr-4 font-display text-[1.05rem] font-semibold leading-none ${on ? "border-gold bg-night text-lamplight" : "border-transparent bg-night/55 text-linen hover:bg-night/80"}`}>
                <img src="/images/lamp.svg" alt="" width={15} height={31} className={on ? "drop-shadow-[0_0_7px_rgba(255,207,92,.95)]" : "opacity-60 grayscale"} />
                <span className="pt-1">{t.name}</span>
              </button>
            );
          })}
        </div>
        <p className="sr-only" aria-live="polite">{shown.length === 1 ? "1 game" : `${shown.length} games`}</p>
      </div>

      <div className="wall">
        <ul className={`wrap grid gap-x-7 gap-y-12 pb-20 pt-9 sm:grid-cols-2 md:grid-cols-3 ${shown.length > 5 ? "" : "xl:grid-cols-5 xl:gap-x-6"}`}>
          {shown.map((g) => (
            <li key={g.slug} className="flex"><GameBay game={g} playable={playable.includes(g.slug)} /></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
