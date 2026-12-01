"use server";

import { redirect } from "next/navigation";
import { publicClient } from "@/lib/supabase";
import { adminClient } from "@/lib/supabase-server";

export type AuthState = { error?: string; message?: string };

export async function signIn(_: AuthState, form: FormData): Promise<AuthState> {
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  const password = String(form.get("password") ?? "");
  if (!email || !password) return { error: "Enter your email and password." };
  const supabase = await adminClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    if (/confirm/i.test(error.message)) return { error: "Your account is waiting for approval. Contact the site owner." };
    return { error: "That email and password do not match." };
  }
  const { data: isAdmin } = await supabase.rpc("is_admin");
  if (!isAdmin) {
    await supabase.auth.signOut();
    return { error: "This account does not have admin access yet." };
  }
  redirect("/admin");
}

export async function createOwner(_: AuthState, form: FormData): Promise<AuthState> {
  const { data: open } = await publicClient().rpc("admin_setup_open");
  if (!open) return { error: "Setup is closed. Sign in instead." };
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  const password = String(form.get("password") ?? "");
  const confirm = String(form.get("confirm") ?? "");
  if (password.length < 12) return { error: "Use at least 12 characters for your password." };
  if (password !== confirm) return { error: "The two passwords do not match." };
  const supabase = await adminClient();
  const { error } = await supabase.auth.signUp({ email, password });
  if (error) return { error: "Could not create the account. Check the email address and try again." };
  await supabase.auth.signOut();
  return { message: "Account created. It will be activated shortly, then you can sign in." };
}

export async function signOut() {
  const supabase = await adminClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}
