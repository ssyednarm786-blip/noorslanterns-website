import Link from "next/link";
import type { Game } from "@/data/games";

/** The cover and band of each game's book. A new game gets the last pair until it has its own. */
const COVERS: Record<string, [string, string]> = {
  kanzquest: ["#2b4a8c", "#d9a441"],
  "lantern-race": ["#a8482f", "#f0b08e"],
  "quran-garden": ["#2f6b4a", "#8fc7a4"],
  "sky-of-noor": ["#5b3f8c", "#bca5e3"],
  "ramadan-bazaar": ["#8a3a5e", "#e3a0bd"],
  jannahcraft: ["#1f6a78", "#8ccbd6"],
  "before-the-bridge": ["#3a3350", "#f0c060"],
  new: ["#5c4a3a", "#e0c98a"],
};
const HEIGHTS = [250, 222, 236, 212, 244, 216];

/** How a game looks as a book. A book that is pulled out stands taller than the rest. */
export function bookLook(slug: string, at: number, out = false): React.CSSProperties {
  const [cover, band] = COVERS[slug] ?? COVERS.new;
  return { height: out ? 268 : HEIGHTS[at % HEIGHTS.length], background: cover, boxShadow: `inset 0 14px 0 ${band}, inset 0 -14px 0 ${band}` };
}

/** The games as books to open. The home page has its own shelf, where a book is pulled out first. */
export function Shelf({ games, playable }: { games: Game[]; playable: string[] }) {
  return (
    <nav aria-label="Other games" className="shelf">
      {games.map((g, i) => (
        <Link key={g.slug} href={`/play/${g.slug}/`} className="book" style={bookLook(g.slug, i)}>
          <span>{g.title}</span>{!playable.includes(g.slug) && <span className="sr-only">, {g.waiting.toLowerCase()}</span>}
        </Link>
      ))}
    </nav>
  );
}
