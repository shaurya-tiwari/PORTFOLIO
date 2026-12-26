"use client";

import { useEffect, useRef } from "react";
import BentoGallery from "@/components/BentoGallery";
import type { CloudinaryImage } from "@/lib/cloudinary-types";
import { GSAP_EASE, gsap, prefersReducedMotion, registerGsap } from "@/lib/gsap";

// ──────────────────────────────────────────────────────────────────────────────
// FolderGallery — Section wrapper for each Cloudinary collection in the main
// portfolio's editorial chapter typography (Newsreader + JetBrains Mono).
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
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    registerGsap();
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          delay: Math.min(index * 0.05, 0.2),
          ease: GSAP_EASE.editorial,
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [index]);

  return (
    <section
      ref={sectionRef}
      className="mb-14 sm:mb-20 md:mb-24 scroll-mt-20"
      aria-label={displayName}
    >
      {/* Editorial Chapter Header matching main page hierarchy */}
      <div className="mb-5 sm:mb-7 pb-3 sm:pb-3.5 border-b border-black/[0.1] flex items-baseline justify-between gap-4">
        <div className="flex items-baseline gap-2.5 sm:gap-3.5 min-w-0">
          <span className="font-code text-xs sm:text-[13px] font-semibold text-[#d97706] tabular-nums shrink-0">
            {String(index + 1).padStart(2, "0")}.
          </span>
          <h2 className="font-editorial text-2xl sm:text-4xl md:text-[2.6rem] tracking-[-0.025em] leading-[1.08] text-black truncate">
            {displayName}
          </h2>
        </div>

        <span className="font-code text-[10.5px] sm:text-xs text-black/45 tabular-nums shrink-0">
          {images.length} {images.length === 1 ? "piece" : "pieces"}
        </span>
      </div>

      {/* Responsive Masonry Gallery */}
      <BentoGallery images={images} collectionName={displayName} />
    </section>
  );
}
