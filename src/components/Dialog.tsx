"use client";
import { useEffect, useRef } from "react";
import { Close } from "./icons";

export function Dialog({ open, onClose, title, wide, block, children }: { open: boolean; onClose: () => void; title: string; wide?: boolean; /** The Block Town look */ block?: boolean; children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog ref={ref} className={block ? `dialog bt-dialog ${wide ? "bt-wide" : ""}` : "dialog"} style={wide && !block ? { width: "min(1040px, 100% - 28px)" } : undefined} aria-label={title} onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current?.close()}>
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <h2 className="pt-1 text-[1.9rem]">{title}</h2>
          <button type="button" className={`-mr-2 -mt-1 rounded-full p-2 ${block ? "hover:bg-[#d3dee6]" : "hover:bg-night"}`} onClick={() => ref.current?.close()} aria-label="Close"><Close className="size-6" /></button>
        </div>
        {open && children}
      </div>
    </dialog>
  );
}
