import Link from "next/link";
import type { Game } from "@/data/games";
import { ArchWindow } from "./SvgDefs";

const LEVELS = ["", "Gentle", "Medium", "Tricky"];

export function Difficulty({ level }: { level: 1 | 2 | 3 }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className="flex gap-0.5" aria-hidden="true">
        {[1, 2, 3].map((n) => (
          <img key={n} src="/images/lamp.svg" alt="" width={12} height={25} className={n <= level ? "" : "opacity-40 grayscale"} />
        ))}
      </span>
      {LEVELS[level]}
    </span>
  );
}

/** One arch in the wall: a window into a game, with the facts below it. */
export function GameBay({ game, playable }: { game: Game; playable: boolean }) {
  return (
    <Link href={`/play/${game.slug}/`} className="group flex w-full flex-col no-underline">
      <span className="relative block">
        <ArchWindow className="aspect-[10/11] w-full" dim={!playable}>
          <img src={game.image} alt={game.imageAlt} width={720} height={720} loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100" />
        </ArchWindow>
        <img src="/images/lamp.svg" alt="" width={28} height={57}
          className={`absolute left-1/2 top-[4.5%] -translate-x-1/2 ${playable ? "drop-shadow-[0_0_14px_rgba(255,207,92,1)]" : "brightness-75 grayscale"}`} />
        {!playable && (
          <span className="absolute bottom-3 left-3 rounded-full bg-night px-3.5 pb-1 pt-2 font-display text-[1rem] font-semibold leading-none text-lamplight">{game.waiting}</span>
        )}
      </span>
      <span className="mt-4 block font-display text-[1.55rem] font-extrabold leading-tight text-lamplight group-hover:text-gold">{game.title}</span>
      <span className="mt-1 block leading-snug">{game.tagline}</span>
      <span className="mb-5 mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[1.0625rem] text-mist">
        <span className="rounded-md bg-night px-2 py-0.5 font-bold text-linen">{game.ages}</span>
        <Difficulty level={game.difficulty} />
        <span>{game.players}{game.quests.length > 0 && `, ${game.quests.length} quests`}</span>
      </span>
      <span className={`btn mt-auto self-start text-[1.1rem] ${playable ? "btn-gold" : "bg-transparent"}`}>{playable ? "Play now" : "Take a peek"}</span>
    </Link>
  );
}
