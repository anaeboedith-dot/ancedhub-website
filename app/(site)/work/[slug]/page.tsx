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
      <section className="bg-navy px-[5%] pb-20 pt-16">
        <div className="wrap max-w-[900px]">
          <Link href="/work" className="text-[14.5px] font-bold text-gold no-underline hover:underline">Back to our work</Link>
          <p className="eyebrow-light mt-7">{c.business_type} · {c.is_demo ? `${c.kind} demo` : c.kind}</p>
          <h1 className="h1-page mt-3 text-white">{c.name}</h1>
          <p className="lead mt-5 text-mist">{c.summary}</p>
          {c.result && <p className="mt-6 inline-block rounded-xl bg-gold px-5 py-3 text-[17px] font-bold text-navy">{c.result}</p>}
        </div>
      </section>
      <article className="px-[5%] py-16">
        <div className="mx-auto max-w-[760px]">
          {c.image_url && <img src={c.image_url} alt={`${c.name} project screenshot`} className="mb-10 w-full rounded-2xl border border-line" />}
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
