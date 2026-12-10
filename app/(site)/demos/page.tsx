import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { Check, CtaBand, PageHero } from "@/components/ui";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Live Business Automation Demos",
  description: "See three working automation systems for front desks, clinics and lead follow-up, running on sample data so you can see exactly how they behave.",
  path: "/demos",
});

const FEATURES = ["All messages in one place", "Every request given to a named person", "Instant answers to common questions", "Bookings only into free times", "Reminders that cut no-shows", "Automatic requests for missing documents", "An alert before anything runs late", "A daily report for the owner"];

const LEDGER = [
  { ref: "FD-1042", what: "Booking request, Saturday 10:30am", status: "Booked", cls: "bg-[#E3F6EC] text-[#11643A]" },
  { ref: "FD-1043", what: "Price question, answered automatically", status: "Closed", cls: "bg-[#E3F6EC] text-[#11643A]" },
  { ref: "FD-1044", what: "Missing ID document for file", status: "Chasing", cls: "bg-[#FFF4D6] text-[#7A5A00]" },
  { ref: "FD-1045", what: "Complaint, routed to manager", status: "Escalated", cls: "bg-[#FDE7E7] text-[#9B1C1C]" },
  { ref: "FD-1046", what: "Walk-in enquiry, logged at desk", status: "Assigned", cls: "bg-[#E6EDF8] text-navy" },
];

const FLOWS = [
  {
    bg: "!pt-0", for: "For private clinics", name: "Clinic Revenue Recovery Engine",
    desc: "When a patient misses an appointment or does not book the rest of a treatment plan, the clinic loses money. This system contacts each of those patients on WhatsApp in English or Arabic, helps them book a new time with one tap and shows the owner how much revenue came back.",
    steps: ["A missed visit or unfinished treatment plan is spotted", "The patient gets a WhatsApp message in English or Arabic", "They choose a new time with one tap", "Staff are alerted if the patient does not reply", "The owner report shows the revenue recovered"],
  },
  {
    bg: "!pt-0", for: "For service businesses that sell over a call", name: "No Lead Left Behind",
    desc: "Most new leads are not lost because of price. They are lost because nobody replied in time. This system replies to every new enquiry at any hour, asks a few quick questions they answer with a tap and books them in for a call in their own time zone.",
    steps: ["A new enquiry gets a reply at any hour", "They answer a few quick questions with a tap", "Their answers are repeated back to confirm", "A call is booked in their own time zone", "Reminders go out, with a nudge if they stop halfway"],
  },
];

export default function Demos() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Live demos", path: "/demos" }])} />
      <PageHero
        eyebrow="Live demos"
        title="See our automation systems working before you commit to anything."
        lead="These are real, working systems, not slides or mockups. Each one runs on sample data, so you can see exactly what your customers and your team would experience before anything touches your business."
      />

      <section className="section">
        <div className="wrap flex flex-wrap items-center gap-14">
          <div className="min-w-0 flex-[1_1_460px]">
            <p className="eyebrow">For any business with a front desk or reception</p>
            <h2 className="h2 mt-3">The Zero-Drop Front Desk</h2>
            <p className="mt-4 text-[17px] leading-[1.65] text-muted">
              Every enquiry, whether it arrives by WhatsApp, phone, email or in person, goes into one list with a reference number, the person responsible and a deadline. Bookings, reminders, requests for missing documents and your daily report then run on their own. Here is what it does:
            </p>
            <ul className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {FEATURES.map((f) => <li key={f} className="flex gap-2.5 text-[15px] text-ink"><Check />{f}</li>)}
            </ul>
            <Link href="/book" className="btn btn-navy mt-8">Book a free call about this system</Link>
          </div>
          <div className="glass-dark min-w-0 flex-[1_1_520px] rounded-[26px] p-5">
            <div className="surface-light overflow-hidden rounded-[16px] bg-white">
              <div className="flex justify-between border-b border-line px-5 py-4"><span className="text-[15px] font-bold text-navy">Today&apos;s requests</span><span className="text-[13px] text-muted">What the owner sees</span></div>
              <ul>
                {LEDGER.map((r) => (
                  <li key={r.ref} className="grid grid-cols-[80px_minmax(0,1fr)_auto] items-center gap-3 border-b border-[#EEF1F6] px-5 py-3.5 text-sm last:border-0">
                    <span className="font-semibold text-muted">{r.ref}</span><span>{r.what}</span><span className={`chip ${r.cls}`}>{r.status}</span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mx-1 mt-3 text-[12.5px] text-subtle">Sample data from the working demo.</p>
          </div>
        </div>
      </section>

      {FLOWS.map((d) => (
        <section key={d.name} className={`section ${d.bg}`}>
          <div className="wrap">
            <p className="eyebrow">{d.for}</p>
            <h2 className="h2 mt-3">{d.name}</h2>
            <p className="mt-4 max-w-[760px] text-[17px] leading-[1.7] text-muted">{d.desc}</p>
            <p className="mt-6 text-[15px] font-bold text-head">How it works, step by step:</p>
            <ol className="mt-4 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
              {d.steps.map((s, i) => (
                <li key={s} className="card p-5">
                  <span className="num-badge h-[34px] w-[34px] text-sm">{i + 1}</span>
                  <p className="mt-3.5 text-[15px] font-semibold leading-normal text-head">{s}</p>
                </li>
              ))}
            </ol>
            <Link href="/book" className="link mt-8 inline-block">Book a free call about this system</Link>
          </div>
        </section>
      ))}

      <CtaBand title="Want one of these set up for your business?" lead="Book a free 30-minute call and we will show you how the system would work with your own customers, team and tools." />
    </>
  );
}
