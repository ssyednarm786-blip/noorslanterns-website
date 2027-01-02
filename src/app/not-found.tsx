import { FindGame } from "@/components/FindGame";
import { WORDS } from "@/data/market-words";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="opening">
      <FindGame />
      <div>
        <h1>{WORDS.notFound}</h1>
        <p>There is no page at this address.</p>
        <p><a href="/" className="btn btn-blue">Back to the shelf</a></p>
      </div>
      <img src="/images/pages/seek.webp" alt="A woven basket turned upside down on a table. A wooden lamb looks out from behind it, and a felt cat counts with its eyes closed." width={1248} height={988} />
    </section>
  );
}
