import { QuietNook } from "@/components/QuietNook";
import { GAMES } from "@/data/games";
import { isPlayable } from "@/lib/playable";

export default function Home() {
  return <QuietNook games={GAMES} playable={GAMES.filter((g) => isPlayable(g.slug)).map((g) => g.slug)} />;
}
