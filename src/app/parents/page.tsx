import type { Metadata } from "next";
import Link from "next/link";
import { ParentDashboard } from "@/components/ParentDashboard";
import { GrownUpGate } from "@/components/GrownUpGate";
import { WhyFree } from "@/components/WhyFree";

export const metadata: Metadata = { title: "For parents", description: "Set play time, see what your child has learned and manage the Family Pass." };

export default function ParentsPage() {
  return (
    <div className="wrap min-h-[75vh] pb-16 pt-6">
      <h1>Parent dashboard</h1>
      <p className="mt-3">Would you rather have no screen at all? See the <Link className="link" href="/screen-free/">Screen-Free activities</Link>, or let your child play in <Link className="link" href="/calm/">Calm Mode</Link>.</p>
      <GrownUpGate reason="This part is for grown-ups. Please answer first."><ParentDashboard /></GrownUpGate>
      <WhyFree />
    </div>
  );
}
