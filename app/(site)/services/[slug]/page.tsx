import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { Faqs, HowWeWork, LinkCards, faqLd } from "@/components/Landing";
import { BOOK, Check, CtaBand, PageHero, SectionHead } from "@/components/ui";
import { INDUSTRY_SUMMARY, industryBySlug, inSentence, serviceBySlug } from "@/lib/landing";
import { breadcrumbLd, pageMeta, serviceLd } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = serviceBySlug((await params).slug);
  if (!s) return { title: "Service not found" };
  return pageMeta({ title: s.title, absolute: s.title.length > 42, description: s.description, path: `/services/${s.slug}` });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const s = serviceBySlug((await params).slug);
  if (!s) notFound();
  const path = `/services/${s.slug}`;
  const related = s.related.map(serviceBySlug).filter((x) => !!x);
  const industries = s.industries.map(industryBySlug).filter((x) => !!x);

  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Services", path: "/services" }, { name: s.name, path }])} />
      <JsonLd data={{ "@context": "https://schema.org", ...serviceLd({ name: s.name, description: s.description, path }) }} />
      <JsonLd data={faqLd(s.faqs)} />

      <PageHero eyebrow={s.name} title={s.h1} lead={s.lead} photo={s.photo} crumb={{ label: "Services", href: "/services" }}>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={BOOK.href} className="btn btn-navy">{BOOK.label}</Link>
          {s.demo && <Link href={s.demo.href} className="btn btn-ghost">{s.demo.label}</Link>}
        </div>
        <p className="btn-note">{BOOK.note}</p>
      </PageHero>

      <section className="section">
        <div className="wrap flex flex-wrap gap-x-16 gap-y-6">
          <h2 className="h2 min-w-0 flex-[1_1_340px]">{s.why.title}</h2>
          <p className="min-w-0 flex-[1.4_1_480px] text-[17.5px] leading-[1.75] text-lead">{s.why.body}</p>
        </div>
      </section>

      <section className="section !pt-0">
        <div className="wrap">
          <SectionHead eyebrow="What we set up" title={`What is included in ${inSentence(s.name)}.`} />
          <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {s.includes.map((x) => (
              <li key={x.t} className="card p-7">
                <h3 className="text-[19px] font-bold text-head">{x.t}</h3>
                <p className="mt-2.5 text-[15.5px] leading-relaxed text-muted">{x.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-[5%] pb-[88px]">
        <div className="wrap panel-navy slab flex flex-wrap gap-10 px-[clamp(24px,5vw,60px)] py-[clamp(36px,5vw,56px)]">
          <span className="ring-accent -right-40 -top-56 h-[340px] w-[340px]" aria-hidden="true" />
          <div className="relative min-w-0 flex-[1_1_320px]">
            <p className="eyebrow-light">The result</p>
            <h2 className="mt-3 text-[clamp(26px,3vw,36px)] font-extrabold leading-[1.15] tracking-[-0.025em]">What changes for your business.</h2>
            {s.tools && <p className="mt-4 text-[15px] leading-relaxed text-muted">Works with: {s.tools}</p>}
          </div>
          <ul className="relative flex min-w-0 flex-[1.3_1_420px] flex-col gap-4">
            {s.outcomes.map((o) => (
              <li key={o} className="flex gap-3 text-[17px] leading-relaxed"><Check className="text-gold" />{o}</li>
            ))}
          </ul>
        </div>
      </section>

      <HowWeWork />
      <Faqs title={`${s.name}: your questions answered.`} faqs={s.faqs} />

      <LinkCards
        eyebrow="Related services"
        title="Often set up together."
        items={related.map((r) => ({ label: r.name, text: r.description, href: `/services/${r.slug}`, cta: `Read about ${inSentence(r.name)}` }))}
      />
      <LinkCards
        eyebrow="By industry"
        title="See how this works in your type of business."
        items={industries.map((x) => ({ label: x.name, text: INDUSTRY_SUMMARY[x.slug], href: `/industries/${x.slug}`, cta: `See automation for ${x.who}` }))}
      />

      <CtaBand
        title={`Want to see what ${inSentence(s.name)} would look like in your business?`}
        lead="On a free 30-minute call we look at how your business runs today and show you the first task worth automating, with a fixed price if you want to go ahead."
      />
    </>
  );
}
