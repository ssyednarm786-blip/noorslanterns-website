import { readFileSync } from "node:fs";
import { join } from "node:path";
import { SHOW_PLANS } from "../data/plans.ts";

/** A tip page that can really be used, or null. Practice links (with /test_ in them) can't take a real tip. */
export function usableTipLink(link: unknown): string | null {
  const url = String(link ?? "").trim();
  return url.startsWith("https://") && !url.includes("/test_") ? url : null;
}

/** The link in the text of tip-link.js, or null. */
export function tipLinkIn(file: string): string | null {
  return usableTipLink(file.match(/^window\.KANZ_TIP_LINK\s*=\s*(["'`])(.*?)\1/m)?.[2]);
}

/**
 * The tip link, read while the site is being built (so only server components can use it).
 * It is null while plans are shown: nobody is asked for a tip next to a price.
 */
export function tipLink(): string | null {
  return SHOW_PLANS ? null : tipLinkIn(readFileSync(join(process.cwd(), "tip-link.js"), "utf8"));
}
