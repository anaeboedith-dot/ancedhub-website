import Link from "next/link";
import LiveFeed from "@/components/LiveFeed";
import NextSlot from "@/components/NextSlot";
import { buildDays } from "@/lib/availability";
import type { Metadata } from "next";
import { CtaBand } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { getSettings, getTakenSlots, getTestimonials } from "@/lib/data";

export const dynamic = "force-dynamic";
export const metadata: Metadata = pageMeta({
  title: "Ancedhub Digital | Business Process Automation and Websites",
  absolute: true,
  description: SITE.description,
  path: "/",
});

const PAINS = [
  { t: "Customers wait hours for a reply", d: "By the time someone answers, they have booked elsewhere." },
  { t: "Bookings live in chats and a notebook", d: "Double bookings, missed changes, nobody sure what is confirmed." },
  { t: "The same questions, all day", d: "Prices, hours, location. Answered by hand, again and again." },
  { t: "Paperwork chased by hand", d: "Reminder after reminder, and the file is still not complete." },
  { t: "Leads go quiet", d: "Interested people that nobody followed up with." },
  { t: "You find out last", d: "Problems reach you as complaints, not as numbers." },
];

const PILLARS = [
  { t: "Process automation", d: "Systems that answer, book, remind, chase and report on their own, connected to the tools you already use.", cta: "Explore automations", href: "/solutions#automations" },
  { t: "Website development", d: "Premium websites with their own admin, lead inbox and online booking, so the site brings work in.", cta: "Explore websites", href: "/websites" },
  { t: "Software set up and adopted", d: "Helpdesks and business software configured around how you work, with your team trained until it sticks.", cta: "Explore systems", href: "/solutions#systems" },
];


const ICON = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
const PILLAR_ICON: Record<string, React.ReactNode> = {
  "Process automation": <svg {...ICON}><path d="M13 3 5 13.5h6L10 21l8-10.5h-6L13 3Z" /></svg>,
  "Website development": <svg {...ICON}><rect x="3" y="4.5" width="18" height="15" rx="2.5" /><path d="M3 9h18M6.5 6.8h.01M9 6.8h.01" /></svg>,
  "Software set up and adopted": <svg {...ICON}><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 13 9 5 9-5" /></svg>,
};

export default async function Home() {
  const [{ stats, availability }, testimonials, taken] = await Promise.all([
    getSettings(),
    getTestimonials().catch(() => []),
    getTakenSlots(21).catch(() => [] as string[]),
  ]);
  const nextSlot = buildDays(availability, taken, 14)[0]?.slots[0]?.iso ?? null;
  return (
    <>
      <section className="px-[5%] pt-10">
        <div className="wrap glass slab lift-in flex flex-wrap items-center gap-12 px-[clamp(24px,5vw,64px)] py-[clamp(36px,5vw,64px)]">
          <span className="ring-accent -right-44 -top-64 h-[360px] w-[360px]" aria-hidden="true" />
          <div className="relative min-w-0 flex-[1_1_520px]">
            <p className="eyebrow">Business process automation, software and websites</p>
            <h1 className="h1 mt-5">Still running your business on WhatsApp chats, spreadsheets and memory?</h1>
            <p className="lead mt-6 max-w-[590px]">
              We replace that manual work with systems that answer enquiries, book appointments, send reminders and follow up on their own, and build websites that bring the customers in, so your team is no longer overworked.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/book" className="btn btn-navy">Book a free review</Link>
              <Link href="/demos" className="btn btn-ghost">See a live demo</Link>
            </div>
            <NextSlot iso={nextSlot} />
          </div>
          <LiveFeed />
        </div>
      </section>

      <section aria-label="Results so far" className="px-[5%] pt-8">
        <dl className="wrap grid grid-cols-2 border-t border-white/15 md:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.label} className={`pt-6 ${i % 2 === 1 ? "border-l border-white/10 pl-6" : i > 0 ? "md:border-l md:border-white/10 md:pl-6" : ""} ${i >= 2 ? "mt-2 md:mt-0" : ""}`}>
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-[clamp(26px,2.6vw,34px)] font-extrabold tracking-[-0.03em] text-white">{s.value}</dd>
              <dd className="mt-1 text-[14.5px] text-muted">{s.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="max-w-[820px]">
            <p className="eyebrow">Sound familiar?</p>
            <h2 className="h2 mt-4">Good people, stretched thin by work a system should be doing.</h2>
            <p className="mt-4 text-[17px] leading-[1.65] text-muted">
              One phone to the ear, another buzzing on the desk, a notebook filling up and a customer waiting. It works, until the day it does not.
            </p>
          </div>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PAINS.map((p) => (
              <li key={p.t} className="card p-7">
                <h3 className="gold-rule text-[19px] font-bold leading-snug text-white">{p.t}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{p.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section !pt-0">
        <div className="wrap">
          <p className="eyebrow">What we do</p>
          <h2 className="h2 mt-4 max-w-[760px]">Three ways we take the manual work off your plate.</h2>
          <p className="mt-4 max-w-[760px] text-[17px] leading-[1.65] text-muted">
            Digital transformation does not have to mean replacing everything at once. We start with the one process that costs you the most time or money, automate it, train your team to run it, then move to the next.
          </p>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {PILLARS.map((p) => (
              <Link key={p.t} href={p.href} className="card group flex flex-col gap-3.5 p-8 no-underline">
                <span className="mark-tile h-12 w-12 text-gold" aria-hidden="true">{PILLAR_ICON[p.t]}</span>
                <span className="mt-2 text-[22px] font-bold tracking-[-0.015em] text-white">{p.t}</span>
                <span className="text-[15.5px] leading-relaxed text-muted">{p.d}</span>
                <span className="mt-auto pt-2 text-[15px] font-bold text-white underline decoration-gold decoration-2 underline-offset-4 group-hover:decoration-white">{p.cta}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section !pt-0">
        <div className="wrap glass slab flex flex-wrap items-center gap-12 px-[clamp(24px,5vw,60px)] py-[clamp(36px,5vw,56px)]">
          <div className="min-w-0 flex-[1_1_520px]">
            <p className="eyebrow">Client result</p>
            <p className="mt-4 text-[clamp(24px,2.6vw,34px)] font-bold leading-[1.25] tracking-[-0.02em] text-white">
              PureWellness and Spa moved customer reply times from days to hours after we set up their helpdesk and trained the team to run it.
            </p>
            <Link href="/work" className="link mt-6 inline-block">See all our work</Link>
          </div>
          <div className="grid min-w-0 flex-[1_1_360px] grid-cols-2 gap-3.5">
            <div className="rounded-2xl bg-white/[0.05] p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.12)_inset]">
              <p className="text-[13.5px] font-bold text-muted">Before</p>
              <p className="mt-2 text-[28px] font-extrabold tracking-[-0.02em] text-white">Days</p>
              <p className="mt-1.5 text-sm text-muted">to reply to a customer</p>
            </div>
            <div className="glass-dark rounded-2xl !border-gold/45 p-6">
              <p className="text-[13.5px] font-bold text-gold">After</p>
              <p className="mt-2 text-[28px] font-extrabold tracking-[-0.02em] text-white">Hours</p>
              <p className="mt-1.5 text-sm text-mist-2">with every request owned</p>
            </div>
          </div>
        </div>
      </section>

      {testimonials.length > 0 && (
        <section className="section !pt-0">
          <div className="wrap">
            <p className="eyebrow">In their words</p>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {testimonials.slice(0, 4).map((t) => (
                <figure key={t.id} className="card p-8">
                  <blockquote className="text-[19px] font-semibold leading-relaxed text-white">&ldquo;{t.quote}&rdquo;</blockquote>
                  <figcaption className="mt-5 text-sm text-muted"><span className="font-bold text-ink">{t.author}</span>{t.role ? `, ${t.role}` : ""}{t.company ? `, ${t.company}` : ""}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand
        title="Find the one process worth fixing first."
        lead="A free 30-minute review. You leave with a map of where your team's time goes and the first process to automate."
        secondary={{ label: "See what manual work costs you", href: "/book#cost-check" }}
      />
    </>
  );
}
