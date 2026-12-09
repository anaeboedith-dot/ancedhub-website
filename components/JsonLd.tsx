import { ldJson } from "@/lib/seo";

/** Structured data for search engines and AI assistants. Only describe what is visible on the page. */
export default function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(data) }} />;
}
