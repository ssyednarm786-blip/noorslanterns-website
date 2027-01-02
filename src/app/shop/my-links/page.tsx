import type { Metadata } from "next";
import { MyLinks } from "@/components/shop/Links";
import { ShopFrame } from "@/components/shop/ShopFrame";

export const metadata: Metadata = { title: "Get your links again", description: "Fresh links to what you bought in the Shop.", robots: { index: false } };

export default function Page() {
  return <ShopFrame narrow><MyLinks /></ShopFrame>;
}
