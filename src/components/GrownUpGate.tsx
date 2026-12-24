"use client";
import { useEffect, useState } from "react";
import { checkPin, useExplorer, useReady } from "@/lib/store";

// A solved check lasts five minutes, the same as in KanzQuest, and ends when the page is closed.
const LASTS = 5 * 60 * 1000;
let openUntil = 0;
// Three wrong answers in a row mean a 30 second wait, so guessing does not work.
let wrongInARow = 0;
let lockedUntil = 0;

const newQuestion = () => [12 + Math.floor(Math.random() * 8), 6 + Math.floor(Math.random() * 4)] as const;

/** Shows its children only after a grown-up answers a question or types the family PIN. */
export function GrownUpGate({ children, reason }: { children: React.ReactNode; reason: string }) {
  const s = useExplorer();
  const ready = useReady();
  const [open, setOpen] = useState(false);
  const [[a, b], setQuestion] = useState<readonly [number, number]>([0, 0]);
  const [answer, setAnswer] = useState("");
  const [problem, setProblem] = useState("");

  useEffect(() => {
    setQuestion(newQuestion());
    setOpen(Date.now() < openUntil);
  }, []);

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
      <p>{reason}</p>
      {ready && a > 0 && (
        <>
          <label htmlFor="gate" className="mt-5 block font-display text-[1.5rem] font-bold leading-tight text-lamplight">
            {s.pin ? "Enter your family PIN" : `What is ${a} × ${b}?`}
          </label>
          <div className="mt-3 flex gap-3">
            <input id="gate" key={s.pin ? "pin" : "sum"} type={s.pin ? "password" : "text"} inputMode="numeric" autoComplete="off" required maxLength={4} value={answer}
              onChange={(e) => { setAnswer(e.target.value.replace(/\D/g, "")); setProblem(""); }}
              aria-describedby="gate-note" className="w-32 rounded-xl border-2 border-copper bg-night px-4 pb-1.5 pt-2.5 font-display text-[1.5rem] font-bold leading-none" />
            <button type="submit" className="btn btn-gold">Continue</button>
          </div>
          <p id="gate-note" role="alert" className="mt-3 min-h-[1.5em] text-lamplight">{problem}</p>
        </>
      )}
    </form>
  );
}
