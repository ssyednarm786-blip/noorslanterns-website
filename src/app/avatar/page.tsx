import type { Metadata } from "next";
import { AvatarStudio } from "@/components/AvatarStudio";

export const metadata: Metadata = { title: "My explorer", description: "Dress up your explorer with Noor Gems earned from quests." };

export default function AvatarPage() {
  return <div className="wrap min-h-[80vh] pb-16 pt-4"><AvatarStudio /></div>;
}
