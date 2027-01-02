import type { Metadata } from "next";
import { Basket } from "@/components/shop/Basket";
import { ShopFrame } from "@/components/shop/ShopFrame";

export const metadata: Metadata = { title: "Your basket", description: "What you are about to buy.", robots: { index: false } };

export default function Page() {
  return <ShopFrame narrow members><Basket /></ShopFrame>;
}
