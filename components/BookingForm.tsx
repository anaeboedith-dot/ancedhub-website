"use client";

import { useActionState, useState } from "react";
import { bookReview, sendMessage, type ActionResult } from "@/app/actions";
import type { Day } from "@/lib/availability";
import { BUSINESS_TYPES } from "@/lib/site";
import { FormError, Honeypot } from "./Forms";

function DetailsFields() {
  return (
    <>
      <label className="field-label">Your name<input name="name" required autoComplete="name" className="field" /></label>
      <label className="field-label">Business name<input name="business" autoComplete="organization" className="field" /></label>
      <label className="field-label">Email<input type="email" name="email" required autoComplete="email" className="field" /></label>
      <label className="field-label">WhatsApp number<input type="tel" name="phone" autoComplete="tel" className="field" placeholder="+974 or +234" /></label>
      <label className="field-label sm:col-span-2">Type of business
        <select name="business_type" className="field" defaultValue="">
          <option value="" disabled>Choose one</option>
          {BUSINESS_TYPES.map((t) => <option key={t}>{t}</option>)}
        </select>
      </label>
      <label className="field-label sm:col-span-2">What takes up most of your team&apos;s time?
        <textarea name="message" rows={3} className="field resize-y" />
      </label>
    </>
  );
}

export function BookingForm({ days, timezoneLabel }: { days: Day[]; timezoneLabel: string }) {
  const [state, action, pending] = useActionState<ActionResult, FormData>(bookReview, { ok: false });
  const [dayKey, setDayKey] = useState(days[0]?.key ?? "");
  const [slot, setSlot] = useState("");
  const day = days.find((d) => d.key === dayKey) ?? days[0];
  const chosen = day?.slots.find((s) => s.iso === slot);

  if (state.ok) {
    return (
      <div role="status" className="rounded-[20px] border border-gold bg-cream p-8">
        <p className="text-2xl font-extrabold text-navy">Your review is booked.</p>
        <p className="mt-3 text-[17px] leading-relaxed text-muted">
          We will confirm by email with a calendar invite and meeting link, and remind you on WhatsApp before the call. Bring a rough idea of where your team&apos;s time goes each week.
        </p>
      </div>
    );
  }

  return (
    <form action={action} className="relative flex flex-wrap items-start gap-8">
      <Honeypot />
      <fieldset className="card grid min-w-0 flex-[1_1_520px] gap-4.5 p-[clamp(20px,3vw,32px)] sm:grid-cols-2">
        <legend className="sr-only">About your business</legend>
        <h2 className="text-2xl font-extrabold text-navy sm:col-span-2">1. About your business</h2>
        <DetailsFields />
      </fieldset>

      <fieldset className="min-w-0 flex-[1_1_420px] rounded-2xl border border-line bg-soft p-[clamp(20px,3vw,32px)]">
        <legend className="sr-only">Pick a time</legend>
        <h2 className="text-2xl font-extrabold text-navy">2. Pick a time</h2>
        <p className="mt-1.5 text-sm text-muted">Times shown in {timezoneLabel}. 30 minutes on a video call.</p>
        {days.length === 0 ? (
          <p className="mt-5 font-semibold text-navy">No times are open right now. Send us a message below and we will find one.</p>
        ) : (
          <>
            <div className="mt-5 flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Choose a day">
              {days.map((d) => (
                <button key={d.key} type="button" aria-pressed={d.key === day?.key}
                  onClick={() => { setDayKey(d.key); setSlot(""); }}
                  className={`min-w-[72px] shrink-0 rounded-xl border px-2 py-3 text-[13px] font-bold leading-snug transition-colors ${d.key === day?.key ? "border-navy bg-navy text-white" : "border-field bg-white text-navy hover:border-navy"}`}>
                  {d.weekday}<br />{d.date}
                </button>
              ))}
            </div>
            <div className="mt-4 grid max-h-[260px] grid-cols-3 gap-2 overflow-y-auto pr-1" role="group" aria-label="Choose a time">
              {day?.slots.map((s) => (
                <button key={s.iso} type="button" aria-pressed={s.iso === slot} onClick={() => setSlot(s.iso)}
                  className={`min-h-11 rounded-[10px] border px-2 py-2.5 text-sm font-semibold transition-colors ${s.iso === slot ? "border-navy bg-navy text-white" : "border-field bg-white text-navy hover:border-navy"}`}>
                  {s.label}
                </button>
              ))}
            </div>
          </>
        )}
        <input type="hidden" name="starts_at" value={slot} />
        <div className="mt-5"><FormError state={state} /></div>
        <button type="submit" disabled={pending || !slot} className="btn btn-gold mt-4 w-full">
          {pending ? "Booking..." : chosen && day ? `Confirm ${day.weekday} ${day.date}, ${chosen.label}` : "Choose a time to continue"}
        </button>
        <p className="mt-3 text-[13px] text-muted">You get a calendar invite by email and a reminder on WhatsApp.</p>
      </fieldset>
    </form>
  );
}

export function MessageForm() {
  const [state, action, pending] = useActionState<ActionResult, FormData>(sendMessage, { ok: false });
  if (state.ok) return <p role="status" className="rounded-xl bg-cream p-5 font-bold text-navy">Thank you. We will reply within one working day.</p>;
  return (
    <form action={action} className="relative grid gap-4.5 sm:grid-cols-2">
      <Honeypot />
      <DetailsFields />
      <div className="sm:col-span-2"><FormError state={state} /></div>
      <button type="submit" disabled={pending} className="btn btn-navy sm:col-span-2 sm:justify-self-start">{pending ? "Sending..." : "Send message"}</button>
    </form>
  );
}
