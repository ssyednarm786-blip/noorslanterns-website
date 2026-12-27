"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { setPanel, usePanel } from "@/lib/panel";
import { APP_BUILD } from "@/lib/in-app";
import { FanoosLamp } from "./Fanoos";
import { Icon } from "./GameBar";
import { BASKET_ICON } from "./shop/ShopFrame";

const LINKS = [
  { label: "Home", href: "/", match: "", icon: "M4 11l8-7 8 7v9H4zM10 20v-6h4v6" },
  { label: "Games", href: "/#games", match: "/play/", icon: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" },
  { label: "Explorer", href: "/avatar/", match: "/avatar/", icon: "M8 2h8v7H8zM6 11h12v7H6zM9 18v4M15 18v4" },
  { label: "Move", href: "/#move", match: "", icon: "M12 3v4M5 8l7 2 7-2M12 10v5l-4 6M12 15l4 6" },
  { label: "Shop", href: "/shop/", match: "/shop/", icon: BASKET_ICON },
  { label: "Parents", href: "/parents/", match: "/parents/", icon: "M12 21C5 16 3 12 3 9a4.500 4.500 0 0 1 9-1 4.500 4.500 0 0 1 9 1c0 3-2 7-9 12z" },
];

/** Which button is lit. On the home page, Move is lit while the move break is on screen. */
function useHere() {
  const path = usePathname();
  const [moving, setMoving] = useState(false);
  useEffect(() => {
    setMoving(false);
    const section = path === "/" && document.getElementById("move");
    if (!section) return;
    // The upper half of the window counts, so Move lights up when you get there and not before.
    const watch = new IntersectionObserver(([e]) => setMoving(e.isIntersecting && scrollY > 0), { rootMargin: "0px 0px -50% 0px" });
    watch.observe(section);
    return () => watch.disconnect();
  }, [path]);
  if (path === "/") return moving ? "Move" : "Home";
  return LINKS.find((l) => l.match && path.startsWith(l.match))?.label;
}

/** The buttons at the side of every page. */
export function SideRail() {
  const here = useHere();
  const path = usePathname();
  const panel = usePanel();
  // Nothing is offered for sale during play, and nothing at all inside an app (see src/lib/in-app.ts).
  const links = LINKS.filter((l) => l.label !== "Shop" || (!APP_BUILD && !path.startsWith("/play/")));
  return (
    <div className="rail">
      <nav aria-label="Main">
        {links.map(({ label, href, icon }) => (
          <Link key={label} href={href} className={label === "Home" ? "rail-home" : label === "Shop" ? "rail-shop not-in-app" : undefined} aria-current={label !== here ? undefined : label === "Move" ? "location" : "page"}><Icon d={icon} className="size-[30px]" />{label}</Link>
        ))}
        <button type="button" onClick={() => setPanel("report")}><Icon d="M8 9h8v10H8zM12 9v10M9 9V6h6v3M8 12H3M8 17H4M16 12h5M16 17h4" className="size-[30px]" />Report</button>
        {/* On a phone there is no room here, so Helpers.tsx shows a small lantern in the corner. */}
        <button type="button" className="rail-fanoos" aria-expanded={panel === "fanoos"} onClick={() => setPanel(panel === "fanoos" ? null : "fanoos")}><FanoosLamp className="h-[34px] w-[28px]" />Ask Fanoos</button>
      </nav>
    </div>
  );
}
