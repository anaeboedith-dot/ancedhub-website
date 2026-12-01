"use client";

import { createBrowserClient } from "@supabase/ssr";
import { useState } from "react";
import { renderMarkdown } from "@/lib/markdown";

export function MarkdownEditor({ name, defaultValue, rows = 22 }: { name: string; defaultValue: string; rows?: number }) {
  const [value, setValue] = useState(defaultValue);
  const [tab, setTab] = useState<"write" | "preview">("write");
  const words = value.trim() ? value.trim().split(/\s+/).length : 0;
  return (
    <div>
      <div className="flex items-center justify-between">
        <div className="flex gap-1.5" role="group" aria-label="Editor view">
          {(["write", "preview"] as const).map((t) => (
            <button key={t} type="button" aria-pressed={tab === t} onClick={() => setTab(t)}
              className={`rounded-lg px-3.5 py-2 text-sm font-bold ${tab === t ? "bg-navy text-white" : "bg-white text-navy"}`}>
              {t === "write" ? "Write" : "Preview"}
            </button>
          ))}
        </div>
        <span className="text-xs text-subtle">{words} words · about {Math.max(1, Math.round(words / 220))} min read</span>
      </div>
      <textarea name={name} value={value} onChange={(e) => setValue(e.target.value)} rows={rows}
        className={`field mt-2 font-mono text-[14px] leading-relaxed ${tab === "write" ? "" : "hidden"}`} aria-label="Body" />
      {tab === "preview" && (
        <div className="prose-site mt-2 max-h-[640px] overflow-y-auto rounded-[10px] border border-field bg-white p-6" dangerouslySetInnerHTML={{ __html: renderMarkdown(value) }} />
      )}
      <p className="mt-2 text-xs text-subtle">
        Formatting: ## Heading, ### Smaller heading, - bullet, 1. numbered, **bold**, [link text](https://...), and a highlighted box between :::callout and :::
      </p>
    </div>
  );
}

export function ImageUpload({ name, defaultValue }: { name: string; defaultValue: string }) {
  const [url, setUrl] = useState(defaultValue);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function upload(file: File) {
    setError("");
    if (!/^image\/(png|jpeg|webp)$/.test(file.type)) return setError("Use a PNG, JPG or WebP image.");
    if (file.size > 5 * 1024 * 1024) return setError("Keep images under 5 MB.");
    setBusy(true);
    const supabase = createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_KEY!);
    const path = `cases/${Date.now()}-${file.name.toLowerCase().replace(/[^a-z0-9.]+/g, "-")}`;
    const { error: err } = await supabase.storage.from("media").upload(path, file, { cacheControl: "31536000", upsert: false });
    setBusy(false);
    if (err) return setError("Upload failed. Sign out and back in, then try again.");
    setUrl(supabase.storage.from("media").getPublicUrl(path).data.publicUrl);
  }

  return (
    <div className="flex flex-col gap-2">
      <input type="hidden" name={name} value={url} />
      {url ? <img src={url} alt="Current screenshot" className="max-h-56 w-full rounded-xl border border-line object-cover object-top" /> : <div className="flex h-36 items-center justify-center rounded-xl border border-dashed border-field bg-white text-sm text-subtle">No screenshot yet</div>}
      <div className="flex flex-wrap items-center gap-2">
        <label className="btn btn-ghost !min-h-10 cursor-pointer !px-3.5 !py-2 text-sm">
          {busy ? "Uploading..." : url ? "Replace image" : "Upload image"}
          <input type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" disabled={busy} onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} />
        </label>
        {url && <button type="button" onClick={() => setUrl("")} className="text-sm font-bold text-[#9B1C1C]">Remove</button>}
      </div>
      {error && <p role="alert" className="text-sm font-semibold text-[#9B1C1C]">{error}</p>}
    </div>
  );
}
