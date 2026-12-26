import type { Game } from "@/data/games";
import { Shelf } from "./Shelf";

/** The other games, on a shelf at the foot of a game's page. */
export const NextQuests = (props: { games: Game[]; playable: string[] }) => (
  <section className="wrap grid items-end gap-x-14 gap-y-6 pt-14 md:grid-cols-2">
    <div className="md:pb-14">
      <h2 className="text-[2.1rem]">Next quest</h2>
      <p className="mt-2 text-[1.1em]">Pull another book off the shelf.</p>
    </div>
    <Shelf {...props} />
  </section>
);
