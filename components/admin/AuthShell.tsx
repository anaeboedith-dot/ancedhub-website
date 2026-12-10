import { BrandMark } from "@/components/ui";

export default function AuthShell({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="site flex min-h-screen flex-wrap items-stretch gap-6 p-[clamp(14px,2.5vw,28px)]">
      <div className="panel-navy slab flex min-w-0 flex-[1_1_480px] flex-col justify-between gap-10 px-[6%] py-14">
        <span className="ring-accent -right-32 -top-48 h-[440px] w-[440px]" aria-hidden="true" />
        <div className="relative flex items-center gap-3">
          <BrandMark />
          <span className="text-lg font-extrabold text-white">Ancedhub Digital</span>
        </div>
        <div className="relative">
          <p className="text-[clamp(30px,3.4vw,42px)] font-extrabold leading-[1.06] tracking-[-0.03em] text-white">Every lead, booking and page, in one place.</p>
          <p className="mt-4 max-w-[460px] text-[17px] leading-relaxed text-muted">Your website&apos;s admin. See who got in touch, manage booked calls and update your content without code.</p>
        </div>
        <p className="relative text-[13px] text-subtle">Protected area.</p>
      </div>
      <div className="flex min-w-0 flex-[1_1_480px] items-center justify-center px-[4%] py-12">
        <div className="card w-full max-w-[420px] p-9">
          <h1 className="mb-6 text-[26px] font-extrabold text-head">{title}</h1>
          {children}
        </div>
      </div>
    </div>
  );
}
