import type { Metadata } from "next";
import { BookingForm, MessageForm } from "@/components/BookingForm";
import CostCalculator from "@/components/CostCalculator";
import { Check } from "@/components/ui";
import { buildDays } from "@/lib/availability";
import { getSettings, getTakenSlots } from "@/lib/data";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Book a free review",
  description: "Book a free 30-minute Automation Needs Review, or work out what manual work costs your business every month.",
};

const GETS = ["A map of where your team’s time goes", "The first process to automate", "The outcome you can expect", "A fixed quote, no obligation"];

export default async function Book() {
  const [{ availability, contact }, taken] = await Promise.all([getSettings(), getTakenSlots(21)]);
  const days = buildDays(availability, taken, 14);
  const tzLabel = availability.timezone === "Asia/Qatar" ? "Qatar time" : availability.timezone;

  return (
    <>
      <section className="bg-navy px-[5%] pb-20 pt-[72px]">
        <div className="wrap">
          <p className="eyebrow-light">Free Automation Needs Review</p>
          <h1 className="h1-page mt-3.5 max-w-[880px] text-white">Thirty minutes to find the one process worth fixing first.</h1>
          <ul className="mt-6.5 flex flex-wrap gap-x-7 gap-y-3">
            {GETS.map((g) => <li key={g} className="flex gap-2.5 text-base text-[#E4EBF7]"><Check className="text-gold" />{g}</li>)}
          </ul>
        </div>
      </section>

      <section className="px-[5%] pb-20 pt-[72px]">
        <div className="wrap"><BookingForm days={days} timezoneLabel={tzLabel} /></div>
      </section>

      <section id="cost-check" className="scroll-mt-24 px-[5%] pb-20">
        <div className="wrap flex flex-wrap items-center gap-10 rounded-[28px] bg-navy px-[5%] py-13">
          <div className="min-w-0 flex-[1_1_360px]">
            <p className="eyebrow-light">Not ready to book?</p>
            <h2 className="mt-3 text-[clamp(28px,3vw,34px)] font-extrabold leading-tight text-white">See what manual work costs you every month.</h2>
            <p className="mt-3.5 text-base leading-relaxed text-mist-2">This calculator shows what doing the work by hand already costs your business, not what we charge. Use rough weekly numbers in your own currency, then leave your email for the breakdown and the one process we would fix first.</p>
          </div>
          <CostCalculator />
        </div>
      </section>

      <section className="px-[5%] pb-[104px]">
        <div className="wrap flex flex-wrap gap-10">
          <div className="min-w-0 flex-[1_1_320px]">
            <h2 className="text-[28px] font-extrabold text-navy">None of these times work?</h2>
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
