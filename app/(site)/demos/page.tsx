import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { Check, CtaBand, PageHero } from "@/components/ui";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Live Business Automation Demos",
  description: "See working automation systems: the Zero-Drop Front Desk, the Clinic Revenue Recovery Engine and No Lead Left Behind, running on sample data.",
  path: "/demos",
});

const FEATURES = ["One inbox for every channel", "Reference, owner and deadline", "Instant answers to common questions", "Bookings into real free slots", "Reminders and no-show recovery", "Document chasing", "Escalation before anything is late", "Daily owner report"];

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
    desc: "Missed appointments and unbooked treatment plans are revenue walking out of the door. This system follows up with every patient on WhatsApp in their own language, books them back in and shows the owner what was recovered.",
    steps: ["Missed visit or open treatment plan detected", "Patient messaged on WhatsApp in English or Arabic", "One tap to pick a new slot", "Staff alerted if the patient does not reply", "Recovered revenue shown in the owner report"],
  },
  {
    bg: "!pt-0", for: "For service businesses that sell on calls", name: "No Lead Left Behind",
    desc: "Most leads are not lost to price. They are lost to silence. Every new enquiry is greeted at any hour, asked a few tap-to-answer questions and booked for a call in their own time zone.",
    steps: ["Enquiry greeted at any hour", "A few tap-to-answer questions", "Answers played back to confirm", "Call booked in their time zone", "Reminders, and a nudge if they stop halfway"],
  },
];

export default function Demos() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Live demos", path: "/demos" }])} />
      <PageHero
        eyebrow="Live automation demos"
        title="What would change if this ran in your business tomorrow?"
        lead="These are working systems, not slides. Each one runs on sample data, so you can see exactly how it behaves before anything touches your customers."
      />

      <section className="section">
        <div className="wrap flex flex-wrap items-center gap-14">
          <div className="min-w-0 flex-[1_1_460px]">
            <p className="eyebrow">For any business with a front desk</p>
            <h2 className="h2 mt-3">The Zero-Drop Front Desk</h2>
            <p className="mt-4 text-[17px] leading-[1.65] text-muted">
              Every channel lands in one ledger with a reference, an owner and a deadline. Bookings, reminders, document chasing and the owner&apos;s daily report run on their own.
            </p>
            <ul className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {FEATURES.map((f) => <li key={f} className="flex gap-2.5 text-[15px]"><Check />{f}</li>)}
            </ul>
            <Link href="/book" className="btn btn-navy mt-8">Book a free review</Link>
          </div>
          <div className="glass min-w-0 flex-[1_1_520px] rounded-[26px] p-5">
            <div className="surface-light overflow-hidden rounded-[16px] bg-white">
              <div className="flex justify-between border-b border-line px-5 py-4"><span className="text-[15px] font-bold text-navy">Today&apos;s requests</span><span className="text-[13px] text-muted">Owner view</span></div>
              <ul>
                {LEDGER.map((r) => (
                  <li key={r.ref} className="grid grid-cols-[80px_minmax(0,1fr)_auto] items-center gap-3 border-b border-[#EEF1F6] px-5 py-3.5 text-sm last:border-0">
                    <span className="font-semibold text-muted">{r.ref}</span><span>{r.what}</span><span className={`chip ${r.cls}`}>{r.status}</span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mx-1 mt-3 text-[12.5px] text-subtle">Sample data from the demo environment.</p>
          </div>
        </div>
      </section>

      {FLOWS.map((d) => (
        <section key={d.name} className={`section ${d.bg}`}>
          <div className="wrap">
            <p className="eyebrow">{d.for}</p>
            <h2 className="h2 mt-3">{d.name}</h2>
            <p className="mt-4 max-w-[760px] text-[17px] leading-[1.65] text-muted">{d.desc}</p>
            <ol className="mt-10 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
              {d.steps.map((s, i) => (
                <li key={s} className="card p-5">
                  <span className="num-badge h-[34px] w-[34px] text-sm">{i + 1}</span>
                  <p className="mt-3.5 text-[15px] font-semibold leading-normal text-ink">{s}</p>
                </li>
              ))}
            </ol>
            <Link href="/book" className="link mt-8 inline-block">Book a free review</Link>
          </div>
        </section>
      ))}

      <CtaBand title="Want to see one of these built around your business?" lead="Book your free 30-minute review and we will map it to your process." />
    </>
  );
}
