import AdminNav from "@/components/admin/AdminNav";
import SessionKeeper from "@/components/admin/SessionKeeper";
import { requireAdmin } from "@/lib/supabase-server";

export const dynamic = "force-dynamic";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const { supabase, user } = await requireAdmin();
  const [{ count: newLeads }, { count: upcoming }] = await Promise.all([
    supabase.from("leads").select("id", { count: "exact", head: true }).eq("stage", "New"),
    supabase.from("bookings").select("id", { count: "exact", head: true }).in("status", ["Pending", "Confirmed"]).gte("starts_at", new Date().toISOString()),
  ]);
  return (
    <div className="lg:flex">
      <SessionKeeper />
      <AdminNav email={user.email ?? ""} newLeads={newLeads ?? 0} upcoming={upcoming ?? 0} />
      <div className="min-w-0 flex-1 px-[4%] py-7">{children}</div>
    </div>
  );
}
