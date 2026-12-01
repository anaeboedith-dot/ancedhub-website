"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { slugify } from "@/lib/markdown";
import { BOOKING_STATUSES, CASE_KINDS, LEAD_SOURCES, LEAD_STAGES, POST_CATEGORIES } from "@/lib/site";
import { requireAdmin } from "@/lib/supabase-server";

export type SaveState = { ok?: boolean; error?: string; message?: string };

const s = (f: FormData, k: string, max = 20000) => String(f.get(k) ?? "").trim().slice(0, max);
const pick = <T extends readonly string[]>(v: string, list: T, fallback: T[number]): T[number] => (list.includes(v) ? v : fallback);

// Leads -----------------------------------------------------------------

export async function updateLead(_: SaveState, f: FormData): Promise<SaveState> {
  const { supabase } = await requireAdmin();
  const id = s(f, "id");
  const { error } = await supabase.from("leads").update({
    stage: pick(s(f, "stage"), LEAD_STAGES, "New"),
    notes: s(f, "notes", 5000),
    name: s(f, "name", 120),
    business: s(f, "business", 160),
    email: s(f, "email", 200).toLowerCase(),
    phone: s(f, "phone", 40),
    business_type: s(f, "business_type", 80),
  }).eq("id", id);
  if (error) return { error: "Could not save this lead. Try again." };
  revalidatePath("/admin", "layout");
  return { ok: true, message: "Saved." };
}

export async function addLead(_: SaveState, f: FormData): Promise<SaveState> {
  const { supabase } = await requireAdmin();
  const name = s(f, "name", 120);
  const email = s(f, "email", 200).toLowerCase();
  if (!name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return { error: "Add a name and a valid email." };
  const { data, error } = await supabase.from("leads").insert({
    name, email,
    business: s(f, "business", 160),
    phone: s(f, "phone", 40),
    business_type: s(f, "business_type", 80),
    message: s(f, "message", 2000),
    source: pick(s(f, "source"), LEAD_SOURCES, "Other"),
  }).select("id").single();
  if (error) return { error: "Could not add the lead." };
  revalidatePath("/admin", "layout");
  redirect(`/admin/leads?id=${data.id}`);
}

export async function deleteLead(f: FormData) {
  const { supabase } = await requireAdmin();
  await supabase.from("leads").delete().eq("id", s(f, "id"));
  revalidatePath("/admin", "layout");
  redirect("/admin/leads");
}

// Bookings --------------------------------------------------------------

export async function updateBooking(_: SaveState, f: FormData): Promise<SaveState> {
  const { supabase } = await requireAdmin();
  const link = s(f, "meeting_link", 500);
  if (link && !/^https:\/\//.test(link)) return { error: "The meeting link must start with https://" };
  const { error } = await supabase.from("bookings").update({
    status: pick(s(f, "status"), BOOKING_STATUSES, "Pending"),
    meeting_link: link,
  }).eq("id", s(f, "id"));
  if (error) return { error: "Could not save this booking." };
  revalidatePath("/admin", "layout");
  revalidatePath("/book");
  return { ok: true, message: "Saved." };
}

// Posts -----------------------------------------------------------------

export async function savePost(_: SaveState, f: FormData): Promise<SaveState> {
  const { supabase } = await requireAdmin();
  const id = s(f, "id");
  const title = s(f, "title", 200);
  if (title.length < 3) return { error: "Add a title." };
  const status = s(f, "status") === "published" ? "published" : "draft";
  const row = {
    title,
    slug: slugify(s(f, "slug") || title),
    excerpt: s(f, "excerpt", 400),
    category: pick(s(f, "category"), POST_CATEGORIES as unknown as readonly string[], "Guides"),
    body: s(f, "body", 60000),
    read_minutes: Math.min(60, Math.max(1, Math.round(s(f, "body", 60000).split(/\s+/).length / 220) || 1)),
    status,
  };
  let error;
  let newId = id;
  if (id && id !== "new") {
    const { data: prev } = await supabase.from("posts").select("published_at").eq("id", id).single();
    ({ error } = await supabase.from("posts").update({
      ...row,
      published_at: status === "published" ? prev?.published_at ?? new Date().toISOString() : prev?.published_at ?? null,
    }).eq("id", id));
  } else {
    const res = await supabase.from("posts").insert({ ...row, published_at: status === "published" ? new Date().toISOString() : null }).select("id").single();
    error = res.error;
    newId = res.data?.id;
  }
  if (error) return { error: /duplicate|unique/i.test(error.message) ? "Another post already uses this web address. Change the slug." : "Could not save the post." };
  revalidatePath("/insights", "layout");
  revalidatePath("/admin", "layout");
  if (id === "new" || !id) redirect(`/admin/content/posts/${newId}?saved=1`);
  return { ok: true, message: status === "published" ? "Saved and published." : "Saved as draft." };
}

export async function deletePost(f: FormData) {
  const { supabase } = await requireAdmin();
  await supabase.from("posts").delete().eq("id", s(f, "id"));
  revalidatePath("/insights", "layout");
  redirect("/admin/content?type=posts");
}

// Case studies ----------------------------------------------------------

export async function saveCase(_: SaveState, f: FormData): Promise<SaveState> {
  const { supabase } = await requireAdmin();
  const id = s(f, "id");
  const name = s(f, "name", 160);
  if (!name) return { error: "Add a project name." };
  const link = s(f, "link_url", 500);
  const image = s(f, "image_url", 1000);
  if (link && !/^https?:\/\//.test(link)) return { error: "The live site link must start with https://" };
  const row = {
    name,
    slug: slugify(s(f, "slug") || name),
    business_type: s(f, "business_type", 120),
    kind: pick(s(f, "kind"), CASE_KINDS, "Automation"),
    summary: s(f, "summary", 500),
    result: s(f, "result", 200),
    body: s(f, "body", 60000),
    link_url: link || null,
    image_url: image || null,
    is_demo: f.get("is_demo") === "on",
    sort: Number(s(f, "sort")) || 100,
    status: s(f, "status") === "published" ? "published" : "draft",
  };
  let error;
  let newId = id;
  if (id && id !== "new") ({ error } = await supabase.from("case_studies").update(row).eq("id", id));
  else {
    const res = await supabase.from("case_studies").insert(row).select("id").single();
    error = res.error;
    newId = res.data?.id;
  }
  if (error) return { error: /duplicate|unique/i.test(error.message) ? "Another project already uses this web address. Change the slug." : "Could not save the project." };
  revalidatePath("/work", "layout");
  revalidatePath("/websites");
  if (id === "new" || !id) redirect(`/admin/content/cases/${newId}?saved=1`);
  return { ok: true, message: "Saved." };
}

export async function deleteCase(f: FormData) {
  const { supabase } = await requireAdmin();
  await supabase.from("case_studies").delete().eq("id", s(f, "id"));
  revalidatePath("/work", "layout");
  redirect("/admin/content?type=cases");
}

// Testimonials ----------------------------------------------------------

export async function saveTestimonial(_: SaveState, f: FormData): Promise<SaveState> {
  const { supabase } = await requireAdmin();
  const id = s(f, "id");
  const row = {
    quote: s(f, "quote", 1200),
    author: s(f, "author", 120),
    role: s(f, "role", 120),
    company: s(f, "company", 160),
    status: s(f, "status") === "published" ? "published" : "pending",
  };
  if (!row.quote || !row.author) return { error: "Add the quote and who said it." };
  const { error } = id ? await supabase.from("testimonials").update(row).eq("id", id) : await supabase.from("testimonials").insert(row);
  if (error) return { error: "Could not save the testimonial." };
  revalidatePath("/admin", "layout");
  return { ok: true, message: "Saved." };
}

export async function deleteTestimonial(f: FormData) {
  const { supabase } = await requireAdmin();
  await supabase.from("testimonials").delete().eq("id", s(f, "id"));
  revalidatePath("/admin", "layout");
}

// Settings --------------------------------------------------------------

export async function saveStats(_: SaveState, f: FormData): Promise<SaveState> {
  const { supabase } = await requireAdmin();
  const stats = [0, 1, 2, 3].map((i) => ({ value: s(f, `value_${i}`, 12), label: s(f, `label_${i}`, 60) })).filter((x) => x.value && x.label);
  const { error } = await supabase.from("site_settings").upsert({ key: "stats", value: stats, updated_at: new Date().toISOString() });
  if (error) return { error: "Could not save the numbers." };
  revalidatePath("/", "layout");
  return { ok: true, message: "Home page numbers updated." };
}

export async function saveContact(_: SaveState, f: FormData): Promise<SaveState> {
  const { supabase } = await requireAdmin();
  const value = { email: s(f, "email", 200), whatsapp: s(f, "whatsapp", 300), linkedin: s(f, "linkedin", 300), alerts_email: s(f, "alerts_email", 200) };
  if (![value.whatsapp, value.linkedin].every((u) => /^https:\/\//.test(u))) return { error: "Links must start with https://" };
  const { error } = await supabase.from("site_settings").upsert({ key: "contact", value, updated_at: new Date().toISOString() });
  if (error) return { error: "Could not save contact details." };
  revalidatePath("/", "layout");
  return { ok: true, message: "Contact details updated." };
}

export async function saveAvailability(_: SaveState, f: FormData): Promise<SaveState> {
  const { supabase } = await requireAdmin();
  const hhmm = /^([01]\d|2[0-3]):[0-5]\d$/;
  const day_start = s(f, "day_start");
  const day_end = s(f, "day_end");
  if (!hhmm.test(day_start) || !hhmm.test(day_end) || day_start >= day_end) return { error: "Check the start and end of your bookable hours." };
  const blocks = [] as { day: number; from: string; to: string }[];
  for (let d = 0; d < 7; d++) {
    const from = s(f, `from_${d}`);
    const to = s(f, `to_${d}`);
    if (!from && !to) continue;
    if (!hhmm.test(from) || !hhmm.test(to) || from >= to) return { error: "Each unavailable block needs a start time before its end time." };
    blocks.push({ day: d, from, to });
  }
  const value = { timezone: "Asia/Qatar", day_start, day_end, slot_minutes: 30, blocks };
  const { error } = await supabase.from("site_settings").upsert({ key: "availability", value, updated_at: new Date().toISOString() });
  if (error) return { error: "Could not save availability." };
  revalidatePath("/book");
  revalidatePath("/admin", "layout");
  return { ok: true, message: "Availability updated." };
}

export async function changePassword(_: SaveState, f: FormData): Promise<SaveState> {
  const { supabase } = await requireAdmin();
  const password = s(f, "password", 200);
  if (password.length < 12) return { error: "Use at least 12 characters." };
  if (password !== s(f, "confirm", 200)) return { error: "The two passwords do not match." };
  const { error } = await supabase.auth.updateUser({ password });
  if (error) return { error: "Could not change the password. Sign out and back in, then try again." };
  return { ok: true, message: "Password changed." };
}
