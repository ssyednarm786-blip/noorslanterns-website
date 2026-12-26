"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { setPanel } from "@/lib/panel";
import { Icon } from "./GameBar";

const LINKS = [
  { label: "Home", href: "/", match: "", icon: "M4 11l8-7 8 7v9H4zM10 20v-6h4v6" },
  { label: "Games", href: "/#games", match: "/play/", icon: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" },
  { label: "Explorer", href: "/avatar/", match: "/avatar/", icon: "M8 2h8v7H8zM6 11h12v7H6zM9 18v4M15 18v4" },
  { label: "Move", href: "/#move", match: "", icon: "M12 3v4M5 8l7 2 7-2M12 10v5l-4 6M12 15l4 6" },
  { label: "Parents", href: "/parents/", match: "/parents/", icon: "M12 21C5 16 3 12 3 9a4.500 4.500 0 0 1 9-1 4.500 4.500 0 0 1 9 1c0 3-2 7-9 12z" },
];

/** The buttons at the side of every page. */
export function SideRail() {
  const path = usePathname();
  return (
    <div className="rail">
      <nav aria-label="Main">
        {LINKS.map(({ label, href, match, icon }) => (
          <Link key={label} href={href} className={label === "Home" ? "rail-home" : undefined} aria-current={path === href || (match && path.startsWith(match)) ? "page" : undefined}><Icon d={icon} className="size-[30px]" />{label}</Link>
        ))}
        <button type="button" onClick={() => setPanel("report")}><Icon d="M8 9h8v10H8zM12 9v10M9 9V6h6v3M8 12H3M8 17H4M16 12h5M16 17h4" className="size-[30px]" />Report</button>
      </nav>
    </div>
  );
}
