"use client";
import { useState } from "react";
import { CONTACT_EMAIL, PLANS, type Plan } from "@/data/plans";
import { Dialog } from "./Dialog";
import { GrownUpGate } from "./GrownUpGate";
import { Check } from "./icons";

function PlanColumn({ plan, featured, children }: { plan: Plan; featured?: boolean; children?: React.ReactNode }) {
  const ask = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Tell me when the ${plan.name} opens`)}`;
  return (
    <div className={`flex flex-col rounded-[18px] p-5 ${featured ? "border-[3px] border-gold bg-[#17435a]" : "border-2 border-[#2b4a63] bg-night/50"}`}>
      <h3 className="text-[1.45rem]">{plan.name}</h3>
      {children}
      <p className="mt-3 font-display leading-none"><span className="text-[2.6rem] font-extrabold text-linen">{plan.price}</span> <span className="text-[1.15rem] font-semibold text-mist">{plan.period}</span></p>
      <p className="mt-1 text-[1.0625rem] leading-snug text-mist">{plan.note}</p>
      <ul className="mb-6 mt-4 grid gap-2">
        {plan.includes.map((line) => (
          <li key={line} className="flex gap-2 leading-snug"><Check className="mt-0.5 size-5 shrink-0 text-gold" />{line}</li>
        ))}
      </ul>
      <div className="mt-auto">
        {plan.id === "free" ? (
          <p className="font-display text-[1.1rem] font-bold text-lamplight">Yours already</p>
        ) : plan.checkoutUrl ? (
          <a href={plan.checkoutUrl} className={`btn w-full ${featured ? "btn-gold" : ""}`}>Continue to checkout</a>
        ) : (
          <>
            <p className="font-display text-[1.1rem] font-bold text-lamplight">Not on sale yet</p>
            <a href={ask} className="link text-[1.0625rem]">Email us to hear when it opens</a>
          </>
        )}
      </div>
    </div>
  );
}

/** The Family Pass pop-up. It only ever opens from the parent dashboard, never during play. */
export function PlansDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [yearly, setYearly] = useState(true);
  const pass = yearly ? PLANS["pass-yearly"] : PLANS["pass-monthly"];
  return (
    <Dialog open={open} onClose={onClose} title="More of the story" wide>
      <GrownUpGate reason="Plans are for grown-ups. Please answer first.">
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <PlanColumn plan={PLANS.free} />
          <PlanColumn plan={PLANS.story} />
          <PlanColumn plan={pass} featured>
            <div role="group" aria-label="How often to pay" className="mt-3 grid grid-cols-2 rounded-full bg-night p-1 font-display text-[1rem] font-bold leading-none">
              {([["Yearly", true], ["Monthly", false]] as const).map(([label, value]) => (
                <button key={label} type="button" aria-pressed={yearly === value} onClick={() => setYearly(value)} className={`rounded-full pb-2 pt-2.5 ${yearly === value ? "bg-gold text-ink" : "text-linen hover:bg-panel"}`}>{label}</button>
              ))}
            </div>
          </PlanColumn>
        </div>
        <p className="mt-5 text-[1.0625rem] text-mist">Prices are in US dollars. No plan has ads, loot boxes or gem packs. Noor Gems can only be earned.</p>
      </GrownUpGate>
    </Dialog>
  );
}
