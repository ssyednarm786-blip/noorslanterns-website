"use client";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Dialog } from "./Dialog";
import { GrownUpGate } from "./GrownUpGate";

// The underline stays on the button, because the footer would otherwise underline the whole dialog.
/** The one small way from the children's site to the NoorKanz page for businesses. It asks for a grown-up first, and never shows on a game page. */
export function BusinessLink() {
  const [open, setOpen] = useState(false);
  if (usePathname().startsWith("/play/")) return null;
  return (
    <div className="!no-underline">
      <button type="button" className="underline underline-offset-4" onClick={() => setOpen(true)}>For grown-ups: AI for your business</button>
      <Dialog open={open} title="For grown-ups" onClose={() => setOpen(false)}>
        <GrownUpGate reason="This page is for business owners. Please answer one quick question first.">
          <p className="mt-4">NoorKanz Workflow AI builds automations, bots and games for small businesses.</p>
          <a href="/NoorKanzconsultancy/" className="btn btn-blue mt-5">Open NoorKanz Workflow AI</a>
        </GrownUpGate>
      </Dialog>
    </div>
  );
}
