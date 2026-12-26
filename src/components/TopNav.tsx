"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { setPanel } from "@/lib/panel";
import { explorerName, useExplorer } from "@/lib/store";
import { Avatar } from "./Avatar";
import { Gem } from "./icons";

const LINKS = [
  { href: "/", label: "Games", match: "/play" },
  { href: "/avatar/", label: "My explorer", match: "/avatar" },
  { href: "/parents/", label: "For parents", match: "/parents" },
];

export function TopNav() {
  const s = useExplorer();
  const path = usePathname();

  return (
    <header className="wrap flex flex-wrap items-center gap-x-3 gap-y-1.5 py-4 sm:gap-x-6 short:py-1.5">
      <Link href="/" className="text-[1.45rem] whitespace-nowrap font-black tracking-tight">Noor&rsquo;s Lanterns</Link>

      <nav aria-label="Main" className="flex gap-1 max-md:order-3 max-md:w-full max-md:flex-wrap max-md:justify-between">
        {LINKS.map((l) => (
          <Link key={l.href} href={l.href} aria-current={path === l.href || path.startsWith(l.match) ? "page" : undefined}
            className="flex min-h-11 items-center whitespace-nowrap rounded-full px-2.5 font-extrabold hover:bg-tint sm:px-4 aria-[current]:bg-card">{l.label}</Link>
        ))}
      </nav>

      <div className="ml-auto flex items-center gap-2.5 sm:gap-4">
        <button type="button" className="min-h-11 px-1 font-extrabold underline decoration-2 underline-offset-[5px] max-lg:hidden" onClick={() => setPanel("report")}>Something wrong?</button>
        <Link href="/avatar/" className="flex min-h-11 items-center gap-1.5 px-1 text-[1.1em] font-extrabold tabular-nums" title="Noor Gems, earned by finishing quests"><Gem className="size-6" />{s.gems.balance}<span className="sr-only"> Noor Gems</span></Link>
        {s.name ? (
          <button type="button" className="btn btn-main py-1 pl-1.5 max-sm:pr-1.5" onClick={() => setPanel("login")}>
            <span className="size-10 overflow-hidden rounded-full bg-sky"><Avatar look={s.look} view="head" className="size-full" /></span><span className="max-sm:sr-only">{explorerName(s)}</span>
          </button>
        ) : (
          <button type="button" className="btn btn-main max-sm:px-5" onClick={() => setPanel("login")}>Log in</button>
        )}
      </div>
    </header>
  );
}
