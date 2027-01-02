import type { Metadata } from "next";
import { ItemPage } from "@/components/shop/ItemPage";
import { BUNDLES, PRODUCTS } from "@/data/market";
import { entry } from "@/lib/market";

export const dynamicParams = false;
export const generateStaticParams = () => [...PRODUCTS, ...BUNDLES].map(({ id }) => ({ id }));
type Props = { params: Promise<{ id: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const e = entry((await params).id)!;
  return { title: e.name, description: e.line };
}
export default async function Item({ params }: Props) {
  return <ItemPage id={(await params).id} />;
}
