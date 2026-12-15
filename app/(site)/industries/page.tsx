import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { BOOK, CtaBand, PageHero } from "@/components/ui";
import { INDUSTRY_PAGES, INDUSTRY_SUMMARY } from "@/lib/landing";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Business Automation by Industry",
  description: "How we automate bookings, enquiries, documents and follow-up for clinics, salons, gyms, retail, logistics, recruitment, facility management, real estate and professional firms.",
  path: "/industries",
});

export default function Industries() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Industries", path: "/industries" }])} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Business automation by industry",
        itemListElement: INDUSTRY_PAGES.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.name, url: `${SITE.url}/industries/${x.slug}` })),
      }} />
      <PageHero
        eyebrow="Industries"
        title="Business automation for your type of business."
        lead="The tasks that eat your team's day depend on your industry. Choose yours to see what we automate, an example of it running and answers to the questions owners in your field ask most."
        photo={{ id: "trainingWide", position: "55% 45%" }}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={BOOK.href} className="btn btn-navy">{BOOK.label}</Link>
          <Link href="/services" className="btn btn-ghost">See all services</Link>
        </div>
        <p className="btn-note">{BOOK.note}</p>
      </PageHero>

      <section className="section">
        <div className="wrap grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRY_PAGES.map((x) => (
            <Link key={x.slug} href={`/industries/${x.slug}`} className="card group flex flex-col p-7 no-underline">
              <h2 className="text-[21px] font-bold text-head">{x.name}</h2>
              <p className="mt-2.5 text-[15.5px] leading-relaxed text-muted">{INDUSTRY_SUMMARY[x.slug]}</p>
              <span className="mt-auto pt-5 text-[14.5px] font-bold text-head underline decoration-gold decoration-2 underline-offset-4 group-hover:decoration-navy">See automation for {x.who}</span>
            </Link>
          ))}
        </div>
      </section>

      <CtaBand
        title="Not listed? We work with most businesses that repeat the same tasks every day."
        lead="On a free 30-minute call we look at how your business runs and show you the first task worth automating."
      />
    </>
  );
}
