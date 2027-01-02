import type { Metadata } from "next";
import { AvatarStudio } from "@/components/AvatarStudio";

export const metadata: Metadata = { title: "My explorer", description: "Dress up your explorer with golden beads, earned by finishing quests." };

export default function AvatarPage() {
  return (
    <>
      <AvatarStudio />
      <p className="explorer-promise">There is no open chat. An explorer can only say the kind things above.</p>
    </>
  );
}
