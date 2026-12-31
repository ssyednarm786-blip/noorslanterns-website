import type { Metadata } from "next";
import Link from "next/link";
import { getGame } from "@/data/games";
import { CONTACT_EMAIL } from "@/data/plans";

const description = "Why a mother, the founder of Noor’s Lanterns, built KanzQuest and a safe home for Islamic games.";
export const metadata: Metadata = {
  title: "About",
  description,
  openGraph: { type: "article", siteName: "Noor's Lanterns", title: "The games I built after bedtime", description, images: [{ url: "/images/share.jpg", width: 1200, height: 630 }] },
};

const PLAY = [
  ["kanzquest", "KanzQuest", "solve water puzzles, light the lanterns and step into the stories of all 25 prophets, peace be upon them."],
  ["lantern-race", "Lantern Race", "race a rival to find hidden answers from the Quran and hadith. You may lose to your own child. Be graceful."],
  ["jannahcraft", "JannahCraft", "do good deeds and build a garden inspired by the gardens of Paradise. Path of Light, a night journey in ten chapters, is inside it for a grown-up to open."],
  ["before-the-bridge", "Before the Bridge", "live one day, carry your light across the bridge and see what waits on both sides."],
  ["sky-of-noor", "Sky of Noor", "climb through five places above the clouds, where standing still and being thankful open the way. Wake the stars that are asleep, and learn five of the Names of Allah."],
];

const NEXT = [
  ["Quran Garden", "grow a garden by learning short surahs and daily duas."],
  ["Ramadan Bazaar", "build your own night market and get it ready for iftar. Samosas not included, sadly."],
  ["Kahf: Four Trials", "an adventure through the events of Surah Al-Kahf."],
];

/** The founder's own story, in her words. When a game opens, move it from NEXT to PLAY. */
export default function About() {
  return (
    <article className="sheet">
      <h1>The games I built after bedtime</h1>
      <p>Assalamu alaikum. I’m the founder, director and designer of Noor’s Lanterns. I’m also a mother, which is the job with the longest hours.</p>
      <p>Most of this website was made at night. I would wait for my little one to fall asleep, then open my laptop and start. Every mother knows how this goes. The child who could barely keep their eyes open suddenly needs water, then one more story, then a serious talk about dinosaurs. In the day I carried the ideas around with me. At night I built them.</p>

      <h2>Why I started</h2>
      <p>When my sisters and I were little, our mom used to tell us the stories of the prophets. Then I grew up, and like most moms and dads, I got busy managing life and work. When it was my turn to tell them to my daughter, I realized I had forgotten whole stories.</p>
      <p>So at bedtime I searched online for PDF books on my phone and read to her from those. It could take me 15 minutes to find one. Fifteen minutes is a very long time when a small person is waiting for her story.</p>
      <p>There is so much to learn, and so much to show our little ones. I thought, why not have it all in one place?</p>
      <p>I wanted a place where our little ones can play safely, without ads or chats with strangers, and enjoy it like they’re watching a movie. Except in this one, they get to walk around inside it. And if a parent gets to drink one cup of tea while it’s still hot, even better.</p>

      <h2>Inside KanzQuest</h2>
      <p>In KanzQuest, a child becomes a little explorer and steps onto the pages of a giant pop-up book. Each book is the story of one of our beloved prophets, peace be upon them, and the child helps the story along. The prophets themselves are never shown.</p>
      <p>The story of Prophet Yunus, peace be upon him, is the one my daughter loves to hear every night. In the game, children tie down the crates on the ship as the storm comes in. They find three soft lights in the dark and put the words of his dua in order, the dua that Allah answered. Then they reach the sunny shore and water the little plants.</p>
      <p>They learn the Quran and the 99 Names of Allah by playing, too. They start with Al-Fatiha, and every ayah they learn grows a flower in the garden. Every Name they learn lights a star in the night sky, and it comes with a small mission for real life, like “Be gentle with someone younger than you today.” The first 20 Names are ready, and more are on the way.</p>
      <p>This is the Montessori idea I had in mind: children learn by doing, at their own pace. They choose the story, and they choose easy, medium or tricky puzzles. If they get stuck, there’s a hint. Nobody ever loses.</p>
      <p>Then comes bedtime. You and your child pick a story, turn the pages together, and the screen and the music slowly grow dim. You also choose how many stories before you start, so “just one more” has finally met its match. The night ends with the dua the Prophet ﷺ said before sleeping.</p>
      <p>It has taught me, too. From playing and reading, I’ve memorized most of the stories, and Names of Allah along with them. The mom who used to search her phone at bedtime can now tell the stories herself.</p>

      <h2>Starting again after a break</h2>
      <p>My background is in IT, as an automation engineer. I took a break from my career to care for my daughter. When I came back, I had new tools to learn from the beginning: Claude, Muse and Gemini. I’m still learning them. Three AI tools, and not one of them can put a child to bed. I checked.</p>
      <p>On the first night, I described the game I could see in my mind, with all 25 prophets, the surahs and the 99 Names. Then I asked Claude, “Be honest with me. Will the kids enjoy this game?” It told me nobody could know until real children played it. Very diplomatic, like an aunty who has been asked about the food at a wedding. So the only way to find out was to build it.</p>
      <p>On this project I’m the founder, the director, the designer and the final say on what goes in. AI writes the code. How the world looks, what the stories teach and what should never be shown are my decisions. Things broke. When they did, the director recorded her screen and wrote a very firm note to the team. Then she remembered that she is the team. The game has been Light Noor Lantern, Little Noor’s Lanterns and very nearly NurLantern. Babies get named faster than this. In the end it became KanzQuest.</p>
      <p>Kanz means treasure, and the greatest treasure is patience and remembrance of Allah. I needed plenty of both.</p>
      <p>Twelve days after that first night, noorslanterns.com was open, and children could play the stories of all 25 prophets.</p>
      <p>The laundry, I’m sorry to report, still has no launch date.</p>

      <h2>Learning to tell people about it</h2>
      <p>I didn’t know social media marketing, and I’m still learning it. So I went back to something I do know, which is automation. I made a reel bot. One run in the terminal gives me 10 reels. It never gets tired, never asks for water and never wants one more story. It’s my employee of the month.</p>
      <p>If you’d like a bot for your own business, or somebody to teach your group about AI, you can <Link href="/work-with-me/">work with me</Link>.</p>

      <h2>What you can play today</h2>
      <ul className="mt-3 list-disc space-y-1.5 pl-6">
        {PLAY.map(([slug, name, what]) => <li key={slug}><strong><Link href={`/play/${slug}/`}>{name}</Link>:</strong> {what}{getGame(slug)?.adultsOnly && " This one is for adults only."}</li>)}
      </ul>

      <h2>What I’m building next</h2>
      <ul className="mt-3 list-disc space-y-1.5 pl-6">
        {NEXT.map(([name, what]) => <li key={name}><strong>{name}:</strong> {what}</li>)}
      </ul>

      <h2>For our generation</h2>
      <p>I wanted to use my IT skills to build an Islamic gaming platform for our generation. It’s still growing, and a scholar’s review is still ahead. If you see a mistake, or your child has an idea, please write to me at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Children are the most honest reviewers I know, so I’m bracing myself.</p>
      <p>Please keep us in your duas. And if your little one is asleep and you have an idea of your own, say Bismillah and start tonight. Just check on them twice first. They might be pretending.</p>
    </article>
  );
}
