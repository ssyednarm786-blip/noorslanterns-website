import Link from "next/link";
import { FindGame } from "@/components/FindGame";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="sheet text-center">
      <FindGame />
      <img src="/images/lamp.svg" alt="" width={64} height={130} className="mx-auto grayscale" />
      <h1 className="mt-6">This path is dark</h1>
      <p>There is no page at this address.</p>
      <Link href="/" className="btn btn-gold mt-6 !no-underline !text-ink">Back to the games</Link>
    </div>
  );
}
