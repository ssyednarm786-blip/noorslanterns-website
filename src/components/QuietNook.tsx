"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import type { Game } from "@/data/games";
import { SHOW_PLANS } from "@/data/plans";
import { setRoom, useExplorer } from "@/lib/store";
import { bookLook } from "./Shelf";
import { TipJar } from "./TipJar";

const FEELINGS = [
  { name: "Calm", advice: "Lovely. Pull KanzQuest off the shelf and take a story slowly.", book: "kanzquest" },
  { name: "Curious", advice: "Try Lantern Race and see how many questions you can answer.", book: "lantern-race" },
  { name: "Wiggly", advice: "Stand up and be a palm tree in the wind for 20 seconds. Then pick a book.", book: "" },
  { name: "A bit sad", advice: "Breathe in as the lantern grows, and out as it shrinks. If the sad feeling stays, tell a grown-up you love.", book: "" },
];
const SWITCHES = [["Dim the lights", "dim"], ["Bigger words", "big"], ["Quiet games", "muted"]] as const;

/** The home page: a quiet room, with every game a book on the shelf. */
export function QuietNook({ games, playable }: { games: Game[]; playable: string[] }) {
  const s = useExplorer();
  const [feeling, setFeeling] = useState(FEELINGS[0]);
  const [game, setGame] = useState(games[0]);
  const card = useRef<HTMLDivElement>(null);
  const open = playable.includes(game.slug);

  function feel(f: (typeof FEELINGS)[number]) {
    setFeeling(f);
    setGame((g) => games.find((x) => x.slug === f.book) ?? g);
  }
  function pull(g: Game) {
    setGame(g);
    card.current?.scrollIntoView({ block: "nearest" }); // On a phone the card is below the shelf, out of sight.
  }

  return (
    <>
      <div className="wrap flex flex-wrap items-end gap-x-16 gap-y-10 pt-6">
        <section className="min-w-0 flex-[1_1_330px] lg:pb-16">
          <h1 className="text-[clamp(2.75rem,5.2vw,4.4rem)] leading-[1.04]">Come in and get cozy.</h1>
          <h2 id="feel" className="mb-3.5 mt-8 text-[1.45rem] font-extrabold">How do you feel right now?</h2>
          <div role="group" aria-labelledby="feel" className="flex flex-wrap gap-3">
            {FEELINGS.map((f) => <button key={f.name} type="button" className="chip min-h-14 px-6 text-[1.05em] font-extrabold" aria-pressed={f === feeling} onClick={() => feel(f)}>{f.name}</button>)}
          </div>
          <div aria-live="polite" className="card mt-5 flex items-center gap-5">
            <Lamp className={`h-[112px] w-[92px] shrink-0 overflow-visible ${feeling.name === "A bit sad" ? "breathe" : ""}`} />
            <p className="text-[1.1em] font-bold">{feeling.advice}</p>
          </div>
        </section>

        <section aria-label="Games" className="min-w-0 flex-[1.25_1_340px]">
          <Window />
          <div className="shelf">
            {games.map((g, i) => (
              <button key={g.slug} type="button" aria-pressed={g === game} className="book" style={bookLook(g.slug, i, g === game)} onClick={() => pull(g)}><span>{g.title}</span></button>
            ))}
          </div>
        </section>
      </div>

      <div className="floor skirting">
        <div className="wrap grid items-start gap-x-14 gap-y-9 pb-6 pt-10 md:grid-cols-2">
          <div ref={card} aria-live="polite" className="card scroll-my-24">
            <p className="font-extrabold text-soft">{open ? "Ready to play" : game.waiting}</p>
            <h2 className="mb-2 mt-0.5 text-[2.1rem]">{game.title}</h2>
            <p className="text-[1.05em]">{game.tagline}</p>
            {game === games[0] && <p className="mt-2">Kanz means treasure, and the greatest treasure is patience and remembrance of Allah.</p>}
            <Link href={`/play/${game.slug}/`} className={`btn mt-5 ${open ? "btn-main btn-big" : ""}`}>{open ? "Open this book" : "Peek inside"}</Link>
          </div>

          <section aria-labelledby="room">
            <h2 id="room" className="mb-3.5 text-[1.45rem] font-extrabold">Make the room feel right</h2>
            <div className="grid gap-3">
              {SWITCHES.map(([label, key]) => <button key={key} type="button" role="switch" aria-checked={s[key]} className="switch" onClick={() => setRoom({ [key]: !s[key] })}>{label}<span aria-hidden="true" /></button>)}
            </div>
            <p className="mt-5 font-bold">Parents: no ads, no tracking, no open chat, and gems are never sold. The prophets are never shown, and the people in the games have no faces.</p>
            {SHOW_PLANS && <p className="mt-2 font-bold">Paid plans appear only on the parent dashboard, behind a grown-up check.</p>}
            <Link href="/parents/" className="mt-1 inline-flex min-h-11 items-center font-extrabold underline underline-offset-4">Open the parent dashboard</Link>
          </section>

          <TipJar className="md:col-span-2" />
        </div>
      </div>
    </>
  );
}

const Lamp = ({ className }: { className: string }) => (
  <svg aria-hidden="true" viewBox="0 0 92 112" className={className}>
    <circle cx="46" cy="64" r="46" fill="#f5c542" opacity=".28" />
    <circle cx="46" cy="9" r="6" fill="none" stroke="#b8862f" strokeWidth="4" />
    <path d="M26 34Q46 6 66 34ZM25 38h42l5 54H20Z" fill="#c08b32" />
    <path d="M31 87V60Q46 40 61 60v27Z" fill="#ffe9a8" /><rect x="16" y="92" width="60" height="10" rx="3" fill="#8a5e1c" />
  </svg>
);

const Window = () => (
  <svg role="img" aria-label="An arched window with a moon over quiet hills, a plant and a hanging lantern" viewBox="0 0 640 250" className="block h-auto w-full">
    <path d="M190 250V130Q320-40 450 130V250Z" className="fill-wood" />
    <path d="M206 250V136Q320-14 434 136V250Z" className="fill-sky" />
    <path d="M360 78A26 26 0 1 0 380 118A21 21 0 1 1 360 78Z" fill="#fff3c9" />
    <path d="M206 250V206Q260 170 320 204T434 196V250Z" className="fill-hill" />
    <path d="M316 47h8v203h-8zM206 150h228v8H206z" className="fill-wood" />
    <path d="M560 0v60" stroke="#8a5e1c" strokeWidth="4" />
    <circle cx="560" cy="122" r="66" fill="#f5c542" className="opacity-40 [[data-dim]_&]:opacity-20" />
    <path d="M536 84Q560 48 584 84ZM535 86h50l5 70h-60Z" fill="#c08b32" /><path d="M542 150V114Q560 90 578 114V150Z" fill="#ffe9a8" /><rect x="524" y="156" width="72" height="10" rx="3" fill="#8a5e1c" />
    <path d="M70 250l-10-46h64l-10 46z" fill="#c46f4b" />
    <path d="M92 204C60 190 48 150 60 128C84 142 94 170 92 204C92 160 104 130 132 118C140 150 120 186 92 204" fill="#4e8f72" /><path d="M92 204C84 160 88 120 98 96C112 126 108 170 92 204" fill="#6baf8e" />
  </svg>
);
