import type { Metadata } from "next";
import { Owner } from "@/components/shop/Session";
import { ShopFrame } from "@/components/shop/ShopFrame";

export const metadata: Metadata = { title: "Owner", description: "For the owner of the Shop.", robots: { index: false } };

export default function Page() {
  return <ShopFrame narrow><Owner /></ShopFrame>;
}
