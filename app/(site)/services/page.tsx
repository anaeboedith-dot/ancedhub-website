import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Photo from "@/components/Photo";
import { BOOK, CtaBand, PageHero, SectionHead } from "@/components/ui";
import { AUTOS, SYSTEMS } from "@/lib/offer";
import { INDUSTRY_PAGES, INDUSTRY_SUMMARY, SERVICE_PAGES } from "@/lib/landing";
import { breadcrumbLd, pageMeta, serviceLd } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Business Automation and Software Setup Services",
  description: "We automate enquiries, bookings, reminders, follow-up, documents, payments and reports, and set up business software with your team trained to use it.",
  path: "/services",
});

function PhoneReminder() {
  return (
    <figure className="w-[300px] shrink-0 rounded-[40px] bg-[#06132E] p-3 shadow-[0_0_0_1px_rgba(4,32,77,0.4),0_40px_80px_-30px_rgba(4,32,77,0.6)]" aria-label="Example WhatsApp appointment reminder with confirm and reschedule buttons">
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

export default function Services() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Services", path: "/services" }])} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Business process automation and software services",
        itemListElement: [...AUTOS.map((a) => ({ t: a.t, d: `${a.d} ${a.out}.`, path: "/services#automation" })), ...SYSTEMS.map((s) => ({ t: s.t, d: s.d, path: "/services#software" }))]
          .map((x, i) => ({ "@type": "ListItem", position: i + 1, item: serviceLd({ name: x.t, description: x.d, path: x.path }) })),
      }} />
      <PageHero
        eyebrow="Services"
        title="Automation and software that take repetitive work off your team."
        lead="Every business has tasks that happen the same way every day, like replying to enquiries, confirming bookings and chasing payments. We set up systems that handle those tasks for you, using the tools you already have wherever we can."
        photo={{ id: "recruiter", position: "60% 40%" }}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={BOOK.href} className="btn btn-navy">{BOOK.label}</Link>
          <Link href="/demos" className="btn btn-ghost">Watch the systems working</Link>
        </div>
        <p className="btn-note">{BOOK.note}</p>
      </PageHero>

      <section id="automation" className="section scroll-mt-28">
        <div className="wrap">
          <div className="flex flex-wrap items-center gap-12">
            <div className="min-w-0 flex-[1_1_460px]">
              <SectionHead
                eyebrow="Business automation"
                title="The everyday tasks we can automate for you."
                lead="Your customers keep contacting you the way they do today, on WhatsApp, by email or through your website. The difference is that every message gets a quick, accurate reply and a clear next step, without someone on your team typing it out. The phone on the right shows a real example: an appointment reminder the customer confirms with one tap."
              />
            </div>
            <PhoneReminder />
          </div>
          <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {AUTOS.map((a) => (
              <li key={a.t} className="card p-7">
                <h3 className="text-xl font-bold">{a.t}</h3>
                <p className="mt-2.5 text-[15.5px] leading-relaxed text-muted">{a.d}</p>
                <p className="gold-rule mt-4 text-sm font-bold text-head">Result: {a.out.charAt(0).toLowerCase() + a.out.slice(1)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="software" className="section scroll-mt-28 !pt-0">
        <div className="wrap">
          <SectionHead
            eyebrow="Software setup and training"
            title="Software your team will actually use."
            lead="New software often fails because it was never set up around how the business works, or nobody showed the team how to use it. We set it up properly, move your existing records across and train your team until they are confident. It happens in three steps:"
          />
          <div className="mt-12 flex flex-wrap gap-5">
          <div className="photo-frame min-h-[300px] min-w-0 flex-[1_1_340px]">
            <Photo id="process" position="50% 30%" sizes="(min-width: 1024px) 460px, 90vw" />
          </div>
          <ol className="flex min-w-0 flex-[1_1_560px] flex-col gap-3.5">
            {SYSTEMS.map((s, i) => (
              <li key={s.t} className="card flex items-start gap-4.5 p-6">
                <span className="mark-tile h-11 w-11 shrink-0 font-extrabold text-gold">{i + 1}</span>
                <div><h3 className="text-[19px] font-bold">{s.t}</h3><p className="mt-1.5 text-[15.5px] leading-relaxed text-muted">{s.d}</p></div>
              </li>
            ))}
          </ol>
          </div>
        </div>
      </section>

      <section id="all-services" className="section scroll-mt-28 !pt-0">
        <div className="wrap">
          <SectionHead
            eyebrow="Every service in detail"
            title="Choose a service to see what is included."
            lead="Each page explains what we set up, what changes for your business and the questions owners ask us most."
          />
          <div className="mt-11 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[...SERVICE_PAGES.map((x) => ({ href: `/services/${x.slug}`, t: x.name, d: x.description })),
              { href: "/websites", t: "Website development", d: "Fast, professional business websites with online booking, one inbox for every enquiry and a private dashboard to update your own content." }]
              .map((x) => (
              <Link key={x.href} href={x.href} className="card group flex flex-col p-6 no-underline">
                <span className="block text-lg font-bold text-head">{x.t}</span>
                <span className="mt-2 block text-[14.5px] leading-normal text-muted">{x.d}</span>
                <span className="mt-auto pt-4 text-[14px] font-bold text-head underline decoration-gold decoration-2 underline-offset-4 group-hover:decoration-navy">Read about {x.t.startsWith("WhatsApp") || x.t.startsWith("AI") ? x.t : x.t.charAt(0).toLowerCase() + x.t.slice(1)}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section !pt-0">
        <div className="wrap">
          <SectionHead
            eyebrow="Industries we work with"
            title="What this looks like in your type of business."
            lead="The tools change from one industry to another, but the goal stays the same: less manual work for your team and a smoother experience for your customers. Choose your industry to see what we automate and an example of it running."
          />
          <div className="mt-11 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRY_PAGES.map((x) => (
              <Link key={x.slug} href={`/industries/${x.slug}`} className="card group flex flex-col p-6 no-underline">
                <span className="block text-lg font-bold text-head">{x.name}</span>
                <span className="mt-2 block text-[14.5px] leading-normal text-muted">{INDUSTRY_SUMMARY[x.slug]}</span>
                <span className="mt-auto pt-4 text-[14px] font-bold text-head underline decoration-gold decoration-2 underline-offset-4 group-hover:decoration-navy">See automation for {x.who}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Not sure which task to automate first? That is exactly what the free call is for."
        lead="In 30 minutes, we look at how your business runs and point out the one task that will save you the most time or money."
      />
    </>
  );
}
