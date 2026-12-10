import type { Metadata } from "next";
import Link from "next/link";
import { NewsletterForm } from "@/components/Forms";
import BlogGrid from "@/components/BlogGrid";
import JsonLd from "@/components/JsonLd";
import { PageHero } from "@/components/ui";
import { getPosts } from "@/lib/data";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import { POST_CATEGORIES } from "@/lib/site";

export const dynamic = "force-dynamic";
export const metadata: Metadata = pageMeta({
  title: "Business Automation Blog: Practical Guides",
  description: "Plain-English articles on automating everyday tasks, choosing business software and getting more from your website, each ending with a step to take this week.",
  path: "/blog",
});

export default async function Blog() {
  const posts = await getPosts();
  const featured = posts.find((p) => p.category === "Guides") ?? posts[0];
  const cats = POST_CATEGORIES.filter((c) => posts.some((p) => p.category === c));
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Blog", path: "/blog" }])} />
      <PageHero eyebrow="Blog" title="Practical guides for business owners who want less manual work."
        lead="Short, plain-English articles on automating everyday tasks, choosing the right software and getting more customers from your website. Every article ends with one step you can take this week." />

      {featured && (
        <section className="px-[5%] pt-14">
          <Link href={`/blog/${featured.slug}`} className="wrap card group flex flex-wrap overflow-hidden !rounded-[30px] no-underline">
            <div className="flex min-h-[280px] min-w-0 flex-[1_1_460px] flex-col justify-center gap-3.5 p-[clamp(28px,4vw,44px)]">
              <span className="chip self-start bg-gold text-navy">Start here</span>
              <span className="text-[clamp(24px,2.6vw,32px)] font-extrabold leading-tight text-head">{featured.title}</span>
              <span className="text-base leading-relaxed text-muted">{featured.excerpt}</span>
              <span className="flex flex-wrap items-center gap-x-4 gap-y-1"><span className="text-[15px] font-bold text-head underline decoration-gold decoration-2 underline-offset-4 group-hover:decoration-navy">Read the article</span><span className="text-sm font-semibold text-subtle">{featured.read_minutes} min read</span></span>
            </div>
            <div className="navy flex min-w-0 flex-[1_1_380px] flex-col justify-center gap-3 bg-[radial-gradient(120%_120%_at_80%_0%,#1B4A8F_0%,#0B2C5E_45%,#04204D_100%)] p-[clamp(28px,4vw,44px)]">
              <span className="mb-1 text-[14px] font-bold text-gold">Four questions to ask about any task:</span>
              {["Does it happen every week?", "Does it follow the same steps every time?", "Does it cost you money when it is late?", "Does it take a skilled person away from important work?"].map((q, i) => (
                <span key={q} className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 text-[15px] font-semibold text-white">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold text-[13px] font-extrabold text-navy">{i + 1}</span>{q}
                </span>
              ))}
            </div>
          </Link>
        </section>
      )}

      <section className="px-[5%] pb-24 pt-16">
        <div className="wrap">
          <h2 className="h2 mb-6 !text-[clamp(24px,2.4vw,30px)]">All articles</h2>
          {posts.length ? <BlogGrid posts={posts} categories={cats} /> : <p className="text-muted">New articles are on the way.</p>}
        </div>
      </section>

      <section className="px-[5%] pb-[104px]">
        <div className="wrap panel-navy slab flex flex-wrap items-center justify-between gap-7 px-[clamp(24px,5vw,60px)] py-12">
          <div className="min-w-0 flex-[1_1_440px]">
            <h2 className="text-[clamp(26px,2.8vw,34px)] font-extrabold leading-tight tracking-[-0.03em]">Get one practical guide in your inbox each month.</h2>
            <p className="mt-2.5 text-base leading-relaxed text-muted">One email a month with a new guide or a real client result. You can unsubscribe at any time with one click.</p>
          </div>
          <NewsletterForm />
        </div>
      </section>
    </>
  );
}
