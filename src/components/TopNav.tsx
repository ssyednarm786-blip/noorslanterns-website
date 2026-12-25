"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { levelFor } from "@/lib/level";
import { explorerName, useExplorer } from "@/lib/store";
import { Avatar } from "./Avatar";
import { Gem, LanternMeter } from "./icons";

const LINKS = [
  { href: "/", label: "Games", match: ["/", "/play"] },
  { href: "/avatar/", label: "My explorer", match: ["/avatar"] },
  { href: "/parents/", label: "For parents", match: ["/parents"] },
];

export function TopNav() {
  const s = useExplorer();
  const path = usePathname();
  const { level, into, needed, progress } = levelFor(s.gems.lifetime);
  const name = explorerName(s);

  // Block Town, the home page, has its own menu.
  if (path === "/") return null;

  return (
    <header className="relative z-20 bg-night">
      <div className="wrap flex flex-wrap items-center gap-x-7 gap-y-1 py-3">
        <Link href="/" className="flex items-center gap-2.5 font-display text-[1.4rem] font-extrabold leading-none text-lamplight">
          <img src="/images/lantern.svg" alt="" width={50} height={50} />
          <span className="pt-1 max-sm:sr-only">Noor&rsquo;s Lanterns</span>
        </Link>

        <nav aria-label="Main" className="flex gap-1 max-md:order-3 max-md:w-full max-md:justify-between">
          {LINKS.map((l) => {
            const here = l.match.some((m) => (m === "/" ? path === "/" : path.startsWith(m)));
            return (
              <Link key={l.href} href={l.href} aria-current={here ? "page" : undefined}
                className={`rounded-lg px-3 pb-1.5 pt-2.5 font-display text-[1.05rem] font-semibold leading-none ${here ? "text-gold" : "text-linen hover:bg-panel"}`}>
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-4 font-display font-bold leading-none sm:gap-5">
          <span className="flex items-center gap-1.5 text-[1.2rem]" title="Noor Gems, earned by finishing quests">
            <Gem className="size-6" />
            <span className="pt-1 tabular-nums">{s.gems.balance}<span className="sr-only"> Noor Gems</span></span>
          </span>
          <span className="flex items-center gap-1.5 text-[1.05rem]" title={`${needed - into} more gems to level ${level + 1}`}>
            <LanternMeter fill={progress} className="h-8 w-auto" />
            <span className="pt-1"><span className="max-sm:sr-only">Lantern </span>Level {level}</span>
          </span>
          <Link href="/avatar/" className="group flex items-center gap-2.5" aria-label={`${name}: change how your explorer looks`}>
            <span className="size-12 overflow-hidden rounded-full border-2 border-copper bg-dusk group-hover:border-gold">
              <Avatar look={s.look} view="head" className="size-full" />
            </span>
            <span className="pt-1 text-[1.05rem] max-lg:sr-only">{name}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
