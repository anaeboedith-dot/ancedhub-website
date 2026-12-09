import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { CtaBand, PageHero, SectionHead } from "@/components/ui";
import { FOUNDER, ORG_ID, breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "About Ancedhub Digital | Founder Edith Anaebo",
  absolute: true,
  description: "Ancedhub Digital helps growing businesses worldwide replace manual work with automation, software their teams use and websites that bring customers in.",
  path: "/about",
});

const VALUES = [
  { t: "One process first", d: "We start where you lose the most time or money, and prove it works before going further." },
  { t: "Tested before it goes live", d: "Every system is built and tested on sample data, never on your real customers." },
  { t: "Trained until it sticks", d: "Your team is trained for their role until the system is simply how work gets done." },
  { t: "You own it", d: "Your accounts, your data and your logins stay yours, with everything documented at handover." },
];

export default function About() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "About", path: "/about" }])} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "AboutPage", url: "https://ancedhub.com/about", about: { "@id": ORG_ID }, mainEntity: { ...FOUNDER, image: "https://ancedhub.com/edith-anaebo.webp", worksFor: { "@id": ORG_ID } } }} />
      <PageHero eyebrow="About" title="Systems built by someone who has run the desk."
        lead="Ancedhub Digital helps growing businesses replace manual, repetitive work with systems their teams actually use, and websites that bring the customers in." />

      <section className="section">
        <div className="wrap flex flex-wrap items-center gap-14">
          <div className="glass slab relative aspect-[4/5] min-w-0 max-w-[400px] flex-[0_1_400px]">
            <span className="absolute inset-x-[-10%] bottom-[-30%] aspect-square rounded-full bg-[radial-gradient(closest-side,rgba(126,162,222,0.45),rgba(126,162,222,0.1)_62%,transparent)]" aria-hidden="true" />
            <span className="ring-accent ring-keep left-1/2 top-[6%] h-[72%] w-[86%] -translate-x-1/2" aria-hidden="true" />
            <img src="/edith-anaebo.webp" alt="Edith Anaebo, founder of Ancedhub Digital" width={760} height={1000} className="portrait-fade absolute bottom-0 left-1/2 h-[92%] w-auto max-w-none -translate-x-1/2 object-contain" />
          </div>
          <div className="min-w-0 flex-[1_1_520px]">
            <p className="eyebrow">Founder</p>
            <h2 className="h2 mt-3">Edith Anaebo</h2>
            <p className="mt-1.5 text-[17px] font-semibold text-muted">Business Automation Consultant</p>
            <p className="mt-6 text-[17px] leading-[1.7]">
              My work starts with implementation: taking a new system and getting people confident with it, one clear step at a time. That is why every build ends with a team that uses it, not a tool that gathers dust.
            </p>
            <p className="mt-4 text-[17px] leading-[1.7]">
              I bring a strong grounding in data privacy, so every system is built to protect your customers&apos; information. And more than a decade managing institutional accounts in banking taught me how much accuracy and follow-through matter when money and trust are involved.
            </p>
            <Link href="/book" className="btn btn-navy mt-7">Book a free review</Link>
          </div>
        </div>
      </section>

      <section className="section !pt-0">
        <div className="wrap">
          <SectionHead eyebrow="How we work" title="Four promises on every project." />
          <ul className="mt-11 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v) => (
              <li key={v.t} className="card p-7"><h3 className="text-[19px] font-bold text-white">{v.t}</h3><p className="mt-2.5 text-[15px] leading-relaxed text-muted">{v.d}</p></li>
            ))}
          </ul>
        </div>
      </section>

      <div className="pt-[clamp(64px,9vw,104px)]">
        <CtaBand title="Working with businesses worldwide, wherever your team is." lead="Registered in Nigeria, CAC Business Name No. 9889985." primary={{ label: "Book a free review", href: "/book" }} />
      </div>
    </>
  );
}
