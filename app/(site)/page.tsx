import Link from "next/link";
import LiveFeed from "@/components/LiveFeed";
import NextSlot from "@/components/NextSlot";
import { buildDays } from "@/lib/availability";
import type { Metadata } from "next";
import { BOOK, CtaBand } from "@/components/ui";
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
  { t: "Customers wait too long for a reply", d: "By the time someone gets back to them, many have already booked with another business." },
  { t: "Bookings are spread across chats and notebooks", d: "Nobody is sure which appointments are confirmed, so double bookings and missed changes keep happening." },
  { t: "Your team answers the same questions all day", d: "Prices, opening hours and directions are typed out by hand, again and again, instead of real work getting done." },
  { t: "Documents and payments need constant chasing", d: "Staff send reminder after reminder, and files are still incomplete at the end of the week." },
  { t: "Interested customers never hear back", d: "People ask about your service, nobody follows up in time, and the sale goes to someone else." },
  { t: "You only hear about problems when someone complains", d: "Without a daily summary, you cannot see what came in, what was handled and what is still waiting." },
];

const PILLARS = [
  { t: "Business automation", d: "We connect the tools you already use, such as WhatsApp, email and Google Sheets, so enquiries are answered, appointments are booked, reminders go out and payments are chased without anyone doing it by hand.", cta: "See what we can automate", href: "/services#automation" },
  { t: "Website development", d: "We build fast, professional websites with online booking and one inbox for every enquiry, plus a private dashboard where you update your own content and see every new lead.", cta: "See what a website includes", href: "/websites" },
  { t: "Software setup and training", d: "We help you choose the right software, set it up around how your business works, move your records across and train each person until they are confident using it.", cta: "See how we set up software", href: "/services#software" },
];


const ICON = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
const PILLAR_ICON: Record<string, React.ReactNode> = {
  "Business automation": <svg {...ICON}><path d="M13 3 5 13.5h6L10 21l8-10.5h-6L13 3Z" /></svg>,
  "Website development": <svg {...ICON}><rect x="3" y="4.5" width="18" height="15" rx="2.5" /><path d="M3 9h18M6.5 6.8h.01M9 6.8h.01" /></svg>,
  "Software setup and training": <svg {...ICON}><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 13 9 5 9-5" /></svg>,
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
        <div className="wrap panel-gold slab lift-in flex flex-wrap items-center gap-12 px-[clamp(24px,5vw,64px)] py-[clamp(36px,5vw,64px)]">
          <span className="ring-accent -right-44 -top-64 h-[360px] w-[360px]" aria-hidden="true" />
          <div className="relative min-w-0 flex-[1_1_520px]">
            <p className="eyebrow">Business automation, software and websites</p>
            <h1 className="h1 mt-5">We automate the repetitive work, so your team can focus on customers.</h1>
            <p className="lead mt-6 max-w-[600px]">
              If your team spends the day answering the same WhatsApp questions, booking appointments by hand and chasing payments, we set up systems that do that work for them. We also build websites that bring in new customers and give you one place to manage every enquiry.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href={BOOK.href} className="btn btn-navy">{BOOK.label}</Link>
              <Link href="/demos" className="btn btn-ghost">Watch the systems working</Link>
            </div>
            <p className="btn-note">{BOOK.note}</p>
            <NextSlot iso={nextSlot} />
          </div>
          <LiveFeed />
        </div>
      </section>

      <section aria-labelledby="delivered" className="px-[5%] pt-12">
        <div className="wrap">
          <h2 id="delivered" className="text-[15px] font-bold !text-muted">What we have delivered for clients so far</h2>
          <dl className="mt-4 grid grid-cols-2 border-t border-line md:grid-cols-4">
            {stats.map((s, i) => (
              <div key={s.label} className={`pt-6 ${i % 2 === 1 ? "border-l border-line pl-6" : i > 0 ? "md:border-l md:border-line md:pl-6" : ""} ${i >= 2 ? "mt-2 md:mt-0" : ""}`}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-[clamp(28px,2.8vw,38px)] font-extrabold tracking-[-0.03em] text-head">{s.value}</dd>
                <dd className="mt-1 text-[15px] text-muted">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="max-w-[820px]">
            <p className="eyebrow">Sound familiar?</p>
            <h2 className="h2 mt-4">Your team works hard, but too much of the day goes on tasks a system could handle.</h2>
            <p className="mt-4 text-[17px] leading-[1.7] text-muted">
              Most growing businesses run on phones, chats and notebooks. That works while things are quiet, but as soon as you get busy, messages wait, bookings clash and customers go elsewhere. These are the problems we fix most often:
            </p>
          </div>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PAINS.map((p) => (
              <li key={p.t} className="card p-7">
                <h3 className="gold-rule text-[19px] font-bold leading-snug">{p.t}</h3>
                <p className="mt-3 text-[15.5px] leading-relaxed text-muted">{p.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section !pt-0">
        <div className="wrap">
          <p className="eyebrow">What we do</p>
          <h2 className="h2 mt-4 max-w-[780px]">Three ways we take the manual work off your team.</h2>
          <p className="mt-4 max-w-[780px] text-[17px] leading-[1.7] text-muted">
            Going digital does not mean replacing everything at once. We start with the one task that costs you the most time or money, automate it, train your team to use it, and then move on to the next one.
          </p>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {PILLARS.map((p) => (
              <Link key={p.t} href={p.href} className="card group flex flex-col gap-3.5 p-8 no-underline">
                <span className="mark-tile h-12 w-12 text-gold" aria-hidden="true">{PILLAR_ICON[p.t]}</span>
                <span className="mt-2 text-[22px] font-bold tracking-[-0.015em] text-head">{p.t}</span>
                <span className="text-[15.5px] leading-relaxed text-muted">{p.d}</span>
                <span className="mt-auto pt-2 text-[15px] font-bold text-head underline decoration-gold decoration-2 underline-offset-4 group-hover:decoration-navy">{p.cta}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section !pt-0">
        <div className="wrap panel-navy slab flex flex-wrap items-center gap-12 px-[clamp(24px,5vw,60px)] py-[clamp(36px,5vw,56px)]">
          <span className="ring-accent -left-40 -bottom-56 h-[340px] w-[340px]" aria-hidden="true" />
          <div className="relative min-w-0 flex-[1_1_520px]">
            <p className="eyebrow">A recent client result</p>
            <p className="mt-4 text-[clamp(22px,2.4vw,30px)] font-bold leading-[1.3] tracking-[-0.02em] text-head">
              PureWellness and Spa used to take days to reply to customers. After we set up their helpdesk and trained the team to use it, customers now hear back within hours, and every request has someone responsible for it.
            </p>
            <Link href="/work" className="link mt-6 inline-block">Read more client results</Link>
          </div>
          <div className="relative grid min-w-0 flex-[1_1_360px] grid-cols-2 gap-3.5">
            <div className="rounded-2xl bg-tint p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.12)_inset]">
              <p className="text-[13.5px] font-bold text-muted">Before</p>
              <p className="mt-2 text-[28px] font-extrabold tracking-[-0.02em] text-head">Days</p>
              <p className="mt-1.5 text-sm text-muted">for a customer to get a reply</p>
            </div>
            <div className="rounded-2xl border border-gold/45 bg-[rgba(240,188,33,0.08)] p-6">
              <p className="text-[13.5px] font-bold text-gold">After</p>
              <p className="mt-2 text-[28px] font-extrabold tracking-[-0.02em] text-head">Hours</p>
              <p className="mt-1.5 text-sm text-mist-2">with every request assigned to a named person</p>
            </div>
          </div>
        </div>
      </section>

      {testimonials.length > 0 && (
        <section className="section !pt-0">
          <div className="wrap">
            <p className="eyebrow">What clients say</p>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {testimonials.slice(0, 4).map((t) => (
                <figure key={t.id} className="card p-8">
                  <blockquote className="text-[19px] font-semibold leading-relaxed text-head">&ldquo;{t.quote}&rdquo;</blockquote>
                  <figcaption className="mt-5 text-sm text-muted"><span className="font-bold text-ink">{t.author}</span>{t.role ? `, ${t.role}` : ""}{t.company ? `, ${t.company}` : ""}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand
        title="Not sure where to start? We will find the first task worth automating."
        lead="On a free 30-minute video call, we look at where your team's time goes each week and show you the one task we would automate first. If you want to go ahead, you get a fixed price. If not, you keep the advice."
        secondary={{ label: "Work out what manual work costs you", href: "/book#cost-check" }}
      />
    </>
  );
}
