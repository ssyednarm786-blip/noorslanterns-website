"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { usePanel } from "@/lib/panel";
import { isIn, useExplorer, useReady } from "@/lib/store";
import { Fanoos } from "./Fanoos";
import { LogInDialog } from "./LogInDialog";
import { ReportDialog } from "./ReportDialog";

/** Fanoos, the report form, the log in window and the lights, on every page. games are the ones that can be played now. */
export function Helpers({ games }: { games: { slug: string; title: string }[] }) {
  const panel = usePanel();
  const path = usePathname();
  const s = useExplorer(), { dim, big } = s, inside = isIn(s);
  const ready = useReady();
  useEffect(() => {
    if (!ready) return;
    document.documentElement.toggleAttribute("data-dim", dim);
    document.documentElement.toggleAttribute("data-big", big);
    document.documentElement.toggleAttribute("data-in", inside);
  }, [ready, dim, big, inside]);

  const places = [...games.map((g) => g.title), "The website", "Not sure"];

  return (
    <>
      {panel === "fanoos" && <div className="corner"><Fanoos places={places} /></div>}
      <ReportDialog places={places} here={games.findIndex((g) => path.startsWith(`/play/${g.slug}/`))} />
      <LogInDialog />
    </>
  );
}
