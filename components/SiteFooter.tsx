import Link from "next/link";
import { SITE, type Contact } from "@/lib/site";
import { BrandMark } from "./ui";

export default function SiteFooter({ contact }: { contact: Contact }) {
  const year = new Date().getFullYear();
  const linkCls = "text-muted no-underline transition-colors hover:text-white";
  return (
    <footer className="px-[5%] pb-8">
      <div className="wrap panel-navy slab px-[clamp(24px,4vw,48px)] py-12">
        <div className="flex flex-wrap justify-between gap-10">
          <div className="max-w-[340px] flex-[1_1_300px]">
            <div className="flex items-center gap-3">
              <BrandMark size={36} />
              <span className="text-[17px] font-extrabold text-white">Ancedhub Digital</span>
            </div>
            <p className="mt-4 text-[14.5px] leading-relaxed text-muted">
              Business automation, software setup and websites for growing businesses, delivered remotely to clients worldwide.
            </p>
          </div>
          <div className="flex flex-wrap gap-14 text-[14.5px]">
            <div className="flex flex-col gap-2.5">
              <span className="font-bold text-white">Explore</span>
              <Link className={linkCls} href="/">Home</Link>
              <Link className={linkCls} href="/services">Services</Link>
              <Link className={linkCls} href="/websites">Websites</Link>
              <Link className={linkCls} href="/demos">Live demos</Link>
              <Link className={linkCls} href="/work">Our work</Link>
              <Link className={linkCls} href="/blog">Blog</Link>
              <Link className={linkCls} href="/about">About</Link>
            </div>
            <div className="flex flex-col gap-2.5">
              <span className="font-bold text-white">Get started</span>
              <Link className={linkCls} href="/book">Book a free call</Link>
              <Link className={linkCls} href="/book#cost-check">What manual work costs you</Link>
              <a className={linkCls} href={contact.whatsapp} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
            </div>
            <div className="flex flex-col gap-2.5">
              <span className="font-bold text-white">Contact</span>
              <a className={linkCls} href={`mailto:${contact.email}`}>{contact.email}</a>
              <a className={linkCls} href={SITE.phoneHref}>{SITE.phone}</a>
              <a className={linkCls} href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <address className="max-w-[230px] not-italic leading-relaxed text-muted">
                Ancedhub Digital, {SITE.address}
              </address>
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap justify-between gap-3 border-t border-white/10 pt-5 text-[13px] text-subtle">
          <p>© {year} Ancedhub Digital. {SITE.registration}</p>
          <Link href="/privacy" className="text-subtle no-underline hover:text-white">Privacy policy</Link>
        </div>
      </div>
    </footer>
  );
}
