"use client";
import { useEffect } from "react";
import { GAMES } from "@/data/games";

/** Sends short or differently typed addresses, such as /KanzQuest or /play, to the right place. */
export function FindGame() {
  useEffect(() => {
    const path = location.pathname.toLowerCase().replace(/^\/(play\/)?|\/$/g, "");
    if (path === "play" || path === "demo") return location.replace(`/play/${GAMES[0].slug}/`);
    const game = GAMES.find((g) => g.slug === path || g.slug.replaceAll("-", "") === path);
    if (game && location.pathname !== `/play/${game.slug}/`) location.replace(`/play/${game.slug}/`);
  }, []);
  return null;
}
