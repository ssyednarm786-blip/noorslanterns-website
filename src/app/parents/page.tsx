import type { Metadata } from "next";
import { ParentDashboard } from "@/components/ParentDashboard";
import { GrownUpGate } from "@/components/GrownUpGate";
import { tipLink } from "@/lib/tip";

export const metadata: Metadata = { title: "For parents", description: "Set play time, see what your child has learned and manage the Family Pass." };

export default function ParentsPage() {
  return (
    <div className="wrap min-h-[75vh] pb-16 pt-6">
      <h1>Parent dashboard</h1>
      <GrownUpGate reason="This part is for grown-ups. Please answer first."><ParentDashboard tips={tipLink() !== null} /></GrownUpGate>
    </div>
  );
}
