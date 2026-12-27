import type { Metadata } from "next";
import { ThankYou } from "@/components/shop/ThankYou";
import { ShopFrame } from "@/components/shop/ShopFrame";

export const metadata: Metadata = { title: "Thank you", description: "Your files.", robots: { index: false } };

export default function Page() {
  return <ShopFrame narrow><ThankYou /></ShopFrame>;
}
