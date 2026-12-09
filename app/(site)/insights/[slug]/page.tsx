import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost } from "@/lib/data";
import { renderMarkdown } from "@/lib/markdown";
import JsonLd from "@/components/JsonLd";
import { FOUNDER, ORG_ID, breadcrumbLd, pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = await getPost((await params).slug);
  if (!p) return { title: "Article not found" };
  return pageMeta({
    title: p.title,
    absolute: p.title.length > 42,
    description: p.excerpt,
    path: `/insights/${p.slug}`,
    type: "article",
    publishedTime: p.published_at,
    modifiedTime: p.updated_at,
  });
}

export default async function Article({ params }: { params: Promise<{ slug: string }> }) {
  const p = await getPost((await params).slug);
  if (!p) notFound();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: p.title,
    description: p.excerpt,
    datePublished: p.published_at,
    dateModified: p.updated_at,
    articleSection: p.category,
    inLanguage: "en",
    image: `${SITE.url}/opengraph-image.png`,
    author: FOUNDER,
    publisher: { "@type": "Organization", "@id": ORG_ID, name: SITE.name, logo: { "@type": "ImageObject", url: `${SITE.url}/icon.png` } },
    mainEntityOfPage: `${SITE.url}/insights/${p.slug}`,
  };
  return (
    <article className="px-[5%] pb-[88px] pt-16">
      <JsonLd data={jsonLd} />
      <JsonLd data={breadcrumbLd([{ name: "Insights", path: "/insights" }, { name: p.title, path: `/insights/${p.slug}` }])} />
      <div className="mx-auto max-w-[760px]">
        <Link href="/insights" className="link text-[14.5px]">Back to Insights</Link>
        <p className="eyebrow mt-7">{p.category} · {p.read_minutes} min read</p>
        <h1 className="h1-page mt-3 text-white">{p.title}</h1>
        <p className="mt-4.5 text-[20px] leading-relaxed text-muted">{p.excerpt}</p>
        <div className="mt-7 flex items-center gap-3 border-b border-white/10 pb-7">
          <img src="/edith-anaebo-avatar.jpg" alt="" width={48} height={48} className="h-12 w-12 rounded-full object-cover shadow-[0_0_0_2px_#fff,0_8px_18px_-10px_rgba(4,32,77,0.6)]" />
          <div>
            <p className="text-[15px] font-bold text-white">Edith Anaebo</p>
            <p className="mt-0.5 text-[13.5px] text-subtle">
              Business Automation Consultant
              {p.published_at && <> · {new Date(p.published_at).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</>}
            </p>
          </div>
        </div>
        <div className="prose-site mt-8" dangerouslySetInnerHTML={{ __html: renderMarkdown(p.body) }} />
        <div className="glass slab mt-14 flex flex-wrap items-center justify-between gap-5 p-9">
          <p className="flex-[1_1_360px] text-[22px] font-bold leading-snug tracking-[-0.015em] text-white">Want help finding your first process? We will map it with you in 30 minutes.</p>
          <Link href="/book" className="btn btn-gold">Book a free review</Link>
        </div>
      </div>
    </article>
  );
}
