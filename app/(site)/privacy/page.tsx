import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({ title: "Privacy policy", description: "How Ancedhub Digital collects, uses and protects your information, and the choices you have.", path: "/privacy" });

export default function Privacy() {
  return (
    <article className="px-[5%] pb-24 pt-16">
      <div className="prose-site mx-auto max-w-[760px]">
        <p className="eyebrow">Last updated 30 December 2026</p>
        <h1 className="h1-page !mt-3">Privacy policy</h1>
        <p>Ancedhub Digital (&quot;we&quot;, &quot;us&quot;) runs this website, the Business Systems Check and the ANCEDHUB assistant on WhatsApp. This policy explains what information we collect through them, why, and the choices you have. We are based in Doha, Qatar, and registered in Nigeria (CAC Business Name No. 9889985).</p>
        <h2>What we collect</h2>
        <ul>
          <li>Details you give us in a form: your name, business name, email, WhatsApp number, type of business and your message.</li>
          <li>The time you choose when you book a review.</li>
          <li>The numbers you enter in the cost check, if you ask us to email you the breakdown.</li>
          <li>Your Business Systems Check answers, only if you send them to us: with an enquiry, to get your report by email, or in a WhatsApp chat. If you only use the page, your answers stay in your browser.</li>
          <li>Your WhatsApp number, the name on your WhatsApp profile and your messages, if you write to our assistant on WhatsApp.</li>
          <li>Your email address, if you subscribe to our newsletter.</li>
          <li>Basic, privacy-friendly visit statistics with no advertising cookies.</li>
        </ul>
        <h2>How we use it</h2>
        <ul>
          <li>To reply to you, arrange and hold your call with us, and send the breakdown, report or information you asked for.</li>
          <li>To answer you on WhatsApp. The first answers come from an automated assistant. An AI service, Claude by Anthropic, helps it to understand messages and write some of its answers. It receives your message, the last few lines of the chat and where you are in it, for example your score, after email addresses, phone numbers and links are taken out. You can ask for a person at any time.</li>
          <li>To remind you on WhatsApp of a call or an unfinished Business Systems Check, only if you said yes to it. Write STOP to end reminders at any time.</li>
          <li>To send our newsletter, only if you subscribed. Every email has a way to unsubscribe.</li>
          <li>To understand which pages help visitors, so we can improve the site.</li>
        </ul>
        <p>We do not sell your information, and we do not use it for anything you did not ask for.</p>
        <h2>Where it is stored</h2>
        <p>Your information is stored in a secured database with access limited to our team. We use trusted service providers to host the site, store data and send email, and they process it only on our instructions. WhatsApp messages are carried by Meta. Our assistant does not open voice notes.</p>
        <h2>How long we keep it</h2>
        <p>We keep enquiry and booking details for as long as we are in contact with you and for up to two years after, unless you ask us to delete them sooner.</p>
        <p>Business Systems Check answers from a WhatsApp chat are deleted after 30 days. If you shared your answers with us for a call or an enquiry, we delete them after 6 months. What our assistant remembers of a chat is deleted 90 days after your last message.</p>
        <h2>Your choices</h2>
        <p>You can ask to see, correct or delete the information we hold about you, or stop receiving emails, at any time. Write to <a href="mailto:hello@ancedhub.com">hello@ancedhub.com</a> and we will respond within 30 days. On WhatsApp you can also ask our assistant to delete your information.</p>
        <h2>Changes</h2>
        <p>If we change this policy, we will update the date at the top of this page.</p>
      </div>
    </article>
  );
}
