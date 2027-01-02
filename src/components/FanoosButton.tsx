"use client";
import { setPanel, usePanel } from "@/lib/panel";

/** Opens Fanoos, and closes him again. */
export function FanoosButton({ className }: { className?: string }) {
  const open = usePanel() === "fanoos";
  return <button type="button" className={className} aria-expanded={open} onClick={() => setPanel(open ? null : "fanoos")}>Ask Fanoos</button>;
}
