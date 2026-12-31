import { QA_FIRST } from "@/lib/qa";

/** The strip at the top of every page on the QA site, so testers can tell the two sites apart. */
export const QaBar = () => (
  <>
    <script dangerouslySetInnerHTML={{ __html: QA_FIRST }} />
    <aside aria-label="QA site" className="qa-bar"><strong>QA site.</strong> This copy is for testing. The real site is <a href="https://noorslanterns.com/">noorslanterns.com</a>.</aside>
  </>
);
