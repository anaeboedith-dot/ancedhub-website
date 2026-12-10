"use client";

import { useActionState } from "react";
import { subscribe, type ActionResult } from "@/app/actions";

/** Hidden field that only bots fill in. */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
    </div>
  );
}

export function FormError({ state }: { state: ActionResult }) {
  if (!state.error) return null;
  return <p role="alert" className="rounded-lg bg-[#FDE7E7] px-4 py-3 text-sm font-semibold text-[#9B1C1C]">{state.error}</p>;
}

export function NewsletterForm() {
  const [state, action, pending] = useActionState<ActionResult, FormData>(subscribe, { ok: false });
  if (state.ok) return <p role="status" className="flex-[1_1_420px] text-[17px] font-bold text-head">You are subscribed. The next guide will arrive in your inbox soon.</p>;
  return (
    <form action={action} className="relative flex min-w-0 flex-[1_1_420px] flex-wrap items-end gap-2.5">
      <Honeypot />
      <label className="field-label min-w-[220px] flex-1">Email address
        <input type="email" name="email" required autoComplete="email" className="field" />
      </label>
      <button type="submit" disabled={pending} className="btn btn-navy">{pending ? "Signing you up..." : "Send me the monthly guide"}</button>
      <div className="w-full"><FormError state={state} /></div>
    </form>
  );
}
