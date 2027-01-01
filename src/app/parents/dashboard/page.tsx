import type { Metadata } from "next";
import Link from "next/link";
import { GrownUpGate } from "@/components/GrownUpGate";
import { ParentDashboard } from "@/components/ParentDashboard";

export const metadata: Metadata = { title: "Parent dashboard", description: "Set play time, see what your child has learned and choose a family PIN." };

export default function DashboardPage() {
  return (
    <div className="dashboard">
      <h1>Parent dashboard</h1>
      <p>Would you rather have no screen at all? See the <Link className="link" href="/screen-free/">Screen-Free activities</Link>, or let your child play in <Link className="link" href="/calm/">Calm Mode</Link>.</p>
      <GrownUpGate reason="This part is for grown-ups. Please answer first."><ParentDashboard /></GrownUpGate>
    </div>
  );
}
