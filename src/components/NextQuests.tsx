"use client";
import Link from "next/link";
import { useRef } from "react";
import type { Game } from "@/data/games";
import { ArchWindow } from "./SvgDefs";
import { Chevron } from "./icons";

/** Other games to try. Swipe, scroll or use the arrows. */
export function NextQuests({ games, playable }: { games: Game[]; playable: string[] }) {
  const row = useRef<HTMLUListElement>(null);
  const move = (by: number) => row.current?.scrollBy({ left: by * row.current.clientWidth * 0.8, behavior: "smooth" });
  return (
    <section className="bg-[#12364d] py-12 sm:py-14">
      <div className="wrap">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-[2rem]">Next quest</h2>
          <div className="flex gap-2">
            <button type="button" className="btn !p-2.5" onClick={() => move(-1)} aria-label="Show earlier games"><Chevron className="size-5 rotate-180" /></button>
            <button type="button" className="btn !p-2.5" onClick={() => move(1)} aria-label="Show more games"><Chevron className="size-5" /></button>
          </div>
        </div>
        <ul ref={row} className="mt-6 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4">
          {games.map((g) => {
            const open = playable.includes(g.slug);
            return (
              <li key={g.slug} className="w-[min(82vw,370px)] shrink-0 snap-start">
                <Link href={`/play/${g.slug}/`} className="group flex items-center gap-4 rounded-2xl p-1 no-underline">
                  <ArchWindow className="aspect-[10/11] w-28 shrink-0" dim={!open}><img src={g.image} alt="" width={720} height={720} loading="lazy" className="h-full w-full object-cover" /></ArchWindow>
                  <span className="leading-snug">
                    <span className="block font-display text-[1.3rem] font-extrabold leading-tight text-lamplight group-hover:text-gold">{g.title}</span>
                    <span className="mt-1 block text-[1.0625rem]">{g.tagline}</span>
                    <span className="mt-1.5 block font-display font-bold text-gold">{open ? "Play now" : g.waiting}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
