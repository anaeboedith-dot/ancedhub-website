import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import JsonLd from "@/components/JsonLd";
import { SITE, VERIFY } from "@/lib/site";
import { FOUNDER, ORG_ID, SERVICES, WEBSITE_ID, serviceLd } from "@/lib/seo";
import "./globals.css";

const pjs = localFont({
  src: [
    { path: "./fonts/PJS-400.ttf", weight: "400", style: "normal" },
    { path: "./fonts/PJS-500.ttf", weight: "500", style: "normal" },
    { path: "./fonts/PJS-600.ttf", weight: "600", style: "normal" },
    { path: "./fonts/PJS-700.ttf", weight: "700", style: "normal" },
    { path: "./fonts/PJS-800.ttf", weight: "800", style: "normal" },
  ],
  variable: "--font-pjs",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} | Business Process Automation and Websites`, template: `%s | ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: "Edith Chinonye Anaebo", url: "https://anaeboedith.com" }],
  creator: "Edith Chinonye Anaebo",
  publisher: SITE.name,
  keywords: [
    "business process automation", "workflow automation", "digital transformation", "process optimization",
    "WhatsApp automation", "front desk automation", "booking automation", "AI agents for business",
    "website development", "business website with admin dashboard", "software implementation", "helpdesk setup",
  ],
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: SITE.name, locale: "en_GB", url: "/" },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
  verification: {
    ...(VERIFY.google ? { google: VERIFY.google } : {}),
    ...(VERIFY.bing ? { other: { "msvalidate.01": VERIFY.bing } } : {}),
  },
};

export const viewport: Viewport = { themeColor: "#04204D", width: "device-width", initialScale: 1 };

const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": ORG_ID,
      name: SITE.name,
      alternateName: "Ancedhub",
      url: SITE.url,
      logo: `${SITE.url}/icon.png`,
      image: `${SITE.url}/opengraph-image.png`,
      description: SITE.description,
      slogan: SITE.tagline,
      email: "hello@ancedhub.com",
      telephone: "+974 3024 0553",
      address: {
        "@type": "PostalAddress",
        streetAddress: "39 Peace Close, NIIT Road, Etegwe",
        addressLocality: "Yenagoa",
        addressRegion: "Bayelsa State",
        addressCountry: "NG",
      },
      areaServed: { "@type": "Place", name: "Worldwide" },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: "hello@ancedhub.com",
        telephone: "+974 3024 0553",
        areaServed: "Worldwide",
        availableLanguage: ["English"],
      },
      knowsAbout: [
        "Business process automation", "Workflow automation", "Digital transformation", "Process optimization",
        "WhatsApp Business automation", "Appointment booking automation", "Lead follow-up automation",
        "Website development", "Helpdesk setup", "Business software implementation", "Team training",
      ],
      founder: FOUNDER,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Business automation, software and website services",
        itemListElement: SERVICES.map((s) => ({ "@type": "Offer", itemOffered: serviceLd(s) })),
      },
      sameAs: ["https://www.linkedin.com/company/ancedhub"],
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      name: SITE.name,
      url: SITE.url,
      inLanguage: "en",
      publisher: { "@id": ORG_ID },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={pjs.variable}>
      <body>
        <JsonLd data={siteJsonLd} />
        {children}
      </body>
    </html>
  );
}
