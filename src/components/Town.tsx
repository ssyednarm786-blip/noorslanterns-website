"use client";
import { usePathname } from "next/navigation";
import { Footer } from "./Footer";
import { SideRail } from "./SideRail";
import { TopNav } from "./TopNav";
import { ShelfFoot } from "./shelf/ShelfFoot";
import { ShelfTop } from "./shelf/ShelfTop";

/** The pages that have moved to The Learning Shelf. The others keep the Block Town frame until their turn comes. */
const onShelf = (path: string) => path === "/" || path.startsWith("/shop/") || path.startsWith("/parents/") || path === "/avatar/";

/** The frame around every page: the menu, the top and the foot. helpers are the windows that open over it. */
export function Town({ children, helpers }: { children: React.ReactNode; helpers: React.ReactNode }) {
  if (onShelf(usePathname())) {
    return (
      <div className="shelf">
        <ShelfTop />
        <main>{children}</main>
        <ShelfFoot />
        {helpers}
      </div>
    );
  }
  return (
    <>
      <div className="town">
        <SideRail />
        <div className="flex min-w-0 flex-col">
          <TopNav />
          <main>{children}</main>
          <Footer />
        </div>
      </div>
      {helpers}
    </>
  );
}
