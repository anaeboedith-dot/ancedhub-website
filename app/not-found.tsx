import Link from "next/link";
import { BrandMark } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="site">
      <main className="flex min-h-screen items-center justify-center px-[5%] py-20 text-center">
        <div className="glass slab max-w-[620px] px-[clamp(24px,6vw,64px)] py-14">
          <div className="flex justify-center"><BrandMark size={56} /></div>
          <p className="eyebrow mt-8">Page not found</p>
          <h1 className="h1-page mt-4">This page has moved, or never existed.</h1>
          <p className="lead mt-4">Everything else is right where you left it.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/" className="btn btn-navy">Go to the home page</Link>
            <Link href="/book" className="btn btn-ghost">Book a free review</Link>
          </div>
        </div>
      </main>
    </div>
  );
}
