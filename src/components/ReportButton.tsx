"use client";
import { setPanel } from "@/lib/panel";

export const ReportButton = () => <button type="button" className="link" onClick={() => setPanel("report")}>Report a problem</button>;
