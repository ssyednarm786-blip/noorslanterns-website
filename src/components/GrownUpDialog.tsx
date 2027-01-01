"use client";
import { useState } from "react";
import { Dialog } from "./Dialog";
import { GrownUpGate } from "./GrownUpGate";

/** A small window with the grown-up question. What is inside it shows after the right answer. */
export function GrownUpDialog({ open, onClose, onAnswer, children }: { open: boolean; onClose: () => void; onAnswer?: () => void; children?: React.ReactNode }) {
  const [right, setRight] = useState(false);
  return (
    <Dialog small open={open} title={right ? "Thank you" : "A question for a grown-up"} onClose={() => { setRight(false); onClose(); }}>
      <GrownUpGate button="Check my answer" onOpen={() => { setRight(true); onAnswer?.(); }}>{children}</GrownUpGate>
    </Dialog>
  );
}

/** A button that asks a grown-up before it shows the way on. */
export function GrownUpButton({ label, className = "btn", children }: { label: string; className?: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className={className} aria-haspopup="dialog" onClick={() => setOpen(true)}>{label}</button>
      <GrownUpDialog open={open} onClose={() => setOpen(false)}>{children}</GrownUpDialog>
    </>
  );
}
