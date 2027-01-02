"use client";
import { useEffect, useRef, useState } from "react";
import { WORDS } from "@/data/market-words";

/** Biscuit on the counter. Tap to be told something, and he opens one eye. The words are real text, and they are read out. */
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
    <>
      <img src="/images/shop/biscuit-awake.webp" alt="" className={said ? "" : "invisible"} />
      <button type="button" onClick={tap} aria-label="Biscuit, the shop cat. Tap to say hello." className="shop-cat" />
      <p role="status" className={`shop-says ${said ? "" : "invisible"}`}>{said}</p>
    </>
  );
}
