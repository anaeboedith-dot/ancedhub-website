"use server";

import { publicClient } from "@/lib/supabase";

export type ActionResult = { ok: boolean; error?: string; monthly?: number };

const str = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
const num = (f: FormData, k: string) => {
  const n = Number(String(f.get(k) ?? "").replace(/,/g, ""));
  return Number.isFinite(n) && n >= 0 ? n : 0;
};

function friendly(message?: string): string {
  if (!message) return "Something went wrong. Please try again, or message us on WhatsApp.";
  // Messages raised by the database functions are written for visitors already.
  if (/^(Please|That time|Someone just|You already|Too many)/.test(message)) return message;
  return "Something went wrong. Please try again, or message us on WhatsApp.";
}

export async function bookReview(_: ActionResult, form: FormData): Promise<ActionResult> {
  const startsAt = str(form, "starts_at");
  if (!startsAt) return { ok: false, error: "Please pick a time for your review." };
  const { error } = await publicClient().rpc("book_review", {
    p_name: str(form, "name"),
    p_business: str(form, "business"),
    p_email: str(form, "email"),
    p_phone: str(form, "phone"),
    p_type: str(form, "business_type"),
    p_message: str(form, "message"),
    p_starts_at: startsAt,
    p_website: str(form, "website"),
    p_timezone: str(form, "timezone"),
  });
  if (error) return { ok: false, error: friendly(error.message) };
  return { ok: true };
}

export async function sendMessage(_: ActionResult, form: FormData): Promise<ActionResult> {
  const { error } = await publicClient().rpc("submit_lead", {
    p_name: str(form, "name"),
    p_business: str(form, "business"),
    p_email: str(form, "email"),
    p_phone: str(form, "phone"),
    p_type: str(form, "business_type"),
    p_message: str(form, "message"),
    p_source: "Website form",
    p_website: str(form, "website"),
  });
  if (error) return { ok: false, error: friendly(error.message) };
  return { ok: true };
}

export async function submitCostCheck(_: ActionResult, form: FormData): Promise<ActionResult> {
  const { data, error } = await publicClient().rpc("submit_cost_check", {
    p_name: str(form, "name"),
    p_email: str(form, "email"),
    p_business: str(form, "business"),
    p_currency: str(form, "currency"),
    p_hours: num(form, "hours"),
    p_rate: num(form, "rate"),
    p_lost: num(form, "lost"),
    p_sale: num(form, "sale"),
    p_website: str(form, "website"),
  });
  if (error) return { ok: false, error: friendly(error.message) };
  return { ok: true, monthly: (data as { monthly?: number })?.monthly };
}

export async function subscribe(_: ActionResult, form: FormData): Promise<ActionResult> {
  const { error } = await publicClient().rpc("subscribe", { p_email: str(form, "email"), p_website: str(form, "website") });
  if (error) return { ok: false, error: friendly(error.message) };
  return { ok: true };
}
