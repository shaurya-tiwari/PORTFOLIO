"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Cursor } from "@/components/shared/cursor";
import BentoGallery from "@/components/BentoGallery";
import type { FolderGroup } from "@/app/api/cloudinary/images/route";

// ──────────────────────────────────────────────────────────────────────────────
// Props
// ──────────────────────────────────────────────────────────────────────────────
interface ArtworksClientProps {
  groups: FolderGroup[];
  totalImages: number;
}

// ──────────────────────────────────────────────────────────────────────────────
// Folder Section — heading in Pastamore + orange, gallery below
// ──────────────────────────────────────────────────────────────────────────────
function FolderSection({ group, index }: { group: FolderGroup; index: number }) {
  return (
    <motion.section
      key={group.folder}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="mb-24"
      aria-label={group.displayName}
    >
      {/* Folder heading — Pastamore font, orange color */}
      <div className="mb-8 pb-4 border-b border-black/[0.07]">
        <p className="font-mono uppercase text-black/30 tracking-[0.3em] mb-2"
          style={{ fontSize: "clamp(0.42rem, 0.75vw, 0.58rem)" }}>
          {group.images.length} piece{group.images.length !== 1 ? "s" : ""}
        </p>
        <h2
          className="font-pastamore leading-none"
          style={{
            fontSize: "clamp(3rem, 8vw, 7rem)",
            color: "#f78a06",
            letterSpacing: "-0.01em",
          }}
        >
          {group.displayName}
          <span style={{ color: "#1a1a1a" }}>.</span>
        </h2>
      </div>

      {/* Bento grid of images for this folder */}
      <BentoGallery images={group.images} />
    </motion.section>
  );
}

// ──────────────────────────────────────────────────────────────────────────────
// Main Client Component
// ──────────────────────────────────────────────────────────────────────────────
export default function ArtworksClient({ groups, totalImages }: ArtworksClientProps) {
  return (
    <div
      className="bg-white text-black min-h-[100svh] relative selection:bg-[#f78a06] selection:text-white"
      style={{ overflowX: "clip" }}
    >
      <Cursor />

      {/* Concentric ring decoration — matches main page */}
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

      {/* ── Back nav ── */}
      <nav className="fixed top-0 left-0 w-full p-6 md:p-10 z-50 pointer-events-none">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-black hover:text-[#f78a06] transition-colors pointer-events-auto font-medium"
        >
          <ArrowLeft size={20} />
          <span>Back to Home</span>
        </Link>
      </nav>

      {/* ── Main Content ── */}
      <main className="relative z-10 max-w-6xl mx-auto px-6 md:px-12 pt-32 pb-24">

        {/* Page header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-20"
        >
          <h1
            className="font-pastamore leading-none mb-6"
            style={{ fontSize: "clamp(5rem, 14vw, 11rem)", letterSpacing: "-0.02em" }}
          >
            Artworks<span style={{ color: "#f78a06" }}>.</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-500 max-w-2xl leading-relaxed">
            Sketches, paintings &amp; digital art —{" "}
            <span className="font-semibold text-black">{totalImages} pieces</span> across{" "}
            <span className="font-semibold text-black">{groups.length} collections</span>.
          </p>

          {/* Collection index pills */}
          {groups.length > 0 && (
            <div className="flex flex-wrap gap-3 mt-6">
              {groups.map((g) => (
                <a
                  key={g.folder}
                  href={`#section-${g.folder.replace(/\s+/g, "-")}`}
                  className="inline-flex items-center gap-1.5 font-mono uppercase tracking-widest text-black/40 hover:text-[#f78a06] transition-colors"
                  style={{ fontSize: "clamp(0.5rem, 0.8vw, 0.65rem)" }}
                >
                  <span
                    className="inline-block w-1.5 h-1.5 rounded-full bg-[#f78a06]"
                    aria-hidden="true"
                  />
                  {g.displayName}
                </a>
              ))}
            </div>
          )}
        </motion.div>

        {/* ── Folder sections ── */}
        {groups.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 gap-4 text-center">
            <span style={{ fontSize: "3rem" }}>🖼️</span>
            <p className="text-xl font-semibold text-black/50">No artworks yet</p>
            <p className="text-sm text-black/30 max-w-sm">
              Upload images into one of the 5 Cloudinary folders and they will appear here automatically.
            </p>
          </div>
        ) : (
          <div id="gallery-start">
            {groups.map((group, i) => (
              <div
                key={group.folder}
                id={`section-${group.folder.replace(/\s+/g, "-")}`}
              >
                <FolderSection group={group} index={i} />
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
