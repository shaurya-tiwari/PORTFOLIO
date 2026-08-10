"use client";

import { motion } from "framer-motion";
import BentoGallery from "@/components/BentoGallery";
import type { CloudinaryImage } from "@/lib/cloudinary-types";

// ──────────────────────────────────────────────────────────────────────────────
// FolderGallery — Client component for a single folder section.
// Renders the Pastamore heading + bento grid with lightbox.
// ──────────────────────────────────────────────────────────────────────────────
export default function FolderGallery({
  displayName,
  images,
  index,
}: {
  folder: string;
  displayName: string;
  images: CloudinaryImage[];
  index: number;
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="mb-24"
      aria-label={displayName}
    >
      {/* Folder heading — Pastamore font, orange color */}
      <div className="mb-8 pb-4 border-b border-black/[0.07]">
        <p
          className="font-mono uppercase text-black/30 tracking-[0.3em] mb-2"
          style={{ fontSize: "clamp(0.42rem, 0.75vw, 0.58rem)" }}
        >
          {images.length} piece{images.length !== 1 ? "s" : ""}
        </p>
        <h2
          className="font-pastamore leading-none"
          style={{
            fontSize: "clamp(3rem, 8vw, 7rem)",
            color: "#f78a06",
            letterSpacing: "-0.01em",
          }}
        >
          {displayName}
          <span style={{ color: "#1a1a1a" }}>.</span>
        </h2>
      </div>

      {/* Bento grid */}
      <BentoGallery images={images} />
    </motion.section>
  );
}
