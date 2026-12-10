"use client";

import Link from "next/link";
import { useState } from "react";
import type { Post } from "@/lib/data";

export default function BlogGrid({ posts, categories }: { posts: Post[]; categories: string[] }) {
  const [cat, setCat] = useState("All");
  const shown = posts.filter((p) => cat === "All" || p.category === cat);
  return (
    <>
      <div role="group" aria-label="Show articles by topic" className="flex flex-wrap gap-2.5">
        {["All", ...categories].map((k) => (
          <button key={k} type="button" aria-pressed={k === cat} onClick={() => setCat(k)}
            className="pill">
            {k}
          </button>
        ))}
      </div>
      <div className="mt-8 grid gap-5.5 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <Link key={p.id} href={`/blog/${p.slug}`} className="card group flex flex-col gap-3 p-7 no-underline">
            <span className="chip self-start bg-tint text-head">{p.category}</span>
            <span className="text-[21px] font-bold leading-[1.3] text-head">{p.title}</span>
            <span className="text-[15px] leading-relaxed text-muted">{p.excerpt}</span>
            <span className="mt-auto flex items-center justify-between gap-3 pt-3"><span className="text-[15px] font-bold text-head underline decoration-gold decoration-2 underline-offset-4 group-hover:decoration-navy">Read the article</span><span className="text-[13.5px] font-semibold text-subtle">{p.read_minutes} min read</span></span>
          </Link>
        ))}
      </div>
      {shown.length === 0 && <p className="mt-8 text-muted">There are no articles on this topic yet. Choose another topic above, or select All.</p>}
    </>
  );
}
