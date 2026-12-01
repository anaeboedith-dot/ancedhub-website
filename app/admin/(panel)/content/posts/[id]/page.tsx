import Link from "next/link";
import { notFound } from "next/navigation";
import { deletePost, savePost } from "@/app/admin/actions";
import { ActionForm, ConfirmButton } from "@/components/admin/bits";
import { MarkdownEditor } from "@/components/admin/Editors";
import { POST_CATEGORIES } from "@/lib/site";
import { requireAdmin } from "@/lib/supabase-server";

export const metadata = { title: "Edit article" };

export default async function EditPost({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ saved?: string }> }) {
  const { supabase } = await requireAdmin();
  const { id } = await params;
  const { saved } = await searchParams;
  const isNew = id === "new";
  const { data: post } = isNew ? { data: null } : await supabase.from("posts").select("*").eq("id", id).maybeSingle();
  if (!isNew && !post) notFound();
  const p = post ?? { id: "new", title: "", slug: "", excerpt: "", category: "Guides", body: "", status: "draft" };

  return (
    <>
      <Link href="/admin/content?type=posts" className="text-sm font-bold text-navy">Back to articles</Link>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-[26px] font-extrabold text-navy">{isNew ? "New article" : "Edit article"}</h1>
        {!isNew && p.status === "published" && <Link href={`/insights/${p.slug}`} target="_blank" className="link text-sm">View on the website</Link>}
      </div>
      <ActionForm action={savePost} initialMessage={saved ? "Saved." : undefined} className="mt-5 flex flex-wrap items-start gap-5">
        <input type="hidden" name="id" value={p.id} />
        <div className="card min-w-0 flex-[3_1_560px] p-5.5">
          <label className="field-label">Title<input name="title" defaultValue={p.title} required className="field !text-lg !font-bold" /></label>
          <label className="field-label mt-4">Summary<span className="font-normal text-subtle">Shown on the Insights page and in search results. One or two sentences.</span>
            <textarea name="excerpt" rows={2} defaultValue={p.excerpt} className="field" maxLength={400} />
          </label>
          <div className="mt-4"><MarkdownEditor name="body" defaultValue={p.body} /></div>
        </div>
        <aside className="card flex min-w-0 flex-[1_1_260px] flex-col gap-4 p-5.5">
          <label className="field-label">Status<select name="status" defaultValue={p.status} className="field"><option value="draft">Draft (hidden)</option><option value="published">Published</option></select></label>
          <label className="field-label">Topic<select name="category" defaultValue={p.category} className="field">{POST_CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></label>
          <label className="field-label">Web address<span className="font-normal text-subtle">Leave blank to use the title.</span>
            <input name="slug" defaultValue={p.slug} className="field" placeholder="how-to-tell-if-a-process-is-worth-automating" />
          </label>
        </aside>
      </ActionForm>
      {!isNew && (
        <form action={deletePost} className="mt-8 border-t border-line pt-5">
          <input type="hidden" name="id" value={p.id} />
          <ConfirmButton label="Delete article" confirmText="Delete this article? This cannot be undone." />
        </form>
      )}
    </>
  );
}
