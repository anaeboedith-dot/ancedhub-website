"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV } from "@/lib/site";

export default function SiteHeader() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);

  return (
    <header className="sticky top-0 z-50 bg-navy px-[5%] text-white shadow-[0_1px_0_rgba(255,255,255,0.06)]">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-lg focus:bg-gold focus:px-4 focus:py-2 focus:text-navy">
        Skip to content
      </a>
      <div className="wrap flex items-center justify-between gap-4 py-4">
        <Link href="/" className="flex items-center gap-3 no-underline" aria-label="Ancedhub Digital home">
          <img src="/ah-mark-gold.svg" alt="" width={40} height={34} className="h-[34px] w-10" />
          <span className="text-lg font-extrabold">Ancedhub Digital</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 text-[15px] font-semibold lg:flex">
          {NAV.map((item) => {
            const active = path === item.href || path.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`border-b-2 py-1.5 no-underline transition-colors ${active ? "border-gold text-white" : "border-transparent text-mist hover:text-white"}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/book" className="btn btn-gold hidden !px-5 !py-3 text-[15px] sm:inline-flex">Book a free review</Link>
          <button
            type="button"
            className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-navy-edge lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="wrap flex flex-col gap-1 pb-5 lg:hidden">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="rounded-lg px-3 py-3 text-base font-semibold text-mist no-underline hover:bg-navy-2 hover:text-white">
              {item.label}
            </Link>
          ))}
          <Link href="/book" className="btn btn-gold mt-2">Book a free review</Link>
        </nav>
      )}
    </header>
  );
}
