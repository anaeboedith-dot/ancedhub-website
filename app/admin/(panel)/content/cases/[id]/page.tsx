import Link from "next/link";
import { notFound } from "next/navigation";
import { deleteCase, saveCase } from "@/app/admin/actions";
import { ActionForm, ConfirmButton } from "@/components/admin/bits";
import { ImageUpload, MarkdownEditor } from "@/components/admin/Editors";
import { CASE_KINDS } from "@/lib/site";
import { requireAdmin } from "@/lib/supabase-server";

export const metadata = { title: "Edit case study" };

export default async function EditCase({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ saved?: string }> }) {
  const { supabase } = await requireAdmin();
  const { id } = await params;
  const { saved } = await searchParams;
  const isNew = id === "new";
  const { data: row } = isNew ? { data: null } : await supabase.from("case_studies").select("*").eq("id", id).maybeSingle();
  if (!isNew && !row) notFound();
  const c = row ?? { id: "new", name: "", slug: "", business_type: "", kind: "Automation", summary: "", result: "", body: "", image_url: "", link_url: "", is_demo: false, sort: 100, status: "draft" };

  return (
    <>
      <Link href="/admin/content?type=cases" className="text-sm font-bold text-navy">Back to case studies</Link>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-[26px] font-extrabold text-navy">{isNew ? "New case study" : c.name}</h1>
        {!isNew && c.status === "published" && <Link href={`/work/${c.slug}`} target="_blank" className="link text-sm">View on the website</Link>}
      </div>
      <ActionForm action={saveCase} initialMessage={saved ? "Saved." : undefined} className="mt-5 flex flex-wrap items-start gap-5">
        <input type="hidden" name="id" value={c.id} />
        <div className="card min-w-0 flex-[3_1_560px] p-5.5">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="field-label">Project or client name<input name="name" defaultValue={c.name} required className="field !font-bold" /></label>
            <label className="field-label">Business type<input name="business_type" defaultValue={c.business_type} placeholder="Spa and wellness" className="field" /></label>
          </div>
          <label className="field-label mt-4">Summary<span className="font-normal text-subtle">One or two sentences on what was built.</span>
            <textarea name="summary" rows={2} defaultValue={c.summary} className="field" maxLength={500} />
          </label>
          <label className="field-label mt-4">Result<span className="font-normal text-subtle">Only a real, measured result. Leave blank if you do not have one yet.</span>
            <input name="result" defaultValue={c.result} className="field" maxLength={200} />
          </label>
          <div className="mt-4"><p className="mb-2 text-sm font-semibold text-navy">The full story</p><MarkdownEditor name="body" defaultValue={c.body} rows={16} /></div>
        </div>
        <aside className="card flex min-w-0 flex-[1_1_280px] flex-col gap-4 p-5.5">
          <label className="field-label">Status<select name="status" defaultValue={c.status} className="field"><option value="draft">Draft (hidden)</option><option value="published">Published</option></select></label>
          <label className="field-label">Type of work<select name="kind" defaultValue={c.kind} className="field">{CASE_KINDS.map((k) => <option key={k}>{k}</option>)}</select></label>
          <label className="flex items-center gap-2.5 text-sm font-semibold text-navy"><input type="checkbox" name="is_demo" defaultChecked={c.is_demo} className="h-5 w-5 accent-navy" />This is a demo build, not a client project</label>
          <div><p className="mb-2 text-sm font-semibold text-navy">Screenshot</p><ImageUpload name="image_url" defaultValue={c.image_url ?? ""} /></div>
          <label className="field-label">Live site link<input name="link_url" defaultValue={c.link_url ?? ""} placeholder="https://" className="field" /></label>
          <label className="field-label">Order on the page<input name="sort" type="number" defaultValue={c.sort} className="field" /></label>
          <label className="field-label">Web address<input name="slug" defaultValue={c.slug} className="field" placeholder="leave blank to use the name" /></label>
        </aside>
      </ActionForm>
      {!isNew && (
        <form action={deleteCase} className="mt-8 border-t border-line pt-5">
          <input type="hidden" name="id" value={c.id} />
          <ConfirmButton label="Delete case study" confirmText="Delete this case study? This cannot be undone." />
        </form>
      )}
    </>
  );
}
