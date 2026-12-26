"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Cursor } from "@/components/shared/cursor";
import { Highlighter } from "@/components/ui/highlighter";
import { GSAP_EASE, gsap, prefersReducedMotion, registerGsap } from "@/lib/gsap";
import { toDisplayName, toSectionId } from "@/lib/cloudinary-types";

// ──────────────────────────────────────────────────────────────────────────────
// ArtworksLayout — gallery shell styled in the main portfolio's light editorial
// system (#f4f3ef -> #ffffff -> #e9eae3, frosted glass nav, hairline craft).
// ──────────────────────────────────────────────────────────────────────────────
export default function ArtworksLayout({
  children,
  folders,
}: {
  children: ReactNode;
  folders: string[];
}) {
  const shellRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGsap();
    const shell = shellRef.current;
    if (!shell || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.06 });

      tl.fromTo(
        ".art-nav-pill",
        { y: -10, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, ease: GSAP_EASE.editorial }
      )
        .fromTo(
          ".art-eyebrow",
          { y: 8, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.45, ease: GSAP_EASE.settle },
          0.08
        )
        .fromTo(
          ".art-hero-title",
          { yPercent: 105, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.78, ease: GSAP_EASE.editorial },
          0.12
        )
        .fromTo(
          ".art-hero-sub",
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: GSAP_EASE.settle },
          0.26
        )
        .fromTo(
          ".art-chip",
          { y: 8, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4, stagger: 0.04, ease: GSAP_EASE.settle },
          0.32
        );
    }, shell);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={shellRef}
      style={{
        overflowX: "clip",
        background:
          "linear-gradient(180deg, #f4f3ef 0%, #ffffff 22%, #faf9f6 72%, #e9eae3 100%)",
      }}
      className="text-[#121212] min-h-[100svh] relative font-body selection:bg-[#FB9C28]/30 selection:text-black"
    >
      <Cursor />

      {/* ── Top Frosted Pill Navigation Bar ── */}
      <nav
        aria-label="Gallery navigation"
        className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 md:px-12 pt-3 sm:pt-5 pointer-events-none"
      >
        <div className="mx-auto max-w-7xl flex items-center justify-between gap-2.5">
          <Link
            href="/"
            style={{
              backdropFilter: "blur(10px) saturate(1.3)",
              WebkitBackdropFilter: "blur(10px) saturate(1.3)",
            }}
            className="art-nav-pill pointer-events-auto group inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-white/75 px-3.5 py-1.5 sm:px-4 sm:py-2 font-body text-xs font-medium text-black shadow-[0_6px_22px_-10px_rgba(0,0,0,0.12),inset_0_1px_0_rgba(255,255,255,0.9)] hover:border-black/25 hover:text-[#d97706] transition-colors"
          >
            <ArrowLeft
              size={14}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:-translate-x-0.5"
            />
            <span>Back to Home</span>
          </Link>

          {/* Compact frosted quick-jump bar on tablet/desktop */}
          {folders.length > 0 && (
            <div
              style={{
                backdropFilter: "blur(10px) saturate(1.3)",
                WebkitBackdropFilter: "blur(10px) saturate(1.3)",
              }}
              className="art-nav-pill pointer-events-auto hidden md:flex items-center gap-1 rounded-full border border-black/[0.08] bg-white/70 px-2 py-1 shadow-[0_6px_22px_-10px_rgba(0,0,0,0.1),inset_0_1px_0_rgba(255,255,255,0.9)] max-w-[68%] overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
            >
              {folders.map((folder) => (
                <a
                  key={folder}
                  href={`#${toSectionId(folder)}`}
                  className="shrink-0 whitespace-nowrap rounded-full px-3 py-1 font-code text-[11px] text-black/60 hover:bg-white hover:text-black transition-colors"
                >
                  {toDisplayName(folder)}
                </a>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* ── Main Content ── */}
      <main className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 md:px-12 pt-24 sm:pt-28 md:pt-32 pb-16 sm:pb-24">
        {/* Editorial Intro Header */}
        <header className="relative pb-8 sm:pb-12 mb-10 sm:mb-14 border-b border-black/[0.08]">
          {/* Subtle fine-line ink orbit echoing main portfolio */}
          <svg
            aria-hidden="true"
            viewBox="0 0 260 220"
            className="pointer-events-none hidden md:block absolute right-0 -top-4 w-[195px] opacity-[0.15]"
            fill="none"
          >
            <circle cx="150" cy="110" r="88" stroke="#111111" strokeWidth="0.9" strokeDasharray="3 5" />
            <circle cx="150" cy="110" r="54" stroke="#FB9C28" strokeWidth="1" />
            <path
              d="M25 182 C84 128 130 68 228 38"
              stroke="#111111"
              strokeWidth="1"
            />
          </svg>

          <p className="art-eyebrow font-code text-[10.5px] sm:text-[11px] uppercase tracking-[0.16em] text-black/45 mb-2.5 sm:mb-3">
            Studio Archive · Shaurya Tiwari
          </p>

          <div className="overflow-hidden pb-1">
            <h1 className="art-hero-title font-body font-bold tracking-[-0.045em] leading-[0.98] text-black text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem]">
              Artworks
            </h1>
          </div>

          <p className="art-hero-sub mt-3 sm:mt-4 font-editorial text-xl sm:text-2xl md:text-[1.75rem] tracking-[-0.02em] leading-[1.25] text-black/80 max-w-2xl">
            Pencil sketches &amp; studies in{" "}
            <Highlighter color="neon" delay={150}>
              graphite, charcoal
            </Highlighter>
            , mythology, and form.
          </p>

          {/* Compact mobile/tablet + index row below title */}
          {folders.length > 0 && (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-6 sm:mt-7">
              {folders.map((folder, i) => (
                <a
                  key={folder}
                  href={`#${toSectionId(folder)}`}
                  className="art-chip group inline-flex items-center gap-1.5 font-code text-[11px] sm:text-xs text-black/60 hover:text-black transition-colors"
                >
                  <span className="text-[#d97706] font-medium tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="border-b border-transparent group-hover:border-black/40 transition-colors">
                    {toDisplayName(folder)}
                  </span>
                </a>
              ))}
            </div>
          )}
        </header>

        {/* Streamed folder sections (children wrapped in Suspense) */}
        {children}

        {/* Closing strip */}
        <footer className="mt-12 sm:mt-16 pt-6 border-t border-black/[0.08] flex flex-wrap items-center justify-between gap-4 text-xs text-black/50">
          <span className="font-code text-[11px]">
            Shaurya Tiwari · Studio Archive
          </span>
          <div className="flex items-center gap-5 font-body font-medium text-black/75">
            <Link href="/" className="hover:text-[#d97706] transition-colors">
              Portfolio
            </Link>
            <Link href="/articles" className="hover:text-[#d97706] transition-colors">
              Articles
            </Link>
            <button
              type="button"
              onClick={() =>
                window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" })
              }
              className="underline underline-offset-4 hover:text-black transition-colors"
            >
              Back to top
            </button>
          </div>
        </footer>
      </main>
    </div>
  );
}
