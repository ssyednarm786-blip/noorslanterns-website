import type { Metadata } from "next";
import Link from "next/link";
import { getGame } from "@/data/games";
import { CONTACT_EMAIL } from "@/data/plans";
import { TRAYS } from "@/data/shelf";

const title = "Play, Learn, Remember";
const description = "Why a mother, the founder of Noor’s Lanterns, built KanzQuest and a safe home for Islamic games.";
export const metadata: Metadata = {
  title: "About",
  description,
  openGraph: { type: "article", siteName: "Noor's Lanterns", title, description, images: [{ url: "/images/share.jpg", width: 1200, height: 630 }] },
};

/** KanzQuest has its own part of the page. A game that isn't on this site yet stays hidden. */
const PLAY = [
  ["sky-of-noor", "Sky of Noor", "climb above the clouds, where standing still and being thankful open the way, and wake the sleeping stars."],
  ["quran-garden", "Quran Garden", "learn short surahs and daily duas, bring the water in, and watch your garden grow."],
  ["ramadan-bazaar", "Ramadan Bazaar", "run a food stall for thirty days of Ramadan, with biryani, jalebi and one very hungry goat."],
  ["lava-leap", "Lava Leap: Aksa’s Rescue", "answer a question, jump before the ground sinks, and carry the animals home."],
  ["lantern-race", "Lantern Race", "race to find hidden answers from the Quran and hadith, alone or beside someone you love. Parents, be ready to lose gracefully."],
  ["jannahcraft", "JannahCraft", "do good deeds and build a garden inspired by the gardens of Paradise. Path of Light, a night journey in ten chapters, is inside for a grown-up to open."],
  ["before-the-bridge", "Before the Bridge", "Live one day, carry your light across the bridge, and see what waits on both sides."],
].filter(([slug]) => getGame(slug));

/** The founder's own story, in her words. When a game opens, move it from "Coming next" to PLAY. */
export default function About() {
  return (
    <article>
      <header className="evening">
        <picture>
          <source media="(max-width: 720px)" srcSet="/images/pages/night-phone.webp" />
          <img src="/images/pages/night.webp" alt="A desk in the evening: a lit brass lantern, a wooden laptop with a little game on it, a cup of tea, and an open pop-up book." width={2736} height={1064} fetchPriority="high" />
        </picture>
        <h1>{title}</h1>
      </header>
      <div className="story"><div className="words">
      <p>Assalamu alaikum, and welcome.</p>
      <p>I love working on the computer, and I love being helpful. Noor’s Lanterns is where the two meet.</p>
      <p>Children and adults both love to play, and we remember more when we’re having fun. So I wanted a place where all of us can play, feel comfortable, and learn the Quran, the Names of Allah and the stories of our beloved prophets, peace be upon them. I thought, why not bring the books alive and let people experience our history?</p>
      <p>Most nights, once the house goes quiet, I open my laptop. Almost everything you see here was built in those hours, one small piece at a time.</p>
      <p>I’m a mother first. I’m also the founder of Noor’s Lanterns, a home for Islamic games where children can play safely, with no ads and no chats with strangers.</p>

      <h2>Why I come back every day</h2>
      <p>Not every night goes well. Things break. I record my screen, write down what went wrong, and come back the next day to try again.</p>
      <p>I keep coming back because I believe sabr and consistency bring blessing. The Prophet ﷺ taught us that the deeds most beloved to Allah are the ones done regularly, even if they are small (<a href="https://sunnah.com/bukhari:6464">Sahih al-Bukhari 6464</a>). So I do a little each day and leave the rest to Allah. Some days the little thing is a whole garden. Some days it’s one button, finally in the right place.</p>
      <p>I’ve learned to welcome change, too. My first game has had three names, and I’m glad I didn’t stop at the first. Nothing here is carved in stone. If a child or a parent shows me a better way, I’m happy to take it.</p>

      <h2>Where it began</h2>
      <p>It began with my mom. When I was little, she told me the stories of the prophets, peace be upon them. Then I grew up and life got busy. One day I reached for those stories again and found that whole ones had slipped away.</p>
      <p>So I wanted a platform where everything comes together in one place, and where children and adults could step inside the stories and explore. Building that place has been my teacher, too. Most of the stories I once had to search for, I can now tell by heart.</p>

      <h2>Step inside KanzQuest</h2>
      <p><Link href="/play/kanzquest/">KanzQuest</Link> is where it all started. Your child becomes a little explorer and steps onto the pages of a giant pop-up book, and each book is the story of a prophet, peace be upon them all.</p>
      <p>Take the story of Prophet Yunus, peace be upon him. Children tie down the crates as the storm comes in, find three soft lights in the dark, and put the words of his dua in order. Then they reach the sunny shore and water the little plants.</p>
      <p>Every ayah they learn grows a flower. Every Name of Allah they learn lights a star. They go at their own pace, there’s always a hint, and nobody ever loses.</p>
      <p>Kanz means treasure, and the greatest treasure is patience and remembrance of Allah.</p>

      <h2>More worlds to explore</h2>
      <ul className="worlds">
        {PLAY.map(([slug, name, what]) => (
          <li key={slug}>
            {slug in TRAYS && <img src={`/images/shelf/small-${slug}.webp`} alt="" width={480} height={331} loading="lazy" />}
            <p><strong><Link href={`/play/${slug}/`}>{name}</Link>:</strong> {getGame(slug)?.adultsOnly && "for adults only. "}{what}</p>
          </li>
        ))}
      </ul>
      <p>Coming next, in sha Allah: <strong>Kahf: Four Trials</strong>, an adventure through the events of Surah Al-Kahf.</p>

      <h2>The work behind the lanterns</h2>
      <p>My background is in automation engineering. I stepped away from my career for a while, and when I came back there were new tools to learn from the beginning. I’m still learning them.</p>
      <p>AI writes the code, and I direct it. How each world looks, what each story teaches and what should never be shown are my decisions. The prophets, peace be upon them, are never shown. Twelve days after the first night of work, this website was open and children were able to play.</p>
      <p>If you have an idea for your own business or classroom, I’d be glad to <Link href="/work-with-me/">work with you</Link>.</p>

      <h2>Come and play</h2>
      <p>Pick a game and play it with your child tonight. Then tell me what made them smile, and what made them stuck. The stories are told in my own plain words, with the source beside each one, so if you notice a mistake, please write to me at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Children are the most honest reviewers I know, and I read their notes with an open heart.</p>
      <p>Thank you for being here. Please keep us in your duas.</p>
      <p>And if you have a dream of your own, waiting for the house to go quiet, say Bismillah and begin. Then come back tomorrow.</p>
      </div></div>
    </article>
  );
}
