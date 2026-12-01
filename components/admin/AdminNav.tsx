"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { signOut } from "@/app/admin/auth-actions";

const ITEMS = [
  { label: "Overview", href: "/admin" },
  { label: "Leads", href: "/admin/leads" },
  { label: "Bookings", href: "/admin/bookings" },
  { label: "Content", href: "/admin/content" },
  { label: "Settings", href: "/admin/settings" },
];

export default function AdminNav({ email, newLeads, upcoming }: { email: string; newLeads: number; upcoming: number }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const badge = (label: string) => (label === "Leads" && newLeads ? `${newLeads} new` : label === "Bookings" && upcoming ? String(upcoming) : "");
  return (
    <aside className="bg-navy px-4 py-5 lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-[250px] lg:shrink-0 lg:flex-col lg:py-6">
      <div className="flex items-center justify-between px-2.5 lg:pb-6">
        <Link href="/admin" className="flex items-center gap-2.5 no-underline">
          <img src="/ah-mark-gold.svg" alt="" width={34} height={29} className="h-[29px] w-[34px]" />
          <span className="text-base font-extrabold text-white">Ancedhub Admin</span>
        </Link>
        <button type="button" className="rounded-lg border border-navy-edge px-3 py-2 text-sm font-semibold text-white lg:hidden" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          Menu
        </button>
      </div>
      <nav aria-label="Admin" className={`${open ? "flex" : "hidden"} mt-4 flex-col gap-1 lg:mt-0 lg:flex`}>
        {ITEMS.map((it) => {
          const active = it.href === "/admin" ? path === "/admin" : path.startsWith(it.href);
          return (
            <Link key={it.href} href={it.href} onClick={() => setOpen(false)} aria-current={active ? "page" : undefined}
              className={`flex items-center justify-between rounded-[10px] px-3.5 py-3 text-[15px] font-semibold no-underline ${active ? "bg-navy-2 text-white" : "text-mist-2 hover:bg-navy-2 hover:text-white"}`}>
              {it.label}<span className="text-xs font-extrabold text-gold">{badge(it.label)}</span>
            </Link>
          );
        })}
      </nav>
      <div className={`${open ? "block" : "hidden"} mt-6 border-t border-navy-line px-2.5 pt-4 lg:mt-auto lg:block`}>
        <p className="truncate text-sm font-bold text-white">{email}</p>
        <div className="mt-3 flex gap-4 text-[13.5px] font-bold">
          <Link href="/" target="_blank" className="text-gold no-underline hover:underline">View website</Link>
          <form action={signOut}><button type="submit" className="text-mist-2 hover:text-white">Sign out</button></form>
        </div>
      </div>
    </aside>
  );
}
