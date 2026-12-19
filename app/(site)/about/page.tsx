import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { CtaBand, PageHero, SectionHead } from "@/components/ui";
import { FOUNDER, ORG_ID, breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "About Ancedhub Digital | Founder Edith Chinonye Anaebo",
  absolute: true,
  description: "Ancedhub Digital helps growing businesses worldwide replace manual work with automation, software their teams use and websites that bring customers in.",
  path: "/about",
});

const VALUES = [
  { t: "We start with one task", d: "We begin where you lose the most time or money, and prove the results before doing anything else." },
  { t: "We test before going live", d: "Every system is built and tested on sample data first, never on your real customers." },
  { t: "We train your team", d: "Each person is shown how to use the system for their role, until it becomes part of their normal day." },
  { t: "You own everything", d: "Your accounts, data and logins stay in your name, and everything is documented when we hand over." },
];

export default function About() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "About", path: "/about" }])} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "AboutPage", url: "https://ancedhub.com/about", about: { "@id": ORG_ID }, mainEntity: { ...FOUNDER, image: "https://ancedhub.com/edith-anaebo.webp", worksFor: { "@id": ORG_ID } } }} />
      <PageHero eyebrow="About us" title="We help growing businesses spend less time on admin and more time on customers."
        lead="Ancedhub Digital sets up automation, business software and websites for growing businesses around the world. We start with the work that costs you the most time, make it run on its own and make sure your team is confident using it." />

      <section className="section">
        <div className="wrap flex flex-wrap items-center gap-14">
          <div className="panel-gold slab relative aspect-[4/5] min-w-0 max-w-[400px] flex-[0_1_400px]">
            <span className="absolute inset-x-[-10%] bottom-[-30%] aspect-square rounded-full bg-[radial-gradient(closest-side,rgba(240,188,33,0.35),rgba(240,188,33,0.08)_62%,transparent)]" aria-hidden="true" />
            <span className="ring-accent ring-keep left-1/2 top-[6%] h-[72%] w-[86%] -translate-x-1/2" aria-hidden="true" />
            <img src="/edith-anaebo.webp" alt="Edith Chinonye Anaebo, founder of Ancedhub Digital" width={760} height={1000} className="portrait-fade absolute bottom-0 left-1/2 h-[92%] w-auto max-w-none -translate-x-1/2 object-contain" />
          </div>
          <div className="min-w-0 flex-[1_1_520px]">
            <p className="eyebrow">Meet the founder</p>
            <h2 className="h2 mt-3">Edith Chinonye Anaebo</h2>
            <p className="mt-1.5 text-[17px] font-semibold text-muted">Business Automation Consultant</p>
            <p className="mt-6 text-[17px] leading-[1.7] text-ink">
              My work starts with implementation, which means taking a new system and helping people feel confident using it, one clear step at a time. That is why every project ends with a team that uses the system every day, not a tool that sits unused.
            </p>
            <p className="mt-4 text-[17px] leading-[1.7] text-ink">
              I also bring a strong grounding in data privacy, so every system is built to protect your customers&apos; information. And more than ten years managing institutional accounts in banking taught me how much accuracy and follow-through matter when money and trust are involved.
            </p>
            <Link href="/book" className="btn btn-navy mt-7">Book a free call with Edith</Link>
          </div>
        </div>
      </section>

      <section className="section !pt-0">
        <div className="wrap">
          <SectionHead eyebrow="How we work" title="Four things you can count on in every project." />
          <ul className="mt-11 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v) => (
              <li key={v.t} className="card p-7"><h3 className="text-[19px] font-bold">{v.t}</h3><p className="mt-2.5 text-[15.5px] leading-relaxed text-muted">{v.d}</p></li>
            ))}
          </ul>
        </div>
      </section>

      <div className="pt-[clamp(64px,9vw,104px)]">
        <CtaBand title="We work with businesses worldwide, wherever your team is based." lead="Every project is delivered remotely, so your location is never a barrier. Ancedhub Digital is registered in Nigeria, CAC Business Name No. 9889985." />
      </div>
    </>
  );
}
