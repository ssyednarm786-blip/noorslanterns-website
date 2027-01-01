import type { Metadata } from "next";
import { Icon } from "@/components/GameBar";
import { SubscribeButton } from "@/components/SubscribeButton";
import { CONTACT_EMAIL } from "@/data/plans";
import { subscribeLink } from "@/lib/subscribe";

// The footer and the parent dashboard link here once the monthly plan in src/data/plans.ts has a live
// checkoutUrl. The games never ask.
export const metadata: Metadata = {
  title: "Subscribe",
  description: "Keep the games updated and help more stories become games.",
  robots: subscribeLink() ? undefined : { index: false },
};

// Say only what the money really goes to. Jokes are welcome, but never about the stories, the scholars,
// the price or how to cancel.
const HELPS = [
  { title: "Games stay updated", text: "New chapters, better art and sound, and problems fixed as they come up.", icon: "M20 11a8 8 0 1 0-2 6M20 5v6h-6" },
  { title: "New games to play", text: "More stories become games, and every new game will be ready for you to play here.", icon: "M3 5c3-1 6-1 9 1 3-2 6-2 9-1v14c-3-1-6-1-9 1-3-2-6-2-9-1zM12 6v14" },
  { title: "Stories you can trust", text: "It helps me pay scholars to review what children learn here.", icon: "M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM8 12l3 3 5-6" },
];

export default function Subscribe() {
  const link = subscribeLink();
  return (
    <div className="wrap pb-16 pt-6">
      <div className="grid items-center gap-x-14 gap-y-8 lg:grid-cols-[7fr_5fr]">
        <div className="max-w-[42rem]">
          <h1>Want more stories turned into games?</h1>
          <p className="mt-5 text-[1.25rem] text-pretty">I&rsquo;m the founder of Noor&rsquo;s Lanterns. Your subscription keeps the games updated and helps me keep adding new ones for your family to play.</p>
          <p className="mt-4 text-pretty">AI writes the code for these games. It never sleeps, never complains when I change my mind, and never forgets to send its monthly bill. If your family enjoys playing, please subscribe. It keeps the AI running and new Islamic games coming. If you can&rsquo;t right now, that&rsquo;s perfectly fine. Keep playing, and keep us in your duas.</p>
          {link ? (
            <>
              <div className="mt-7"><SubscribeButton link={link} /></div>
              <p className="mt-4 text-pretty">That&rsquo;s about one fancy coffee a month.</p>
              <p className="mt-3 font-medium text-pretty">Renews every month until you cancel. Cancel any time at <a className="link" href="https://link.com">link.com</a>, or <a className="link" href={`mailto:${CONTACT_EMAIL}?subject=Cancel%20my%20subscription`}>email us</a> and we&rsquo;ll do it for you.</p>
              <p className="mt-2 text-pretty">Every game here is open to all families today, so you can keep playing without subscribing.</p>
            </>
          ) : <p className="mt-5 font-bold">Subscriptions are not open yet. Thank you for thinking of us.</p>}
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
            <p className="mt-1.5 text-pretty">{text}</p>
          </li>
        ))}
      </ul>

      <h2 className="mt-12">Other ways to help</h2>
      <p className="mt-2 max-w-[42rem]">Tell another family about KanzQuest. It&rsquo;s free, and there&rsquo;s no math question. Or <a className="link" href={`mailto:${CONTACT_EMAIL}`}>email us</a> about what your child enjoyed, and which story you would like to see next.</p>
      <p className="mt-8 max-w-[42rem] text-[1.0625rem] text-soft">A subscription supports an independent business. It is not a charitable donation and is not tax-deductible.</p>
    </div>
  );
}
