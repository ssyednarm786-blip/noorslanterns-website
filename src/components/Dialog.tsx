"use client";
import { useEffect, useRef } from "react";
import { Close } from "./icons";

/** small is a narrow window with its Close button at the bottom. */
export function Dialog({ open, onClose, title, wide, small, children }: { open: boolean; onClose: () => void; title: string; wide?: boolean; small?: boolean; children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog ref={ref} className={`dialog ${wide ? "dialog-wide" : small ? "dialog-small" : ""}`} aria-label={title} onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current?.close()}>
      <div className="p-6 sm:p-9">
        <div className="flex items-start justify-between gap-4">
          <h2 className="pt-1 text-[2rem]">{title}</h2>
          {!small && <button type="button" className="-mr-2 -mt-1 grid size-12 shrink-0 place-items-center hover:bg-tint" onClick={() => ref.current?.close()} aria-label="Close"><Close className="size-6" /></button>}
        </div>
        {open && children}
        {small && <button type="button" className="btn" onClick={() => ref.current?.close()}>Close</button>}
      </div>
    </dialog>
  );
}
