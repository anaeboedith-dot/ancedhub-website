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
            className="pill">
            {k}
          </button>
        ))}
      </div>
      <div className="mt-8 grid gap-5.5 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <Link key={p.id} href={`/insights/${p.slug}`} className="card flex flex-col gap-3 p-7 no-underline">
            <span className="chip self-start bg-white/10 text-white">{p.category}</span>
            <span className="text-[21px] font-bold leading-[1.3] text-white">{p.title}</span>
            <span className="text-[15px] leading-relaxed text-muted">{p.excerpt}</span>
            <span className="mt-auto pt-2 text-[13.5px] font-semibold text-subtle">{p.read_minutes} min read</span>
          </Link>
        ))}
      </div>
      {shown.length === 0 && <p className="mt-8 text-muted">No articles in this topic yet.</p>}
    </>
  );
}
