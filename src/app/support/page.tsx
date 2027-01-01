import type { Metadata } from "next";
import { ReportButton } from "@/components/ReportButton";
import { CONTACT_EMAIL } from "@/data/plans";

export const metadata: Metadata = { title: "Support" };

export default function Support() {
  return (
    <>
      <section className="opening">
        <div>
          <h1>Support</h1>
          <p>The quickest way is to report a problem here. You can also email <a className="link" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> with any question or problem. It helps to say which phone, tablet or computer you use, and to add a screenshot.</p>
          <ReportButton className="btn btn-blue" />
        </div>
        <img src="/images/pages/mend.webp" alt="A wooden toy horse on wheels, being mended. Beside it are a spare wheel, a small mallet and a toolbox with thread." width={1248} height={988} />
      </section>
      <section className="band band-white">
        <h2>Playing</h2>
        <div className="answers">
          <div><h3>The browser game is slow</h3><p>Close other tabs and programs, and use an up-to-date browser. On an older laptop, plug in the charger. The first visit is the slowest, because the game is downloading.</p></div>
          <div><h3>The game does not open</h3><p>Reload the page once. If it still does not open, update your browser or try a different computer.</p></div>
          <div><h3>There is no sound</h3><p>Check the sound button under the game, then the sound button at the top right of a puzzle. Also check that the browser tab and the computer are not muted.</p></div>
          <div><h3>My child&rsquo;s progress or gems are gone</h3><p>Progress stays on one device and in one browser. Private windows do not keep it, and neither does clearing the browser&rsquo;s data.</p></div>
          <div><h3>Some places are locked</h3><p>Everything that is finished in KanzQuest is open: the stories of all 25 prophets (peace be upon them), Hajar&rsquo;s chapter, and all four places on the World Map. Four of the five lanterns in Women of Wisdom &amp; Courage are still being built, so they stay asleep for now.</p></div>
        </div>
      </section>
      <section className="band band-tint">
        <h2>Time and the family PIN</h2>
        <div className="answers">
          <div><h3>The game says it is time to rest</h3><p>The daily play time you chose has been used. Open <a href="/parents/dashboard/">the parent dashboard</a> to change it or to allow 15 more minutes.</p></div>
          <div><h3>The sand has run out</h3><p>The sand timer is for one sitting. A grown-up can turn it over again on the same page, or change it <a href="/parents/">on the Parents page</a>. After an hour&rsquo;s break it is full again.</p></div>
          <div><h3>I forgot the family PIN</h3><p>Clear this website&rsquo;s data in your browser&rsquo;s settings. That also clears progress and gems on this device.</p></div>
          <div><h3>Starting again</h3><p>For the site, open <a href="/parents/dashboard/">the parent dashboard</a> and choose Clear progress. For KanzQuest, tap the lock at the top right of the courtyard to open the Parent Zone, then choose Reset progress.</p></div>
        </div>
      </section>
      <section className="band band-white">
        <h2>The Shop and your privacy</h2>
        <div className="answers">
          <div><h3>I bought something and can&rsquo;t find it</h3><p>Look for an email from Noor&rsquo;s Lanterns, and check the spam folder. You can also <a href="/shop/my-links/">get your links again</a> with the email you paid with.</p></div>
          <div><h3>Privacy</h3><p>The games collect no personal information, and the site sends us a note only when somebody presses Send. Read the <a href="/privacy/">privacy policy</a>.</p></div>
        </div>
      </section>
    </>
  );
}
