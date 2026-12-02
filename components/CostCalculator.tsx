"use client";

import { useActionState, useState } from "react";
import { submitCostCheck, type ActionResult } from "@/app/actions";
import { CURRENCIES } from "@/lib/site";
import { FormError, Honeypot } from "./Forms";

const FIELDS = [
  { name: "hours", label: "Hours a week on repeat work", def: 20 },
  { name: "rate", label: "Cost of one staff hour", def: 25 },
  { name: "lost", label: "Enquiries or no-shows lost a week", def: 6 },
  { name: "sale", label: "Your average sale", def: 300 },
] as const;

export default function CostCalculator() {
  const [vals, setVals] = useState<Record<string, number>>({ hours: 20, rate: 25, lost: 6, sale: 300 });
  const [currency, setCurrency] = useState("USD");
  const [state, action, pending] = useActionState<ActionResult, FormData>(submitCostCheck, { ok: false });
  const total = Math.round((vals.hours * vals.rate + vals.lost * vals.sale) * 4);
  const fmt = (n: number) => new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: 0 }).format(n);

  return (
    <form action={action} className="relative min-w-0 flex-[1_1_460px] rounded-[18px] bg-white p-[clamp(20px,3vw,28px)]">
      <Honeypot />
      <div className="grid gap-3.5 sm:grid-cols-2">
        {FIELDS.map((f) => (
          <label key={f.name} className="field-label text-[13.5px]">{f.label}
            <input type="number" inputMode="decimal" min={0} name={f.name} value={vals[f.name]}
              onChange={(e) => setVals((v) => ({ ...v, [f.name]: Math.max(0, Number(e.target.value) || 0) }))} className="field" />
          </label>
        ))}
        <label className="field-label text-[13.5px] sm:col-span-2">Currency
          <select name="currency" value={currency} onChange={(e) => setCurrency(e.target.value)} className="field">
            {CURRENCIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>
      </div>
      <div className="mt-4.5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-gold bg-cream p-4" aria-live="polite">
        <span className="text-[15px] font-semibold text-navy">Monthly cost of staying manual</span>
        <span className="text-[28px] font-extrabold text-navy">{fmt(total)}</span>
      </div>

      {state.ok ? (
        <p role="status" className="mt-4 rounded-xl bg-[#E3F6EC] p-4 font-semibold text-[#11643A]">
          Thank you. Your breakdown is on its way, with the one process we would fix first.
        </p>
      ) : (
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <label className="field-label text-[13.5px]">Your name<input name="name" required autoComplete="name" className="field" /></label>
          <label className="field-label text-[13.5px]">Email<input type="email" name="email" required autoComplete="email" className="field" /></label>
          <label className="field-label text-[13.5px] sm:col-span-2">Business name (optional)<input name="business" autoComplete="organization" className="field" /></label>
          <div className="sm:col-span-2"><FormError state={state} /></div>
          <button type="submit" disabled={pending} className="btn btn-navy sm:col-span-2">{pending ? "Sending..." : "Email me the full breakdown"}</button>
        </div>
      )}
    </form>
  );
}
