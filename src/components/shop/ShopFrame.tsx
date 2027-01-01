"use client";
import Link from "next/link";
import { PLAIN } from "@/data/market-words";
import { APP_BUILD } from "@/lib/in-app";
import { useShop } from "@/lib/shop-api";

export const BASKET_ICON = "M3 10h18l-2.500 10h-13zM8 10l3-6M16 10l-3-6M9 13.500v3M12 13.500v3M15 13.500v3";

/** Around every Shop page: the way back, and a note when the Shop is closed or only practicing. The basket is in ShelfTop.tsx.
 *  The front of the Shop (back is false) goes from edge to edge. The plain pages are narrow. */
export function ShopFrame({ children, back = true, narrow }: { children: React.ReactNode; back?: boolean; narrow?: boolean }) {
  const status = useShop();
  if (APP_BUILD) return <NotInApp />;
  return (
    <>
      <div className={`not-in-app ${back ? "shop-page" : ""} ${narrow ? "shop-narrow" : ""}`}>
        {back && <Link href="/shop/" className="btn shop-back">Back to the Shop</Link>}
        {status?.test && <p className="practice"><strong>Practice shop.</strong> No real money moves here. Pay with the test card 4242 4242 4242 4242, any future date and any three numbers.</p>}
        {status && !status.ready && <p className="practice">{PLAIN.closed}</p>}
        {children}
      </div>
      <div className="only-in-app"><NotInApp /></div>
    </>
  );
}
const NotInApp = () => <div className="sheet"><h1>Nothing here</h1><p>This page isn&rsquo;t part of the app.</p><Link href="/" className="btn btn-green mt-6">Back to the games</Link></div>;
