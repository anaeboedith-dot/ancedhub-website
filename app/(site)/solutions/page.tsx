import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { CtaBand, PageHero, SectionHead } from "@/components/ui";
import { AUTOS, SECTORS, SYSTEMS } from "@/lib/offer";
import { breadcrumbLd, pageMeta, serviceLd } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Workflow Automation and Software Setup",
  description: "Automate enquiries, bookings, follow-up, documents, payments and reporting, and get business software set up with your team trained to use it.",
  path: "/solutions",
});

function PhoneReminder() {
  return (
    <figure className="w-[300px] shrink-0 rounded-[40px] bg-[#06132E] p-3 shadow-[0_0_0_1px_rgba(255,255,255,0.16),0_40px_80px_-30px_rgba(0,0,0,0.8)]" aria-label="Example WhatsApp appointment reminder with confirm and reschedule buttons">
      <div className="surface-light overflow-hidden rounded-[30px] bg-[#EFE9E1]" aria-hidden="true">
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
      <JsonLd data={breadcrumbLd([{ name: "Solutions", path: "/solutions" }])} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Business process automation and software services",
        itemListElement: [...AUTOS.map((a) => ({ t: a.t, d: `${a.d} ${a.out}.`, path: "/solutions#automations" })), ...SYSTEMS.map((s) => ({ t: s.t, d: s.d, path: "/solutions#systems" }))]
          .map((x, i) => ({ "@type": "ListItem", position: i + 1, item: serviceLd({ name: x.t, description: x.d, path: x.path }) })),
      }} />
      <PageHero
        eyebrow="Business process automation and software"
        title="Which part of your week would you hand over first?"
        lead="Business process automation and optimization, shaped around how your business already runs. Every system we build starts with one process that costs you time or money."
      />

      <section id="automations" className="section scroll-mt-28">
        <div className="wrap">
          <div className="flex flex-wrap items-center gap-12">
            <div className="min-w-0 flex-[1_1_460px]">
              <SectionHead
                eyebrow="Workflow automation"
                title="The repetitive work, handled on its own."
                lead="Your customers keep using the channels they already use, like WhatsApp. The difference is that every message gets a fast, correct answer and a next step, without someone on your team typing it."
              />
            </div>
            <PhoneReminder />
          </div>
          <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {AUTOS.map((a) => (
              <li key={a.t} className="card p-7">
                <h3 className="text-xl font-bold text-white">{a.t}</h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-muted">{a.d}</p>
                <p className="gold-rule mt-4 text-sm font-bold text-white">{a.out}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="systems" className="section scroll-mt-28 !pt-0">
        <div className="wrap flex flex-wrap gap-12">
          <div className="min-w-0 flex-[1_1_380px]">
            <SectionHead
              eyebrow="Software set up and adopted"
              title="Software your team actually uses."
              lead="Most software fails because it was never set up around the business or the people using it. We configure it, move your data across and train your team until they are confident."
            />
          </div>
          <ol className="flex min-w-0 flex-[1_1_560px] flex-col gap-3.5">
            {SYSTEMS.map((s, i) => (
              <li key={s.t} className="card flex items-start gap-4.5 p-6">
                <span className="mark-tile h-11 w-11 shrink-0 font-extrabold text-gold">{String(i + 1).padStart(2, "0")}</span>
                <div><h3 className="text-[19px] font-bold text-white">{s.t}</h3><p className="mt-1.5 text-[15px] leading-relaxed text-muted">{s.d}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section !pt-0">
        <div className="wrap">
          <SectionHead
            eyebrow="By business type"
            title="Find your business."
            lead="Same front desk, same team, but the booking, reminding and chasing now happen on their own. Here is what that looks like in your industry."
          />
          <div className="mt-11 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SECTORS.map((x) => (
              <Link key={x.t} href="/demos" className="card block p-6 no-underline">
                <span className="block text-lg font-bold text-white">{x.t}</span>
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
