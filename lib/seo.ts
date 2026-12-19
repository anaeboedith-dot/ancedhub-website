import type { Metadata } from "next";
import { SERVICE_PAGES } from "./landing";
import { SITE } from "./site";

export const ORG_ID = `${SITE.url}/#organization`;
export const WEBSITE_ID = `${SITE.url}/#website`;

/** The founder is the same person described on anaeboedith.com, so both sites point at one identity. */
export const FOUNDER = {
  "@type": "Person",
  "@id": "https://anaeboedith.com/#person",
  name: "Edith Chinonye Anaebo",
  givenName: "Edith",
  additionalName: "Chinonye",
  familyName: "Anaebo",
  alternateName: ["Edith Anaebo", "Anaebo Edith Chinonye", "Anaebo Edith"],
  jobTitle: "Business Automation Consultant",
  url: "https://anaeboedith.com",
  sameAs: ["https://anaeboedith.com", "https://www.linkedin.com/in/edith-anaebo"],
};

/** Services as described on their own pages. Generated from lib/landing.ts so schema, llms.txt and pages agree. */
export const SERVICES = [
  ...SERVICE_PAGES.map((s) => ({ name: s.name, description: s.description, path: `/services/${s.slug}` })),
  {
    name: "Website development",
    description: "Premium business websites with their own admin dashboard, lead inbox and online booking, built mobile-first and search-ready.",
    path: "/websites",
  },
];

type PageMetaInput = {
  /** Page title without the brand. The brand suffix is added unless absolute is true. */
  title: string;
  description: string;
  path: string;
  absolute?: boolean;
  type?: "website" | "article";
  publishedTime?: string | null;
  modifiedTime?: string | null;
};

const SHARE_IMAGE = { url: "/opengraph-image.png", width: 1200, height: 630, alt: `${SITE.name}: business process automation, software and websites` };

export function pageMeta({ title, description, path, absolute = false, type = "website", publishedTime, modifiedTime }: PageMetaInput): Metadata {
  const full = absolute ? title : `${title} | ${SITE.name}`;
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      siteName: SITE.name,
      locale: "en_GB",
      url: path,
      title: full,
      description,
      images: [SHARE_IMAGE],
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
      ...(type === "article" && modifiedTime ? { modifiedTime } : {}),
    },
    twitter: { card: "summary_large_image", title: full, description, images: [SHARE_IMAGE.url] },
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE.url}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function serviceLd(service: { name: string; description: string; path: string }) {
  return {
    "@type": "Service",
    name: service.name,
    serviceType: service.name,
    description: service.description,
    url: `${SITE.url}${service.path}`,
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "Place", name: "Worldwide" },
  };
}

/** Serialise JSON-LD safely for a script tag. */
export function ldJson(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
