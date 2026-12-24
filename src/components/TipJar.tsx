"use client";
import { useEffect, useState } from "react";
import { usableTipLink } from "@/lib/tip";
import { Dialog } from "./Dialog";
import { GrownUpGate } from "./GrownUpGate";

/** An optional tip from a grown-up. Shows nothing until tip-link.js (in the main folder) holds a live link. */
export function TipJar({ className = "" }: { className?: string }) {
  const [link, setLink] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const read = () => setLink(usableTipLink((window as { KANZ_TIP_LINK?: string }).KANZ_TIP_LINK));
    const script = document.createElement("script");
    script.src = "/tip-link.js";
    script.onload = read;
    document.head.append(script);
    return () => script.remove();
  }, []);

  if (!link) return null;
  return (
    <section className={`panel !border-copper ${className}`} aria-labelledby="tip-title">
      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5">
        <div className="max-w-[44em]">
          <h2 id="tip-title" className="text-[1.7rem]">Support KanzQuest</h2>
          <p className="mt-1.5">If your family enjoys KanzQuest, a grown-up can leave a tip of any amount from $1. It is optional and does not unlock anything in the game.</p>
          <p className="mt-1.5 text-[1.0625rem] text-mist">You will pay on Stripe&rsquo;s secure page. A tip is not a charitable donation.</p>
        </div>
        <button type="button" className="btn btn-gold" onClick={() => setOpen(true)}>Leave a tip</button>
      </div>
      <Dialog open={open} onClose={() => setOpen(false)} title="Ask a grown-up">
        <GrownUpGate reason="Tips are for grown-ups. Please answer first.">
          <p className="mt-4">Thank you! The next page is run by Stripe.</p>
          <a href={link} className="btn btn-gold mt-5">Continue to the tip page</a>
        </GrownUpGate>
      </Dialog>
    </section>
  );
}
