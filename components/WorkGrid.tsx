"use client";

import Link from "next/link";
import { useState } from "react";
import type { CaseStudy } from "@/lib/data";
import BrowserPreview from "@/components/BrowserPreview";

const KINDS = ["All", "Automation", "Helpdesk", "Website", "Online store", "Software"];

function initials(name: string) {
  const caps = name.split(/[\s-]+/).filter((w) => /^[A-Z]/.test(w)).map((w) => w[0]);
  return (caps.length >= 2 ? caps.slice(0, 2).join("") : name.replace(/[^A-Za-z]/g, "").slice(0, 2)).toUpperCase();
}

export default function WorkGrid({ items }: { items: CaseStudy[] }) {
  const [kind, setKind] = useState("All");
  const shown = items.filter((c) => kind === "All" || c.kind === kind);
  return (
    <>
      <div role="group" aria-label="Show projects by type" className="flex flex-wrap gap-2.5">
        {KINDS.map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={k === kind}
            onClick={() => setKind(k)}
            className="pill"
          >
            {k}
          </button>
        ))}
      </div>
      <div className="mt-9 grid gap-5.5 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((c) => (
          <Link key={c.id} href={`/work/${c.slug}`} className="card group flex flex-col overflow-hidden no-underline">
            {c.image_url && c.kind === "Website" ? (
              <BrowserPreview src={c.image_url} url={c.link_url} alt={`Preview of the ${c.name} website`} height={190} />
            ) : c.image_url ? (
              <img src={c.image_url} alt={`${c.name} project screenshot`} className="h-[200px] w-full object-cover object-top" loading="lazy" />
            ) : (
              <div className="flex h-[200px] items-center justify-center bg-[radial-gradient(120%_120%_at_80%_0%,#1B4A8F_0%,#0B2C5E_45%,#04204D_100%)]" aria-hidden="true">
                <span className="text-[44px] font-extrabold tracking-tight text-gold">{initials(c.name)}</span>
              </div>
            )}
            <div className="flex flex-1 flex-col gap-2 p-6">
              <div className="flex items-center justify-between gap-2.5">
                <span className="text-[13px] font-bold text-gold-ink">{c.business_type}</span>
                <span className="chip bg-tint text-head">{c.is_demo ? `${c.kind} demo` : c.kind}</span>
              </div>
              <h3 className="mt-1 text-xl font-bold">{c.name}</h3>
              <p className="text-[15px] leading-relaxed text-muted">{c.summary}</p>
              {c.result && <p className="gold-rule mt-1.5 text-[15px] font-bold text-head">{c.result}</p>}
              <span className="mt-auto pt-2.5 text-[15px] font-bold text-head underline decoration-gold decoration-2 underline-offset-4 group-hover:decoration-navy">See what we did</span>
            </div>
          </Link>
        ))}
      </div>
      {shown.length === 0 && <p className="mt-8 text-muted">No projects in this category yet.</p>}
    </>
  );
}
