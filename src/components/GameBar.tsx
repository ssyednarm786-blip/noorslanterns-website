import Link from "next/link";
import type { Game } from "@/data/games";
import { Lock } from "./icons";

const BLOCK = "M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8";
const ICONS: Record<string, string> = {
  kanzquest: "M3 5c3-1 6-1 9 1 3-2 6-2 9-1v14c-3-1-6-1-9 1-3-2-6-2-9-1zM12 6v14",
  "lantern-race": "M13 2L5 14h6l-1 8 9-13h-6z",
  "lava-leap": "M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-4 3-6 0 2 1 3 2 3 1-3 0-6 1-9zM12 21c-2 0-3-1-3-3s2-2 3-4c1 2 3 2 3 4s-1 3-3 3z",
  "sky-of-noor": "M12 3l2.500 6 6.500.500-5 4.300 1.600 6.200-5.600-3.500L6.400 20 8 13.800 3 9.500 9.500 9z",
  "quran-garden": "M12 21v-9M12 12c-5 0-7-3-7-7 5 0 7 3 7 7zM12 14c4 0 6-2 6-6-4 0-6 2-6 6z",
  "ramadan-bazaar": "M4 10h16v10H4zM3 10l2-6h14l2 6M9 20v-5h6v5",
  jannahcraft: "M4 21V10l8-6 8 6v11zM10 21v-6h4v6",
  "before-the-bridge": "M2 19V9M22 19V9M2 13h20M5 19c1-4 3-6 7-6s6 2 7 6M8 9v4M16 9v4M12 9v4",
};

export const Icon = ({ d, className }: { d: string; className: string }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.1"><path d={d} /></svg>
);
/** A game's own drawing. A new game gets a block until it has one in ICONS. */
export const GameIcon = ({ slug }: { slug: string }) => <Icon d={ICONS[slug] ?? BLOCK} className="size-12" />;

/** Under the name of a game that is not for children. */
export const AdultsOnly = ({ game }: { game: Game }) => game.adultsOnly ? <span className="-mt-1.5 flex items-center gap-1 font-medium"><Lock className="size-4" />Adults only</span> : null;

/** The other games, at the foot of a game's page. The home page has its own bar, where a game is picked first. */
export const GameBar = ({ games, playable }: { games: Game[]; playable: string[] }) => (
  <nav aria-label="Other games" className="bar">
    {games.map((g) => (
      <Link key={g.slug} href={`/play/${g.slug}/`}><GameIcon slug={g.slug} />{g.title}<AdultsOnly game={g} />{!playable.includes(g.slug) && <span className="sr-only">, {g.waiting.toLowerCase()}</span>}</Link>
    ))}
  </nav>
);
