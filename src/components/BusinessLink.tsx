"use client";
import { useState } from "react";
import { Dialog } from "./Dialog";
import { GrownUpGate } from "./GrownUpGate";

/** The one small way from the children's site to the NoorKanz page for businesses. It asks for a grown-up first. */
export function BusinessLink() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>AI for your business</button>
      <Dialog open={open} title="For grown-ups" onClose={() => setOpen(false)}>
        <GrownUpGate reason="This page is for business owners. Please answer one quick question first.">
          <p className="mt-4">NoorKanz Workflow AI builds automations, bots and games for small businesses.</p>
          <a href="/NoorKanzconsultancy/" className="btn btn-blue mt-5">Open NoorKanz Workflow AI</a>
        </GrownUpGate>
      </Dialog>
    </>
  );
}
