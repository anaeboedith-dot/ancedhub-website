import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { CtaBand, PageHero, SectionHead } from "@/components/ui";
import BrowserPreview, { ExternalIcon } from "@/components/BrowserPreview";
import { getCaseStudies } from "@/lib/data";
import { breadcrumbLd, pageMeta, serviceLd } from "@/lib/seo";

export const dynamic = "force-dynamic";
export const metadata: Metadata = pageMeta({
  title: "Website Development with Admin and Booking",
  description: "Premium business websites with an admin dashboard, lead inbox and online booking, so your site brings in work. Mobile-first, fast and search-ready.",
  path: "/websites",
});

const FEATURES = [
  { t: "A private dashboard", d: "Log in to see your enquiries, bookings and website visits in one place, from your phone or computer." },
  { t: "One inbox for every enquiry", d: "Every form and booking is saved, sorted and sent to you straight away, so you never miss a customer." },
  { t: "Online booking", d: "Visitors choose a time that suits you, and the confirmation and reminder emails are sent for you." },
  { t: "Edit it yourself", d: "Change your text, images, services and projects yourself, with no code and no waiting for a developer." },
  { t: "Fast on every phone", d: "Designed for mobile first, because that is where most of your visitors will find you, and built to load quickly." },
  { t: "Ready for Google, and secure", d: "Set up so search engines can find and understand your pages, protected from spam and served over a secure connection." },
];

const STEPS = [
  { t: "We get to know your business", d: "We learn about your customers, what you sell and what the website needs to do for you." },
  { t: "You approve the design", d: "You see every page and approve it before we start building anything." },
  { t: "We build and test it", d: "We build the site and test it on phones, tablets and computers to make sure it is fast and works well." },
  { t: "Launch and handover", d: "The site goes live on your own domain, and we walk you through your dashboard so you can run it yourself." },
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
      <PageHero eyebrow="Website development" title="Websites that bring in customers and are easy for you to run."
        lead="We build fast, professional websites with online booking and a private dashboard. Every enquiry lands in one inbox, and you can update your own text and images without calling a developer."
        photo={{ id: "boutiqueWide", position: "62% 45%" }}>
        <Link href="/book" className="btn btn-navy mt-8">Book a free call about your website</Link>
        <p className="btn-note">Tell us about your business and what you need the website to do. We will show you what is possible and give you a fixed price, with no obligation.</p>
      </PageHero>

      <section className="section">
        <div className="wrap flex flex-wrap items-center gap-12">
          <div className="min-w-0 flex-[1_1_460px]">
            <SectionHead eyebrow="Your private dashboard" title="See every new enquiry and booking as soon as it arrives."
              lead="The website you are reading now runs on the same setup we build for clients. Every enquiry, booking and page here is managed from a private dashboard that only the owner can log into. The example on the right uses sample data." />
          </div>
          <div className="glass-dark min-w-0 flex-[1_1_440px] rounded-[26px] p-5" aria-label="Example admin dashboard with sample data">
            <div className="surface-light rounded-xl bg-white p-5">
              <p className="text-[13px] font-bold text-navy">Your dashboard</p>
              <div className="mt-3.5 grid grid-cols-3 gap-2.5">
                {[["New enquiries", "12"], ["Bookings", "5"], ["Page visits", "1,240"]].map(([k, v]) => (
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
          <SectionHead eyebrow="Included in every website" title="Everything your website needs to bring in work, not just look good." />
          <ul className="mt-11 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <li key={f.t} className="card p-7"><h3 className="text-xl font-bold">{f.t}</h3><p className="mt-2.5 text-[15.5px] leading-relaxed text-muted">{f.d}</p></li>
            ))}
          </ul>
        </div>
      </section>

      {sites.length > 0 && (
        <section className="section !pt-0">
          <div className="wrap">
            <SectionHead eyebrow="Websites we have built" title="Visit them and see for yourself."
              lead="Each preview shows the real, live website. Point at a preview to scroll through the page, or open the site in a new tab to try it yourself." />
            <div className="mt-11 grid gap-6 md:grid-cols-2">
              {sites.map((s, i) => {
                const external = !!s.link_url;
                const lead = i === 0;
                const points = lead ? (s.body?.match(/^- .+$/gm) ?? []).slice(0, 3).map((l) => l.slice(2)) : [];
                return (
                  <a key={s.id} href={s.link_url ?? `/work/${s.slug}`} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className={`card group flex flex-col overflow-hidden !p-0 no-underline ${lead ? "md:col-span-2 lg:flex-row" : ""}`}>
                    {s.image_url ? (
                      <BrowserPreview src={s.image_url} url={s.link_url} alt={`Preview of the ${s.name} website`} height={lead ? 440 : 300} className={lead ? "lg:flex-[1.5_1_0%]" : ""} />
                    ) : (
                      <div className="bp-stage flex h-[322px] items-center justify-center !p-0" aria-hidden="true">
                        <span className="text-[30px] font-extrabold tracking-tight text-gold">{s.name}</span>
                      </div>
                    )}
                    <div className={`flex flex-1 flex-col p-7 ${lead ? "lg:justify-center lg:p-10" : ""}`}>
                      <div className="flex flex-wrap items-center gap-2.5">
                        {s.business_type && <span className="text-[13.5px] font-bold text-gold-ink">{s.business_type}</span>}
                        {s.is_demo && <span className="chip bg-tint text-head">Demo build</span>}
                      </div>
                      <h3 className={`mt-1.5 font-bold tracking-[-0.015em] ${lead ? "text-[26px] lg:text-[30px]" : "text-[22px]"}`}>{s.name}</h3>
                      <p className={`mt-2 leading-relaxed text-muted ${lead ? "text-[17px]" : "text-[15.5px]"}`}>{s.summary}</p>
                      {points.length > 0 && (
                        <ul className="mt-5 grid gap-3">
                          {points.map((pt) => (
                            <li key={pt} className="flex gap-3 text-[15px] leading-relaxed text-ink">
                              <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />{pt}
                            </li>
                          ))}
                        </ul>
                      )}
                      <span className="mt-auto inline-flex items-center gap-2 pt-5 text-[15px] font-bold text-head underline decoration-gold decoration-2 underline-offset-4 group-hover:decoration-navy">
                        {external ? <>Visit the live website <ExternalIcon /><span className="sr-only">(opens in a new tab)</span></> : "See the project"}
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <section className="section !pt-0">
        <div className="wrap">
          <SectionHead eyebrow="How a website project works" title="Four clear steps from the first call to launch day." />
          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <li key={s.t} className="card p-7">
                <span className="num-badge h-[34px] w-[34px] text-sm">{i + 1}</span>
                <h3 className="mt-4 text-xl font-bold">{s.t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <div className="pt-[clamp(64px,9vw,104px)]"><CtaBand title="Ready for a website that brings in work?" lead="Book a free 30-minute call. Tell us about your business and we will show you what your new website could do for it." primary={{ label: "Book a free call about your website", href: "/book" }} /></div>
    </>
  );
}
