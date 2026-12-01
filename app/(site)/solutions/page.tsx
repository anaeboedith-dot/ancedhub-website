import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, PageHero, SectionHead } from "@/components/ui";

export const metadata: Metadata = {
  title: "Solutions",
  description: "Automations for front desks, bookings, follow-up, documents, payments and reporting, plus helpdesk and software setup with team training.",
};

const AUTOS = [
  { t: "Front desk and enquiries", d: "Every WhatsApp message, call, walk-in and email logged in one place with an owner and a deadline.", out: "No enquiry left unanswered" },
  { t: "Bookings and reminders", d: "Appointments booked into real free slots, with reminders and one-tap reschedule.", out: "Fewer no-shows and double bookings" },
  { t: "Lead follow-up and intake", d: "New leads greeted at any hour, qualified with a few questions and booked for a call.", out: "Leads followed up the same day" },
  { t: "Document collection", d: "Missing documents requested, tracked and chased until the file is complete.", out: "Complete files without the chasing" },
  { t: "Payments and invoices", d: "Payment reminders sent on schedule and balances tracked without spreadsheets.", out: "Money collected on time" },
  { t: "Owner reports", d: "A daily summary of what came in, what was handled and what is waiting.", out: "Answers without asking anyone" },
];

const SYSTEMS = [
  { t: "Helpdesk setup", d: "One place for every customer message, with roles, routing, service targets and saved replies." },
  { t: "Business software setup", d: "The right tools chosen and configured around your process, with your existing records moved across." },
  { t: "Team training", d: "Hands-on training for each role, so the system becomes how your team works every day." },
];

const SECTORS = [
  { t: "Clinics", d: "Recover missed appointments and unbooked treatment plans." },
  { t: "Spas and salons", d: "Bookings, reminders and rebooking that run on their own." },
  { t: "Gyms", d: "Member requests, renewals and class bookings handled on time." },
  { t: "Retail and online stores", d: "Orders, questions and returns managed from one place." },
  { t: "Logistics", d: "Document checks and shipment updates without manual chasing." },
  { t: "Recruitment agencies", d: "Candidate documents collected, checked and tracked." },
  { t: "Facility management", d: "Jobs, staff and client requests run from one desk." },
  { t: "Professional services", d: "Client intake, onboarding and follow-up handled for you." },
];

function PhoneReminder() {
  return (
    <figure className="w-[300px] shrink-0 rounded-[40px] bg-navy p-3 shadow-[0_24px_50px_rgba(4,32,77,0.25)]" aria-label="Example WhatsApp appointment reminder with confirm and reschedule buttons">
      <div className="overflow-hidden rounded-[30px] bg-[#EFE9E1]" aria-hidden="true">
        <div className="flex items-center gap-2.5 bg-[#075E54] px-4 py-4">
          <span className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-gold text-[13px] font-extrabold text-navy">LC</span>
          <div><p className="text-sm font-bold text-white">Lumen Clinic</p><p className="text-[11.5px] text-[#CFE9E4]">Business account</p></div>
        </div>
        <div className="flex flex-col gap-2.5 px-3 pb-5 pt-4 text-[13px] leading-snug text-ink">
          <p className="max-w-[86%] self-start rounded-[4px_12px_12px_12px] bg-white px-3 py-2.5">Hi Sara, a reminder of your appointment tomorrow, Thursday at 10:30am with Dr. Rana.</p>
          <div className="flex w-[86%] flex-col gap-1.5 self-start font-bold text-[#0B7A6B]">
            <span className="rounded-[10px] bg-white py-2 text-center">Confirm</span>
            <span className="rounded-[10px] bg-white py-2 text-center">Reschedule</span>
          </div>
          <p className="max-w-[70%] self-end rounded-[12px_4px_12px_12px] bg-[#D9FDD3] px-3 py-2.5">Confirm</p>
          <p className="max-w-[86%] self-start rounded-[4px_12px_12px_12px] bg-white px-3 py-2.5">You are confirmed. See you tomorrow at 10:30am.</p>
        </div>
      </div>
      <figcaption className="sr-only">Demo names, for illustration only.</figcaption>
    </figure>
  );
}

export default function Solutions() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Which part of your week would you hand over first?"
        lead="Every system we build starts with one process that costs you time or money, and is shaped around how your business already runs."
      />

      <section id="automations" className="section scroll-mt-24">
        <div className="wrap">
          <div className="flex flex-wrap items-center gap-12">
            <div className="min-w-0 flex-[1_1_460px]">
              <SectionHead
                eyebrow="Automations"
                title="The repetitive work, handled on its own."
                lead="Your customers keep using the channels they already use, like WhatsApp. The difference is that every message gets a fast, correct answer and a next step, without someone on your team typing it."
              />
            </div>
            <PhoneReminder />
          </div>
          <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {AUTOS.map((a) => (
              <li key={a.t} className="card p-7">
                <h3 className="text-xl font-bold text-navy">{a.t}</h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-muted">{a.d}</p>
                <p className="mt-4 text-sm font-bold text-gold-ink">{a.out}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="systems" className="section scroll-mt-24 bg-soft">
        <div className="wrap flex flex-wrap gap-12">
          <div className="min-w-0 flex-[1_1_380px]">
            <SectionHead
              eyebrow="Systems set up and adopted"
              title="Software your team actually uses."
              lead="Most software fails because it was never set up around the business or the people using it. We configure it, move your data across and train your team until they are confident."
            />
          </div>
          <ol className="flex min-w-0 flex-[1_1_560px] flex-col gap-3.5">
            {SYSTEMS.map((s, i) => (
              <li key={s.t} className="card flex items-start gap-4.5 p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy font-extrabold text-gold">{String(i + 1).padStart(2, "0")}</span>
                <div><h3 className="text-[19px] font-bold text-navy">{s.t}</h3><p className="mt-1.5 text-[15px] leading-relaxed text-muted">{s.d}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead
            eyebrow="By business type"
            title="Find your business."
            lead="Same front desk, same team, but the booking, reminding and chasing now happen on their own. Here is what that looks like in your industry."
          />
          <div className="mt-11 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SECTORS.map((x) => (
              <Link key={x.t} href="/demos" className="card block p-6 no-underline transition-colors hover:border-navy">
                <span className="block text-lg font-bold text-navy">{x.t}</span>
                <span className="mt-2 block text-[14.5px] leading-normal text-muted">{x.d}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Not sure which process to start with? That is what the review is for." />
    </>
  );
}
