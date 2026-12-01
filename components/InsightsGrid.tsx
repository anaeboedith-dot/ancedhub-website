"use client";

import Link from "next/link";
import { useState } from "react";
import type { Post } from "@/lib/data";

export default function InsightsGrid({ posts, categories }: { posts: Post[]; categories: string[] }) {
  const [cat, setCat] = useState("All");
  const shown = posts.filter((p) => cat === "All" || p.category === cat);
  return (
    <>
      <div role="group" aria-label="Filter articles" className="flex flex-wrap gap-2.5">
        {["All", ...categories].map((k) => (
          <button key={k} type="button" aria-pressed={k === cat} onClick={() => setCat(k)}
            className={`min-h-11 rounded-full border px-4.5 py-2.5 text-[14.5px] font-semibold transition-colors ${k === cat ? "border-navy bg-navy text-white" : "border-field bg-white text-navy hover:border-navy"}`}>
            {k}
          </button>
        ))}
      </div>
      <div className="mt-8 grid gap-5.5 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <Link key={p.id} href={`/insights/${p.slug}`} className="card flex flex-col gap-3 p-7 no-underline transition-shadow hover:shadow-[0_18px_40px_rgba(4,32,77,0.10)]">
            <span className="chip self-start bg-[#E6EDF8] text-navy">{p.category}</span>
            <span className="text-[21px] font-bold leading-[1.3] text-navy">{p.title}</span>
            <span className="text-[15px] leading-relaxed text-muted">{p.excerpt}</span>
            <span className="mt-auto pt-2 text-[13.5px] font-semibold text-subtle">{p.read_minutes} min read</span>
          </Link>
        ))}
      </div>
      {shown.length === 0 && <p className="mt-8 text-muted">No articles in this topic yet.</p>}
    </>
  );
}
