import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <main className="min-h-[100svh] bg-[#f4f3ef] text-black flex items-center justify-center px-6">
      <div className="max-w-md w-full rounded-2xl border border-black/[0.08] bg-white p-7 sm:p-8 shadow-sm">
        <p className="font-code text-[11px] uppercase tracking-[0.14em] text-[#d97706] mb-2">
          404 · Not Found
        </p>
        <h1 className="font-editorial text-3xl sm:text-4xl tracking-[-0.025em] mb-2.5 text-black">
          This page doesn&apos;t exist.
        </h1>
        <p className="font-body text-sm text-black/65 leading-relaxed mb-6">
          The link may have moved or been typed incorrectly. Jump back to Shaurya Tiwari&apos;s portfolio or studio archive below.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/"
            className="rounded-full bg-black text-white px-5 py-2 font-body text-xs font-medium hover:bg-[#FB9C28] hover:text-black transition-colors"
          >
            Back to Portfolio
          </Link>
          <Link
            href="/artworks"
            className="rounded-full border border-black/15 px-4 py-2 font-body text-xs font-medium text-black hover:bg-black/5 transition-colors"
          >
            Artworks
          </Link>
          <Link
            href="/articles"
            className="font-code text-xs text-black/55 underline underline-offset-4 hover:text-black"
          >
            Articles
          </Link>
        </div>
      </div>
    </main>
  );
}
