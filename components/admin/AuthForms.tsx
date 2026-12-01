"use client";

import { useActionState } from "react";
import { createOwner, signIn, type AuthState } from "@/app/admin/auth-actions";

function Alert({ state }: { state: AuthState }) {
  if (state.error) return <p role="alert" className="rounded-lg bg-[#FDE7E7] px-4 py-3 text-sm font-semibold text-[#9B1C1C]">{state.error}</p>;
  if (state.message) return <p role="status" className="rounded-lg bg-[#E3F6EC] px-4 py-3 text-sm font-semibold text-[#11643A]">{state.message}</p>;
  return null;
}

export function LoginForm({ notice }: { notice?: string }) {
  const [state, action, pending] = useActionState<AuthState, FormData>(signIn, notice ? { error: notice } : {});
  return (
    <form action={action} className="flex flex-col gap-4.5">
      <label className="field-label">Email<input type="email" name="email" required autoComplete="username" className="field" /></label>
      <label className="field-label">Password<input type="password" name="password" required autoComplete="current-password" className="field" /></label>
      <Alert state={state} />
      <button type="submit" disabled={pending} className="btn btn-navy w-full">{pending ? "Signing in..." : "Sign in"}</button>
    </form>
  );
}

export function SetupForm() {
  const [state, action, pending] = useActionState<AuthState, FormData>(createOwner, {});
  if (state.message) return <Alert state={state} />;
  return (
    <form action={action} className="flex flex-col gap-4.5">
      <label className="field-label">Owner email<input type="email" name="email" required autoComplete="username" className="field" /></label>
      <label className="field-label">Choose a password<input type="password" name="password" required minLength={12} autoComplete="new-password" className="field" /></label>
      <label className="field-label">Repeat the password<input type="password" name="confirm" required minLength={12} autoComplete="new-password" className="field" /></label>
      <p className="text-[13px] text-muted">At least 12 characters. Only the approved owner email can be activated.</p>
      <Alert state={state} />
      <button type="submit" disabled={pending} className="btn btn-navy w-full">{pending ? "Creating..." : "Create owner account"}</button>
    </form>
  );
}
