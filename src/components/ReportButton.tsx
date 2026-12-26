"use client";
import { setPanel } from "@/lib/panel";

export const ReportButton = () => <button type="button" onClick={() => setPanel("report")}>Report a problem</button>;
