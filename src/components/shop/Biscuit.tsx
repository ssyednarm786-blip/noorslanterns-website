"use client";
import { useEffect, useRef, useState } from "react";
import { WORDS } from "@/data/market-words";

/** Biscuit, the shop cat: an orange block loaf with an emerald bow tie. Our own design. */
export function BiscuitCat({ awake = false, className }: { awake?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 220 130" className={`biscuit ${awake ? "biscuit-awake" : ""} ${className ?? ""}`} aria-hidden="true">
      <g className="biscuit-tail"><path fill="#d97b22" d="M176 92h26v14h-26zM194 70h14v26h-14z" /><path fill="#fff3d6" d="M194 60h14v12h-14z" /></g>
      <g className="biscuit-body">
        <path fill="#f09a3e" d="M62 52h122v62H62z" /><path fill="#f7b468" d="M62 52h122v9H62z" /><path fill="#d97b22" d="M176 61h8v53h-8zM62 106h122v8H62z" />
        <path fill="#d97b22" d="M112 52h10v26h-10zM134 52h10v34h-10zM156 52h10v26h-10z" />
        <path fill="#fff3d6" d="M70 102h24v14H70zM102 102h24v14h-24z" />
      </g>
      <g className="biscuit-head">
        <path fill="#f09a3e" d="M20 38h74v60H20z" /><path fill="#f7b468" d="M20 38h74v8H20z" />
        <path fill="#f09a3e" d="M20 22h18v18H20zM76 22h18v18H76z" /><path fill="#ef9ab8" d="M25 28h8v10h-8zM81 28h8v10h-8z" />
        <path fill="#d97b22" d="M52 38h10v16H52zM86 46h8v52h-8zM20 90h74v8H20z" />
        <path fill="#fff3d6" d="M38 74h38v18H38z" /><path fill="#c9536f" d="M52 72h10v7H52z" /><path fill="#1e2b3a" d="M55 79h4v6h-4z" />
        <g className="biscuit-shut" fill="#1e2b3a"><path d="M30 65h16v4H30z" /><path className="biscuit-left" d="M68 65h16v4H68z" /></g>
        <g className="biscuit-open"><path fill="#fff" d="M68 56h16v14H68z" /><path fill="#2e7d32" d="M71 56h10v14H71z" /><path fill="#1e2b3a" d="M74 56h4v14h-4z" /></g>
        <g className="biscuit-blink"><path fill="#fff" d="M30 58h16v11H30zM68 58h16v11H68z" /><path fill="#2e7d32" d="M33 58h10v11H33zM71 58h10v11H71z" /><path fill="#1e2b3a" d="M36 58h4v11h-4zM74 58h4v11h-4z" /></g>
        <path fill="#0b7a53" d="M36 98h14v14H36zM64 98h14v14H64z" /><path fill="#34b985" d="M50 101h14v8H50z" />
      </g>
    </svg>
  );
}

/** Biscuit on the counter. Tap to be told something. The words are real text, and they are read out. */
export function Biscuit() {
  const [said, setSaid] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  function tap() {
    const others = WORDS.biscuit.filter((w) => w !== said);
    setSaid(others[Math.floor(Math.random() * others.length)]);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setSaid(null), 6000);
  }
  return (
    <div className="relative">
      <p role="status" className={`biscuit-says ${said ? "" : "invisible"}`}>{said ?? "\u00a0"}</p>
      <button type="button" onClick={tap} aria-label="Biscuit, the shop cat. Tap to say hello." className="biscuit-spot"><BiscuitCat awake={said !== null} className="w-full" /></button>
    </div>
  );
}
