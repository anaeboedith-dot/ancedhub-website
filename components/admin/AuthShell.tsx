export default function AuthShell({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-wrap">
      <div className="flex min-w-0 flex-[1_1_480px] flex-col justify-between gap-10 bg-navy px-[6%] py-14">
        <div className="flex items-center gap-3">
          <img src="/ah-mark-gold.svg" alt="" width={40} height={34} className="h-[34px] w-10" />
          <span className="text-lg font-extrabold text-white">Ancedhub Digital</span>
        </div>
        <div>
          <p className="text-[clamp(30px,3.4vw,40px)] font-extrabold leading-tight text-white">Every lead, booking and page, in one place.</p>
          <p className="mt-4 max-w-[460px] text-[17px] leading-relaxed text-mist-2">Your website&apos;s admin. See who got in touch, manage review calls and update content without code.</p>
        </div>
        <p className="text-[13px] text-[#8FA6CC]">Protected area.</p>
      </div>
      <div className="flex min-w-0 flex-[1_1_480px] items-center justify-center px-[6%] py-12">
        <div className="card w-full max-w-[420px] p-9 shadow-[0_20px_40px_rgba(4,32,77,0.08)]">
          <h1 className="mb-6 text-[26px] font-extrabold text-navy">{title}</h1>
          {children}
        </div>
      </div>
    </div>
  );
}
