"use client";

import { useActionState, useEffect, useMemo, useState } from "react";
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
      <label className="field-label">WhatsApp number<input type="tel" name="phone" autoComplete="tel" className="field" placeholder="With country code, e.g. +1 555 123 4567" /></label>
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

/** Regroup the open slots by the visitor's own calendar days, labelled in their time zone. */
function toLocalDays(source: Day[], timeZone: string): Day[] {
  const keyFmt = new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" });
  const wdFmt = new Intl.DateTimeFormat("en-GB", { timeZone, weekday: "short" });
  const dateFmt = new Intl.DateTimeFormat("en-GB", { timeZone, day: "numeric", month: "short" });
  const timeFmt = new Intl.DateTimeFormat("en-US", { timeZone, hour: "numeric", minute: "2-digit", hour12: true });
  const map = new Map<string, Day>();
  for (const s of source.flatMap((d) => d.slots)) {
    const at = new Date(s.iso);
    const key = keyFmt.format(at);
    if (!map.has(key)) map.set(key, { key, weekday: wdFmt.format(at), date: dateFmt.format(at), slots: [] });
    map.get(key)!.slots.push({ iso: s.iso, label: timeFmt.format(at).replace(" ", "").toLowerCase() });
  }
  return [...map.values()];
}

function zoneName(timeZone: string): string {
  const part = new Intl.DateTimeFormat("en-GB", { timeZone, timeZoneName: "long" }).formatToParts(new Date()).find((p) => p.type === "timeZoneName");
  return part?.value ?? timeZone;
}

export function BookingForm({ days: serverDays, timezoneLabel }: { days: Day[]; timezoneLabel: string }) {
  const [state, action, pending] = useActionState<ActionResult, FormData>(bookReview, { ok: false });
  const [visitorZone, setVisitorZone] = useState<string | null>(null);
  useEffect(() => {
    try { setVisitorZone(Intl.DateTimeFormat().resolvedOptions().timeZone || null); } catch { /* keep business time */ }
  }, []);
  const days = useMemo(() => (visitorZone ? toLocalDays(serverDays, visitorZone) : serverDays), [serverDays, visitorZone]);
  const zoneLabel = visitorZone ? `your local time (${zoneName(visitorZone)})` : timezoneLabel;
  const [dayKey, setDayKey] = useState("");
  const [slot, setSlot] = useState("");
  const day = days.find((d) => d.key === dayKey) ?? days[0];
  const chosen = day?.slots.find((s) => s.iso === slot);

  if (state.ok) {
    return (
      <div role="status" className="glass slab gold-rule p-8 !pl-10">
        <p className="text-2xl font-extrabold text-white">Your review is booked.</p>
        <p className="mt-3 text-[17px] leading-relaxed text-muted">
          Check your inbox for a confirmation email and a calendar invite with the meeting link. Bring a rough idea of where your team&apos;s time goes each week.
        </p>
      </div>
    );
  }

  return (
    <form action={action} className="relative flex flex-wrap items-start gap-8">
      <Honeypot />
      <fieldset className="card grid min-w-0 flex-[1_1_520px] gap-4.5 p-[clamp(20px,3vw,32px)] sm:grid-cols-2">
        <legend className="sr-only">About your business</legend>
        <h2 className="text-2xl font-extrabold text-white sm:col-span-2">1. About your business</h2>
        <DetailsFields />
      </fieldset>

      <fieldset className="glass min-w-0 flex-[1_1_420px] rounded-[22px] p-[clamp(20px,3vw,32px)]">
        <legend className="sr-only">Pick a time</legend>
        <h2 className="text-2xl font-extrabold text-white">2. Pick a time</h2>
        <p className="mt-1.5 text-sm text-muted">Times shown in {zoneLabel}. 30 minutes on a video call.</p>
        {days.length === 0 ? (
          <p className="mt-5 font-semibold text-white">No times are open right now. Send us a message below and we will find one.</p>
        ) : (
          <>
            <div className="mt-5 flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Choose a day">
              {days.map((d) => (
                <button key={d.key} type="button" aria-pressed={d.key === day?.key}
                  onClick={() => { setDayKey(d.key); setSlot(""); }}
                  className={`min-w-[72px] shrink-0 rounded-2xl border px-2 py-3 text-[13px] font-bold leading-snug transition-colors ${d.key === day?.key ? "border-gold bg-gold text-navy" : "border-white/15 bg-white/[0.05] text-white hover:border-gold/60"}`}>
                  {d.weekday}<br />{d.date}
                </button>
              ))}
            </div>
            <div className="mt-4 grid max-h-[260px] grid-cols-3 gap-2 overflow-y-auto pr-1" role="group" aria-label="Choose a time">
              {day?.slots.map((s) => (
                <button key={s.iso} type="button" aria-pressed={s.iso === slot} onClick={() => setSlot(s.iso)}
                  className={`min-h-11 rounded-full border px-2 py-2.5 text-sm font-semibold transition-colors ${s.iso === slot ? "border-gold bg-gold text-navy" : "border-white/15 bg-white/[0.05] text-white hover:border-gold/60"}`}>
                  {s.label}
                </button>
              ))}
            </div>
          </>
        )}
        <input type="hidden" name="starts_at" value={slot} />
        <input type="hidden" name="timezone" value={visitorZone ?? ""} />
        <div className="mt-5"><FormError state={state} /></div>
        <button type="submit" disabled={pending || !slot} className="btn btn-gold mt-4 w-full">
          {pending ? "Booking..." : chosen && day ? `Confirm ${day.weekday} ${day.date}, ${chosen.label}` : "Choose a time to continue"}
        </button>
        <p className="mt-3 text-[13px] text-muted">You get a confirmation email and a calendar invite with the meeting link.</p>
      </fieldset>
    </form>
  );
}

export function MessageForm() {
  const [state, action, pending] = useActionState<ActionResult, FormData>(sendMessage, { ok: false });
  if (state.ok) return <p role="status" className="gold-rule rounded-xl bg-white/[0.06] p-5 !pl-8 font-bold text-white">Thank you. We will reply within one working day.</p>;
  return (
    <form action={action} className="relative grid gap-4.5 sm:grid-cols-2">
      <Honeypot />
      <DetailsFields />
      <div className="sm:col-span-2"><FormError state={state} /></div>
      <button type="submit" disabled={pending} className="btn btn-navy sm:col-span-2 sm:justify-self-start">{pending ? "Sending..." : "Send message"}</button>
    </form>
  );
}
