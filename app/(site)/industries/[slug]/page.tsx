import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { Faqs, HowWeWork, LinkCards, faqLd } from "@/components/Landing";
import { BOOK, CtaBand, PageHero, SectionHead } from "@/components/ui";
import { INDUSTRY_PAGES, INDUSTRY_SUMMARY, industryBySlug, inSentence, serviceBySlug } from "@/lib/landing";
import { ORG_ID, breadcrumbLd, pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const x = industryBySlug((await params).slug);
  if (!x) return { title: "Industry not found" };
  return pageMeta({ title: x.title, absolute: x.title.length > 42, description: x.description, path: `/industries/${x.slug}` });
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const x = industryBySlug((await params).slug);
  if (!x) notFound();
  const path = `/industries/${x.slug}`;
  const services = x.services.map(serviceBySlug).filter((s) => !!s);
  const others = INDUSTRY_PAGES.filter((o) => o.slug !== x.slug).slice(0, 3);
  const who = x.who;

  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Industries", path: "/industries" }, { name: x.name, path }])} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Service",
        name: `Business automation for ${who}`,
        serviceType: "Business process automation",
        description: x.description,
        url: `${SITE.url}${path}`,
        provider: { "@id": ORG_ID },
        areaServed: { "@type": "Place", name: "Worldwide" },
        audience: { "@type": "BusinessAudience", audienceType: x.name },
      }} />
      <JsonLd data={faqLd(x.faqs)} />

      <PageHero eyebrow={x.name} title={x.h1} lead={x.lead} photo={x.photo} crumb={{ label: "Industries", href: "/industries" }}>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={BOOK.href} className="btn btn-navy">{BOOK.label}</Link>
          {x.demo && <Link href={x.demo.href} className="btn btn-ghost">{x.demo.label}</Link>}
        </div>
        <p className="btn-note">{BOOK.note}</p>
      </PageHero>

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="Sound familiar?" title={`Where ${who} lose time and money.`} />
          <ul className="mt-9 grid gap-4 md:grid-cols-2">
            {x.pains.map((p) => (
              <li key={p} className="card flex gap-3.5 p-6 text-[16.5px] leading-relaxed text-ink">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-gold" aria-hidden="true" />{p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section !pt-0">
        <div className="wrap">
          <SectionHead eyebrow="What we automate" title={`What we set up for ${who}.`} />
          <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {x.automations.map((a) => (
              <li key={a.t} className="card p-7">
                <h3 className="text-[19px] font-bold text-head">{a.t}</h3>
                <p className="mt-2.5 text-[15.5px] leading-relaxed text-muted">{a.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-[5%] pb-[88px]">
        <div className="wrap panel-navy slab px-[clamp(24px,5vw,60px)] py-[clamp(36px,5vw,56px)]">
          <span className="ring-accent -right-40 -top-56 h-[340px] w-[340px]" aria-hidden="true" />
          <div className="relative">
            <p className="eyebrow-light">An example</p>
            <h2 className="mt-3 max-w-[760px] text-[clamp(26px,3vw,36px)] font-extrabold leading-[1.15] tracking-[-0.025em]">What it looks like once it is running.</h2>
            <p className="mt-3 text-[15px] text-muted">An illustration of a typical week. Times and details are examples.</p>
            <ol className="mt-9 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {x.day.map((d) => (
                <li key={d.time + d.t} className="glass-dark rounded-2xl p-5">
                  <p className="text-[14px] font-bold text-gold">{d.time}</p>
                  <p className="mt-2 text-[15.5px] leading-relaxed">{d.t}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <HowWeWork />
      <Faqs title={`Automation for ${who}: your questions answered.`} faqs={x.faqs} />

      <LinkCards
        eyebrow="The services behind it"
        title="Read more about each part."
        items={services.map((s) => ({ label: s.name, text: s.description, href: `/services/${s.slug}`, cta: `Read about ${inSentence(s.name)}` }))}
      />
      <LinkCards
        eyebrow="Other industries"
        title="We also work with."
        items={others.map((o) => ({ label: o.name, text: INDUSTRY_SUMMARY[o.slug], href: `/industries/${o.slug}`, cta: `See automation for ${o.who}` }))}
      />

      <CtaBand
        title="Want this running in your business? Let us find your first automation."
        lead="On a free 30-minute call we look at how your business runs today and show you the task worth automating first, with a fixed price if you want to go ahead."
      />
    </>
  );
}
