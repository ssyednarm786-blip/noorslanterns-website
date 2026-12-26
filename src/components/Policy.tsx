import Link from "next/link";
import { CONTACT_EMAIL } from "@/data/plans";
import { OPERATOR, POLICIES_UPDATED } from "@/data/legal";

const PAGES = [["/privacy/", "Privacy policy"], ["/terms/", "Terms and conditions"], ["/cookies/", "Cookies policy"]];

/** The frame around the three policies: the title, the date and links to the other two. */
export function Policy({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="sheet">
      <h1>{title}</h1>
      <p>Last updated: {POLICIES_UPDATED}</p>
      {children}
      <nav aria-label="Policies" className="mt-9 border-t-2 border-tint pt-5">
        <p className="!mt-0">Read next: {PAGES.filter(([, name]) => name !== title).map(([href, name], i) => <span key={href}>{i > 0 && " or "}<Link href={href}>{name}</Link></span>)}</p>
      </nav>
    </div>
  );
}

/** Who runs the site and how to reach them. */
export function Contact() {
  const { name, owner, address, phone } = OPERATOR;
  return (
    <p>
      {name}{owner && `, run by ${owner}`}, Texas, United States<br />
      {address && <>{address}<br /></>}
      {phone && <>Phone: {phone}<br /></>}
      Email: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
    </p>
  );
}
