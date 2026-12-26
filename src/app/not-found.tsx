import Link from "next/link";
import { FindGame } from "@/components/FindGame";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="sheet text-center">
      <FindGame />
      <img src="/images/lamp.svg" alt="" width={64} height={130} className="mx-auto opacity-60 grayscale" />
      <h1 className="mt-6">This book is not on the shelf</h1>
      <p>There is no page at this address.</p>
      <Link href="/" className="btn btn-main btn-big mt-6">Back to the games</Link>
    </div>
  );
}
