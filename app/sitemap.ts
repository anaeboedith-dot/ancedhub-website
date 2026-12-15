import type { MetadataRoute } from "next";
import { getCaseStudies, getPosts } from "@/lib/data";
import { INDUSTRY_PAGES, SERVICE_PAGES } from "@/lib/landing";
import { SITE } from "@/lib/site";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ["", "/services", "/industries", "/websites", "/demos", "/work", "/blog", "/about", "/book", "/privacy"];
  const [posts, cases] = await Promise.all([getPosts().catch(() => []), getCaseStudies().catch(() => [])]);
  return [
    ...pages.map((p) => ({ url: `${SITE.url}${p}`, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.7 })),
    ...SERVICE_PAGES.map((s) => ({ url: `${SITE.url}/services/${s.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...INDUSTRY_PAGES.map((x) => ({ url: `${SITE.url}/industries/${x.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...posts.map((p) => ({ url: `${SITE.url}/blog/${p.slug}`, lastModified: p.updated_at, priority: 0.6 })),
    ...cases.map((c) => ({ url: `${SITE.url}/work/${c.slug}`, priority: 0.6 })),
  ];
}
