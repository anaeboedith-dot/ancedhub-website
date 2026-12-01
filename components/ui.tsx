import Link from "next/link";

export function Check({ className = "text-[#C99A00]" }: { className?: string }) {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={`mt-0.5 shrink-0 ${className}`}>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export function PageHero({ eyebrow, title, lead, children }: { eyebrow: string; title: string; lead?: string; children?: React.ReactNode }) {
  return (
    <section className="bg-navy px-[5%] pb-[88px] pt-20">
      <div className="wrap">
        <p className="eyebrow-light">{eyebrow}</p>
        <h1 className="h1-page mt-3.5 max-w-[880px] text-white">{title}</h1>
        {lead && <p className="lead mt-5 max-w-[740px] text-mist">{lead}</p>}
        {children}
      </div>
    </section>
  );
}

export function SectionHead({ eyebrow, title, lead, light = false }: { eyebrow: string; title: string; lead?: string; light?: boolean }) {
  return (
    <div className="max-w-[800px]">
      <p className={light ? "eyebrow-light" : "eyebrow"}>{eyebrow}</p>
      <h2 className={`h2 mt-3 ${light ? "!text-white" : ""}`}>{title}</h2>
      {lead && <p className={`mt-4 text-[17px] leading-[1.65] ${light ? "text-mist-2" : "text-muted"}`}>{lead}</p>}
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
      <div className="wrap flex flex-wrap items-center justify-between gap-7 rounded-[28px] bg-navy px-[5%] py-14">
        <div className="min-w-0 flex-[1_1_520px]">
          <h2 className="text-[clamp(28px,3vw,36px)] font-extrabold leading-tight text-white">{title}</h2>
          {lead && <p className="mt-3 text-[17px] leading-relaxed text-mist-2">{lead}</p>}
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href={primary.href} className="btn btn-gold">{primary.label}</Link>
          {secondary && <Link href={secondary.href} className="btn btn-ghost-light">{secondary.label}</Link>}
        </div>
      </div>
    </section>
  );
}
