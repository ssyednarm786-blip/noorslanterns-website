"use client";
import Link from "next/link";
import { PLAIN } from "@/data/market-words";
import { APP_BUILD } from "@/lib/in-app";
import { setPanel } from "@/lib/panel";
import { useShop } from "@/lib/shop-api";
import { isIn, useExplorer, useReady } from "@/lib/store";

export const BASKET_ICON = "M3 10h18l-2.500 10h-13zM8 10l3-6M16 10l-3-6M9 13.500v3M12 13.500v3M15 13.500v3";

/** Around every Shop page: the way back, and a note when the Shop is closed or only practicing. The basket is in ShelfTop.tsx.
 *  The front of the Shop (back is false) goes from edge to edge. The plain pages are narrow.
 *  Members only: what is for sale shows after somebody has logged in on this device. Policies, and everything a customer opens from an
 *  email, stay open to all, because people who paid may read that email on another device. */
export function ShopFrame({ children, back = true, narrow, members }: { children: React.ReactNode; back?: boolean; narrow?: boolean; members?: boolean }) {
  const status = useShop();
  const known = isIn(useExplorer()), ready = useReady();
  if (APP_BUILD) return <NotInApp />;
  // Until this browser's save is read, the page holds both, and globals.css hides the wrong one.
  if (members && ready && !known) return <><div className="not-in-app"><Door /></div><div className="only-in-app"><NotInApp /></div></>;
  return (
    <>
      {members && !ready && <div className="not-in-app"><Door /></div>}
      <div className={`not-in-app ${members ? "members-only" : ""} ${back ? "shop-page" : ""} ${narrow ? "shop-narrow" : ""}`}>
        {back && <Link href="/shop/" className="btn shop-back members-only">Back to the Shop</Link>}
        {status?.test && <p className="practice"><strong>Practice shop.</strong> No real money moves here. Pay with the test card 4242 4242 4242 4242, any future date and any three numbers.</p>}
        {status && !status.ready && <p className="practice">{PLAIN.closed}</p>}
        {children}
      </div>
      <div className="only-in-app"><NotInApp /></div>
    </>
  );
}
const Door = () => (
  <div className="visitors-only shop-page shop-narrow">
    <div className="card">
      <h1>Log in to see the Shop</h1>
      <p className="mt-4">Pick an explorer name, or open the parent dashboard. It&rsquo;s free, and it stays on this device. We never ask for a real name.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <button type="button" className="btn btn-blue" onClick={() => setPanel("login")}>Log in</button>
        <Link href="/" className="btn">Back to the games</Link>
      </div>
    </div>
  </div>
);
const NotInApp = () => <div className="sheet"><h1>Nothing here</h1><p>This page isn&rsquo;t part of the app.</p><Link href="/" className="btn btn-blue mt-6">Back to the games</Link></div>;
