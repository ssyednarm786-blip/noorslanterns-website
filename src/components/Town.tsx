import { ShelfFoot } from "./shelf/ShelfFoot";
import { ShelfTop } from "./shelf/ShelfTop";

/** The frame around every page: the menu, the page and the foot. helpers are the windows that open over it. */
export const Town = ({ children, helpers }: { children: React.ReactNode; helpers: React.ReactNode }) => (
  <div className="shelf">
    <ShelfTop />
    <main>{children}</main>
    <ShelfFoot />
    {helpers}
  </div>
);
