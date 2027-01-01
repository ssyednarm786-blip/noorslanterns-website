"use client";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { APP_BUILD } from "@/lib/in-app";
import { setPanel, type Panel } from "@/lib/panel";
import { explorerName, useExplorer, useReady } from "@/lib/store";

// The basket brings the whole Shop list with it, so only the Shop pages load it.
const BasketButton = dynamic(() => import("../shop/BasketButton"));

const LINKS = [
  { label: "Home", href: "/" },
  { label: "Games", href: "/#games" },
  { label: "Explorer", href: "/avatar/" },
  { label: "Move", href: "/#move" },
  { label: "Parents", href: "/parents/" },
  { label: "Shop", href: "/shop/" },
];

/** The name, the menu and log in, at the top of the pages in The Learning Shelf look. */
export function ShelfTop() {
  const s = useExplorer();
  const ready = useReady(); // Until this browser's save is read, "Log in" could be wrong.
  const path = usePathname();
  const [menu, setMenu] = useState(false);
  // Nothing is offered for sale during play, and nothing at all inside an app (see src/lib/in-app.ts).
  const links = LINKS.filter((l) => l.label !== "Shop" || (!APP_BUILD && !path.startsWith("/play/")));
  const shop = !APP_BUILD && path.startsWith("/shop/");
  const back = path.startsWith("/parents/") || path === "/avatar/"; // These pages have a way back to the shelf in place of Log in.
  const open = (panel: Panel) => { setMenu(false); setPanel(panel); };

  return (
    <header className={shop || back ? "shelf-top shelf-top-shop" : "shelf-top"} onKeyDown={(e) => e.key === "Escape" && setMenu(false)}>
      <a href="/" className="shelf-name"><img src="/images/lantern.svg" alt="" width={50} height={50} />Noor&rsquo;s Lanterns</a>
      <nav id="menu" aria-label="Main" className="shelf-menu" data-open={menu || undefined}>
        {/* Plain links, because Move and Games only change the part after #, and the home page listens for that. */}
        {links.map(({ label, href }) => <a key={label} href={href} className={label === "Shop" ? "not-in-app" : undefined} aria-current={path === href || (href !== "/" && path.startsWith(href)) ? "page" : undefined} onClick={() => setMenu(false)}>{label}</a>)}
        <button type="button" className="shelf-more" onClick={() => open("fanoos")}>Ask Fanoos</button>
        <button type="button" className="shelf-more" onClick={() => open("report")}>Report a problem</button>
        {!shop && !back && <button type="button" className={`btn ${ready ? "" : "invisible"}`} onClick={() => open("login")}>{s.name ? explorerName(s) : "Log in"}</button>}
      </nav>
      {shop && <BasketButton />}
      {back && <a href="/" className="btn shelf-basket shelf-back"><span>Back<span className="shelf-wide-only"> to the shelf</span></span></a>}
      <button type="button" className={`btn shelf-open ${shop || back ? "" : "btn-blue"}`} aria-expanded={menu} aria-controls="menu" onClick={() => setMenu(!menu)}>{menu ? "Close" : "Menu"}</button>
    </header>
  );
}
