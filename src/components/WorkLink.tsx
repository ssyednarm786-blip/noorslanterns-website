"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

/** The footer link. Like Subscribe, it never shows on a game page. */
export const WorkLink = () => (usePathname().startsWith("/play/") ? null : <Link href="/work-with-me/">Work with me</Link>);
