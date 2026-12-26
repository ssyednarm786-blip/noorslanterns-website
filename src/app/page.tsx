import { BlockTown } from "@/components/BlockTown";
import { GAMES } from "@/data/games";
import { isPlayable } from "@/lib/playable";

export default function Home() {
  return <BlockTown games={GAMES} playable={GAMES.filter((g) => isPlayable(g.slug)).map((g) => g.slug)} />;
}
