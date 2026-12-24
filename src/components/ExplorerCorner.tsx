"use client";
import Link from "next/link";
import { FLAGSHIP } from "@/data/games";
import { ITEMS } from "@/data/shop";
import { levelFor } from "@/lib/level";
import { explorerName, owns, useExplorer } from "@/lib/store";
import { Avatar } from "./Avatar";
import { Gem, LanternMeter } from "./icons";

/** The child's own corner of the homepage: who they are, and what they are close to earning. */
export function ExplorerCorner() {
  const s = useExplorer();
  const { level, into, needed, progress } = levelFor(s.gems.lifetime);
  const goals = ITEMS.filter((i) => !owns(s, i.id)).sort((a, b) => a.price - b.price).slice(0, 3);
  const done = Object.keys(s.quests[FLAGSHIP.slug] ?? {}).length;

  return (
    <section className="bg-[#0e2a40] py-16 sm:py-20">
      <div className="wrap grid items-center gap-x-16 gap-y-10 md:grid-cols-[minmax(260px,4fr)_7fr]">
        <div className="relative mx-auto w-full max-w-[380px] pt-9">
          <p className="absolute top-0 z-10 whitespace-nowrap max-md:right-0 md:left-[56%] rounded-2xl rounded-bl-none bg-linen px-4 pb-1.5 pt-2.5 font-display text-[1.15rem] font-bold leading-tight text-night">As-salamu alaykum!</p>
          <Avatar look={s.look} className="w-full" label="Your explorer, holding a lantern" />
        </div>

        <div>
          <h2 className="text-[clamp(2rem,4vw,2.9rem)]">{s.name ? explorerName(s) : "Make your explorer"}</h2>
          <p className="mt-3 max-w-[34em]">
            {done === 0
              ? "Finish quests to earn Noor Gems. Each gem makes your lantern brighter, and you can spend gems on things to wear."
              : `You have finished ${done} of ${FLAGSHIP.quests.length} quests in ${FLAGSHIP.title}. Alhamdulillah!`}
          </p>

          <div className="mt-7 flex items-center gap-5">
            <LanternMeter fill={progress} className="h-24 w-auto shrink-0" />
            <div className="w-full max-w-[420px]">
              <p className="font-display text-[1.35rem] font-bold leading-tight">Lantern Level {level}</p>
              <div className="mt-2 h-4 overflow-hidden rounded-full border-2 border-copper bg-night" role="progressbar" aria-label={`Progress to level ${level + 1}`} aria-valuemin={0} aria-valuemax={needed} aria-valuenow={into}>
                <div className="h-full bg-gold" style={{ width: `${progress * 100}%` }} />
              </div>
              <p className="mt-1.5 text-mist">{needed - into} more gems to level {level + 1}</p>
            </div>
          </div>

          {goals.length > 0 && (
            <ul className="mt-7 flex flex-wrap gap-4">
              {goals.map((i) => (
                <li key={i.id} className="flex items-center gap-3 rounded-2xl bg-night/55 py-2 pl-2 pr-5">
                  <span className="size-16 overflow-hidden rounded-xl bg-dusk"><Avatar look={{ ...s.look, [i.slot]: i.id }} view={i.slot === "head" ? "head" : i.slot === "pet" ? "pet" : i.slot === "lantern" ? "lantern" : "body"} className="size-full" /></span>
                  <span className="leading-tight">{i.name}<span className="mt-0.5 flex items-center gap-1 font-display font-bold"><Gem className="size-4.5" /><span className="pt-1">{i.price}</span></span></span>
                </li>
              ))}
            </ul>
          )}
          <Link href="/avatar/" className="btn mt-8">{s.name ? "Change my explorer" : "Make my explorer"}</Link>
        </div>
      </div>
    </section>
  );
}
