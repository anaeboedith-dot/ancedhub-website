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
  const staffCost = Math.round(vals.hours * vals.rate * 4);
  const lostSales = Math.round(vals.lost * vals.sale * 4);
  const total = staffCost + lostSales;
  const fmt = (n: number) => new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: 0 }).format(n);

  return (
    <form action={action} className="relative min-w-0 flex-[1_1_460px] rounded-[22px] bg-white/90 p-[clamp(20px,3vw,28px)] shadow-[0_0_0_1px_rgba(4,32,77,0.07),0_30px_60px_-40px_rgba(4,32,77,0.5)]">
      <Honeypot />
      <p className="mb-4 rounded-lg bg-soft px-3.5 py-2.5 text-[13.5px] leading-relaxed text-muted">
        <span className="font-bold text-navy">Your numbers, not our prices.</span> Enter what your team does by hand today, and see what it costs your business each month.
      </p>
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
      <div className="mt-4.5 rounded-2xl border border-gold/50 bg-[rgba(240,188,33,0.08)] p-4" aria-live="polite">
        <div className="grid gap-1.5 text-[14px] text-muted">
          <div className="flex justify-between gap-3"><span>Staff time spent on repeat work</span><span className="font-semibold text-navy">{fmt(staffCost)}</span></div>
          <div className="flex justify-between gap-3"><span>Sales lost to missed enquiries and no-shows</span><span className="font-semibold text-navy">{fmt(lostSales)}</span></div>
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-gold/50 pt-3">
          <span className="text-[15px] font-semibold text-navy">What manual work costs you each month</span>
          <span className="text-[28px] font-extrabold text-navy">{fmt(total)}</span>
        </div>
        <p className="mt-2 text-[12.5px] text-muted">This is what you lose today by doing things by hand. It is not our fee. You get a fixed quote only after the free review.</p>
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
