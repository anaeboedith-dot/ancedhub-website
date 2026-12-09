import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SITE } from "@/lib/site";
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
  title: { default: `${SITE.name} | Business automation and websites`, template: `%s | ${SITE.name}` },
  description: SITE.description,
  openGraph: { type: "website", siteName: SITE.name, locale: "en_GB" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#04204D", width: "device-width", initialScale: 1 };

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE.name,
  url: SITE.url,
  logo: `${SITE.url}/icon.png`,
  description: SITE.description,
  email: "hello@ancedhub.com",
  telephone: "+974 3024 0553",
  address: {
    "@type": "PostalAddress",
    streetAddress: "39 Peace Close, NIIT Road, Etegwe",
    addressLocality: "Yenagoa",
    addressRegion: "Bayelsa State",
    addressCountry: "NG",
  },
  areaServed: "Worldwide",
  founder: { "@type": "Person", name: "Edith Anaebo", jobTitle: "Business Automation Consultant" },
  sameAs: ["https://www.linkedin.com/company/ancedhub"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={pjs.variable}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        {children}
      </body>
    </html>
  );
}
