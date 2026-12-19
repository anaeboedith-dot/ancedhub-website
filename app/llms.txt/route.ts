import { getCaseStudies, getPosts, getSettings } from "@/lib/data";
import { AUTOS, SYSTEMS } from "@/lib/offer";
import { INDUSTRY_PAGES, INDUSTRY_SUMMARY } from "@/lib/landing";
import { SERVICES } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const dynamic = "force-dynamic";

/** Plain-language summary of the business for AI assistants and other readers. Facts only. */
export async function GET() {
  const [{ contact }, posts, cases] = await Promise.all([
    getSettings(),
    getPosts().catch(() => []),
    getCaseStudies().catch(() => []),
  ]);
  const u = (path: string) => `${SITE.url}${path}`;

  const lines = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.description}`,
    "",
    `${SITE.name} is a business process automation, software and website company founded by Edith Chinonye Anaebo, Business Automation Consultant (https://anaeboedith.com). It is based in ${SITE.location} and works remotely with clients worldwide. ${SITE.registration}`,
    "",
    "## Services",
    ...SERVICES.map((s) => `- ${s.name}: ${s.description} (${u(s.path)})`),
    "",
    "## Automations we build",
    ...AUTOS.map((a) => `- ${a.t}: ${a.d} Outcome: ${a.out}.`),
    "",
    "## Software set up and adopted",
    ...SYSTEMS.map((s) => `- ${s.t}: ${s.d}`),
    "",
    "## Industries",
    ...INDUSTRY_PAGES.map((x) => `- ${x.name}: ${INDUSTRY_SUMMARY[x.slug]} (${u(`/industries/${x.slug}`)})`),
    "",
    "## How a project starts",
    "- A free 30-minute video call. The business leaves with a clear picture of where its team's time goes, the first task worth automating and why, the result to expect, and a fixed price if it wants to go ahead, with no obligation.",
    "- One process first, starting where the business loses the most time or money.",
    "- Every system is built and tested on sample data before it touches real customers.",
    "- Each team member is trained for their role, and the client keeps ownership of its accounts, data and logins.",
    "",
    "## Live demos",
    "- Zero-Drop Front Desk: every channel lands in one ledger with a reference, an owner and a deadline, with bookings, reminders, document chasing and a daily owner report.",
    "- Clinic Revenue Recovery Engine: follows up missed appointments and unbooked treatment plans on WhatsApp and books patients back in.",
    "- No Lead Left Behind: greets every new enquiry at any hour, asks a few questions and books a call in the lead's own time zone.",
    `- Demos page: ${u("/demos")}`,
    "",
    ...(cases.length
      ? ["## Work", ...cases.map((c) => `- ${c.name} (${c.business_type}, ${c.is_demo ? `${c.kind} demo` : c.kind}): ${c.summary}${c.result ? ` Result: ${c.result}` : ""} ${u(`/work/${c.slug}`)}`), ""]
      : []),
    ...(posts.length ? ["## Guides", ...posts.map((p) => `- ${p.title}: ${p.excerpt} ${u(`/blog/${p.slug}`)}`), ""] : []),
    "## Contact",
    `- Book a free 30-minute call: ${u("/book")}`,
    `- Email: ${contact.email}`,
    `- Phone and WhatsApp: ${SITE.phone}`,
    `- LinkedIn: ${contact.linkedin}`,
    "",
    "## Key pages",
    `- Home: ${u("/")}`,
    `- Services: ${u("/services")}`,
    `- Industries: ${u("/industries")}`,
    `- Websites: ${u("/websites")}`,
    `- Our work: ${u("/work")}`,
    `- Blog: ${u("/blog")}`,
    `- About: ${u("/about")}`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
