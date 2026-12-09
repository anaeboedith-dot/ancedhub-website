import type { Metadata } from "next";
import Link from "next/link";
import { NewsletterForm } from "@/components/Forms";
import InsightsGrid from "@/components/InsightsGrid";
import JsonLd from "@/components/JsonLd";
import { PageHero } from "@/components/ui";
import { getPosts } from "@/lib/data";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import { POST_CATEGORIES } from "@/lib/site";

export const dynamic = "force-dynamic";
export const metadata: Metadata = pageMeta({
  title: "Business Automation Insights and Guides",
  description: "Practical guides on process automation, digital transformation, operations, software and websites, each ending with a step you can act on this week.",
  path: "/insights",
});

export default async function Insights() {
  const posts = await getPosts();
  const featured = posts.find((p) => p.category === "Guides") ?? posts[0];
  const cats = POST_CATEGORIES.filter((c) => posts.some((p) => p.category === c));
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Insights", path: "/insights" }])} />
      <PageHero eyebrow="Automation and digital transformation insights" title="Is your team busy, or is it productive?"
        lead="Practical reads for business owners on automation, operations and websites. No jargon, and every piece ends with something you can act on this week." />

      {featured && (
        <section className="px-[5%] pt-14">
          <Link href={`/insights/${featured.slug}`} className="wrap card flex flex-wrap overflow-hidden !rounded-[30px] no-underline">
            <div className="flex min-h-[280px] min-w-0 flex-[1_1_460px] flex-col justify-center gap-3.5 p-[clamp(28px,4vw,44px)]">
              <span className="chip self-start bg-gold text-navy">Featured</span>
              <span className="text-[clamp(24px,2.6vw,32px)] font-extrabold leading-tight text-white">{featured.title}</span>
              <span className="text-base leading-relaxed text-muted">{featured.excerpt}</span>
              <span className="text-sm font-semibold text-subtle">{featured.category} · {featured.read_minutes} min read</span>
            </div>
            <div className="flex min-w-0 flex-[1_1_380px] flex-col justify-center gap-3 bg-[radial-gradient(120%_120%_at_80%_0%,#1B4A8F_0%,#0B2C5E_45%,#04204D_100%)] p-[clamp(28px,4vw,44px)]">
              {["Does it happen every week?", "Does it follow the same steps?", "Does it cost you when it is late?", "Does it pull a skilled person off real work?"].map((q, i) => (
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
          {posts.length ? <InsightsGrid posts={posts} categories={cats} /> : <p className="text-muted">New articles are on the way.</p>}
        </div>
      </section>

      <section className="px-[5%] pb-[104px]">
        <div className="wrap glass slab flex flex-wrap items-center justify-between gap-7 px-[clamp(24px,5vw,60px)] py-12">
          <div className="min-w-0 flex-[1_1_440px]">
            <h2 className="text-[clamp(26px,2.8vw,34px)] font-extrabold leading-tight tracking-[-0.03em] text-white">One useful idea, once a month.</h2>
            <p className="mt-2.5 text-base text-muted">New guides and real results, straight to your inbox. Unsubscribe any time.</p>
          </div>
          <NewsletterForm />
        </div>
      </section>
    </>
  );
}
