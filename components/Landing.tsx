import Link from "next/link";
import { SectionHead } from "@/components/ui";
import { HOW_WE_WORK, type Faq } from "@/lib/landing";

/** Shared sections for the service and industry pages. */

export function HowWeWork() {
  return (
    <section className="section !pt-0">
      <div className="wrap">
        <SectionHead eyebrow="How a project runs" title="From a free call to a system your team uses." />
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HOW_WE_WORK.map((s, i) => (
            <li key={s.t} className="card flex flex-col gap-3 p-6">
              <span className="mark-tile h-10 w-10 font-extrabold text-gold" aria-hidden="true">{i + 1}</span>
              <h3 className="text-[18px] font-bold text-head">{s.t}</h3>
              <p className="text-[15px] leading-relaxed text-muted">{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Faqs({ title, faqs }: { title: string; faqs: Faq[] }) {
  return (
    <section className="section !pt-0" aria-labelledby="faqs">
      <div className="wrap flex flex-wrap gap-12">
        <div className="min-w-0 flex-[1_1_300px]">
          <p className="eyebrow mb-4">Questions people ask</p>
          <h2 id="faqs" className="h2">{title}</h2>
          <p className="mt-4 text-[16px] leading-relaxed text-muted">
            Have a question that is not here? <Link href="/book" className="link">Book a free call</Link> and ask us directly.
          </p>
        </div>
        <div className="min-w-0 flex-[2_1_560px] divide-y divide-[var(--color-line)] rounded-2xl border border-line bg-white">
          {faqs.map((f, i) => (
            <details key={f.q} className="faq group px-6 py-5" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-[17px] font-bold text-head">
                <h3 className="text-[17px] font-bold leading-snug">{f.q}</h3>
                <span className="mt-1 text-gold-ink transition-transform group-open:rotate-45" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
                </span>
              </summary>
              <p className="mt-3 text-[15.5px] leading-[1.7] text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LinkCards({ eyebrow, title, items }: {
  eyebrow: string;
  title: string;
  items: { label: string; text: string; href: string; cta: string }[];
}) {
  return (
    <section className="section !pt-0">
      <div className="wrap">
        <SectionHead eyebrow={eyebrow} title={title} />
        <div className="mt-9 grid gap-4 md:grid-cols-3">
          {items.map((x) => (
            <Link key={x.href} href={x.href} className="card group flex flex-col p-6 no-underline">
              <span className="text-[19px] font-bold text-head">{x.label}</span>
              <span className="mt-2 text-[15px] leading-relaxed text-muted">{x.text}</span>
              <span className="mt-auto pt-4 text-[14.5px] font-bold text-head underline decoration-gold decoration-2 underline-offset-4 group-hover:decoration-navy">{x.cta}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/** FAQPage structured data from the same questions shown on the page. */
export function faqLd(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}
