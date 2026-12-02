import Link from "next/link";
import LiveFeed from "@/components/LiveFeed";
import NextSlot from "@/components/NextSlot";
import { buildDays } from "@/lib/availability";
import { getSettings, getTakenSlots, getTestimonials } from "@/lib/data";

export const dynamic = "force-dynamic";

const PAINS = [
  { t: "Customers wait hours for a reply", d: "By the time someone answers, they have booked elsewhere." },
  { t: "Bookings live in chats and a notebook", d: "Double bookings, missed changes, nobody sure what is confirmed." },
  { t: "The same questions, all day", d: "Prices, hours, location. Answered by hand, again and again." },
  { t: "Paperwork chased by hand", d: "Reminder after reminder, and the file is still not complete." },
  { t: "Leads go quiet", d: "Interested people that nobody followed up with." },
  { t: "You find out last", d: "Problems reach you as complaints, not as numbers." },
];

const PILLARS = [
  { t: "Automations", d: "Systems that answer, book, remind, chase and report on their own, connected to the tools you already use.", cta: "Explore automations", href: "/solutions#automations" },
  { t: "Websites", d: "Premium websites with their own admin, lead inbox and online booking, so the site brings work in.", cta: "Explore websites", href: "/websites" },
  { t: "Systems set up and adopted", d: "Helpdesks and business software configured around how you work, with your team trained until it sticks.", cta: "Explore systems", href: "/solutions#systems" },
];

export default async function Home() {
  const [{ stats, availability }, testimonials, taken] = await Promise.all([
    getSettings(),
    getTestimonials().catch(() => []),
    getTakenSlots(21).catch(() => [] as string[]),
  ]);
  const nextSlot = buildDays(availability, taken, 14)[0]?.slots[0]?.iso ?? null;
  return (
    <>
      <section className="bg-navy px-[5%] pb-24 pt-[72px]">
        <div className="wrap flex flex-wrap items-center gap-14">
          <div className="min-w-0 flex-[1_1_540px]">
            <p className="mb-5 inline-block rounded-full border border-navy-edge px-3.5 py-2 text-[13px] font-semibold uppercase tracking-[0.08em] text-gold">
              Business automation and websites
            </p>
            <h1 className="h1 text-white">Still running your business on WhatsApp chats, spreadsheets and memory?</h1>
            <p className="lead mt-6 max-w-[590px] text-mist">
              We replace that manual work with systems that answer enquiries, book appointments, send reminders and follow up on their own, and build websites that bring the customers in, so your team is no longer overworked.
            </p>
            <div className="mt-9 flex flex-wrap gap-3.5">
              <Link href="/book" className="btn btn-gold">Book a free review</Link>
              <Link href="/demos" className="btn btn-ghost-light">See a live demo</Link>
            </div>
            <NextSlot iso={nextSlot} />
          </div>
          <LiveFeed />
        </div>
      </section>

      <section aria-label="Results so far" className="bg-soft px-[5%] py-9">
        <dl className="wrap grid grid-cols-2 gap-6 text-center md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label}>
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-[40px] font-extrabold text-navy">{s.value}</dd>
              <dd className="mt-1 text-[15px] text-muted">{s.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="max-w-[820px]">
            <p className="eyebrow">Sound familiar?</p>
            <h2 className="h2 mt-3">Good people, stretched thin by work a system should be doing.</h2>
            <p className="mt-4 text-[17px] leading-[1.65] text-muted">
              One phone to the ear, another buzzing on the desk, a notebook filling up and a customer waiting. It works, until the day it does not.
            </p>
          </div>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PAINS.map((p, i) => (
              <li key={p.t} className="card p-7">
                <p className="text-[28px] font-extrabold text-gold">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-2.5 text-[19px] font-bold text-navy">{p.t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-navy">
        <div className="wrap">
          <p className="eyebrow-light">What we do</p>
          <h2 className="h2 mt-3 max-w-[760px] !text-white">Three ways we take the manual work off your plate.</h2>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {PILLARS.map((p, i) => (
              <Link key={p.t} href={p.href} className="group flex flex-col gap-3.5 rounded-[18px] border border-navy-line bg-navy-2 p-8 no-underline transition-colors hover:border-gold">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold text-lg font-extrabold text-navy">{String(i + 1).padStart(2, "0")}</span>
                <span className="mt-1.5 text-[22px] font-bold text-white">{p.t}</span>
                <span className="text-[15.5px] leading-relaxed text-mist-2">{p.d}</span>
                <span className="mt-2 text-[15px] font-bold text-gold group-hover:underline">{p.cta}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap flex flex-wrap items-center gap-12">
          <div className="min-w-0 flex-[1_1_520px]">
            <p className="eyebrow">Client result</p>
            <p className="mt-3.5 text-[clamp(24px,2.6vw,34px)] font-bold leading-[1.3] text-navy">
              PureWellness and Spa moved customer reply times from days to hours after we set up their helpdesk and trained the team to run it.
            </p>
            <Link href="/work" className="link mt-6 inline-block">See all our work</Link>
          </div>
          <div className="grid min-w-0 flex-[1_1_360px] grid-cols-2 gap-3.5">
            <div className="rounded-2xl bg-soft p-6">
              <p className="text-[13px] font-bold uppercase text-gold-ink">Before</p>
              <p className="mt-2 text-[26px] font-extrabold text-navy">Days</p>
              <p className="mt-1.5 text-sm text-muted">to reply to a customer</p>
            </div>
            <div className="rounded-2xl bg-navy p-6">
              <p className="text-[13px] font-bold uppercase text-gold">After</p>
              <p className="mt-2 text-[26px] font-extrabold text-white">Hours</p>
              <p className="mt-1.5 text-sm text-mist-2">with every request owned</p>
            </div>
          </div>
        </div>
      </section>

      {testimonials.length > 0 && (
        <section className="section bg-soft">
          <div className="wrap">
            <p className="eyebrow">In their words</p>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {testimonials.slice(0, 4).map((t) => (
                <figure key={t.id} className="card p-8">
                  <blockquote className="text-[19px] font-semibold leading-relaxed text-navy">&ldquo;{t.quote}&rdquo;</blockquote>
                  <figcaption className="mt-5 text-sm text-muted"><span className="font-bold text-ink">{t.author}</span>{t.role ? `, ${t.role}` : ""}{t.company ? `, ${t.company}` : ""}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="px-[5%] pb-[104px]">
        <div className="wrap flex flex-wrap items-center justify-between gap-8 rounded-[28px] border border-gold bg-cream px-[5%] py-14">
          <div className="min-w-0 flex-[1_1_520px]">
            <h2 className="text-[clamp(28px,3.2vw,38px)] font-extrabold leading-tight text-navy">Find the one process worth fixing first.</h2>
            <p className="mt-3.5 text-[17px] leading-relaxed text-muted">A free 30-minute review. You leave with a map of where your team&apos;s time goes and the first process to automate.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/book" className="btn btn-navy">Book a free review</Link>
            <Link href="/book#cost-check" className="btn btn-ghost">See what manual work costs you</Link>
          </div>
        </div>
      </section>
    </>
  );
}
