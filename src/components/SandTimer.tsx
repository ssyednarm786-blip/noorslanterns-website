"use client";
import { useState } from "react";
import { setSand, useExplorer } from "@/lib/store";
import { grownUpIsHere } from "./GrownUpGate";
import { GrownUpDialog } from "./GrownUpDialog";

const TIMES: [number | null, string][] = [[15, "15"], [20, "20"], [30, "30"], [null, "Off"]];

/** The wooden sand timer. When it is empty, all the sand lies at the bottom. */
export function SandGlass({ empty, ...rest }: { empty?: boolean } & React.ComponentProps<"svg">) {
  return (
    <svg role="img" aria-label={empty ? "A sand timer. All the sand is at the bottom." : "A sand timer"} viewBox="0 0 160 220" {...rest}>
      <rect x="18" y="6" width="124" height="16" rx="6" fill="#d9ae78" />
      <rect x="18" y="198" width="124" height="16" rx="6" fill="#d9ae78" />
      <path d="M28 22V198M132 22V198" stroke="#c39460" strokeWidth="8" />
      <path d="M44 24H116C116 74 88 92 88 110S116 146 116 196H44C44 146 72 128 72 110S44 74 44 24Z" fill="#e4ecf4" stroke="#8fa6b8" strokeWidth="3" />
      {empty ? <path d="M47 194C48 160 64 150 80 143 96 150 112 160 113 194Z" fill="#e9a820" /> : (
        <>
          <path d="M51 56H109C104 84 86 94 82 108H78C74 94 56 84 51 56Z" fill="#e9a820" />
          <path d="M48 194C50 176 66 168 80 160 94 168 110 176 112 194Z" fill="#e9a820" />
          <path d="M80 106V164" stroke="#e9a820" strokeWidth="3" />
        </>
      )}
    </svg>
  );
}

/** Sets how long one sitting is. The first choice is free. Later, a child can't change it without a grown-up. */
export function SandTimer() {
  const { time: { sand, limit } } = useExplorer();
  const [choosing, setChoosing] = useState(false); // On this visit, a grown-up can go on trying the buttons.
  const [asked, setAsked] = useState<{ minutes: number | null } | null>(null);

  const choose = (minutes: number | null) => { setSand(minutes); setChoosing(true); };
  const pick = (minutes: number | null) => (sand.minutes === null || choosing || grownUpIsHere() ? choose(minutes) : setAsked({ minutes }));

  return (
    <div className="timer">
      <SandGlass />
      <h2>Sand timer</h2>
      <div role="group" aria-label="Minutes">
        {TIMES.map(([minutes, name]) => <button key={name} type="button" className="chip" aria-pressed={sand.minutes === minutes} onClick={() => pick(minutes)}>{name}</button>)}
      </div>
      <p aria-live="polite">{sand.minutes ? `The tray goes back after ${sand.minutes} minutes.` : limit ? `No timer. The games rest after ${limit} minutes a day.` : "No timer. You decide when to stop."}</p>
      <GrownUpDialog open={!!asked} onClose={() => setAsked(null)} onAnswer={() => { if (asked) choose(asked.minutes); setAsked(null); }} />
    </div>
  );
}
