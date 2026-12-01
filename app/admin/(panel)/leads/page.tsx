import Link from "next/link";
import { addLead, deleteLead, updateLead } from "@/app/admin/actions";
import { ActionForm, Chip, ConfirmButton } from "@/components/admin/bits";
import { formatInZone } from "@/lib/availability";
import { BUSINESS_TYPES, LEAD_SOURCES, LEAD_STAGES } from "@/lib/site";
import { requireAdmin } from "@/lib/supabase-server";

export const metadata = { title: "Leads" };

type Lead = {
  id: string; name: string; business: string; email: string; phone: string; business_type: string; message: string;
  source: string; stage: string; cost_monthly: number | null; cost_currency: string; created_at: string; notes: string;
  cost_inputs: { hours_per_week: number; cost_per_hour: number; lost_per_week: number; average_sale: number } | null;
};

export default async function Leads({ searchParams }: { searchParams: Promise<{ id?: string; new?: string; q?: string }> }) {
  const { supabase } = await requireAdmin();
  const { id, new: isNew, q } = await searchParams;
  let query = supabase.from("leads").select("*").order("created_at", { ascending: false }).limit(500);
  if (q) query = query.or(`name.ilike.%${q.replace(/[%,()]/g, "")}%,business.ilike.%${q.replace(/[%,()]/g, "")}%,email.ilike.%${q.replace(/[%,()]/g, "")}%`);
  const { data } = await query;
  const leads = (data ?? []) as Lead[];
  const sel = id ? leads.find((l) => l.id === id) ?? null : null;
  const { data: bookings } = sel
    ? await supabase.from("bookings").select("id, starts_at, status").eq("lead_id", sel.id).order("starts_at", { ascending: false })
    : { data: [] };
  const wa = sel?.phone ? `https://wa.me/${sel.phone.replace(/\D/g, "")}` : null;

  return (
    <>
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-[26px] font-extrabold text-navy">Leads</h1>
          <p className="mt-1 text-sm text-subtle">{leads.length} {q ? "matching" : "in total"}. Click a lead to see the details.</p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <form className="flex gap-2" role="search">
            <label className="sr-only" htmlFor="q">Search leads</label>
            <input id="q" name="q" defaultValue={q} placeholder="Search name, business or email" className="field !w-[260px] !py-2.5 text-sm" />
            <button className="btn btn-ghost !min-h-11 !px-4 !py-2.5 text-sm">Search</button>
          </form>
          <Link href="/admin/leads?new=1" className="btn btn-gold !min-h-11 !px-4 !py-2.5 text-sm">Add a lead</Link>
        </div>
      </header>

      <div className="mt-6 flex flex-wrap items-start gap-4">
        <div className="grid min-w-0 flex-[999_1_640px] gap-3 [grid-template-columns:repeat(auto-fit,minmax(170px,1fr))]">
          {LEAD_STAGES.map((stage) => {
            const cards = leads.filter((l) => l.stage === stage);
            return (
              <section key={stage} className="flex min-h-[360px] flex-col gap-2.5 rounded-[14px] bg-[#EAEFF6] p-3" aria-label={stage}>
                <h2 className="mx-1 flex justify-between text-[13.5px] font-extrabold text-navy">{stage}<span className="text-subtle">{cards.length}</span></h2>
                {cards.map((l) => (
                  <Link key={l.id} href={`/admin/leads?id=${l.id}${q ? `&q=${encodeURIComponent(q)}` : ""}`}
                    className={`flex flex-col gap-1 rounded-xl border-2 bg-white p-3 no-underline ${l.id === sel?.id ? "border-gold" : "border-transparent hover:border-field"}`}>
                    <span className="text-sm font-bold text-ink">{l.name}</span>
                    <span className="truncate text-[12.5px] text-muted">{l.business || l.email}</span>
                    <span className="chip mt-1 self-start bg-[#E6EDF8] text-[11.5px] text-navy">{l.source}</span>
                  </Link>
                ))}
              </section>
            );
          })}
        </div>

        {isNew ? (
          <aside className="card min-w-0 flex-[1_1_320px] p-5.5">
            <h2 className="text-xl font-extrabold text-navy">Add a lead</h2>
            <p className="mt-1 text-sm text-muted">For people who reached you outside the website, like the webinar or LinkedIn.</p>
            <ActionForm action={addLead} submit="Add lead" className="mt-4 flex flex-col gap-3">
              <label className="field-label">Name<input name="name" required className="field" /></label>
              <label className="field-label">Email<input name="email" type="email" required className="field" /></label>
              <label className="field-label">Business<input name="business" className="field" /></label>
              <label className="field-label">WhatsApp<input name="phone" className="field" /></label>
              <label className="field-label">Type of business<select name="business_type" className="field" defaultValue=""><option value="">Not set</option>{BUSINESS_TYPES.map((t) => <option key={t}>{t}</option>)}</select></label>
              <label className="field-label">Source<select name="source" className="field" defaultValue="Webinar">{LEAD_SOURCES.map((t) => <option key={t}>{t}</option>)}</select></label>
              <label className="field-label">Notes<textarea name="message" rows={3} className="field" /></label>
            </ActionForm>
          </aside>
        ) : sel ? (
          <aside className="card min-w-0 flex-[1_1_320px] p-5.5" key={sel.id}>
            <div className="flex items-start justify-between gap-2">
              <div>
                <Chip value={sel.stage} />
                <h2 className="mt-2 text-[21px] font-extrabold text-navy">{sel.name}</h2>
                <p className="mt-1 text-sm text-muted">{sel.business || "No business name"} · {sel.source}</p>
                <p className="mt-1 text-xs text-subtle">Received {new Date(sel.created_at).toLocaleString("en-GB", { timeZone: "Asia/Qatar", dateStyle: "medium", timeStyle: "short" })}</p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <a href={`mailto:${sel.email}`} className="btn btn-navy !min-h-10 !px-3.5 !py-2 text-[13.5px]">Email</a>
              {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-ghost !min-h-10 !px-3.5 !py-2 text-[13.5px]">WhatsApp</a>}
            </div>
            {sel.cost_monthly != null && (
              <div className="mt-4 rounded-xl border border-gold bg-cream p-3.5 text-sm">
                <p className="font-bold text-navy">Cost check: {sel.cost_currency} {Number(sel.cost_monthly).toLocaleString("en-US")} a month</p>
                {sel.cost_inputs && <p className="mt-1 text-muted">{sel.cost_inputs.hours_per_week} hrs a week at {sel.cost_inputs.cost_per_hour}, plus {sel.cost_inputs.lost_per_week} lost a week at {sel.cost_inputs.average_sale}.</p>}
              </div>
            )}
            {sel.message && (
              <div className="mt-4">
                <p className="text-[13.5px] font-bold text-navy">What they told us</p>
                <p className="mt-1.5 whitespace-pre-line rounded-[10px] bg-soft p-3 text-sm leading-relaxed">{sel.message}</p>
              </div>
            )}
            {(bookings ?? []).length > 0 && (
              <div className="mt-4">
                <p className="text-[13.5px] font-bold text-navy">Review calls</p>
                <ul className="mt-1.5 flex flex-col gap-1.5 text-sm">
                  {(bookings as { id: string; starts_at: string; status: string }[]).map((b) => (
                    <li key={b.id} className="flex items-center justify-between gap-2"><span>{formatInZone(b.starts_at, "Asia/Qatar")}</span><Chip value={b.status} /></li>
                  ))}
                </ul>
              </div>
            )}
            <ActionForm action={updateLead} className="mt-5 flex flex-col gap-3 border-t border-line pt-4">
              <input type="hidden" name="id" value={sel.id} />
              <label className="field-label">Stage<select name="stage" defaultValue={sel.stage} className="field">{LEAD_STAGES.map((st) => <option key={st}>{st}</option>)}</select></label>
              <label className="field-label">Your notes<textarea name="notes" rows={4} defaultValue={sel.notes} className="field" placeholder="Call notes, next step, follow-up date" /></label>
              <details className="text-sm">
                <summary className="cursor-pointer font-bold text-navy">Edit contact details</summary>
                <div className="mt-3 flex flex-col gap-3">
                  <label className="field-label">Name<input name="name" defaultValue={sel.name} className="field" /></label>
                  <label className="field-label">Business<input name="business" defaultValue={sel.business} className="field" /></label>
                  <label className="field-label">Email<input name="email" type="email" defaultValue={sel.email} className="field" /></label>
                  <label className="field-label">WhatsApp<input name="phone" defaultValue={sel.phone} className="field" /></label>
                  <label className="field-label">Type of business<input name="business_type" defaultValue={sel.business_type} className="field" /></label>
                </div>
              </details>
            </ActionForm>
            <form action={deleteLead} className="mt-5 border-t border-line pt-4">
              <input type="hidden" name="id" value={sel.id} />
              <ConfirmButton label="Delete lead" confirmText="Delete this lead and their bookings? This cannot be undone." />
            </form>
          </aside>
        ) : (
          <aside className="card min-w-0 flex-[1_1_320px] p-5.5 text-sm text-muted">Select a lead to see their details, cost check and calls.</aside>
        )}
      </div>
    </>
  );
}
