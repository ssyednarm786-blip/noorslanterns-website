import { PLANS, SHOW_PLANS } from "../data/plans.ts";

/** A checkout page that can really be used, or null. Practice links (with /test_ in them) can't take a real payment. */
export function usableLink(link: unknown): string | null {
  const url = String(link ?? "").trim();
  return url.startsWith("https://") && !url.includes("/test_") ? url : null;
}

/** The monthly checkout page. While it is null, nothing on the site offers a subscription. */
export const subscribeLink = () => (SHOW_PLANS ? null : usableLink(PLANS["pass-monthly"].checkoutUrl));
