import type { Metadata } from "next";
import { CONTACT_EMAIL } from "@/data/plans";

export const metadata: Metadata = { title: "Support" };

export default function Support() {
  return (
    <div className="sheet">
      <h1>Support</h1>
      <p>The quickest way is the Report a problem button at the bottom of every page. You can also email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> with any question or problem. It helps to say which phone, tablet or computer you use, and to add a screenshot.</p>
      <h2>The browser game is slow</h2>
      <p>Close other tabs and programs, and use an up-to-date browser. On an older laptop, plug in the charger. The first visit is the slowest, because the game is downloading.</p>
      <h2>The game does not open</h2>
      <p>Reload the page once. If it still does not open, update your browser or try a different computer.</p>
      <h2>There is no sound</h2>
      <p>Check the sound button under the game, then the sound button at the top right of a puzzle. Also check that the browser tab and the computer are not muted.</p>
      <h2>My child&rsquo;s progress or gems are gone</h2>
      <p>Progress stays on one device and in one browser. Private windows do not keep it, and neither does clearing the browser&rsquo;s data.</p>
      <h2>The game says it is time to rest</h2>
      <p>The daily play time you chose has been used. Open <a href="/parents/">the parent dashboard</a> to change it or to allow 15 more minutes.</p>
      <h2>I forgot the family PIN</h2>
      <p>Clear this website&rsquo;s data in your browser&rsquo;s settings. That also clears progress and gems on this device.</p>
      <h2>Some places are locked</h2>
      <p>The browser version of KanzQuest is a free taste: all of Chapter 1, the whole stories of Prophets Adam, Nuh, Hud and Yunus (peace be upon them), the first page of 21 more, and a few minutes in other places. The rest is part of the full game, coming soon to iPhone and Android.</p>
      <h2>Starting again</h2>
      <p>For the site, open <a href="/parents/">the parent dashboard</a> and choose Clear progress. For KanzQuest, tap the lock at the top right of the courtyard to open the Parent Zone, then choose Reset progress.</p>
      <h2>Privacy</h2>
      <p>The games collect no personal information, and the site sends us a note only when somebody presses Send. Read the <a href="/privacy/">privacy policy</a>.</p>
    </div>
  );
}
