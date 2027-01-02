"use client";
import { useState } from "react";
import type { Quest } from "@/data/games";
import { useExplorer } from "@/lib/store";
import { Check } from "../icons";

const FEW = 7;

/** The quests of a game, and the golden beads each one gives: a bar is ten beads. A long list starts short. */
export function BeadList({ slug, quests }: { slug: string; quests: Quest[] }) {
  const done = useExplorer().quests[slug] ?? {};
  const [all, setAll] = useState(quests.length <= FEW + 2);
  return (
    <div>
      <ul className="beads-list">
        {(all ? quests : quests.slice(0, FEW)).map((q) => (
          <li key={q.id}>
            <strong>{q.name}{done[q.id] && <small><Check className="size-4" />Finished</small>}</strong>
            <span>{q.learns}</span>
            <span role="img" aria-label={`${q.gems} beads`} className="bars">{Array.from({ length: q.gems / 10 }, (_, i) => <i key={i} />)}</span>
          </li>
        ))}
      </ul>
      {!all && <button type="button" className="btn" onClick={() => setAll(true)}>Show all {quests.length}</button>}
    </div>
  );
}
