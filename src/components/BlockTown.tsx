"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import type { Game } from "@/data/games";
import { POLICIES_UPDATED } from "@/data/legal";
import { SHOW_PLANS } from "@/data/plans";
import { subscribeLink } from "@/lib/subscribe";
import { setRoom, useExplorer } from "@/lib/store";
import { AdultsOnly, GameIcon } from "./GameBar";
import { WhyFree } from "./WhyFree";

const MOVES = [
  "Stand up tall like a palm tree for 20 seconds.",
  "Carry a pretend bucket of water across the room. Do not spill it!",
  "Sit down and row a boat for 10 big strokes.",
  "Reach up high and hang 5 pretend lanterns.",
];
const SWITCHES = [["Dim the lights", "dim"], ["Bigger words", "big"], ["Quiet games", "muted"]] as const;

/** The home page: a sunny block island, with the games in a bar like the blocks you carry in a game. */
export function BlockTown({ games, playable }: { games: Game[]; playable: string[] }) {
  const s = useExplorer();
  const [game, setGame] = useState(games[0]);
  const [picked, setPicked] = useState(false); // The island is the first thing you see. After that, the picture is the game you picked.
  const [move, setMove] = useState(0);
  const card = useRef<HTMLDivElement>(null);
  const ready = playable.includes(game.slug);

  function pick(g: Game) {
    setGame(g);
    setPicked(true);
    card.current?.scrollIntoView({ block: "nearest" }); // On a phone the card is above the bar, out of sight.
  }

  const loadPictures = () => games.forEach((g) => { new Image().src = g.image; });

  return (
    <>
      <div className="wrap grid items-start gap-x-6 gap-y-3 lg:grid-cols-[5fr_7fr]">
        <div className="lg:pt-9">
          <h1 className="text-[clamp(2.9rem,6vw,5.2rem)] leading-[.98]">Pick a block and jump in.</h1>
          <div ref={card} aria-live="polite" className="card mt-6">
            <h2>{game.title}</h2>
            <p className="mb-2 mt-1 font-bold text-soft">{!ready ? game.waiting : game.adultsOnly ? "Adults only. This game is locked." : "Ready to play"}</p>
            <p>{game.tagline}</p>
            {game === games[0] && <p className="mt-2 font-medium">Kanz means treasure, and the greatest treasure is patience and remembrance of Allah.</p>}
            <Link href={`/play/${game.slug}/`} className={`btn mt-4 ${ready ? "btn-green btn-big" : ""}`}>{!ready ? "Take a peek" : game.adultsOnly ? "I am an adult" : "Play"}</Link>
          </div>
        </div>
        <div className="relative aspect-[760/600] w-full">
          {picked ? (
            <div key={game.slug} className="rise plot">
              <img src={game.image} alt={game.imageAlt} width={720} height={720} />
            </div>
          ) : (
            <img src="/images/block-town.svg" alt="A floating block island with a small masjid, houses, palm trees and a river" width={760} height={600} className="size-full [[data-dim]_&]:brightness-[.72]" />
          )}
        </div>
      </div>

      <section id="games" aria-label="Games" className="wrap pb-7 pt-2">
        <div className="bar" onPointerEnter={loadPictures} onFocus={loadPictures}>
          {games.map((g) => <button key={g.slug} type="button" aria-pressed={g === game} onClick={() => pick(g)}><GameIcon slug={g.slug} />{g.title}<AdultsOnly game={g} /></button>)}
        </div>
      </section>

      <div className="grass turf">
        <div className="wrap grid gap-x-12 gap-y-9 pb-6 pt-11 md:grid-cols-2">
          <div className="grid content-start gap-y-9">
            <section id="move">
              <h2>Move break</h2>
              <p aria-live="polite" className="mb-4 mt-2 text-[1.25rem] font-medium">{MOVES[move]}</p>
              <button type="button" className="btn" onClick={() => setMove((move + 1) % MOVES.length)}>Give me another</button>
            </section>
            <section>
              <h2>For parents</h2>
              <p className="mt-2 font-medium">No ads, no tracking and no open chat. Noor Gems are earned by playing and never sold. The prophets are never shown, and the people in the games have no faces.</p>
              {SHOW_PLANS && <p className="mt-2 font-medium">Paid plans appear only on the parent dashboard, behind a grown-up check.</p>}
              <div className="mt-4 flex flex-wrap gap-3">
                <Link href="/screen-free/" className="btn">See the Screen-Free activities</Link>
                <Link href="/about/" className="btn">Read the founder&rsquo;s story</Link>
                <Link href="/parents/" className="btn">Open the parent dashboard</Link>
                <Link href="/privacy/" className="btn">Read our privacy policy</Link>
              </div>
              {/* The policies promise a note here whenever something important in them changes. */}
              <p className="mt-4 font-medium">Updated {POLICIES_UPDATED}: grown-ups can now {subscribeLink() && "subscribe, "}<span className="not-in-app">use the <Link className="underline underline-offset-2" href="/shop/">Shop</Link> or </span>send us a <Link className="underline underline-offset-2" href="/work-with-me/">work request</Link>, so our <Link className="underline underline-offset-2" href="/privacy/">privacy policy</Link> and <Link className="underline underline-offset-2" href="/terms/">terms</Link> explain how that works.</p>
            </section>
          </div>
          <section aria-labelledby="feel">
            <h2 id="feel">Make it feel right</h2>
            <div className="mt-4 grid gap-3">
              {SWITCHES.map(([label, key]) => <button key={key} type="button" role="switch" aria-checked={s[key]} className="switch" onClick={() => setRoom({ [key]: !s[key] })}>{label}<span aria-hidden="true" /></button>)}
            </div>
          </section>
          <WhyFree />
        </div>
      </div>
    </>
  );
}
