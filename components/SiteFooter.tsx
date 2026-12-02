import Link from "next/link";
import { SITE, type Contact } from "@/lib/site";

export default function SiteFooter({ contact }: { contact: Contact }) {
  const year = new Date().getFullYear();
  const linkCls = "text-mist-2 no-underline hover:text-white";
  return (
    <footer className="bg-navy px-[5%] pb-8 pt-14 text-mist-2">
      <div className="wrap flex flex-wrap justify-between gap-10">
        <div className="max-w-[340px] flex-[1_1_300px]">
          <div className="flex items-center gap-3">
            <img src="/ah-mark-gold.svg" alt="" width={36} height={30} className="h-[30px] w-9" />
            <span className="text-[17px] font-extrabold text-white">Ancedhub Digital</span>
          </div>
          <p className="mt-3.5 text-[14.5px] leading-relaxed">
            Business automation and websites for growing businesses, delivered remotely to clients worldwide.
          </p>
        </div>
        <div className="flex flex-wrap gap-14 text-[14.5px]">
          <div className="flex flex-col gap-2.5">
            <span className="font-bold text-white">Explore</span>
            <Link className={linkCls} href="/">Home</Link>
            <Link className={linkCls} href="/solutions">Solutions</Link>
            <Link className={linkCls} href="/demos">Live demos</Link>
            <Link className={linkCls} href="/work">Our work</Link>
            <Link className={linkCls} href="/websites">Websites</Link>
            <Link className={linkCls} href="/insights">Insights</Link>
            <Link className={linkCls} href="/about">About</Link>
          </div>
          <div className="flex flex-col gap-2.5">
            <span className="font-bold text-white">Get started</span>
            <Link className={linkCls} href="/book">Book a free review</Link>
            <Link className={linkCls} href="/book#cost-check">Manual work cost calculator</Link>
            <a className={linkCls} href={contact.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          </div>
          <div className="flex flex-col gap-2.5">
            <span className="font-bold text-white">Contact</span>
            <a className={linkCls} href={`mailto:${contact.email}`}>{contact.email}</a>
            <a className={linkCls} href={SITE.phoneHref}>{SITE.phone}</a>
            <a className={linkCls} href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <address className="max-w-[230px] not-italic leading-relaxed">
              Ancedhub Digital, {SITE.address}
            </address>
          </div>
        </div>
      </div>
      <div className="wrap mt-10 flex flex-wrap justify-between gap-3 border-t border-navy-line pt-5 text-[13px] text-[#8FA6CC]">
        <p>© {year} Ancedhub Digital. {SITE.registration}</p>
        <Link href="/privacy" className="text-[#8FA6CC] no-underline hover:text-white">Privacy policy</Link>
      </div>
    </footer>
  );
}
