"use client";
import { setPanel } from "@/lib/panel";

export const ReportButton = ({ className }: { className?: string }) => <button type="button" className={className} onClick={() => setPanel("report")}>Report a problem</button>;
