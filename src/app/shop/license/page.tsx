import type { Metadata } from "next";
import { ShopFrame } from "@/components/shop/ShopFrame";
import { CONTACT_EMAIL } from "@/data/plans";

export const metadata: Metadata = { title: "License", description: "What you may do with files from the Shop." };

// Plain words only on this page.
export default function License() {
  return (
    <ShopFrame narrow>
      <div className="sheet !m-0 !w-full">
        <h1>License</h1>
        <p>When you buy a file, you may use it for your own family or in one classroom.</p>
        <h2>You may</h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-6">
          <li>Print as many copies as your family needs.</li>
          <li>If you teach, print copies for the students in one classroom that you teach.</li>
          <li>Keep the files on your own devices, and make a backup.</li>
          <li>Share photos of what your family or class made.</li>
        </ul>
        <h2>Please do not</h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-6">
          <li>Sell the files, or things printed from them.</li>
          <li>Share the files or the download links with other families, classes or groups, even for free.</li>
          <li>Put the files on a website, in an app or in a shared folder.</li>
          <li>Change the files and pass them on as your own.</li>
        </ul>
        <h2>For a whole school, a masjid program or a larger group</h2>
        <p>Email <a href={`mailto:${CONTACT_EMAIL}?subject=Group%20license`}>{CONTACT_EMAIL}</a> before you print, and we will agree on a license that fits.</p>
        <p>You are buying permission to use the files. The art and the words still belong to NoorKanz.</p>
      </div>
    </ShopFrame>
  );
}
