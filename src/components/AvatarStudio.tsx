"use client";
import Link from "next/link";
import { useState } from "react";
import { GREETINGS, NAME_FIRST, NAME_SECOND } from "@/data/explorer";
import { ITEMS, OUTFIT_COLORS, SKIN_TONES, SLOTS, type Item, type Slot } from "@/data/shop";
import { levelFor } from "@/lib/level";
import { explorerName, owns, setLook, setName, unlockItem, useExplorer, wearItem } from "@/lib/store";
import { Avatar } from "./Avatar";
import { ArchWindow } from "./SvgDefs";
import { Check, Gem, LanternMeter, Lock } from "./icons";

const VIEW: Record<Slot, "head" | "body" | "lantern" | "pet" | "full"> = { head: "head", cloak: "body", lantern: "lantern", pet: "pet", mount: "full" };

export function AvatarStudio() {
  const s = useExplorer();
  const [slot, setSlot] = useState<Slot>("head");
  const [trying, setTrying] = useState<Item | null>(null);
  const [saying, setSaying] = useState(GREETINGS[0]);

  const look = trying ? { ...s.look, [trying.slot]: trying.id } : s.look;
  const short = trying ? trying.price - s.gems.balance : 0;
  const { level, into, needed, progress } = levelFor(s.gems.lifetime);
  const name = s.name ?? [NAME_FIRST[0], NAME_SECOND[0]];

  function choose(item: Item) {
    if (owns(s, item.id)) {
      setTrying(null);
      wearItem(item.id);
    } else setTrying(item);
  }
  function unlock() {
    if (trying && unlockItem(trying.id)) {
      setTrying(null);
      setSaying("Alhamdulillah!");
    }
  }

  return (
    <div className="grid items-start gap-x-14 gap-y-10 lg:grid-cols-[5fr_7fr]">
      <div className="mx-auto w-full max-w-[460px] lg:sticky lg:top-6">
        <div className="relative">
          <ArchWindow className="aspect-[9/10] w-full">
            <div className="relative h-full w-full overflow-hidden bg-sky before:absolute before:inset-x-[-20%] before:bottom-[-32%] before:h-[62%] before:rounded-[50%] before:bg-hill">
              <Avatar look={look} className="absolute inset-x-[9%] bottom-[3%] w-[82%]" label={`${explorerName(s)}, your explorer`} />
            </div>
          </ArchWindow>
          <p aria-live="polite" className="absolute right-0 top-[7%] rounded-[22px] rounded-bl-md bg-card px-5 py-2.5 text-[1.15rem] font-extrabold leading-tight">{saying}</p>
        </div>

        {/* On phones the item list is below the picture, so the unlock bar follows along at the bottom. */}
        <div aria-live="polite" className={`card mt-5 min-h-[92px] p-5 ${trying ? "max-lg:fixed max-lg:inset-x-3 max-lg:bottom-3 max-lg:z-30 max-lg:shadow-[0_8px_40px_rgb(28_16_40/.5)]" : ""}`}>
          {trying ? (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
              <p className="mr-auto leading-tight"><span className="text-[1.2rem] font-extrabold">{trying.name}</span><br />
                {short > 0 ? <>You need {short} more gems. <Link href="/play/kanzquest/" className="link">Earn some in KanzQuest</Link></> : "Trying it on"}</p>
              {short <= 0 && <button type="button" className="btn btn-main" onClick={unlock}>Unlock for <Gem className="size-5" /> {trying.price}</button>}
              <button type="button" className="btn" onClick={() => setTrying(null)}>Take it off</button>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <LanternMeter fill={progress} className="h-14 w-auto shrink-0" />
              <p className="leading-snug"><span className="text-[1.2rem] font-extrabold">{explorerName(s)}, lantern level {level}</span><br />{needed - into} more gems to level {level + 1}. Tap anything to try it on.</p>
            </div>
          )}
        </div>
      </div>

      <div>
        <h1>My explorer</h1>

        <div role="tablist" aria-label="Things to wear" className="mt-5 flex flex-wrap gap-2">
          {SLOTS.map((t) => (
            <button key={t.id} type="button" role="tab" id={`tab-${t.id}`} aria-selected={slot === t.id} aria-controls="wardrobe" onClick={() => { setSlot(t.id); setTrying(null); }} className="chip">{t.name}</button>
          ))}
        </div>

        <ul id="wardrobe" role="tabpanel" aria-labelledby={`tab-${slot}`} className="mt-5 grid grid-cols-2 gap-3.5 sm:grid-cols-3 xl:grid-cols-4">
          {ITEMS.filter((i) => i.slot === slot).map((i) => {
            const mine = owns(s, i.id);
            const wearing = s.look[i.slot] === i.id;
            const picked = trying ? trying.id === i.id : wearing;
            return (
              <li key={i.id}>
                <button type="button" onClick={() => choose(i)} aria-pressed={picked}
                  className={`flex h-full w-full flex-col rounded-[22px] border-[4px] bg-card p-2 text-left ${picked ? "border-leaf" : "border-transparent hover:border-edge"}`}>
                  <span className="block aspect-square w-full overflow-hidden rounded-[14px] bg-sky"><Avatar look={{ ...s.look, [i.slot]: i.id }} view={VIEW[i.slot]} className="size-full" /></span>
                  <span className="mt-2 block px-1 font-bold leading-tight">{i.name}</span>
                  <span className="mt-auto flex items-center gap-1 px-1 pb-1 pt-1.5 font-extrabold leading-none text-soft">
                    {wearing ? <><Check className="size-5 text-link" /><span className="text-link">Wearing</span></> : mine ? "Yours" : <><Gem className="size-5" /><span className="text-ink">{i.price}</span><Lock className="ml-auto size-4" /></>}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="mt-9 grid gap-x-10 gap-y-8 sm:grid-cols-2">
          <Swatches label="Outfit color" options={OUTFIT_COLORS.map((c) => ({ value: c.id, hex: c.hex, name: c.name }))} value={s.look.outfit} onPick={(outfit) => setLook({ outfit })} />
          <Swatches label="Skin color" options={SKIN_TONES.map((hex, i) => ({ value: hex, hex, name: `Skin color ${i + 1}` }))} value={s.look.skin} onPick={(skin) => setLook({ skin })} />
        </div>

        <h2 className="mt-9">Explorer name</h2>
        <p className="mt-1 text-soft">Pick two words. We never ask for your real name.</p>
        <div className="mt-3 grid max-w-[440px] grid-cols-2 gap-3">
          <select aria-label="First word" className="field" value={name[0]} onChange={(e) => setName([e.target.value, name[1]])}>{NAME_FIRST.map((n) => <option key={n}>{n}</option>)}</select>
          <select aria-label="Second word" className="field" value={name[1]} onChange={(e) => setName([name[0], e.target.value])}>{NAME_SECOND.map((n) => <option key={n}>{n}</option>)}</select>
        </div>
        {!s.name && <button type="button" className="btn btn-main mt-4" onClick={() => setName([name[0], name[1]])}>Use {name.join(" ")}</button>}

        <h2 className="mt-9">Say something kind</h2>
        <div className="mt-3 flex flex-wrap gap-2.5">
          {GREETINGS.map((g) => <button key={g} type="button" aria-pressed={saying === g} onClick={() => setSaying(g)} className="chip">{g}</button>)}
        </div>
      </div>
    </div>
  );
}

function Swatches({ label, options, value, onPick }: { label: string; options: { value: string; hex: string; name: string }[]; value: string; onPick: (v: string) => void }) {
  return (
    <div>
      <h2>{label}</h2>
      <div className="mt-3 flex flex-wrap gap-2.5">
        {options.map((o) => (
          <button key={o.value} type="button" aria-label={o.name} aria-pressed={value === o.value} onClick={() => onPick(o.value)} style={{ background: o.hex }}
            className={`grid size-11 place-items-center rounded-full border-[3px] ${value === o.value ? "border-ink" : "border-card hover:border-edge"}`}>
            {value === o.value && <Check className="size-6 text-white drop-shadow-[0_1px_2px_rgba(0,0,0,.8)]" />}
          </button>
        ))}
      </div>
    </div>
  );
}
