"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import type { Game } from "@/data/games";
import { SHOW_PLANS } from "@/data/plans";
import { setPanel } from "@/lib/panel";
import { explorerName, useExplorer } from "@/lib/store";
import { Avatar } from "./Avatar";
import { Gem } from "./icons";
import { TipJar } from "./TipJar";

const BLOCK = "M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8";
const ICONS: Record<string, string> = {
  kanzquest: "M3 5c3-1 6-1 9 1 3-2 6-2 9-1v14c-3-1-6-1-9 1-3-2-6-2-9-1zM12 6v14",
  "lantern-race": "M13 2L5 14h6l-1 8 9-13h-6z",
  "sky-of-noor": "M12 3l2.500 6 6.500.500-5 4.300 1.600 6.200-5.600-3.500L6.400 20 8 13.800 3 9.500 9.500 9z",
  "quran-garden": "M12 21v-9M12 12c-5 0-7-3-7-7 5 0 7 3 7 7zM12 14c4 0 6-2 6-6-4 0-6 2-6 6z",
  "ramadan-bazaar": "M4 10h16v10H4zM3 10l2-6h14l2 6M9 20v-5h6v5",
  jannahcraft: "M4 21V10l8-6 8 6v11zM10 21v-6h4v6",
};
const RAIL = [
  ["Home", "#top", "M4 11l8-7 8 7v9H4zM10 20v-6h4v6"],
  ["Games", "#games", "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"],
  ["Move", "#move", "M12 3v4M5 8l7 2 7-2M12 10v5l-4 6M12 15l4 6"],
  ["Parents", "#parents", "M12 21C5 16 3 12 3 9a4.500 4.500 0 0 1 9-1 4.500 4.500 0 0 1 9 1c0 3-2 7-9 12z"],
];
const MOVES = [
  "Stand up tall like a palm tree for 20 seconds.",
  "Carry a pretend bucket of water across the room. Do not spill it!",
  "Sit down and row a boat for 10 big strokes.",
  "Reach up high and hang 5 pretend lanterns.",
];

const Icon = ({ d, className }: { d: string; className: string }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.1"><path d={d} /></svg>
);

/** The home page: a sunny block island, with the games in a bar like the blocks you carry in a game. */
export function BlockTown({ games, playable }: { games: Game[]; playable: string[] }) {
  const s = useExplorer();
  const [game, setGame] = useState(games[0]);
  const [move, setMove] = useState(0);
  const card = useRef<HTMLDivElement>(null);
  const ready = playable.includes(game.slug);

  function pick(g: Game) {
    setGame(g);
    card.current?.scrollIntoView({ block: "nearest" }); // On a phone the card is above the bar, out of sight.
  }

  return (
    <div id="top" className="bt bt-town">
      <nav aria-label="Main" className="bt-rail">
        {RAIL.map(([label, href, icon]) => <a key={label} href={href}><Icon d={icon} className="size-[30px]" />{label}</a>)}
        <button type="button" className="bt-rail-report" onClick={() => setPanel("report")}><Icon d="M8 9h8v10H8zM12 9v10M9 9V6h6v3M8 12H3M8 17H4M16 12h5M16 17h4" className="size-[30px]" />Report</button>
      </nav>

      <div className="flex min-w-0 flex-col">
        <header className="bt-pad flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-4">
          <p className="bt-display text-[1.65rem]">Noor&rsquo;s Lanterns</p>
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/avatar/" className="bt-btn"><Gem className="size-6" /><span className="tabular-nums">{s.gems.balance}</span> Noor Gems</Link>
            {s.name ? (
              <button type="button" className="bt-btn bt-blue !pl-2" onClick={() => setPanel("login")}><span className="size-9 bg-[#a9ddf2]"><Avatar look={s.look} view="head" className="size-full" /></span>{explorerName(s)}</button>
            ) : (
              <button type="button" className="bt-btn bt-blue" onClick={() => setPanel("login")}>Log in</button>
            )}
          </div>
        </header>

        <div className="bt-pad grid flex-1 items-center gap-x-6 gap-y-3 lg:grid-cols-[5fr_7fr]">
          <div>
            <h1>Pick a block and jump in.</h1>
            <div ref={card} aria-live="polite" className="bt-card mt-6">
              <h2>{game.title}</h2>
              <p className="mb-2 mt-1 font-bold text-[#2b6a2e]">{ready ? game.ages : `${game.waiting}, ${game.ages.toLowerCase()}`}</p>
              <p>{game.tagline}</p>
              {game === games[0] && <p className="mt-2 font-medium">Kanz means treasure, and the greatest treasure is patience and remembrance of Allah.</p>}
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
                <Link href={`/play/${game.slug}/`} className={ready ? "bt-btn bt-green bt-big" : "bt-btn"}>{ready ? "Play" : "Take a peek"}</Link>
                {game === games[0] && <a href="/play/kanzquestqa/" className="bt-link">VIP testers: open the full game</a>}
              </div>
            </div>
          </div>
          <img src="/images/block-town.svg" alt="A floating block island with a small masjid, houses, palm trees and a river" width={760} height={600} className="h-auto w-full" />
        </div>

        <section id="games" aria-label="Games" className="bt-pad pb-7 pt-2">
          <div className="bt-bar">
            {games.map((g) => (
              <button key={g.slug} type="button" aria-pressed={g === game} onClick={() => pick(g)}><Icon d={ICONS[g.slug] ?? BLOCK} className="size-12" />{g.title}</button>
            ))}
          </div>
        </section>

        <div className="bt-grass bt-pad grid gap-x-9 gap-y-8 md:grid-cols-2">
          <section id="move">
            <h2>Move break</h2>
            <p aria-live="polite" className="mb-4 mt-2 text-[1.25rem] font-medium">{MOVES[move]}</p>
            <button type="button" className="bt-btn" onClick={() => setMove((move + 1) % MOVES.length)}>Give me another</button>
          </section>
          <section id="parents">
            <h2>For parents</h2>
            <p className="mt-2 font-medium">No ads, no tracking and no open chat. Noor Gems are earned by playing and never sold. The prophets are never shown, and the people in the games have no faces.</p>
            {SHOW_PLANS && <p className="mt-2 font-medium">Paid plans appear only on the parent dashboard, behind a grown-up check.</p>}
            <Link href="/parents/" className="bt-btn mt-4">Open the parent dashboard</Link>
          </section>
          <TipJar className="text-linen md:col-span-2" />
        </div>
      </div>
    </div>
  );
}
