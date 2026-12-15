import Link from "next/link";
import Photo from "@/components/Photo";
import type { PhotoId } from "@/lib/photos";

export function BrandMark({ size = 40 }: { size?: number }) {
  const w = Math.round(size * 0.62);
  return (
    <span className="mark-tile shrink-0" style={{ width: size, height: size }} aria-hidden="true">
      <img src="/ah-mark-gold.svg" alt="" width={w} height={Math.round(w * 0.84)} style={{ width: w, height: "auto" }} />
    </span>
  );
}

export function Check({ className = "text-[#B08414]" }: { className?: string }) {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={`mt-0.5 shrink-0 ${className}`}>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

/** The default booking action, with a short line that tells the visitor what happens when they click. */
export const BOOK = {
  label: "Book a free 30-minute call",
  href: "/book",
  note: "Pick a time that suits you. On the video call we look at how your business runs and show you the first task worth automating. It is free, with no obligation.",
};

export function PageHero({ eyebrow, title, lead, children, photo, crumb }: {
  eyebrow: string;
  /** Optional parent page shown as a back link above the eyebrow, e.g. Services. */
  crumb?: { label: string; href: string };
  title: string;
  lead?: string;
  children?: React.ReactNode;
  /** Optional scene photo shown beside the text on wide screens and below it on phones. */
  photo?: { id: PhotoId; position?: string };
}) {
  const text = (
    <div className={`relative min-w-0 ${photo ? "flex-[1_1_520px]" : ""}`}>
      {crumb && (
        <nav aria-label="Breadcrumb" className="mb-4 text-[14px]">
          <Link href={crumb.href} className="font-semibold text-muted underline decoration-gold/70 underline-offset-4 hover:text-head">{crumb.label}</Link>
          <span className="px-2 text-subtle" aria-hidden="true">/</span>
          <span className="text-subtle" aria-current="page">{eyebrow}</span>
        </nav>
      )}
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="h1-page mt-5 max-w-[920px]">{title}</h1>
      {lead && <p className="lead mt-5 max-w-[740px]">{lead}</p>}
      {children}
    </div>
  );
  return (
    <section className="px-[5%] pt-10">
      <div className="wrap panel-gold slab lift-in px-[clamp(24px,5vw,68px)] pb-[clamp(40px,5vw,60px)] pt-[clamp(40px,5vw,56px)]">
        <span className="ring-accent -right-24 -top-40 h-[380px] w-[380px]" aria-hidden="true" />
        {photo ? (
          <div className="flex flex-wrap items-center gap-12">
            {text}
            <div className="photo-frame relative aspect-[4/3] min-w-0 flex-[1_1_360px] lg:max-w-[480px]">
              <Photo id={photo.id} priority position={photo.position} sizes="(min-width: 1024px) 480px, 90vw" />
            </div>
          </div>
        ) : text}
      </div>
    </section>
  );
}

export function SectionHead({ eyebrow, title, lead }: { eyebrow?: string; title: string; lead?: string; light?: boolean }) {
  return (
    <div className="max-w-[800px]">
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
      <h2 className="h2">{title}</h2>
      {lead && <p className="mt-4 text-[17px] leading-[1.7] text-muted">{lead}</p>}
    </div>
  );
}

export function CtaBand({ title, lead, primary = { label: BOOK.label, href: BOOK.href }, secondary }: {
  title: string;
  lead?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section className="px-[5%] pb-[104px]">
      <div className="wrap panel-navy slab flex flex-wrap items-center justify-between gap-8 px-[clamp(24px,5vw,60px)] py-[clamp(36px,5vw,56px)]">
        <span className="ring-accent -right-48 -top-64 h-[360px] w-[360px]" aria-hidden="true" />
        <div className="relative min-w-0 flex-[1_1_520px]">
          <h2 className="text-[clamp(26px,3vw,38px)] font-extrabold leading-[1.12] tracking-[-0.025em]">{title}</h2>
          {lead && <p className="mt-3.5 max-w-[640px] text-[17px] leading-relaxed text-muted">{lead}</p>}
        </div>
        <div className="relative flex flex-wrap gap-3">
          <Link href={primary.href} className="btn btn-navy">{primary.label}</Link>
          {secondary && <Link href={secondary.href} className="btn btn-ghost">{secondary.label}</Link>}
        </div>
      </div>
    </section>
  );
}
