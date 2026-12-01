import { redirect } from "next/navigation";
import AuthShell from "@/components/admin/AuthShell";
import { SetupForm } from "@/components/admin/AuthForms";
import { publicClient } from "@/lib/supabase";

export const dynamic = "force-dynamic";
export const metadata = { title: "Owner setup" };

export default async function Setup() {
  const { data: open } = await publicClient().rpc("admin_setup_open");
  if (!open) redirect("/admin/login");
  return (
    <AuthShell title="Create the owner account">
      <SetupForm />
    </AuthShell>
  );
}
