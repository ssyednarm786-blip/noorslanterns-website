import Link from "next/link";
import { ExplorerCorner } from "@/components/ExplorerCorner";
import { GameArcade } from "@/components/GameArcade";
import { Stars } from "@/components/Stars";
import { ArchWindow } from "@/components/SvgDefs";
import { TipJar } from "@/components/TipJar";
import { FLAGSHIP, GAMES } from "@/data/games";
import { SHOW_PLANS } from "@/data/plans";
import { isPlayable } from "@/lib/playable";

export default function Home() {
  const playable = GAMES.filter((g) => isPlayable(g.slug)).map((g) => g.slug);

  return (
    <>
      <section className="sky relative overflow-hidden">
        <Stars />
        <div className="wrap relative grid items-center gap-x-12 gap-y-7 pb-16 pt-6 lg:grid-cols-[5fr_7fr] lg:pb-20 lg:pt-8">
          <div className="max-lg:order-2 max-lg:text-center">
            <h1 className="text-[clamp(3.4rem,7.5vw,6.2rem)] leading-[.95]">{FLAGSHIP.title}</h1>
            <p className="mt-4 max-w-[24em] font-display text-[1.3rem] font-semibold leading-snug text-lamplight max-lg:mx-auto">Kanz means treasure, and the greatest treasure is patience and remembrance of Allah.</p>
            <p className="mt-3 max-w-[27em] text-[1.35rem] leading-snug max-lg:mx-auto">{FLAGSHIP.tagline}</p>
            <Link href={`/play/${FLAGSHIP.slug}/`} className="btn btn-gold btn-big mt-7">Play now</Link>
            <p className="mt-5 text-mist">Free to play, with nothing to install. {FLAGSHIP.ages}.</p>
          </div>
          <Link href={`/play/${FLAGSHIP.slug}/`} aria-label={`Play ${FLAGSHIP.title}`} className="relative mx-auto block w-full max-w-[720px]" tabIndex={-1}>
            <ArchWindow className="aspect-[8/7] w-full sm:aspect-[6/5]">
              <img src="/images/kanzquest-hero.webp" srcSet="/images/kanzquest-hero-900.webp 900w, /images/kanzquest-hero.webp 1680w" sizes="(max-width: 1023px) 92vw, 680px"
                alt="Noor, the winged lantern, shining above two explorers in a courtyard with teal domes, where a golden path leads to the great gateway." width={1680} height={1400} fetchPriority="high" className="h-full w-full object-cover" />
            </ArchWindow>
          </Link>
        </div>
      </section>

      <GameArcade games={GAMES} playable={playable} />

      <ExplorerCorner />

      <div className="tiles" />

      <section className="bg-panel py-16 sm:py-20">
        <div className="wrap grid gap-x-16 gap-y-8 lg:grid-cols-[4fr_6fr]">
          <div>
            <h2 className="text-[2.3rem]">For grown-ups</h2>
            <p className="mt-4 max-w-[30em]">Set the play time and see what your child has learned. Families of all faiths are welcome.</p>
            {SHOW_PLANS && <p className="mt-3 max-w-[30em]">Paid plans appear only on that page, behind a grown-up check.</p>}
            <Link href="/parents/" className="btn mt-6">Open the parent dashboard</Link>
          </div>
          <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {[
              ["No ads and no tracking", "Progress stays in the browser you play on. Nothing about your child is collected."],
              ["No chat", "Explorers can only say ready-made greetings, such as “As-salamu alaykum!”"],
              ["Gems are earned, never sold", "Noor Gems come only from finishing quests. There are no loot boxes or lucky draws."],
              ["Made with respect", "The prophets are never shown, and the people in the games have no faces."],
            ].map(([term, text]) => (
              <div key={term}>
                <dt className="font-display text-[1.25rem] font-bold leading-tight text-lamplight">{term}</dt>
                <dd className="mt-1.5">{text}</dd>
              </div>
            ))}
          </dl>
          <TipJar className="!bg-night/50 lg:col-span-2" />
        </div>
      </section>
    </>
  );
}
