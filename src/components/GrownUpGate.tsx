"use client";
import { useEffect, useState } from "react";
import { checkPin, useExplorer, useReady } from "@/lib/store";

// A solved check lasts five minutes, the same as in KanzQuest, and ends when the page is closed.
const LASTS = 5 * 60 * 1000;
let openUntil = 0;
/** Has a grown-up answered in the last five minutes? */
export const grownUpIsHere = () => Date.now() < openUntil;
// Three wrong answers in a row mean a 30 second wait, so guessing does not work.
let wrongInARow = 0;
let lockedUntil = 0;

const newQuestion = () => [12 + Math.floor(Math.random() * 8), 6 + Math.floor(Math.random() * 4)] as const;

/** Shows its children only after a grown-up answers a question or types the family PIN. onOpen runs once that is done. */
export function GrownUpGate({ children, reason, button = "Continue", onOpen }: { children?: React.ReactNode; reason?: string; button?: string; onOpen?: () => void }) {
  const s = useExplorer();
  const ready = useReady();
  const [open, setOpen] = useState(false);
  const [[a, b], setQuestion] = useState<readonly [number, number]>([0, 0]);
  const [answer, setAnswer] = useState("");
  const [problem, setProblem] = useState("");

  useEffect(() => {
    setQuestion(newQuestion());
    setOpen(grownUpIsHere());
  }, []);
  useEffect(() => { if (open) onOpen?.(); }, [open]);

  if (open) return <>{children}</>;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (Date.now() < lockedUntil) return setProblem("Please wait a moment, then try again.");
    const right = s.pin ? await checkPin(answer) : Number(answer) === a * b;
    if (right) {
      wrongInARow = 0;
      openUntil = Date.now() + LASTS;
      setOpen(true);
    } else {
      const locked = ++wrongInARow >= 3;
      if (locked) {
        wrongInARow = 0;
        lockedUntil = Date.now() + 30_000;
      }
      setProblem(locked ? "That is not right. Please wait 30 seconds." : s.pin ? "That PIN is not right. Try again." : "Not quite. Here is a new one.");
      setAnswer("");
      if (!s.pin) setQuestion(newQuestion());
    }
  }

  return (
    <form onSubmit={submit} className="mt-4 max-w-[26rem]">
      {reason && <p>{reason}</p>}
      {ready && a > 0 && (
        <>
          <label htmlFor="gate" className="mt-5 block text-[1.6rem] font-bold leading-tight">
            {s.pin ? "Enter your family PIN" : `What is ${a} × ${b}?`}
          </label>
          <div className="mt-3 flex gap-3">
            <input id="gate" key={s.pin ? "pin" : "sum"} type={s.pin ? "password" : "text"} inputMode="numeric" autoComplete="off" required maxLength={4} value={answer}
              onChange={(e) => { setAnswer(e.target.value.replace(/\D/g, "")); setProblem(""); }}
              aria-describedby="gate-note" className="field w-32 text-[1.4rem] font-bold" />
            <button type="submit" className="btn btn-blue">{button}</button>
          </div>
          <p id="gate-note" role="alert" className="mt-3 min-h-[1.5em] font-bold">{problem}</p>
        </>
      )}
    </form>
  );
}
