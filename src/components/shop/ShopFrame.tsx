"use client";
import Link from "next/link";
import { APP_BUILD } from "@/lib/in-app";
import { useBasket } from "@/lib/basket";
import { PLAIN } from "@/data/market-words";
import { useShop } from "@/lib/shop-api";
import { Icon } from "../GameBar";

export const BASKET_ICON = "M3 10h18l-2.500 10h-13zM8 10l3-6M16 10l-3-6M9 13.500v3M12 13.500v3M15 13.500v3";

/** Around every Shop page: the way back, the basket, and a note when the Shop is closed or only practicing. */
export function ShopFrame({ children, back = true, narrow }: { children: React.ReactNode; back?: boolean; narrow?: boolean }) {
  const basket = useBasket();
  const status = useShop();
  if (APP_BUILD) return <NotInApp />;
  return (
    <>
      <div className="not-in-app wrap pb-16 pt-2">
        <div className={narrow ? "mx-auto max-w-[820px]" : ""}>
          <div className="mb-4 flex items-center justify-between gap-3">
            {back ? <Link href="/shop/" className="btn min-w-0 max-sm:px-3.5"><Icon d="M14 5l-7 7 7 7" className="size-5 shrink-0 sm:hidden" /><span><span className="max-sm:sr-only">Back to the </span>Shop</span></Link> : <span />}
            <Link href="/shop/basket/" className="btn max-sm:gap-1.5 max-sm:px-3"><Icon d={BASKET_ICON} className="size-7" />Basket<span className="grid min-w-7 place-items-center bg-ink px-1.5 text-card tabular-nums">{basket.length}</span></Link>
          </div>
          {status?.test && <p className="practice"><strong>Practice shop.</strong> No real money moves here. Pay with the test card 4242 4242 4242 4242, any future date and any three numbers.</p>}
          {status && !status.ready && <p className="practice">{PLAIN.closed}</p>}
          {children}
        </div>
      </div>
      <div className="only-in-app"><NotInApp /></div>
    </>
  );
}
const NotInApp = () => <div className="sheet"><h1>Nothing here</h1><p>This page isn&rsquo;t part of the app.</p><Link href="/" className="btn btn-green mt-6">Back to the games</Link></div>;
