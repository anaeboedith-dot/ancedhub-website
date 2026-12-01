import { publicClient } from "./supabase";
import { DEFAULT_AVAILABILITY, DEFAULT_CONTACT, DEFAULT_STATS, type Availability, type Contact, type Stat } from "./site";

export type Post = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  body: string;
  read_minutes: number;
  status: "draft" | "published";
  published_at: string | null;
  updated_at: string;
};

export type CaseStudy = {
  id: string;
  slug: string;
  name: string;
  business_type: string;
  kind: string;
  summary: string;
  result: string;
  body: string;
  image_url: string | null;
  link_url: string | null;
  is_demo: boolean;
  sort: number;
  status: "draft" | "published";
};

export type Testimonial = { id: string; quote: string; author: string; role: string; company: string };

export type Settings = { stats: Stat[]; contact: Contact; availability: Availability };

export async function getSettings(): Promise<Settings> {
  try {
    const { data, error } = await publicClient().from("site_settings").select("key, value");
    if (error || !data) throw error;
    const map = Object.fromEntries(data.map((r) => [r.key, r.value]));
    return {
      stats: (map.stats as Stat[]) ?? DEFAULT_STATS,
      contact: { ...DEFAULT_CONTACT, ...(map.contact as Contact) },
      availability: { ...DEFAULT_AVAILABILITY, ...(map.availability as Availability) },
    };
  } catch {
    return { stats: DEFAULT_STATS, contact: DEFAULT_CONTACT, availability: DEFAULT_AVAILABILITY };
  }
}

const POST_FIELDS = "id, slug, title, excerpt, category, body, read_minutes, status, published_at, updated_at";

export async function getPosts(): Promise<Post[]> {
  const { data } = await publicClient()
    .from("posts")
    .select(POST_FIELDS)
    .eq("status", "published")
    .order("published_at", { ascending: false });
  return (data as Post[]) ?? [];
}

export async function getPost(slug: string): Promise<Post | null> {
  const { data } = await publicClient().from("posts").select(POST_FIELDS).eq("slug", slug).eq("status", "published").maybeSingle();
  return (data as Post) ?? null;
}

const CASE_FIELDS = "id, slug, name, business_type, kind, summary, result, body, image_url, link_url, is_demo, sort, status";

export async function getCaseStudies(): Promise<CaseStudy[]> {
  const { data } = await publicClient()
    .from("case_studies")
    .select(CASE_FIELDS)
    .eq("status", "published")
    .order("sort", { ascending: true });
  return (data as CaseStudy[]) ?? [];
}

export async function getCaseStudy(slug: string): Promise<CaseStudy | null> {
  const { data } = await publicClient().from("case_studies").select(CASE_FIELDS).eq("slug", slug).eq("status", "published").maybeSingle();
  return (data as CaseStudy) ?? null;
}

export async function getTestimonials(): Promise<Testimonial[]> {
  const { data } = await publicClient().from("testimonials").select("id, quote, author, role, company").eq("status", "published");
  return (data as Testimonial[]) ?? [];
}

export async function getTakenSlots(days = 21): Promise<string[]> {
  const from = new Date();
  const to = new Date(Date.now() + days * 86400000);
  const { data } = await publicClient().rpc("taken_slots", { p_from: from.toISOString(), p_to: to.toISOString() });
  return ((data as string[]) ?? []).map((s) => new Date(s).toISOString());
}
