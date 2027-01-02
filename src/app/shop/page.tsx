import type { Metadata } from "next";
import { ShopStreet } from "@/components/shop/ShopStreet";
import { ShopFrame } from "@/components/shop/ShopFrame";

export const metadata: Metadata = { title: "Shop", description: "Printables, picture books and classes for families, from the makers of KanzQuest." };

export default function Page() {
  return <ShopFrame back={false} members><ShopStreet /></ShopFrame>;
}
