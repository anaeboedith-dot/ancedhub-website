import Link from "next/link";

export function BrandMark({ size = 40 }: { size?: number }) {
  const w = Math.round(size * 0.62);
  return (
    <span className="mark-tile shrink-0" style={{ width: size, height: size }} aria-hidden="true">
      <img src="/ah-mark-gold.svg" alt="" width={w} height={Math.round(w * 0.84)} style={{ width: w, height: "auto" }} />
    </span>
  );
}

export function Check({ className = "text-[#B88A00]" }: { className?: string }) {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={`mt-0.5 shrink-0 ${className}`}>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export function PageHero({ eyebrow, title, lead, children }: { eyebrow: string; title: string; lead?: string; children?: React.ReactNode }) {
  return (
    <section className="px-[5%] pt-10">
      <div className="wrap glass slab lift-in px-[clamp(24px,5vw,68px)] pb-[clamp(40px,5vw,64px)] pt-[clamp(40px,5vw,60px)]">
        <span className="ring-accent -right-24 -top-40 h-[380px] w-[380px]" aria-hidden="true" />
        <div className="relative">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="h1-page mt-5 max-w-[900px]">{title}</h1>
          {lead && <p className="lead mt-5 max-w-[720px]">{lead}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}

export function SectionHead({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string; light?: boolean }) {
  return (
    <div className="max-w-[800px]">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="h2 mt-4">{title}</h2>
      {lead && <p className="mt-4 text-[17px] leading-[1.65] text-muted">{lead}</p>}
    </div>
  );
}

export function CtaBand({ title, lead, primary = { label: "Book a free review", href: "/book" }, secondary }: {
  title: string;
  lead?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section className="px-[5%] pb-[104px]">
      <div className="wrap glass slab flex flex-wrap items-center justify-between gap-8 px-[clamp(24px,5vw,60px)] py-[clamp(36px,5vw,56px)]">
        <span className="ring-accent -right-48 -top-64 h-[360px] w-[360px]" aria-hidden="true" />
        <div className="relative min-w-0 flex-[1_1_520px]">
          <h2 className="text-[clamp(28px,3.2vw,40px)] font-extrabold leading-[1.08] tracking-[-0.03em] text-white">{title}</h2>
          {lead && <p className="mt-3.5 text-[17px] leading-relaxed text-muted">{lead}</p>}
        </div>
        <div className="relative flex flex-wrap gap-3">
          <Link href={primary.href} className="btn btn-navy">{primary.label}</Link>
          {secondary && <Link href={secondary.href} className="btn btn-ghost">{secondary.label}</Link>}
        </div>
      </div>
    </section>
  );
}
