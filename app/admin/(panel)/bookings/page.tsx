import Link from "next/link";
import { updateBooking } from "@/app/admin/actions";
import { ActionForm, Chip } from "@/components/admin/bits";
import { formatInZone } from "@/lib/availability";
import { getSettings } from "@/lib/data";
import { BOOKING_STATUSES } from "@/lib/site";
import { requireAdmin } from "@/lib/supabase-server";

export const metadata = { title: "Bookings" };

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const t12 = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return `${h % 12 === 0 ? 12 : h % 12}:${String(m).padStart(2, "0")}${h >= 12 ? "pm" : "am"}`;
};

type Booking = { id: string; starts_at: string; status: string; meeting_link: string; leads: { id: string; name: string; business: string; email: string } | null };

export default async function Bookings({ searchParams }: { searchParams: Promise<{ view?: string }> }) {
  const { supabase } = await requireAdmin();
  const { view } = await searchParams;
  const past = view === "past";
  const nowIso = new Date().toISOString();
  let q = supabase.from("bookings").select("id, starts_at, status, meeting_link, leads(id, name, business, email)").limit(200);
  q = past ? q.lt("starts_at", nowIso).order("starts_at", { ascending: false }) : q.gte("starts_at", nowIso).order("starts_at");
  const [{ data }, { availability }] = await Promise.all([q, getSettings()]);
  const rows = (data ?? []) as unknown as Booking[];

  return (
    <>
      <header>
        <h1 className="text-[26px] font-extrabold text-navy">Bookings</h1>
        <p className="mt-1 text-sm text-subtle">Free 30-minute Automation Needs Reviews. Times in Qatar time.</p>
      </header>

      <div className="mt-6 flex flex-wrap items-start gap-4">
        <section className="min-w-0 flex-[2_1_560px]">
          <div className="mb-3 flex gap-2" role="group" aria-label="Which bookings">
            <Link href="/admin/bookings" aria-current={!past ? "page" : undefined} className={`rounded-full border px-4 py-2 text-sm font-semibold no-underline ${!past ? "border-navy bg-navy text-white" : "border-field bg-white text-navy"}`}>Upcoming</Link>
            <Link href="/admin/bookings?view=past" aria-current={past ? "page" : undefined} className={`rounded-full border px-4 py-2 text-sm font-semibold no-underline ${past ? "border-navy bg-navy text-white" : "border-field bg-white text-navy"}`}>Past</Link>
          </div>
          {rows.length === 0 && <div className="card p-5 text-sm text-muted">{past ? "No past calls yet." : "No upcoming calls. New bookings from the website appear here."}</div>}
          <ul className="flex flex-col gap-3">
            {rows.map((b) => (
              <li key={b.id} className="card p-4.5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-extrabold text-navy">{formatInZone(b.starts_at, "Asia/Qatar")}</p>
                    <p className="mt-0.5 text-sm">
                      {b.leads ? <Link href={`/admin/leads?id=${b.leads.id}`} className="font-bold text-ink">{b.leads.name}</Link> : "Unknown"}
                      <span className="text-muted">{b.leads?.business ? ` · ${b.leads.business}` : ""}{b.leads?.email ? ` · ${b.leads.email}` : ""}</span>
                    </p>
                  </div>
                  <Chip value={b.status} />
                </div>
                <details className="mt-3 text-sm">
                  <summary className="cursor-pointer font-bold text-navy">Update status or meeting link</summary>
                  <ActionForm action={updateBooking} className="mt-3 grid gap-3 sm:grid-cols-[180px_minmax(0,1fr)]">
                    <input type="hidden" name="id" value={b.id} />
                    <label className="field-label">Status<select name="status" defaultValue={b.status} className="field">{BOOKING_STATUSES.map((s) => <option key={s}>{s}</option>)}</select></label>
                    <label className="field-label">Meeting link<input name="meeting_link" defaultValue={b.meeting_link} placeholder="https://meet.google.com/..." className="field" /></label>
                  </ActionForm>
                </details>
              </li>
            ))}
          </ul>
        </section>

        <aside className="card min-w-0 flex-[1_1_300px] p-5.5">
          <h2 className="font-extrabold text-navy">Availability rules</h2>
          <p className="mt-1.5 text-[13.5px] text-subtle">30-minute calls, {t12(availability.day_start)} to {t12(availability.day_end)} Qatar time, up to 14 days ahead, with 4 hours&apos; notice and a 10-minute gap. Anything on the edith@ancedhubdigital.com calendar is blocked automatically.</p>
          <ul className="mt-2">
            {availability.blocks.map((bl) => (
              <li key={`${bl.day}${bl.from}`} className="flex justify-between border-t border-[#EEF1F6] py-2.5 text-sm"><span className="font-semibold">{DAYS[bl.day]}</span><span className="text-muted">{t12(bl.from)} to {t12(bl.to)}</span></li>
            ))}
          </ul>
          <Link href="/admin/settings#availability" className="btn btn-ghost mt-3 w-full !min-h-11 !py-2.5 text-sm">Edit availability</Link>
        </aside>
      </div>
    </>
  );
}
