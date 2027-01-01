import type { Viewport } from "next";
import { preload } from "react-dom";
import { LearningShelf } from "@/components/shelf/LearningShelf";
import { GAMES } from "@/data/games";
import { isPlayable } from "@/lib/playable";

export const viewport: Viewport = { themeColor: "#f4f7f5" };

export default function Home() {
  for (const font of ["lexend-latin", "andika-latin-400"]) preload(`/fonts/${font}.woff2`, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  return <LearningShelf games={GAMES} playable={GAMES.filter((g) => isPlayable(g.slug)).map((g) => g.slug)} />;
}
