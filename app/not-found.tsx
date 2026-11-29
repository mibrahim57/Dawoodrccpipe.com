import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found | Dawood RCC Pipe",
  description: "The page you are looking for could not be found.",
  robots: { index: false, follow: true },
  alternates: { canonical: null }
};

export default function NotFound() {
  return (
    <section className="bg-cream py-24 sm:py-32">
      <div className="wrap text-center">
        <p className="eyebrow">Error 404</p>
        <h1 className="mt-3 font-serif text-[2.6rem] font-bold leading-tight text-ink sm:text-6xl">Page Not Found</h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-muted">
          Sorry, this page doesn&apos;t exist or has moved. Try the homepage or browse our RCC pipes.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn btn-gold px-8">
            Go to Home
          </Link>
          <Link href="/products/" className="btn btn-outline px-8">
            View Products
          </Link>
        </div>
      </div>
    </section>
  );
}
