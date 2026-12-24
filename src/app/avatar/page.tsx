import type { Metadata } from "next";
import { AvatarStudio } from "@/components/AvatarStudio";
import { Stars } from "@/components/Stars";

export const metadata: Metadata = { title: "My explorer", description: "Dress up your explorer with Noor Gems earned from quests." };

export default function AvatarPage() {
  return (
    <section className="sky relative min-h-[80vh] overflow-hidden pb-20 pt-6">
      <Stars className="!h-[600px]" />
      <div className="wrap relative"><AvatarStudio /></div>
    </section>
  );
}
