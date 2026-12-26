import type { Metadata } from "next";
import { Icon } from "@/components/GameBar";
import { TipButton } from "@/components/TipButton";
import { CONTACT_EMAIL } from "@/data/plans";
import { tipLink } from "@/lib/tip";

// The only place that asks for a tip. The footer and the parent dashboard link here once tip-link.js
// holds a live link. The games never ask.
export const metadata: Metadata = {
  title: "Support KanzQuest",
  description: "How grown-ups can help more stories become games.",
  robots: tipLink() ? undefined : { index: false },
};

// Say only what the money really goes to. Nothing here is a promise to a single supporter.
const HELPS = [
  { title: "More stories become games", text: "It gives me time to build the next chapters, and new games for this site.", icon: "M3 5c3-1 6-1 9 1 3-2 6-2 9-1v14c-3-1-6-1-9 1-3-2-6-2-9-1zM12 6v14" },
  { title: "Stories you can trust", text: "It helps me pay scholars to review what children learn here.", icon: "M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM8 12l3 3 5-6" },
  { title: "More beautiful worlds", text: "It goes toward better art, sound and voices.", icon: "M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6M15 8h2v2h-2z" },
];

export default function Tip() {
  const link = tipLink();
  return (
    <div className="wrap pb-16 pt-6">
      <div className="grid items-center gap-x-14 gap-y-8 lg:grid-cols-[7fr_5fr]">
        <div className="max-w-[42rem]">
          <h1>Want more stories turned into games?</h1>
          <p className="mt-5 text-[1.25rem] text-pretty">I&rsquo;m one person making this site. If your family enjoys KanzQuest and you&rsquo;d like me to keep adding games, your support helps me do it.</p>
          {link ? <div className="mt-7"><TipButton link={link} /></div> : <p className="mt-5 font-bold">Tips are not open yet. Thank you for thinking of us.</p>}
          <p className="mt-4 font-medium">It&rsquo;s completely optional and doesn&rsquo;t change anything in the games.</p>
        </div>
        <div className="relative hidden aspect-square w-full lg:block">
          <div className="plot"><img src="/images/kanzquest.webp" alt="Noor, the winged lantern, shining over clay channels as water runs to a green palm tree." width={720} height={720} /></div>
        </div>
      </div>

      <h2 className="mt-12">How does it help us?</h2>
      <ul className="mt-5 grid gap-5 md:grid-cols-3">
        {HELPS.map(({ title, text, icon }) => (
          <li key={title} className="card">
            <Icon d={icon} className="size-11 text-link" />
            <h3 className="mt-3">{title}</h3>
            <p className="mt-1.5">{text}</p>
          </li>
        ))}
      </ul>

      <h2 className="mt-12">Other ways to help</h2>
      <p className="mt-2 max-w-[42rem]">Tell another family about KanzQuest. Or <a className="link" href={`mailto:${CONTACT_EMAIL}`}>email us</a> about what your child enjoyed, and which story you would like to see next.</p>
      <p className="mt-8 max-w-[42rem] text-[1.0625rem] text-soft">Tips support an independent business. They are not charitable donations and are not tax-deductible.</p>
    </div>
  );
}
