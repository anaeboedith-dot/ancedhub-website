import Link from "next/link";
import { redirect } from "next/navigation";
import AuthShell from "@/components/admin/AuthShell";
import { LoginForm } from "@/components/admin/AuthForms";
import { publicClient } from "@/lib/supabase";
import { adminClient } from "@/lib/supabase-server";

export const dynamic = "force-dynamic";
export const metadata = { title: "Sign in" };

export default async function Login({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const supabase = await adminClient();
  const { data } = await supabase.auth.getUser();
  if (data.user) {
    const { data: isAdmin } = await supabase.rpc("is_admin");
    if (isAdmin) redirect("/admin");
  }
  const { data: setupOpen } = await publicClient().rpc("admin_setup_open");
  const { error } = await searchParams;
  return (
    <AuthShell title="Sign in">
      <LoginForm notice={error === "access" ? "This account does not have admin access." : undefined} />
      {setupOpen && <p className="mt-5 text-center text-sm text-muted">First time here? <Link href="/admin/setup" className="link">Create the owner account</Link></p>}
    </AuthShell>
  );
}
