/** The tip page from tip-link.js, or null. Practice links (with /test_ in them) can't take a real tip. */
export function usableTipLink(link: unknown): string | null {
  const url = String(link ?? "").trim();
  return url.startsWith("https://") && !url.includes("/test_") ? url : null;
}
