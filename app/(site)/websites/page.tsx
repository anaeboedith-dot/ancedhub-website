import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { CtaBand, PageHero, SectionHead } from "@/components/ui";
import { getCaseStudies } from "@/lib/data";
import { breadcrumbLd, pageMeta, serviceLd } from "@/lib/seo";

export const dynamic = "force-dynamic";
export const metadata: Metadata = pageMeta({
  title: "Website Development with Admin and Booking",
  description: "Premium business websites with an admin dashboard, lead inbox and online booking, so your site brings in work. Mobile-first, fast and search-ready.",
  path: "/websites",
});

const FEATURES = [
  { t: "Admin dashboard", d: "Log in to see leads, bookings and site activity in one place." },
  { t: "Lead inbox", d: "Every form, booking and enquiry saved, sorted and sent to you instantly." },
  { t: "Online booking", d: "Visitors pick a time that suits you, with confirmations and reminders sent for you." },
  { t: "Edit your own content", d: "Change text, images, services and case studies yourself, no code needed." },
  { t: "Fast on every phone", d: "Designed for mobile first and built to load in about a second." },
  { t: "Search-ready and secure", d: "Set up for search engines, protected from spam, and served over a secure connection." },
];

const STEPS = [
  { t: "Understand", d: "Your customers, your offer and what the site needs to do for you." },
  { t: "Design", d: "You see and approve the pages before anything is built." },
  { t: "Build and test", d: "Built, tested on every screen size and checked for speed." },
  { t: "Launch and hand over", d: "Live on your domain, with a walkthrough of your admin." },
];

const LEADS = [
  { n: "Sara Al-Mansoori", s: "Website enquiry", st: "New", cls: "bg-[#E6EDF8] text-navy" },
  { n: "Daniel Okafor", s: "Booked a call", st: "Booked", cls: "bg-[#E3F6EC] text-[#11643A]" },
  { n: "Lina Haddad", s: "Cost check", st: "Follow up", cls: "bg-[#FFF4D6] text-[#7A5A00]" },
];

export default async function Websites() {
  const sites = (await getCaseStudies()).filter((c) => c.kind === "Website");
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Websites", path: "/websites" }])} />
      <JsonLd data={{
        "@context": "https://schema.org",
        ...serviceLd({ name: "Website development", description: "Premium business websites with their own admin dashboard, lead inbox and online booking, so the site captures customers and the owner runs it without calling a developer.", path: "/websites" }),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Included in every website build",
          itemListElement: FEATURES.map((f) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: f.t, description: f.d } })),
        },
      }} />
      <PageHero eyebrow="Website development" title="Does your website bring you work, or just sit there?"
        lead="We build premium websites with their own admin dashboard, lead inbox and online booking, so the site captures customers and you run it without calling a developer.">
        <Link href="/book" className="btn btn-gold mt-8">Book a free review</Link>
      </PageHero>

      <section className="section">
        <div className="wrap flex flex-wrap items-center gap-12">
          <div className="min-w-0 flex-[1_1_460px]">
            <SectionHead eyebrow="Your admin" title="See every lead and booking the moment it arrives."
              lead="This website runs on the same setup. Leads, review bookings and every page you see here are managed from a private dashboard." />
          </div>
          <div className="glass-dark min-w-0 flex-[1_1_440px] rounded-[26px] p-5" aria-label="Example admin dashboard with sample data">
            <div className="surface-light rounded-xl bg-white p-5">
              <p className="text-[13px] font-bold text-navy">Admin dashboard</p>
              <div className="mt-3.5 grid grid-cols-3 gap-2.5">
                {[["New leads", "12"], ["Bookings", "5"], ["Page views", "1,240"]].map(([k, v]) => (
                  <div key={k} className="rounded-[10px] bg-soft p-3"><p className="text-xs text-muted">{k}</p><p className="mt-1 text-[22px] font-extrabold text-navy">{v}</p></div>
                ))}
              </div>
              <ul className="mt-3">
                {LEADS.map((l) => (
                  <li key={l.n} className="flex items-center justify-between gap-2 border-t border-[#EEF1F6] py-2.5 text-[13.5px]">
                    <span className="font-semibold">{l.n}</span><span className="hidden text-muted sm:inline">{l.s}</span><span className={`chip ${l.cls}`}>{l.st}</span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mx-1 mt-3 text-[12.5px] text-[#8FA6CC]">Sample data.</p>
          </div>
        </div>
      </section>

      <section className="section !pt-0">
        <div className="wrap">
          <SectionHead eyebrow="Included in every build" title="More than a page that looks good." />
          <ul className="mt-11 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <li key={f.t} className="card p-7"><h3 className="text-xl font-bold text-white">{f.t}</h3><p className="mt-2.5 text-[15px] leading-relaxed text-muted">{f.d}</p></li>
            ))}
          </ul>
        </div>
      </section>

      {sites.length > 0 && (
        <section className="section !pt-0">
          <div className="wrap">
            <SectionHead eyebrow="Sites we have built" title="See them live." />
            <div className="mt-11 grid gap-5.5 md:grid-cols-2 lg:grid-cols-3">
              {sites.map((s) => (
                <div key={s.id} className="card p-5">
                  {s.image_url ? (
                    <img src={s.image_url} alt={`${s.name} website`} className="h-[210px] w-full rounded-2xl object-cover object-top shadow-[0_0_0_1px_rgba(255,255,255,0.12)]" loading="lazy" />
                  ) : (
                    <div className="flex h-[210px] items-center justify-center rounded-2xl bg-white/[0.05] text-2xl font-extrabold text-white shadow-[0_0_0_1px_rgba(255,255,255,0.12)_inset]" aria-hidden="true">{s.name}</div>
                  )}
                  <h3 className="mt-4.5 text-[19px] font-bold text-white">{s.name}</h3>
                  <p className="mt-1.5 text-[14.5px] leading-normal text-muted">{s.summary}</p>
                  {s.link_url && <a href={s.link_url} target="_blank" rel="noopener noreferrer" className="link mt-3 inline-block">Visit the site</a>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section !pt-0">
        <div className="wrap">
          <SectionHead eyebrow="How a website build runs" title="Four steps, no surprises." />
          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <li key={s.t} className="card p-7">
                <span className="num-badge h-[34px] w-[34px] text-sm">{i + 1}</span>
                <h3 className="mt-4 text-xl font-bold text-white">{s.t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <div className="pt-[clamp(64px,9vw,104px)]"><CtaBand title="Ready for a website that brings in work?" /></div>
    </>
  );
}
