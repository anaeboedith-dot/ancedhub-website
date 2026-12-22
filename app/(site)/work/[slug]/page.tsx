import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/ui";
import JsonLd from "@/components/JsonLd";
import { getCaseStudy } from "@/lib/data";
import { ORG_ID, breadcrumbLd, pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { renderMarkdown } from "@/lib/markdown";
import BrowserPreview from "@/components/BrowserPreview";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = await getCaseStudy((await params).slug);
  if (!c) return { title: "Project not found" };
  const title = `${c.name}: ${c.is_demo ? `${c.kind} demo` : `${c.kind} case study`}`;
  return pageMeta({ title, absolute: title.length > 42, description: c.summary, path: `/work/${c.slug}` });
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const c = await getCaseStudy((await params).slug);
  if (!c) notFound();
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Our work", path: "/work" }, { name: c.name, path: `/work/${c.slug}` }])} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "CreativeWork",
        name: c.name,
        headline: `${c.name}: ${c.is_demo ? `${c.kind} demo` : `${c.kind} case study`}`,
        description: c.summary,
        about: c.business_type,
        genre: c.kind,
        url: `${SITE.url}/work/${c.slug}`,
        ...(c.image_url ? { image: c.image_url.startsWith("/") ? `${SITE.url}${c.image_url}` : c.image_url } : {}),
        creator: { "@id": ORG_ID },
        publisher: { "@id": ORG_ID },
      }} />
      <section className="px-[5%] pt-10">
        <div className="wrap panel-gold slab lift-in px-[clamp(24px,5vw,68px)] pb-[clamp(36px,5vw,56px)] pt-[clamp(32px,4vw,48px)]">
          <span className="ring-accent -right-24 -top-40 h-[380px] w-[380px]" aria-hidden="true" />
          <div className="relative max-w-[900px]">
            <Link href="/work" className="link text-[14.5px]">Back to all projects</Link>
            <p className="eyebrow mt-8">{c.business_type}, {c.is_demo ? `${c.kind} demo` : c.kind}</p>
            <h1 className="h1-page mt-4">{c.name}</h1>
            <p className="lead mt-5">{c.summary}</p>
            {c.result && <p className="gold-rule mt-7 text-[19px] font-bold text-head">Result: {c.result}</p>}
          </div>
        </div>
      </section>
      <article className="px-[5%] py-16">
        <div className="mx-auto max-w-[760px]">
          {c.image_url && (c.kind === "Website" ? (
            <div className="group mb-10 overflow-hidden rounded-[22px] shadow-[0_0_0_1px_rgba(4,32,77,0.08),0_30px_60px_-40px_rgba(4,32,77,0.5)]" tabIndex={0} aria-label={`Preview of the ${c.name} website. Hover or focus to scroll through the page.`}>
              <BrowserPreview src={c.image_url} url={c.link_url} alt={`Preview of the ${c.name} website`} height={440} />
            </div>
          ) : (
            <img src={c.image_url} alt={`${c.name} project screenshot`} className="mb-10 w-full rounded-[22px] shadow-[0_0_0_1px_rgba(4,32,77,0.08),0_30px_60px_-40px_rgba(4,32,77,0.5)]" />
          ))}
          <div className="prose-site" dangerouslySetInnerHTML={{ __html: renderMarkdown(c.body) }} />
          {c.link_url && (
            <a href={c.link_url} target="_blank" rel="noopener noreferrer" className="btn btn-navy mt-10">{c.kind === "Website" ? "Visit the live website" : c.is_demo ? "Open the live demo" : "Open the live project"} (opens in a new tab)</a>
          )}
        </div>
      </article>
      <CtaBand title="Want something like this for your business?" lead="Book a free 30-minute call and we will look at how a similar project would work for you." />
    </>
  );
}
