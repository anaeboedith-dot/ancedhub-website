import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/ui";
import { getCaseStudy } from "@/lib/data";
import { renderMarkdown } from "@/lib/markdown";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = await getCaseStudy((await params).slug);
  if (!c) return { title: "Project not found" };
  return { title: c.name, description: c.summary };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const c = await getCaseStudy((await params).slug);
  if (!c) notFound();
  return (
    <>
      <section className="px-[5%] pt-10">
        <div className="wrap glass slab lift-in px-[clamp(24px,5vw,68px)] pb-[clamp(36px,5vw,56px)] pt-[clamp(32px,4vw,48px)]">
          <span className="ring-accent -right-24 -top-40 h-[380px] w-[380px]" aria-hidden="true" />
          <div className="relative max-w-[900px]">
            <Link href="/work" className="link text-[14.5px]">Back to our work</Link>
            <p className="eyebrow mt-8">{c.business_type}, {c.is_demo ? `${c.kind} demo` : c.kind}</p>
            <h1 className="h1-page mt-4">{c.name}</h1>
            <p className="lead mt-5">{c.summary}</p>
            {c.result && <p className="gold-rule mt-7 text-[19px] font-bold text-white">{c.result}</p>}
          </div>
        </div>
      </section>
      <article className="px-[5%] py-16">
        <div className="mx-auto max-w-[760px]">
          {c.image_url && <img src={c.image_url} alt={`${c.name} project screenshot`} className="mb-10 w-full rounded-[22px] shadow-[0_0_0_1px_rgba(4,32,77,0.08),0_30px_60px_-40px_rgba(4,32,77,0.5)]" />}
          <div className="prose-site" dangerouslySetInnerHTML={{ __html: renderMarkdown(c.body) }} />
          {c.link_url && (
            <a href={c.link_url} target="_blank" rel="noopener noreferrer" className="btn btn-navy mt-10">Visit the live site</a>
          )}
        </div>
      </article>
      <CtaBand title="Want something like this for your business?" />
    </>
  );
}
