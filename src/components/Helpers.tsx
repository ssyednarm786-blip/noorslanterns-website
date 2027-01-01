"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { setPanel, usePanel } from "@/lib/panel";
import { useExplorer, useReady } from "@/lib/store";
import { Fanoos, FanoosLamp } from "./Fanoos";
import { LogInDialog } from "./LogInDialog";
import { ReportDialog } from "./ReportDialog";

/** Fanoos, the report form, the log in window and the lights, on every page. games are the ones that can be played now. */
export function Helpers({ games }: { games: { slug: string; title: string }[] }) {
  const panel = usePanel();
  const path = usePathname();
  const { dim, big } = useExplorer();
  const ready = useReady();
  useEffect(() => {
    if (!ready) return;
    document.documentElement.toggleAttribute("data-dim", dim);
    document.documentElement.toggleAttribute("data-big", big);
  }, [ready, dim, big]);

  // On a computer Fanoos has a button in the side rail, and on the pages in The Learning Shelf look one at the foot and one in the phone menu. The small lantern in the corner is for
  // phones only, and it never floats over a game, over the unlock bar on the explorer page, over a price in the Shop, or on the quiet pages.
  // It waits for ready, because the page for a wrong address is made without knowing the address.
  const floating = ready && path !== "/" && !["/play/", "/avatar/", "/shop/", "/parents/", "/screen-free/", "/calm/"].some((page) => path.startsWith(page));
  const places = [...games.map((g) => g.title), "The website", "Not sure"];

  return (
    <>
      <div className="corner">
        {panel === "fanoos" && <Fanoos places={places} />}
        {floating && (
          <button type="button" className="ask" aria-label="Ask Fanoos" aria-expanded={panel === "fanoos"} onClick={() => setPanel(panel === "fanoos" ? null : "fanoos")}>
            <FanoosLamp className="h-[40px] w-[33px]" />
          </button>
        )}
      </div>
      <ReportDialog places={places} here={games.findIndex((g) => path.startsWith(`/play/${g.slug}/`))} />
      <LogInDialog />
    </>
  );
}
