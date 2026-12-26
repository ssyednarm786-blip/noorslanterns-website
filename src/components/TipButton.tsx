"use client";
import { useState } from "react";
import { Dialog } from "./Dialog";
import { FanoosLamp } from "./Fanoos";
import { GrownUpGate } from "./GrownUpGate";

/** The gold lantern button on the tip page. A grown-up answers a question before the Stripe link appears. */
export function TipButton({ link }: { link: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className="tip-btn" aria-haspopup="dialog" onClick={() => setOpen(true)}>
        <span className="tip-lamp"><FanoosLamp className="h-[60px] w-[50px]" /></span>
        <span><span className="block text-[1.4rem] leading-tight">Support the next story</span><span className="mt-1 block text-[1.0625rem] font-medium">Leave a tip of any amount</span></span>
      </button>
      <Dialog open={open} onClose={() => setOpen(false)} title="Ask a grown-up">
        <GrownUpGate reason="Tips are for grown-ups. Please answer first.">
          <p className="mt-4">Thank you! You will choose the amount and pay on Stripe&rsquo;s secure page.</p>
          <a href={link} className="btn btn-blue btn-big mt-5">Continue to Stripe</a>
        </GrownUpGate>
      </Dialog>
    </>
  );
}
