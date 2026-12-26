"use client";
import { useState } from "react";
import { PLANS } from "@/data/plans";
import { Dialog } from "./Dialog";
import { FanoosLamp } from "./Fanoos";
import { GrownUpGate } from "./GrownUpGate";

const { price, period } = PLANS["pass-monthly"];

/** The gold lantern button. A grown-up answers a question before the Stripe link appears. */
export function SubscribeButton({ link }: { link: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className="gold-btn" aria-haspopup="dialog" onClick={() => setOpen(true)}>
        <span className="gold-lamp"><FanoosLamp className="h-[60px] w-[50px]" /></span>
        <span><span className="block text-[1.7rem] leading-tight">Subscribe</span><span className="mt-0.5 block text-[1.2rem] font-medium">{price} {period}</span></span>
      </button>
      <Dialog open={open} onClose={() => setOpen(false)} title="Ask a grown-up">
        <GrownUpGate reason="Subscribing is for grown-ups. No asking the children for the answer!">
          <p className="mt-4">Thank you! You will pay {price} today, plus any sales tax, on Stripe&rsquo;s secure page. It renews every month until you cancel.</p>
          <p className="mt-3">By continuing, you agree to our <a className="link" href="/terms/">terms and conditions</a>.</p>
          <a href={link} className="btn btn-blue btn-big mt-5">Continue to Stripe</a>
        </GrownUpGate>
      </Dialog>
    </>
  );
}
