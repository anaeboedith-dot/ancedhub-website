import type { MetadataRoute } from "next";
import { getCaseStudies, getPosts } from "@/lib/data";
import { SITE } from "@/lib/site";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ["", "/solutions", "/demos", "/work", "/websites", "/insights", "/about", "/book", "/privacy"];
  const [posts, cases] = await Promise.all([getPosts().catch(() => []), getCaseStudies().catch(() => [])]);
  return [
    ...pages.map((p) => ({ url: `${SITE.url}${p}`, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.7 })),
    ...posts.map((p) => ({ url: `${SITE.url}/insights/${p.slug}`, lastModified: p.updated_at, priority: 0.6 })),
    ...cases.map((c) => ({ url: `${SITE.url}/work/${c.slug}`, priority: 0.6 })),
  ];
}
