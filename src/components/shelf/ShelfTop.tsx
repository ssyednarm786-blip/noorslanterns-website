"use client";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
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

/** The name and the menu, at the top of every page. At the end stands Log in on the home page, the basket in the Shop, and the way back everywhere else. */
export function ShelfTop() {
  const s = useExplorer();
  const ready = useReady(); // Until this browser's save is read, "Log in" could be wrong.
  const path = usePathname();
  const [menu, setMenu] = useState(false);
  useEffect(() => setMenu(false), [path]); // The basket opens without loading a new page, and the menu would stay open over it.
  // The Shop shows after somebody has logged in. Nothing is offered for sale during play, and nothing at all inside an app (see src/lib/in-app.ts).
  const links = LINKS.filter((l) => l.label !== "Shop" || (!APP_BUILD && !path.startsWith("/play/")));
  const shop = !APP_BUILD && path.startsWith("/shop/");
  const back = path !== "/" && !shop;
  const open = (panel: Panel) => { setMenu(false); setPanel(panel); };

  return (
    <header className={shop || back ? "shelf-top shelf-top-shop" : "shelf-top"} onKeyDown={(e) => e.key === "Escape" && setMenu(false)}>
      <a href="/" className="shelf-name"><img src="/images/lantern.svg" alt="" width={50} height={50} />Noor&rsquo;s Lanterns</a>
      <nav id="menu" aria-label="Main" className="shelf-menu" data-open={menu || undefined}>
        {/* Plain links, because Move and Games only change the part after #, and the home page listens for that. */}
        {links.map(({ label, href }) => <a key={label} href={href} className={label === "Shop" ? "not-in-app members-only" : undefined} aria-current={path === href || (href !== "/" && path.startsWith(href)) ? "page" : label === "Games" && path.startsWith("/play/") ? "true" : undefined} onClick={() => setMenu(false)}>{label}</a>)}
        <button type="button" className="shelf-more" onClick={() => open("fanoos")}>Ask Fanoos</button>
        <button type="button" className="shelf-more" onClick={() => open("report")}>Report a problem</button>
        {/* On a wide screen, the basket or the way back stands here instead. On a phone the menu is the same on every page. */}
        <button type="button" className={`btn ${ready ? "" : "invisible"} ${shop || back ? "shelf-more" : ""}`} onClick={() => open("login")}>{s.name ? explorerName(s) : "Log in"}</button>
      </nav>
      {shop && <BasketButton />}
      {(back || shop) && <a href="/" className={`btn shelf-basket shelf-back ${shop ? "visitors-only" : ""}`}><span>Back<span className="shelf-wide-only"> to the shelf</span></span></a>}
      <button type="button" className={`btn shelf-open ${shop || back ? "" : "btn-blue"}`} aria-expanded={menu} aria-controls="menu" onClick={() => setMenu(!menu)}>{menu ? "Close" : "Menu"}</button>
    </header>
  );
}
