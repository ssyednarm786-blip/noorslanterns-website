import Link from "next/link";
import { CONTACT_EMAIL } from "@/data/plans";
import { OPERATOR, POLICIES_UPDATED } from "@/data/legal";

const PAGES = [["/privacy/", "Privacy policy"], ["/terms/", "Terms and conditions"], ["/cookies/", "Cookies policy"]];

/** The frame around the three policies: the title, the date, and the way to the other two. */
export function Policy({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="policy">
      <header><h1>{title}</h1><p>Last updated: {POLICIES_UPDATED}</p></header>
      <nav aria-label="Policies">{PAGES.map(([href, name]) => <Link key={href} href={href} aria-current={name === title ? "page" : undefined}>{name}</Link>)}</nav>
      <div className="words">{children}</div>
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
