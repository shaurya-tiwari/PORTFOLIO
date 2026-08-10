"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Cursor } from "@/components/shared/cursor";
import { ARTWORK_FOLDERS } from "@/lib/cloudinary-types";
import { toDisplayName } from "@/lib/cloudinary-types";
import type { ReactNode } from "react";


// ──────────────────────────────────────────────────────────────────────────────
// ArtworksLayout — The page shell that renders INSTANTLY (no data fetching).
// Children (folder sections wrapped in Suspense) stream in progressively.
// ──────────────────────────────────────────────────────────────────────────────
export default function ArtworksLayout({ children }: { children: ReactNode }) {
  return (
    <div
      className="bg-white text-black min-h-[100svh] relative selection:bg-[#f78a06] selection:text-white"
      style={{ overflowX: "clip" }}
    >
      <Cursor />

      {/* Concentric ring decoration */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        {[140, 280, 420, 560, 700, 840].map((r) => (
          <circle
            key={r}
            cx="50%"
            cy="50%"
            r={r}
            fill="none"
            stroke="black"
            strokeWidth="0.5"
            style={{ opacity: 0.035 }}
          />
        ))}
      </svg>

      {/* Back nav */}
      <nav className="fixed top-0 left-0 w-full p-6 md:p-10 z-50 pointer-events-none">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-black hover:text-[#f78a06] transition-colors pointer-events-auto font-medium"
        >
          <ArrowLeft size={20} />
          <span>Back to Home</span>
        </Link>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 max-w-6xl mx-auto px-6 md:px-12 pt-32 pb-24">
        {/* Page header — instant, no data needed */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-20"
        >
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
            Artworks <span className="text-[#f78a06]">.</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-500 max-w-2xl leading-relaxed">
            Sketches, paintings &amp; digital art across{" "}
            <span className="font-semibold text-black">{ARTWORK_FOLDERS.length} collections</span>.
          </p>

          {/* Collection index pills */}
          <div className="flex flex-wrap gap-3 mt-6">
            {ARTWORK_FOLDERS.map((folder) => (
              <a
                key={folder}
                href={`#section-${folder.replace(/\s+/g, "-")}`}
                className="inline-flex items-center gap-1.5 font-mono uppercase tracking-widest text-black/40 hover:text-[#f78a06] transition-colors"
                style={{ fontSize: "clamp(0.5rem, 0.8vw, 0.65rem)" }}
              >
                <span
                  className="inline-block w-1.5 h-1.5 rounded-full bg-[#f78a06]"
                  aria-hidden="true"
                />
                {toDisplayName(folder)}
              </a>
            ))}
          </div>
        </motion.div>

        {/* Streamed folder sections (children wrapped in Suspense) */}
        {children}
      </main>
    </div>
  );
}
