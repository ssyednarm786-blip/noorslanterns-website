import type { Metadata } from "next";
import { CONTACT_EMAIL } from "@/data/plans";

export const metadata: Metadata = { title: "Support" };

export default function Support() {
  return (
    <div className="sheet">
      <h1>Support</h1>
      <p>The quickest way is Report a problem, at the bottom of every page. On some pages it is under More. You can also email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> with any question or problem. It helps to say which phone, tablet or computer you use, and to add a screenshot.</p>
      <h2>The browser game is slow</h2>
      <p>Close other tabs and programs, and use an up-to-date browser. On an older laptop, plug in the charger. The first visit is the slowest, because the game is downloading.</p>
      <h2>The game does not open</h2>
      <p>Reload the page once. If it still does not open, update your browser or try a different computer.</p>
      <h2>There is no sound</h2>
      <p>Check the sound button under the game, then the sound button at the top right of a puzzle. Also check that the browser tab and the computer are not muted.</p>
      <h2>My child&rsquo;s progress or gems are gone</h2>
      <p>Progress stays on one device and in one browser. Private windows do not keep it, and neither does clearing the browser&rsquo;s data.</p>
      <h2>The game says it is time to rest</h2>
      <p>The daily play time you chose has been used. Open <a href="/parents/dashboard/">the parent dashboard</a> to change it or to allow 15 more minutes.</p>
      <h2>The sand has run out</h2>
      <p>The sand timer is for one sitting. A grown-up can turn it over again on the same page, or change it <a href="/parents/">on the Parents page</a>. After an hour&rsquo;s break it is full again.</p>
      <h2>I forgot the family PIN</h2>
      <p>Clear this website&rsquo;s data in your browser&rsquo;s settings. That also clears progress and gems on this device.</p>
      <h2>I bought something and can&rsquo;t find it</h2>
      <p>Look for an email from Noor&rsquo;s Lanterns, and check the spam folder. You can also <a href="/shop/my-links/">get your links again</a> with the email you paid with.</p>
      <h2>Some places are locked</h2>
      <p>Everything that is finished in KanzQuest is open: the stories of all 25 prophets (peace be upon them), Hajar&rsquo;s chapter, and all four places on the World Map. Four of the five lanterns in Women of Wisdom &amp; Courage are still being built, so they stay asleep for now.</p>
      <h2>Starting again</h2>
      <p>For the site, open <a href="/parents/dashboard/">the parent dashboard</a> and choose Clear progress. For KanzQuest, tap the lock at the top right of the courtyard to open the Parent Zone, then choose Reset progress.</p>
      <h2>Privacy</h2>
      <p>The games collect no personal information, and the site sends us a note only when somebody presses Send. Read the <a href="/privacy/">privacy policy</a>.</p>
    </div>
  );
}
