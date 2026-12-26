import type { Metadata } from "next";
import { CONTACT_EMAIL } from "@/data/plans";

export const metadata: Metadata = { title: "Privacy policy" };

// If you add accounts, payments, analytics or a new web host, change this page BEFORE it goes live.
export default function Privacy() {
  return (
    <div className="sheet">
      <h1>Privacy policy</h1>
      <p>Last updated: December 25, 2026</p>
      <p>KanzQuest and the games on this website are for children, and are made by NoorKanz. We built them so that families do not have to share anything to play. This policy covers the KanzQuest game on phones and tablets, the games you can play in a browser, and this website.</p>
      <h2>What we collect</h2>
      <p>Nothing from the games. The games and this website do not collect, send, sell or share personal information from children or adults. There are no accounts, ads, chat, analytics or tracking. There are two exceptions, both explained below: a note that somebody chooses to send us, and an optional subscription from a grown-up.</p>
      <h2>What stays on your device</h2>
      <p>This website saves your child&rsquo;s explorer in your browser only: the two-word name they pick from a list, how the explorer looks, the switches for dim lights, bigger words and quiet games, Noor Gems, finished quests, minutes played each day, and the time limit and PIN you set. We never ask for a real name, age or email address, and we cannot see any of this.</p>
      <p>Each game also saves its own progress, settings and play time on your device only. When you play in a browser, they are saved in that browser. If a grown-up uses the Photo button in the Builder&rsquo;s Garden, a picture of the garden made in the game is saved on the device. It is not a photo from the camera.</p>
      <h2>Permissions</h2>
      <p>The game can make the device vibrate. This version does not use the camera, microphone, location or contacts.</p>
      <h2>Read aloud</h2>
      <p>If a parent turns on read aloud, the game uses the voice built into your device. Your device maker&rsquo;s or voice provider&rsquo;s own policy applies to that voice.</p>
      <h2>This website</h2>
      <p>We do not use cookies on this website. It is hosted by GitHub Pages. Like any web host, GitHub receives the internet address (IP address) of each visitor&rsquo;s device, and it keeps it for security. We do not receive it. GitHub explains this in its <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">privacy statement</a>.</p>
      <h2>If somebody sends us a note</h2>
      <p>This website has a Report a problem form, and a robot helper called Fanoos. Nothing is sent until somebody presses Send. Fanoos answers with replies we wrote ourselves, and what is typed does not go to an AI service.</p>
      <p>A note holds what was typed, which game it is about, the page it was sent from, and the kind of device, browser and screen size. We ask children to leave out their name, phone number and address, and the website takes out email addresses, phone numbers and links before the note is sent. Only a grown-up who asks for a reply is asked for an email address.</p>
      <p>A service called <a href="https://formsubmit.co/">FormSubmit</a> passes the note to our email, and keeps a copy for up to 30 days. We use notes only to fix problems, make the games better and reply. To have a note deleted, email us.</p>
      <h2>If a grown-up subscribes</h2>
      <p>Subscribing is optional. It is paid on a page run by Stripe, not on this website, and a grown-up answers a question before it opens. Stripe collects the payer&rsquo;s email address and payment details to take the payment. We never see the full card number. We can see the payer&rsquo;s email address, the amount and basic payment details, and we use them only to keep our records and answer questions. Stripe explains how it uses information in its <a href="https://stripe.com/privacy">privacy policy</a>.</p>
      <h2>App stores</h2>
      <p>Apple&rsquo;s App Store and Google Play provide the app downloads, and may process information under their own privacy policies.</p>
      <h2>Deleting information</h2>
      <p>On this website, open <a href="/parents/">the parent dashboard</a> and choose Clear progress. In KanzQuest, a parent can choose Reset progress in the Parent Zone, or uninstall the game. Clearing this website&rsquo;s data in the browser&rsquo;s settings deletes everything saved here.</p>
      <h2>If you email us</h2>
      <p>If you write to us, we use your email address and message only to reply to you.</p>
      <h2>Changes</h2>
      <p>If a later version adds something that uses data or the camera, we will update this page before that version is released.</p>
      <h2>Contact</h2>
      <p>Questions from parents are welcome: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
    </div>
  );
}
