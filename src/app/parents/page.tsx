import type { Metadata } from "next";
import { ParentDashboard } from "@/components/ParentDashboard";
import { GrownUpGate } from "@/components/GrownUpGate";
import { tipLink } from "@/lib/tip";

export const metadata: Metadata = { title: "For parents", description: "Set play time, see what your child has learned and manage the Family Pass." };

export default function ParentsPage() {
  return (
    <section className="min-h-[75vh] bg-[#0e2a40] pb-20 pt-8">
      <div className="wrap">
        <h1 className="text-[clamp(2.3rem,5vw,3.4rem)]">Parent dashboard</h1>
        <GrownUpGate reason="This part is for grown-ups. Please answer first."><ParentDashboard tips={tipLink() !== null} /></GrownUpGate>
      </div>
    </section>
  );
}
