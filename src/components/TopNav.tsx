"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { setPanel } from "@/lib/panel";
import { explorerName, useExplorer, useReady } from "@/lib/store";
import { Avatar } from "./Avatar";
import { Gem } from "./icons";

/** The name of the site, the gems and log in, at the top of the pages in the Block Town look. */
export function TopNav() {
  const s = useExplorer();
  // No gems and nothing to log in to on the Screen-Free pages and in Calm Mode.
  const path = usePathname();
  const calm = path.startsWith("/screen-free/") || path.startsWith("/calm/");
  const ready = useReady(); // Until this browser's save is read, the number would be a wrong 0.
  return (
    <header className="wrap flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-4 max-sm:gap-x-2 max-sm:py-3 short:py-2">
      <Link href="/" className="whitespace-nowrap font-display text-[1.65rem] font-bold leading-tight max-sm:text-[1.35rem]">Noor&rsquo;s Lanterns</Link>
      {!calm && <div className="flex items-center gap-3 max-sm:gap-2">
        <Link href="/avatar/" className="btn max-sm:gap-1.5 max-sm:px-2.5" title="Noor Gems, earned by finishing quests"><Gem className="size-6" /><span className={`tabular-nums ${ready ? "" : "invisible"}`}>{s.gems.balance}</span><span className="max-sm:sr-only">Noor Gems</span></Link>
        {s.name ? (
          <button type="button" className="btn btn-blue pl-2 max-sm:pr-2" onClick={() => setPanel("login")}>
            <span className="size-9 bg-sky"><Avatar look={s.look} view="head" className="size-full" /></span><span className="max-sm:sr-only">{explorerName(s)}</span>
          </button>
        ) : (
          <button type="button" className={`btn btn-blue max-sm:px-3.5 ${ready ? "" : "invisible"}`} onClick={() => setPanel("login")}>Log in</button>
        )}
      </div>}
    </header>
  );
}
