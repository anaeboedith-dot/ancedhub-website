import type { Metadata } from "next";
import { BookingForm, MessageForm } from "@/components/BookingForm";
import CostCalculator from "@/components/CostCalculator";
import JsonLd from "@/components/JsonLd";
import { Check } from "@/components/ui";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import { buildDays } from "@/lib/availability";
import { getSettings, getTakenSlots } from "@/lib/data";

export const dynamic = "force-dynamic";
export const metadata: Metadata = pageMeta({
  title: "Book a Free Automation Review",
  description: "Book a free 30-minute Automation Needs Review, or work out what manual work costs your business every month.",
  path: "/book",
});

const GETS = ["A map of where your team’s time goes", "The first process to automate", "The outcome you can expect", "A fixed quote, no obligation"];

export default async function Book() {
  const [{ availability, contact }, taken] = await Promise.all([getSettings(), getTakenSlots(21)]);
  const days = buildDays(availability, taken, 14);
  const tzLabel = availability.timezone === "Asia/Qatar" ? "Qatar time" : availability.timezone;

  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Book a free review", path: "/book" }])} />
      <section className="px-[5%] pt-10">
        <div className="wrap glass slab lift-in px-[clamp(24px,5vw,68px)] pb-[clamp(36px,5vw,56px)] pt-[clamp(36px,5vw,56px)]">
          <span className="ring-accent -right-24 -top-40 h-[380px] w-[380px]" aria-hidden="true" />
          <div className="relative">
            <p className="eyebrow">Free Automation Needs Review</p>
            <h1 className="h1-page mt-5 max-w-[880px]">Thirty minutes to find the one process worth fixing first.</h1>
            <ul className="mt-7 flex flex-wrap gap-x-7 gap-y-3">
              {GETS.map((g) => <li key={g} className="flex gap-2.5 text-base font-medium text-ink"><Check />{g}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="px-[5%] pb-20 pt-14">
        <div className="wrap"><BookingForm days={days} timezoneLabel={tzLabel} /></div>
      </section>

      <section id="cost-check" className="scroll-mt-24 px-[5%] pb-20">
        <div className="wrap glass slab flex flex-wrap items-center gap-10 px-[clamp(24px,5vw,56px)] py-[clamp(32px,4vw,52px)]">
          <div className="min-w-0 flex-[1_1_360px]">
            <p className="eyebrow">Not ready to book?</p>
            <h2 className="mt-4 text-[clamp(28px,3vw,36px)] font-extrabold leading-[1.08] tracking-[-0.03em] text-white">See what manual work costs you every month.</h2>
            <p className="mt-3.5 text-base leading-relaxed text-muted">This calculator shows what doing the work by hand already costs your business, not what we charge. Use rough weekly numbers in your own currency, then leave your email for the breakdown and the one process we would fix first.</p>
          </div>
          <CostCalculator />
        </div>
      </section>

      <section className="px-[5%] pb-[104px]">
        <div className="wrap flex flex-wrap gap-10">
          <div className="min-w-0 flex-[1_1_320px]">
            <h2 className="text-[28px] font-extrabold tracking-[-0.025em] text-white">None of these times work?</h2>
            <p className="mt-3 text-base leading-relaxed text-muted">Send a message and we will find a time, or reach us directly.</p>
            <p className="mt-5 flex flex-col gap-2 text-[15px]">
              <a className="link self-start" href={`mailto:${contact.email}`}>{contact.email}</a>
              <a className="link self-start" href={contact.whatsapp} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
            </p>
          </div>
          <div className="card min-w-0 flex-[2_1_560px] p-[clamp(20px,3vw,32px)]"><MessageForm /></div>
        </div>
      </section>
    </>
  );
}
