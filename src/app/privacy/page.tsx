import type { Metadata } from "next";
import { Contact, Policy } from "@/components/Policy";
import { CONTACT_EMAIL } from "@/data/plans";

export const metadata: Metadata = { title: "Privacy policy", description: "What Noor’s Lanterns and KanzQuest collect, why, and how long it is kept." };

// If you add accounts, payments, analytics or a new web host, change this page BEFORE it goes live.
// Everything here is a promise. Keep the deletion times under "How long we keep it".
export default function Privacy() {
  const mail = <a href={`mailto:${CONTACT_EMAIL}`}>email us</a>;
  return (
    <Policy title="Privacy policy">
      <p>This policy covers the KanzQuest game on phones and tablets, the games you can play in a browser, and this website. They are made for children and families, so we built them to need as little information as possible.</p>

      <h2>The short version</h2>
      <ul className="mt-3 list-disc space-y-1.5 pl-6">
        <li>No ads, no tracking, no analytics, no open chat and no accounts.</li>
        <li>Progress is saved on your own device. We cannot see it.</li>
        <li>We only receive what somebody chooses to send us: a note, an email, or a work request, pre-order, booking or payment from a grown-up.</li>
        <li>A parent can ask us at any time to show or delete what we have.</li>
      </ul>

      <h2>What we collect from children</h2>
      <p>We never ask a child for a name, age, email address, phone number, photo, voice or location. Explorer names are picked from two lists of words, so nobody can type a real one.</p>
      <p>One game, Before the Bridge, is for adults only. Its lock asks for the family PIN, or for a birth year when there is no PIN. The answer is checked on the device. It is not saved, and it is never sent to us.</p>
      <p>There is one thing a child can send us: <strong>a note</strong>, with the Report a problem form or a robot helper called Fanoos. Nothing is sent until somebody presses Send. A note holds what was typed, which game it is about, the page it was sent from, and the kind of device, browser and screen size. We ask children to leave out their name, phone number and address, and the website takes out email addresses, phone numbers and links before the note is sent. We cannot tell who is a child, so we treat every note as if a child wrote it. Notes are never shown to other visitors.</p>
      <p>Fanoos answers with replies we wrote ourselves. What is typed does not go to an AI service.</p>

      <h2>What we collect from grown-ups</h2>
      <ul className="mt-3 list-disc space-y-1.5 pl-6">
        <li><strong>If you ask for a reply to a note,</strong> we receive the email address you type.</li>
        <li><strong>If you email us,</strong> we receive your address and message.</li>
        <li><strong>If you send a work request,</strong> after a grown-up question, we receive your name, your email address, your phone number if you gave one, and what you tell us about your business or event.</li>
        <li><strong>If you pre-order a printed book,</strong> after a grown-up question, we receive your name, your email address, and which book and how many copies you would like. We ask for no address and no payment.</li>
        <li><strong>If you pay for something,</strong> you pay on a page run by Stripe, not on this website, after a grown-up question. We can see your name, email address, phone number if you gave one, the amount and basic payment details. We never see your full card number.</li>
        <li><strong>If you buy a download or a class in the Shop,</strong> after a grown-up question, we keep your email address, what you bought, the amount and the date. We ask for no name, and never for anything about a child.</li>
        <li><strong>If you book a session,</strong> we also keep your name, what your business does, the task you tell us about, your time zone and the time you picked. Sessions are for adults only.</li>
      </ul>

      <h2>Internet addresses</h2>
      <p>Every website has to receive an internet address (IP address) to send a page back. Here, Cloudflare receives it because it hosts the website and protects it from attacks, and FormSubmit receives it when it carries a note, a work request or a pre-order for us. It is used only to show the pages, deliver notes and requests, keep the site safe and stop spam. We do not use it to contact anybody, show ads, build a profile or follow anybody across websites, and we have added no tool that does.</p>

      <h2>How we use it</h2>
      <p>We use notes and emails only to fix problems, make the games better, reply to grown-ups and help keep children safe. We use work requests only to reply to you and plan the work you asked about, and pre-orders only to tell you about that book. We use payment and booking details only to run what you paid for, answer questions and keep the records the law asks for. We do not sell personal information, and we do not share it for advertising or to train AI.</p>

      <h2>Who helps us</h2>
      <p>These companies handle information for us, only so the site can work:</p>
      <ul className="mt-3 list-disc space-y-1.5 pl-6">
        <li><strong>Cloudflare</strong> hosts the website, protects it from attacks, and runs the Shop: its orders, bookings and private files. (<a href="https://www.cloudflare.com/privacypolicy/">Cloudflare&rsquo;s privacy policy</a>)</li>
        <li><strong>FormSubmit</strong> passes notes, work requests and pre-orders to our email when Resend can&rsquo;t. (<a href="https://formsubmit.co/">FormSubmit</a>)</li>
        <li><strong>Google</strong> runs our email, and the calendar and video calls for sessions. (<a href="https://policies.google.com/privacy">Google&rsquo;s privacy policy</a>)</li>
        <li><strong>Resend</strong> passes notes, work requests and pre-orders to our email, and sends the Shop&rsquo;s emails, such as your download links. (<a href="https://resend.com/legal/privacy-policy">Resend&rsquo;s privacy policy</a>)</li>
        <li><strong>Stripe</strong> takes payments from grown-ups. (<a href="https://stripe.com/privacy">Stripe&rsquo;s privacy policy</a>)</li>
      </ul>
      <p>Apple&rsquo;s App Store and Google Play provide the app downloads, and may process information under their own privacy policies. We may also share information if the law requires it, or to protect somebody from harm.</p>

      <h2 id="how-long">How long we keep it</h2>
      <p>We keep information only while we need it, and never forever.</p>
      <table className="policy-table">
        <thead><tr><th scope="col">What, and why we need it</th><th scope="col">When it is deleted</th></tr></thead>
        <tbody>
          <tr><td><strong className="block">Notes</strong>To fix problems and keep children safe</td><td>From our email, within 90 days. Resend and FormSubmit delete their copies after 30 days.</td></tr>
          <tr><td><strong className="block">Emails, work requests and pre-orders from grown-ups</strong>To reply and remember what was agreed</td><td>Within 12 months of the last message. Resend and FormSubmit delete their copies of a request after 30 days.</td></tr>
          <tr><td><strong className="block">Session bookings</strong>To hold the session and send your action plan</td><td>Within 12 months of the session</td></tr>
          <tr><td><strong className="block">Shop orders and payment records</strong>To send your links again, and for tax and accounting</td><td>When tax law no longer asks us to keep them</td></tr>
          <tr><td><strong className="block">Saved progress</strong>So your child can carry on playing</td><td>It is only on your device, until you clear it</td></tr>
        </tbody>
      </table>

      <h2>Your choices as a parent</h2>
      <p>You can ask us to show you what we have from your child, delete it, or not keep anything more from them. You can do the same for your own information, or ask us to correct it. Just {mail}. We may ask a question to be sure it is you, and we will answer within 30 days. We never ask for more information than a game needs before your child can play.</p>
      <p>To clear what is saved on your device, open <a href="/parents/dashboard/">the parent dashboard</a> and choose Clear progress. In KanzQuest, a parent can choose Reset progress in the Parent Zone, or uninstall the game. Clearing this website&rsquo;s data in the browser&rsquo;s settings deletes everything saved here. The <a href="/cookies/">cookies policy</a> lists what is saved.</p>
      <p>We give every family these choices, wherever they live. We work in the United States, so information you send us is handled there.</p>

      <h2>Do Not Track</h2>
      <p>We do not track anybody, so the site works the same whether or not your browser sends a Do Not Track or Global Privacy Control signal.</p>

      <h2>The games on your device</h2>
      <p><strong>Permissions.</strong> The game can make the device vibrate. This version does not use the microphone, location or contacts.</p>
      <p><strong>Camera.</strong> Only one page can use the camera: The floating rings, our small hologram. It is off until a grown-up turns it on, so that wooden blocks can turn the rings. The picture is read on your device. It is never recorded, saved or sent, and the camera stops when you turn it off or leave the page.</p>
      <p><strong>Read aloud.</strong> If read aloud is turned on, the game uses the voice built into your device or browser. Its maker&rsquo;s own policy applies to that voice. The games never record anybody&rsquo;s voice.</p>
      <p><strong>Pictures.</strong> Some games can save a picture of something your child built. It is a picture of the game, not a photo from the camera, and it stays on the device.</p>

      <h2>Keeping it safe</h2>
      <p>The best protection is collecting very little. Notes and payments travel over an encrypted connection. No system is perfect, so if something ever goes wrong with your information, we will tell you as the law requires.</p>

      <h2>Changes</h2>
      <p>If we change this policy, we will change the date at the top. If a change means collecting anything new, we will update this page before it starts, put a note on the home page, and ask parents first when the law says we should.</p>

      <h2>Who we are</h2>
      <Contact />
      <p>Questions from parents are always welcome.</p>
    </Policy>
  );
}
