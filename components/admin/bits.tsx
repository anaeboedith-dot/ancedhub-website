"use client";

import { useActionState } from "react";
import type { SaveState } from "@/app/admin/actions";
import { STAGE_STYLE } from "@/lib/site";

export function Chip({ value }: { value: string }) {
  return <span className={`chip whitespace-nowrap ${STAGE_STYLE[value] ?? "bg-[#E6EDF8] text-navy"}`}>{value}</span>;
}

export function Status({ state }: { state: SaveState }) {
  if (state.error) return <p role="alert" className="rounded-lg bg-[#FDE7E7] px-3.5 py-2.5 text-sm font-semibold text-[#9B1C1C]">{state.error}</p>;
  if (state.message) return <p role="status" className="rounded-lg bg-[#E3F6EC] px-3.5 py-2.5 text-sm font-semibold text-[#11643A]">{state.message}</p>;
  return null;
}

/** A form bound to a server action that reports saved or error state inline. */
export function ActionForm({
  action, children, className = "", submit = "Save changes", initialMessage,
}: {
  action: (s: SaveState, f: FormData) => Promise<SaveState>;
  children: React.ReactNode;
  className?: string;
  submit?: string;
  initialMessage?: string;
}) {
  const [state, run, pending] = useActionState<SaveState, FormData>(action, initialMessage ? { message: initialMessage } : {});
  return (
    <form action={run} className={className}>
      {children}
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button type="submit" disabled={pending} className="btn btn-navy !min-h-11 !py-3 text-[15px]">{pending ? "Saving..." : submit}</button>
        <Status state={state} />
      </div>
    </form>
  );
}

export function ConfirmButton({ label, confirmText }: { label: string; confirmText: string }) {
  return (
    <button type="submit" className="rounded-[10px] border border-[#E7B4B4] px-4 py-2.5 text-sm font-bold text-[#9B1C1C] hover:bg-[#FDE7E7]"
      onClick={(e) => { if (!window.confirm(confirmText)) e.preventDefault(); }}>
      {label}
    </button>
  );
}
