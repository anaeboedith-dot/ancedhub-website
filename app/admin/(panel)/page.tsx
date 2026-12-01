import Link from "next/link";
import { Chip } from "@/components/admin/bits";
import { formatInZone } from "@/lib/availability";
import { requireAdmin } from "@/lib/supabase-server";

export const metadata = { title: "Overview" };

type Lead = { id: string; name: string; business: string; source: string; stage: string; created_at: string };

const ago = (iso: string) => {
  const m = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
  if (m < 60) return `${Math.max(m, 1)} min ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} hr ago`;
  const d = Math.round(h / 24);
  return d === 1 ? "Yesterday" : `${d} days ago`;
};

export default async function Overview() {
  const { supabase } = await requireAdmin();
  const now = new Date();
  const weekAgo = new Date(Date.now() - 7 * 86400000).toISOString();
  const monthAgo = new Date(Date.now() - 30 * 86400000).toISOString();

  const [week, booked, costChecks, subs, recent, month, calls] = await Promise.all([
    supabase.from("leads").select("id", { count: "exact", head: true }).gte("created_at", weekAgo),
    supabase.from("bookings").select("id", { count: "exact", head: true }).in("status", ["Pending", "Confirmed"]).gte("starts_at", now.toISOString()),
    supabase.from("leads").select("id", { count: "exact", head: true }).not("cost_monthly", "is", null).gte("created_at", monthAgo),
    supabase.from("subscribers").select("id", { count: "exact", head: true }),
    supabase.from("leads").select("id, name, business, source, stage, created_at").order("created_at", { ascending: false }).limit(6),
    supabase.from("leads").select("source").gte("created_at", monthAgo),
    supabase.from("bookings").select("id, starts_at, status, leads(name, business)").in("status", ["Pending", "Confirmed"]).gte("starts_at", now.toISOString()).order("starts_at").limit(4),
  ]);

  const bySource = Object.entries(
    ((month.data ?? []) as { source: string }[]).reduce<Record<string, number>>((acc, r) => ({ ...acc, [r.source]: (acc[r.source] ?? 0) + 1 }), {}),
  ).sort((a, b) => b[1] - a[1]);
  const maxSource = Math.max(1, ...bySource.map(([, n]) => n));
  const kpis = [
    { label: "New leads this week", value: week.count ?? 0 },
    { label: "Upcoming review calls", value: booked.count ?? 0 },
    { label: "Cost checks, last 30 days", value: costChecks.count ?? 0 },
    { label: "Newsletter subscribers", value: subs.count ?? 0 },
  ];
  const leads = (recent.data ?? []) as Lead[];
  const nextCalls = (calls.data ?? []) as unknown as { id: string; starts_at: string; status: string; leads: { name: string; business: string } | null }[];

  return (
    <>
      <header>
        <h1 className="text-[26px] font-extrabold text-navy">Overview</h1>
        <p className="mt-1 text-sm text-subtle">{now.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "Asia/Qatar" })}</p>
      </header>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((k) => (
          <div key={k.label} className="card p-5">
            <p className="text-[13.5px] font-semibold text-subtle">{k.label}</p>
            <p className="mt-2 text-[32px] font-extrabold text-navy">{k.value.toLocaleString("en-US")}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap gap-4">
        <section className="card min-w-0 flex-[2_1_520px] overflow-hidden">
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <h2 className="font-extrabold text-navy">Recent leads</h2>
            <Link href="/admin/leads" className="text-[13.5px] font-bold text-navy">Open pipeline</Link>
          </div>
          {leads.length === 0 ? <p className="p-5 text-sm text-muted">No leads yet. New enquiries, bookings and cost checks appear here.</p> : (
            <ul>
              {leads.map((l) => (
                <li key={l.id}>
                  <Link href={`/admin/leads?id=${l.id}`} className="grid grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_auto] items-center gap-3 border-b border-[#EEF1F6] px-5 py-3 text-sm no-underline hover:bg-soft md:grid-cols-[minmax(0,1.4fr)_minmax(0,1.2fr)_minmax(0,1fr)_auto]">
                    <span><span className="block font-bold">{l.name}</span><span className="text-[12.5px] text-subtle">{ago(l.created_at)}</span></span>
                    <span className="hidden truncate text-muted md:block">{l.business || "No business name"}</span>
                    <span className="truncate text-muted">{l.source}</span>
                    <Chip value={l.stage} />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-4">
          <section className="card p-5">
            <h2 className="font-extrabold text-navy">Leads by source, last 30 days</h2>
            {bySource.length === 0 && <p className="mt-3 text-sm text-muted">No leads in the last 30 days.</p>}
            {bySource.map(([label, n]) => (
              <div key={label} className="mt-3.5">
                <div className="flex justify-between text-[13.5px]"><span>{label}</span><span className="font-bold">{n}</span></div>
                <div className="mt-1.5 h-2 rounded-full bg-[#EEF1F6]"><div className="h-2 rounded-full bg-navy" style={{ width: `${(n / maxSource) * 100}%` }} /></div>
              </div>
            ))}
          </section>
          <section className="rounded-2xl bg-navy p-5">
            <h2 className="font-extrabold text-white">Next review calls</h2>
            {nextCalls.length === 0 && <p className="mt-3 text-sm text-mist-2">No calls booked yet.</p>}
            <ul>
              {nextCalls.map((c) => (
                <li key={c.id} className="mt-2.5 flex justify-between gap-2.5 border-t border-navy-line pt-3 text-[13.5px]">
                  <span className="font-semibold text-white">{c.leads?.name ?? "Unknown"}</span>
                  <span className="font-bold text-gold">{formatInZone(c.starts_at, "Asia/Qatar")}</span>
                </li>
              ))}
            </ul>
            <Link href="/admin/bookings" className="mt-4 inline-block text-[13.5px] font-bold text-gold">All bookings</Link>
          </section>
        </div>
      </div>
    </>
  );
}
