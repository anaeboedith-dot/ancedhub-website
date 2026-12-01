import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-navy px-[5%] py-20 text-center">
      <div className="max-w-[560px]">
        <img src="/ah-mark-gold.svg" alt="" width={64} height={54} className="mx-auto h-[54px] w-16" />
        <p className="eyebrow-light mt-8">Page not found</p>
        <h1 className="h1-page mt-3 text-white">This page has moved, or never existed.</h1>
        <p className="lead mt-4 text-mist">Everything else is right where you left it.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn btn-gold">Go to the home page</Link>
          <Link href="/book" className="btn btn-ghost-light">Book a free review</Link>
        </div>
      </div>
    </main>
  );
}
