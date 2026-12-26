"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { subscribeLink } from "@/lib/subscribe";

/** The footer link. It never shows on a game page, so nothing is offered for sale during play. */
export function SubscribeLink() {
  const path = usePathname();
  return subscribeLink() && !path.startsWith("/play/") ? <Link href="/subscribe/">Subscribe</Link> : null;
}
