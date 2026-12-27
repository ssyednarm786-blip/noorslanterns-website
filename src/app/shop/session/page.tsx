import type { Metadata } from "next";
import { Session } from "@/components/shop/Session";
import { ShopFrame } from "@/components/shop/ShopFrame";

export const metadata: Metadata = { title: "Your session", description: "Pick, move or cancel your session.", robots: { index: false } };

export default function Page() {
  return <ShopFrame narrow><Session /></ShopFrame>;
}
