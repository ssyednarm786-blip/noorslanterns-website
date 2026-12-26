"use client";
import { useEffect, useRef } from "react";

const MARK = "noorGame";
const onMark = () => !!(history.state as Record<string, unknown> | null)?.[MARK];

/** Asks before the browser's Back button leaves a game that is being played.
 *
 *  While a game is busy, this page is in the Back list twice. Back then lands on the first copy, which looks the same,
 *  so there is time to ask. When nothing is being played, that extra step is skipped, so Back always works in one press.
 *  leave() really goes, and stay() is for "Keep playing". */
export function useBackGuard(busy: boolean, ask: () => void) {
  const now = useRef({ busy, ask });
  now.current = { busy, ask };
  const extra = useRef(false); // Is the browser on the second copy of this page?

  useEffect(() => {
    extra.current = onMark(); // After a refresh, or on the way back from another page.
    const onPop = () => {
      const was = extra.current;
      extra.current = onMark();
      if (!was || extra.current) return;
      if (now.current.busy) now.current.ask();
      else history.back();
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  /** Puts the second copy in the list. Next.js adds its own details to the state, so its pages keep working. */
  const arm = () => {
    if (extra.current) return;
    history.pushState({ [MARK]: true }, "");
    extra.current = true;
  };

  useEffect(() => { if (busy) arm(); }, [busy]);

  const goHome = useRef(0);
  useEffect(() => () => clearTimeout(goHome.current), []);
  const leave = () => {
    history.back();
    goHome.current = window.setTimeout(() => location.assign("/"), 700); // The game was the first page in this tab.
  };

  return { leave, stay: arm };
}
