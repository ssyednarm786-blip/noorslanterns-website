import type { Metadata } from "next";
import { Policy } from "@/components/Policy";
import { SAVED } from "@/data/legal";

export const metadata: Metadata = { title: "Cookies policy", description: "This website uses no cookies. Here is what it saves on your device instead." };

export default function Cookies() {
  return (
    <Policy title="Cookies policy">
      <p><strong>This website does not use cookies.</strong> Cookies are small files that a website puts on your device, and some of them follow people from site to site. We have none, and no company puts any here for us.</p>

      <h2>What we save instead</h2>
      <p>Games need to remember where your child stopped. So the website saves progress in your browser&rsquo;s own storage, on your device. It is not sent to us, and other websites cannot read it.</p>
      <table className="policy-table">
        <thead><tr><th scope="col">Where</th><th scope="col">What it remembers</th></tr></thead>
        <tbody>{SAVED.map((s) => <tr key={s.key}><td className="font-bold">{s.where}</td><td>{s.keeps} <span className="block text-soft">Name in your browser: {s.key}</span></td></tr>)}</tbody>
      </table>
      <p>Each one is made only when that page or game is used. It stays until you clear it.</p>

      <h2>How to clear it</h2>
      <p>Open <a href="/parents/dashboard/">the parent dashboard</a> and choose Clear progress. To remove everything, including saved games and the family PIN, clear the data for noorslanterns.com in your browser&rsquo;s settings. Your child will then start again from the beginning. You can also block storage in your browser. The games will still open, but they will forget progress when the tab is closed.</p>

      <h2>Why there is no cookie pop-up</h2>
      <p>Those pop-ups ask permission to track you. We do not track you, and everything in the list above is there only to make the games work.</p>

      <h2>When you leave this website</h2>
      <p>Some links open other websites, such as Stripe&rsquo;s payment page or an app store. They may use their own cookies, and their own policies apply.</p>

      <h2>Changes</h2>
      <p>If we ever want to use cookies, we will update this page first, and ask before using any that are not needed to make the site work.</p>
    </Policy>
  );
}
