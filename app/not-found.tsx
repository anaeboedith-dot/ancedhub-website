import Link from "next/link";
import { BrandMark } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="site">
      <main className="flex min-h-screen items-center justify-center px-[5%] py-20 text-center">
        <div className="panel-gold slab max-w-[620px] px-[clamp(24px,6vw,64px)] py-14">
          <div className="flex justify-center"><BrandMark size={56} /></div>
          <p className="eyebrow mt-8">Page not found</p>
          <h1 className="h1-page mt-4">We could not find that page.</h1>
          <p className="lead mt-4">It may have moved to a new address. You can start again from the home page, or book a free call if you were looking for help.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/" className="btn btn-navy">Go to the home page</Link>
            <Link href="/book" className="btn btn-ghost">Book a free call</Link>
          </div>
        </div>
      </main>
    </div>
  );
}
