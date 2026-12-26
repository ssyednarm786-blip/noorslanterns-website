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

  // Nothing floats over a game, or over the unlock bar on the explorer page. The footer has a report button there.
  const floating = !path.startsWith("/play/") && !path.startsWith("/avatar/");
  const places = [...games.map((g) => g.title), "The website", "Not sure"];

  return (
    <>
      <div className="corner" hidden={!floating}>
        {panel === "fanoos" && <Fanoos places={places} />}
        <button type="button" className="ask" aria-expanded={panel === "fanoos"} onClick={() => setPanel(panel === "fanoos" ? null : "fanoos")}>
          <FanoosLamp className="h-[46px] w-[38px]" />Ask Fanoos
        </button>
      </div>
      <ReportDialog places={places} here={games.findIndex((g) => path.startsWith(`/play/${g.slug}/`))} />
      <LogInDialog />
    </>
  );
}
