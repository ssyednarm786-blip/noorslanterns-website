import type { Metadata } from "next";
import { Envelopes } from "@/components/shop/Envelopes";

export const metadata: Metadata = { title: "Pick your envelopes", description: "Every Eid envelope in one place. Choose the ones you like, and pay once." };

export default function Page() {
  return <Envelopes />;
}
