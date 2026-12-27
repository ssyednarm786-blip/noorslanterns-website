import type { Metadata } from "next";
import { LinkAsleep } from "@/components/shop/Links";
import { ShopFrame } from "@/components/shop/ShopFrame";

export const metadata: Metadata = { title: "A fresh link", description: "Get a new link to your files.", robots: { index: false } };

export default function Page() {
  return <ShopFrame narrow><LinkAsleep /></ShopFrame>;
}
