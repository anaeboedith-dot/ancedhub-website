import Link from "next/link";
import { deleteTestimonial, saveTestimonial } from "@/app/admin/actions";
import { ActionForm, Chip, ConfirmButton } from "@/components/admin/bits";
import { requireAdmin } from "@/lib/supabase-server";

export const metadata = { title: "Content" };

const TYPES = [
  { key: "posts", label: "Insights articles", newLabel: "New article", href: "/admin/content/posts/new" },
  { key: "cases", label: "Case studies", newLabel: "New case study", href: "/admin/content/cases/new" },
  { key: "testimonials", label: "Testimonials", newLabel: "", href: "" },
];

const date = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short" });

export default async function Content({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const { supabase } = await requireAdmin();
  const wanted = (await searchParams).type;
  const type = TYPES.find((t) => t.key === wanted) ?? TYPES[0];

  let rows: { id: string; title: string; status: string; updated: string; href: string; extra?: string }[] = [];
  let testimonials: { id: string; quote: string; author: string; role: string; company: string; status: string }[] = [];
  if (type.key === "posts") {
    const { data } = await supabase.from("posts").select("id, title, status, category, updated_at").order("updated_at", { ascending: false });
    rows = (data ?? []).map((p) => ({ id: p.id, title: p.title, status: p.status, updated: date(p.updated_at), href: `/admin/content/posts/${p.id}`, extra: p.category }));
  } else if (type.key === "cases") {
    const { data } = await supabase.from("case_studies").select("id, name, status, kind, updated_at, sort").order("sort");
    rows = (data ?? []).map((c) => ({ id: c.id, title: c.name, status: c.status, updated: date(c.updated_at), href: `/admin/content/cases/${c.id}`, extra: c.kind }));
  } else {
    const { data } = await supabase.from("testimonials").select("*").order("created_at", { ascending: false });
    testimonials = data ?? [];
  }

  return (
    <>
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-[26px] font-extrabold text-navy">Content</h1>
          <p className="mt-1 text-sm text-subtle">Edit what appears on the website. Drafts stay hidden until you publish them.</p>
        </div>
        {type.href && <Link href={type.href} className="btn btn-gold !min-h-11 !px-4 !py-2.5 text-sm">{type.newLabel}</Link>}
      </header>

      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Content type">
        {TYPES.map((t) => (
          <Link key={t.key} href={`/admin/content?type=${t.key}`} aria-current={t.key === type.key ? "page" : undefined}
            className={`rounded-full border px-4 py-2.5 text-sm font-semibold no-underline ${t.key === type.key ? "border-navy bg-navy text-white" : "border-field bg-white text-navy"}`}>
            {t.label}
          </Link>
        ))}
      </div>

      {type.key !== "testimonials" ? (
        <div className="card mt-4 overflow-hidden">
          {rows.length === 0 && <p className="p-5 text-sm text-muted">Nothing here yet.</p>}
          <ul>
            {rows.map((r) => (
              <li key={r.id}>
                <Link href={r.href} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-[#EEF1F6] px-5 py-4 text-sm no-underline hover:bg-soft sm:grid-cols-[minmax(0,2fr)_140px_110px_90px_60px]">
                  <span className="font-bold text-ink">{r.title}</span>
                  <span className="hidden text-muted sm:block">{r.extra}</span>
                  <span><Chip value={r.status} /></span>
                  <span className="hidden text-subtle sm:block">{r.updated}</span>
                  <span className="hidden font-bold text-navy sm:block">Edit</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="mt-4 flex flex-wrap items-start gap-4">
          <section className="flex min-w-0 flex-[2_1_520px] flex-col gap-3">
            {testimonials.length === 0 && <div className="card p-5 text-sm text-muted">No testimonials yet. Add only real words from real clients, with their permission.</div>}
            {testimonials.map((t) => (
              <div key={t.id} className="card p-5">
                <ActionForm action={saveTestimonial} className="flex flex-col gap-3">
                  <input type="hidden" name="id" value={t.id} />
                  <label className="field-label">Quote<textarea name="quote" rows={3} defaultValue={t.quote} className="field" /></label>
                  <div className="grid gap-3 sm:grid-cols-3">
                    <label className="field-label">Name<input name="author" defaultValue={t.author} className="field" /></label>
                    <label className="field-label">Role<input name="role" defaultValue={t.role} className="field" /></label>
                    <label className="field-label">Company<input name="company" defaultValue={t.company} className="field" /></label>
                  </div>
                  <label className="field-label sm:max-w-[220px]">Status<select name="status" defaultValue={t.status} className="field"><option value="pending">Waiting for approval</option><option value="published">Published</option></select></label>
                </ActionForm>
                <form action={deleteTestimonial} className="mt-3"><input type="hidden" name="id" value={t.id} /><ConfirmButton label="Delete" confirmText="Delete this testimonial?" /></form>
              </div>
            ))}
          </section>
          <aside className="card min-w-0 flex-[1_1_300px] p-5">
            <h2 className="font-extrabold text-navy">Add a testimonial</h2>
            <ActionForm action={saveTestimonial} submit="Add testimonial" className="mt-3 flex flex-col gap-3">
              <label className="field-label">Quote<textarea name="quote" rows={4} required className="field" /></label>
              <label className="field-label">Name<input name="author" required className="field" /></label>
              <label className="field-label">Role<input name="role" className="field" /></label>
              <label className="field-label">Company<input name="company" className="field" /></label>
              <label className="field-label">Status<select name="status" defaultValue="pending" className="field"><option value="pending">Waiting for approval</option><option value="published">Published</option></select></label>
            </ActionForm>
          </aside>
        </div>
      )}
    </>
  );
}
