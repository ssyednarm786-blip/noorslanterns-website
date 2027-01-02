import type { Metadata } from "next";
import { Contact, Policy } from "@/components/Policy";
import { CONTACT_EMAIL, PLANS } from "@/data/plans";
import { OPERATOR } from "@/data/legal";
import { subscribeLink } from "@/lib/subscribe";

export const metadata: Metadata = { title: "Terms and conditions", description: "The rules for using Noor’s Lanterns and its games." };

// Ask a lawyer to read this page before you rely on it, above all "What we cannot promise" and "If we disagree".
export default function Terms() {
  const mail = <a href={`mailto:${CONTACT_EMAIL}`}>email us</a>;
  return (
    <Policy title="Terms and conditions">
      <p>These are the rules for using noorslanterns.com, KanzQuest and our other games. We wrote them in plain words on purpose. &ldquo;We&rdquo; means {OPERATOR.name}, who makes them. By using the site or the games, you agree to these terms. If you do not agree, please do not use them.</p>

      <h2>Children and parents</h2>
      <p>If you are under 18, please ask a parent or guardian to read this page and agree to it for you. Parents and guardians are responsible for how their children use the games. The daily time limit, the family PIN and the grown-up questions are there to help you. They do not replace your own care.</p>

      <h2>Playing safely</h2>
      <p>Some games suggest moving around, such as stretching or carrying a pretend bucket. Clear some space first, and keep younger children in sight. Take breaks. Stop playing and talk to a doctor if anybody feels dizzy or unwell. Some stories are more intense than others, so a grown-up opens those. Before the Bridge is for adults only. Please do not unlock it for a child. No lock on a website is perfect, so save a family PIN on the <a href="/parents/">parent dashboard</a> if children use your device.</p>

      <h2>About the religious content</h2>
      <p>We work hard to be accurate, and we show where stories and answers come from. But we are game makers, not scholars, and not every story has been reviewed by a scholar yet. The games are for learning and play. They are not a religious ruling. For a question about your faith, please ask a scholar you trust. If you find a mistake, tell us and we will check it.</p>

      <h2>What you may do</h2>
      <p>You and your family may play the games for free, for your own enjoyment and learning. You may share links to the site, and pictures and short videos of your family playing. To use the games in a school, a masjid program or a business, please {mail} first.</p>

      <h2>What we ask you not to do</h2>
      <ul className="mt-3 list-disc space-y-1.5 pl-6">
        <li>Do not copy, sell or republish the games, their art or their words as your own.</li>
        <li>Do not try to break, overload or get around the security of the site.</li>
        <li>Do not use our forms to send spam, threats or somebody else&rsquo;s private information.</li>
        <li>Do not use the site for anything against the law.</li>
      </ul>

      <h2>Noor Gems</h2>
      <p>Noor Gems and the things you unlock with them are part of the game. They are earned by playing, and never sold. They have no money value and cannot be exchanged. Because progress is saved on your device, we cannot bring it back if it is cleared.</p>

      <h2>Paying for things</h2>
      {subscribeLink() ? (
        <>
          <p>A grown-up can subscribe for {PLANS["pass-monthly"].price} {PLANS["pass-monthly"].period}, plus any sales tax. It helps us keep the games updated and make new ones. <strong>It renews every month, and your card is charged each time, until you cancel.</strong></p>
          <p><strong>To cancel,</strong> go to <a href="https://link.com">link.com</a>, or {mail} and we will do it for you. You will not be charged again after that. If you were charged by mistake or forgot to cancel, tell us within 30 days of the charge and we will refund it.</p>
          <p>If we change the price, we will email you at least 30 days before, so you can cancel first. Payments are taken by Stripe, or by the app store you use, and their terms apply too.</p>
        </>
      ) : (
        <p>Everything on this website is free to play today. If a grown-up is ever asked to pay for something here, we will show the price, whether it renews and how to cancel before you pay. Payments are taken by Stripe, or by the app store you use, and their terms apply too.</p>
      )}

      <h2>The Shop</h2>
      <p>The Shop sells files to download, classes and 1-on-1 sessions. Every price is for one payment, and nothing in the Shop renews. Only a grown-up may buy. Stripe takes the payment, and we email you private links as soon as it is confirmed. The links work for a few days, and fresh ones are always free.</p>
      <p>You may use what you buy for your own family or in one classroom. The <a href="/shop/license/">license</a> has the details, and our <a href="/shop/refunds/">refund page</a> says when you get your money back.</p>
      <p>You can pre-order a printed book. A pre-order is free, and it is not a purchase. When the book is ready, we email you the final price with shipping, and you decide whether to buy it.</p>
      <p>Classes are for ages 13 and up. A parent buys the class and sets up any accounts. Sessions are for adults 18 and over. In a session we give you our honest advice, but we cannot promise income, savings or any particular result, and what you do with the advice is your choice.</p>

      <h2>Working with us</h2>
      <p>A grown-up can <a href="/work-with-me/">send a work request</a> for an AI project, a class or a talk. Sending one is free, and it is not a contract. If we work together, we agree on the work, the price and the dates in writing first.</p>

      <h2>Your ideas</h2>
      <p>We love hearing ideas. If you send us one, you let us use it in our games without paying you, and you keep the right to use it yourself. Please send only what you are happy to share.</p>

      <h2>Who owns what</h2>
      <p>The games, the art, the characters, the words we wrote and the names KanzQuest and Noor&rsquo;s Lanterns belong to {OPERATOR.name}, except for the parts made by others:</p>
      <ul className="mt-3 list-disc space-y-1.5 pl-6">
        <li>The Quran belongs to no company. The Arabic text in KanzQuest is the Tanzil Quran Text, copyright the <a href="https://tanzil.net/">Tanzil Project</a> (<a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a>). It came to us through <a href="https://alquran.cloud/">AlQuran.cloud</a>, <a href="https://github.com/risan/quran-json">quran-json</a> (<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>) and <a href="https://github.com/fawazahmed0/quran-api">Quran API</a>.</li>
        <li>KanzQuest is made with the Godot Engine (<a href="/licenses/godot.txt">license</a>).</li>
        <li>Other games use open source code and fonts (<a href="/games/jannahcraft/LICENSES.txt">JannahCraft</a>, <a href="/games/before-the-bridge/LICENSES.txt">Before the Bridge</a>, <a href="/games/lava-leap/LICENSES.txt">Lava Leap</a>, <a href="/games/ramadan-bazaar/LICENSES.txt">Ramadan Bazaar</a>, <a href="/games/sky-of-noor/LICENSES.txt">Sky of Noor</a>, <a href="/games/quran-garden/LICENSES.txt">Quran Garden</a>). The website&rsquo;s own fonts are <a href="/fonts/OFL-Lexend.txt">Lexend</a> and <a href="/fonts/OFL-Andika.txt">Andika</a>.</li>
      </ul>
      <p>If you think something here uses your work without permission, {mail}. Tell us what it is and where you saw it, and we will look into it quickly.</p>

      <h2>If something is hard to use</h2>
      <p>We want every child and parent to be able to play, including people with disabilities. If something on the site is hard to see, hear, read or press, please tell us and we will try to fix it.</p>

      <h2>Changes to the site</h2>
      <p>We are always building. Games may change, move or close, and the site may sometimes be down. We may stop somebody from using the site if they break these rules.</p>

      <h2>What we cannot promise</h2>
      <p><strong>The site and the games are provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;. As far as the law allows, we make no warranties of any kind, including that they will always work, be free of mistakes, or suit a particular purpose.</strong></p>
      <p><strong>As far as the law allows, we are not responsible for indirect losses, or for lost progress or data. If we are ever found responsible for something, the most we will owe you is what you paid us in the 12 months before it happened, or 50 US dollars, whichever is more.</strong></p>
      <p>Some places do not allow limits like these, so some of them may not apply to you. Nothing here takes away rights that the law says you always have.</p>

      <h2>If we disagree</h2>
      <p>Please {mail} first and give us 30 days to put it right. Most things can be fixed that way. These terms follow the laws of Texas, United States, and any court case would be in the state or federal courts of Texas, unless the law where you live gives you the right to use your own courts.</p>

      <h2>Changes to these terms</h2>
      <p>If we change these terms, we will change the date at the top. If a change is important, we will also put a note on the home page. If one part of these terms turns out not to be valid, the rest still counts.</p>

      <h2>Contact</h2>
      <Contact />
    </Policy>
  );
}
