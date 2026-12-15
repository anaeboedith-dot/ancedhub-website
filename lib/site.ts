export const SITE = {
  name: "Ancedhub Digital",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://ancedhub.com",
  tagline: "Business process automation, software and websites",
  description:
    "Business process automation for growing businesses: enquiries, bookings, reminders and follow-up handled for you, plus websites and software your team uses.",
  location: "Doha, Qatar",
  registration: "Registered in Nigeria, CAC Business Name No. 9889985.",
  address: "39 Peace Close, NIIT Road, Etegwe, Yenagoa, Bayelsa State, Nigeria",
  phone: "+974 3024 0553",
  phoneHref: "tel:+97430240553",
};

/**
 * Search engine verification codes. Paste the code from Google Search Console (HTML tag method)
 * and Bing Webmaster Tools (meta tag method) here; empty values add no tag.
 */
export const VERIFY = { google: "", bing: "" };

/** IndexNow key. The same value is served at /{key}.txt so Bing and others accept our URL submissions. */
export const INDEXNOW_KEY = "9d3e9a8df03a7337f7cecd3079b98eed";

export const NAV = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Websites", href: "/websites" },
  { label: "Live demos", href: "/demos" },
  { label: "Our work", href: "/work" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
];

export type Stat = { value: string; label: string };
export type Contact = { email: string; whatsapp: string; linkedin: string; alerts_email: string };
export type Availability = {
  timezone: string;
  day_start: string;
  day_end: string;
  slot_minutes: number;
  blocks: { day: number; from: string; to: string }[];
};

export const DEFAULT_STATS: Stat[] = [
  { value: "30", label: "automations built" },
  { value: "16", label: "helpdesks launched" },
  { value: "6+", label: "online stores built" },
  { value: "100+", label: "team members trained" },
];

export const DEFAULT_CONTACT: Contact = {
  email: "hello@ancedhub.com",
  whatsapp: "https://wa.link/h8sp3k",
  linkedin: "https://www.linkedin.com/company/ancedhub",
  alerts_email: "edith@ancedhubdigital.com",
};

// Only used if the settings cannot be read. The live hours are in site_settings, and engaged times come from Google Calendar.
export const DEFAULT_AVAILABILITY: Availability = {
  timezone: "Asia/Qatar",
  day_start: "08:00",
  day_end: "22:00",
  slot_minutes: 30,
  blocks: [
    { day: 0, from: "08:00", to: "17:30" },
    { day: 1, from: "10:00", to: "17:30" },
    { day: 3, from: "17:00", to: "19:00" },
    { day: 5, from: "18:00", to: "21:00" },
  ],
};

export const BUSINESS_TYPES = [
  "Clinic",
  "Spa or salon",
  "Gym",
  "Retail or online store",
  "Logistics",
  "Recruitment agency",
  "Facility management",
  "Professional services",
  "Other",
];

export const POST_CATEGORIES = ["Automation", "Operations", "Clinics", "Systems", "Websites", "Guides"];
export const CASE_KINDS = ["Automation", "Helpdesk", "Website", "Online store", "Software"] as const;
export const LEAD_STAGES = ["New", "Contacted", "Review booked", "Proposal sent", "Won", "Lost"] as const;
export const LEAD_SOURCES = ["Website form", "Book a review", "Cost check", "Newsletter", "Webinar", "LinkedIn", "WhatsApp", "Referral", "Other"] as const;
export const BOOKING_STATUSES = ["Pending", "Confirmed", "Completed", "Cancelled", "No-show"] as const;

export const CURRENCIES = ["USD", "EUR", "GBP", "CAD", "AUD", "AED", "SAR", "QAR", "NGN", "ZAR", "INR"];

export const STAGE_STYLE: Record<string, string> = {
  New: "bg-[#E6EDF8] text-navy",
  Contacted: "bg-[#FFF4D6] text-[#7A5A00]",
  "Review booked": "bg-[#E3F6EC] text-[#11643A]",
  "Proposal sent": "bg-[#EFE7FB] text-[#5B2A9B]",
  Won: "bg-[#D7F2E3] text-[#0B5530]",
  Lost: "bg-[#F1F2F5] text-subtle",
  Pending: "bg-[#FFF4D6] text-[#7A5A00]",
  Confirmed: "bg-[#E3F6EC] text-[#11643A]",
  Completed: "bg-[#D7F2E3] text-[#0B5530]",
  Cancelled: "bg-[#F1F2F5] text-subtle",
  "No-show": "bg-[#FDE7E7] text-[#9B1C1C]",
  published: "bg-[#E3F6EC] text-[#11643A]",
  draft: "bg-[#F1F2F5] text-subtle",
  pending: "bg-[#FFF4D6] text-[#7A5A00]",
};
