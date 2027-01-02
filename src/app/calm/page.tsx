import "../screen-free/quiet.css";
import type { Metadata } from "next";
import { CalmPlayer } from "@/components/screen-free/CalmPlayer";
import { ThingDefs } from "@/components/screen-free/Things";

export const metadata: Metadata = { title: "Calm Mode", description: "One KanzQuest story with no gems, timers or pop-ups. It ends with something to do with your hands." };

export default function CalmPage() {
  return <div className="quiet"><ThingDefs /><CalmPlayer /></div>;
}
