"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV } from "@/lib/site";
import { BrandMark } from "./ui";

export default function SiteHeader() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);

  return (
    <header className="sticky top-3.5 z-50 px-[5%] pt-3.5">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-lg focus:bg-gold focus:px-4 focus:py-2 focus:text-navy">
        Skip to content
      </a>
      <div className="wrap panel-navy rounded-[28px] xl:rounded-full">
        <div className="flex items-center justify-between gap-4 py-2.5 pl-3 pr-2.5">
          <Link href="/" className="flex items-center gap-3 text-white no-underline" aria-label="Ancedhub Digital home">
            <BrandMark />
            <span className="text-[17px] font-extrabold tracking-[-0.01em]">Ancedhub Digital</span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 text-[14.5px] font-semibold whitespace-nowrap xl:flex">
            {NAV.map((item) => {
              const active = item.href === "/" ? path === "/" : path === item.href || path.startsWith(item.href + "/");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-full px-3.5 py-2 no-underline transition-colors ${active ? "bg-white/[0.12] text-white shadow-[0_0_0_1px_rgba(255,255,255,0.14)]" : "text-muted hover:bg-white/[0.08] hover:text-white"}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link href="/book" className="btn btn-navy hidden !min-h-[42px] !px-5 text-[14.5px] whitespace-nowrap sm:inline-flex">Book a free call</Link>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/[0.08] text-white shadow-[0_0_0_1px_rgba(255,255,255,0.16)] xl:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>

        {open && (
          <nav id="mobile-nav" aria-label="Mobile" className="flex flex-col gap-1 border-t border-white/10 px-3 pb-4 pt-3 xl:hidden">
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} className="rounded-xl px-3 py-3 text-base font-semibold text-white no-underline hover:bg-white/[0.08]">
                {item.label}
              </Link>
            ))}
            <Link href="/book" className="btn btn-navy mt-2">Book a free 30-minute call</Link>
          </nav>
        )}
      </div>
    </header>
  );
}
