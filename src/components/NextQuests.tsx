import type { Game } from "@/data/games";
import { GameBar } from "./GameBar";

export const NextQuests = (props: { games: Game[]; playable: string[] }) => (
  <section className="wrap pb-14 pt-12">
    <h2 className="mb-4 text-[2.2rem]">Next quest</h2>
    <GameBar {...props} />
  </section>
);
