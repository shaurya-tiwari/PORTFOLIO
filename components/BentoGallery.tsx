"use client";

import { useEffect, useState, useCallback } from "react";
import Image, { type ImageLoaderProps } from "next/image";
import { motion } from "framer-motion";
import type { CloudinaryImage } from "@/lib/cloudinary-types";

// ──────────────────────────────────────────────────────────────────────────────
// Helpers
// ──────────────────────────────────────────────────────────────────────────────
function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function cloudinaryLoader({ src, width, quality }: ImageLoaderProps): string {
  if (!src.includes("res.cloudinary.com")) {
    return src;
  }

  const q = quality ?? 75;
  const clampedWidth = Math.min(Math.max(width, 1), 1600);
  const transform = `f_webp,q_${q},c_limit,w_${clampedWidth}`;

  if (src.includes("/upload/f_webp,q_auto,c_limit,w_1600/")) {
    return src.replace(
      "/upload/f_webp,q_auto,c_limit,w_1600/",
      `/upload/${transform}/`
    );
  }

  return src.replace("/upload/", `/upload/${transform}/`);
}

// ──────────────────────────────────────────────────────────────────────────────
// Lightbox Component (unchanged logic, updated CSS class names)
// ──────────────────────────────────────────────────────────────────────────────
function Lightbox({
  images,
  index,
  onClose,
}: {
  images: CloudinaryImage[];
  index: number;
  onClose: () => void;
}) {
  const [current, setCurrent] = useState(index);
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + images.length) % images.length);
  }, [images.length]);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % images.length);
  }, [images.length]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [onClose, prev, next]);

  const safeIndex = images.length > 0 ? current % images.length : 0;
  const img = images[safeIndex];
  if (!img) return null;
  const loaded = loadedSrc === img.secure_url;

  return (
    <div
      className="lb-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <button className="lb-close" onClick={onClose}>✕</button>
      <div className="lb-counter">{safeIndex + 1} / {images.length}</div>
      <button className="lb-nav lb-prev" onClick={(e) => { e.stopPropagation(); prev(); }}>‹</button>
      
      <div className="lb-img-wrap" onClick={(e) => e.stopPropagation()}>
        {!loaded && (
          <div className="lb-spinner"><div className="lb-spinner-ring" /></div>
        )}
        <Image
          key={img.secure_url}
          loader={cloudinaryLoader}
          src={img.secure_url}
          alt={img.display_name}
          width={img.width}
          height={img.height}
          className={`lb-img ${loaded ? "lb-img--loaded" : ""}`}
          onLoad={() => setLoadedSrc(img.secure_url)}
          onError={() => setLoadedSrc(img.secure_url)}
          priority
          quality={90}
          sizes="(max-width: 768px) 100vw, 90vw"
        />
        <div className="lb-meta">
          <span className="lb-name">{capitalize(img.display_name)}</span>
          <span className="lb-details">
            {img.width} × {img.height} &nbsp;·&nbsp; {formatBytes(img.bytes)}
          </span>
        </div>
      </div>

      <button className="lb-nav lb-next" onClick={(e) => { e.stopPropagation(); next(); }}>›</button>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────────────────────
// Masonry Card (with Framer Motion reveals)
// ──────────────────────────────────────────────────────────────────────────────
function MasonryCard({
  image,
  index,
  onClick,
}: {
  image: CloudinaryImage;
  index: number;
  onClick: () => void;
}) {
  return (
    <motion.div
      className="masonry-item"
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: (index % 4) * 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      <button
        className="masonry-card"
        onClick={onClick}
        aria-label={`Open ${image.display_name}`}
      >
        <Image
          key={image.secure_url}
          loader={cloudinaryLoader}
          src={image.secure_url}
          alt={image.display_name}
          width={image.width}
          height={image.height}
          sizes="(max-width: 640px) 50vw, 33vw"
          className="masonry-img"
          quality={75}
        />

        <div className="masonry-overlay" aria-hidden="true">
          <div className="masonry-overlay-inner">
            <span className="masonry-title">{capitalize(image.display_name)}</span>
            <div className="masonry-badges">
              <span className="masonry-badge">
                {image.width} × {image.height}
              </span>
            </div>
          </div>
        </div>
      </button>
    </motion.div>
  );
}

// ──────────────────────────────────────────────────────────────────────────────
// Main Gallery Component (Exported as BentoGallery for compatibility)
// ──────────────────────────────────────────────────────────────────────────────
export default function BentoGallery({ images }: { images: CloudinaryImage[] }) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  if (images.length === 0) {
    return (
      <div className="masonry-empty">
        <div className="masonry-empty-icon">🖼️</div>
        <p className="masonry-empty-text">No artworks yet</p>
        <p className="masonry-empty-sub">Upload images to Cloudinary and they will appear here automatically.</p>
      </div>
    );
  }

  return (
    <>
      <div className="masonry-grid" role="list">
        {images.map((img, i) => (
          <MasonryCard
            key={img.public_id}
            image={img}
            index={i}
            onClick={() => setLightboxIndex(i)}
          />
        ))}
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          images={images}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}

      <style>{`
        /* ── Masonry Grid ────────────────────────────────── */
        .masonry-grid {
          column-count: 3;
          column-gap: 16px;
          width: 100%;
        }
        @media (max-width: 1024px) {
          .masonry-grid { column-count: 2; }
        }
        @media (max-width: 640px) {
          .masonry-grid { column-count: 2; column-gap: 8px; }
        }

        .masonry-item {
          break-inside: avoid;
          margin-bottom: 16px;
        }
        @media (max-width: 640px) {
          .masonry-item { margin-bottom: 8px; }
        }

        /* ── Hover Dimming Effect ────────────────────────── */
        /* When hovering over the grid, dim all cards slightly */
        .masonry-grid:hover .masonry-card {
          opacity: 0.5;
          filter: grayscale(40%) blur(1px);
        }
        /* Except the one actually being hovered */
        .masonry-grid .masonry-card:hover {
          opacity: 1;
          filter: grayscale(0%) blur(0px);
          transform: scale(1.02);
          z-index: 10;
          box-shadow: 0 20px 40px rgba(0,0,0,0.15);
        }

        /* ── Card ────────────────────────────────────────── */
        .masonry-card:focus-visible,
        .lb-close:focus-visible,
        .lb-nav:focus-visible {
          outline: 2px solid #f78a06;
          outline-offset: 2px;
        }
        .masonry-card:active {
          transform: scale(0.99);
        }
        .masonry-card {
          position: relative;
          display: block;
          width: 100%;
          border-radius: 14px;
          overflow: hidden;
          cursor: pointer;
          background: #f5f5f5;
          padding: 0;
          border: none;
          transform: scale(1);
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .masonry-img {
          width: 100%;
          height: auto;
          display: block;
          object-fit: cover;
          transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .masonry-card:hover .masonry-img {
          transform: scale(1.05);
        }

        /* ── Overlay ─────────────────────────────────────── */
        .masonry-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to top,
            rgba(0,0,0,0.85) 0%,
            rgba(0,0,0,0.3) 40%,
            transparent 100%
          );
          opacity: 0;
          transition: opacity 0.4s ease;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 20px;
        }
        .masonry-card:hover .masonry-overlay {
          opacity: 1;
        }
        .masonry-overlay-inner {
          display: flex;
          flex-direction: column;
          gap: 6px;
          transform: translateY(10px);
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .masonry-card:hover .masonry-overlay-inner {
          transform: translateY(0);
        }
        .masonry-title {
          font-family: var(--font-plus-jakarta, system-ui, sans-serif);
          font-size: 1.1rem;
          font-weight: 600;
          color: #fff;
          text-align: left;
        }
        .masonry-badge {
          font-family: var(--font-plus-jakarta, system-ui, sans-serif);
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          padding: 4px 10px;
          border-radius: 100px;
          background: rgba(255,255,255,0.2);
          color: #fff;
          backdrop-filter: blur(8px);
          text-transform: uppercase;
        }

        /* ── Lightbox ─────────────────────────────────────── */
        .lb-overlay {
          position: fixed;
          inset: 0;
          z-index: 9999;
          background: rgba(0,0,0,0.92);
          backdrop-filter: blur(20px);
          display: flex;
          align-items: center;
          justify-content: center;
          animation: lb-fade-in 0.2s ease;
        }
        @keyframes lb-fade-in { from { opacity: 0; } to { opacity: 1; } }

        .lb-close {
          position: absolute;
          top: 20px;
          right: 24px;
          background: rgba(255,255,255,0.1);
          border: 1px solid rgba(255,255,255,0.15);
          color: #fff;
          font-size: 1.1rem;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
          z-index: 10000;
        }
        .lb-close:hover { background: rgba(239,68,68,0.7); transform: scale(1.1); }

        .lb-counter {
          position: absolute;
          top: 26px;
          left: 50%;
          transform: translateX(-50%);
          font-family: var(--font-plus-jakarta, system-ui, sans-serif);
          font-size: 0.8rem;
          color: rgba(255,255,255,0.5);
          letter-spacing: 0.1em;
          z-index: 10000;
        }

        .lb-nav {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.15);
          color: #fff;
          font-size: 2.5rem;
          line-height: 1;
          width: 52px;
          height: 52px;
          border-radius: 50%;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
          z-index: 10000;
        }
        .lb-nav:hover { background: rgba(247, 138, 6, 0.7); transform: translateY(-50%) scale(1.08); }
        .lb-prev { left: 20px; }
        .lb-next { right: 20px; }
        @media (max-width: 640px) { .lb-nav { display: none; } }

        .lb-img-wrap {
          position: relative;
          max-width: 90vw;
          max-height: 85vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
        }
        .lb-img {
          max-width: 88vw;
          max-height: 78vh;
          width: auto;
          height: auto;
          border-radius: 10px;
          object-fit: contain;
          opacity: 0;
          transition: opacity 0.35s ease;
          box-shadow: 0 24px 80px rgba(0,0,0,0.6);
        }
        .lb-img--loaded { opacity: 1; }

        .lb-meta { display: flex; flex-direction: column; align-items: center; gap: 4px; }
        .lb-name { font-family: var(--font-plus-jakarta, system-ui, sans-serif); font-size: 1rem; font-weight: 600; color: rgba(255,255,255,0.9); }
        .lb-details { font-family: var(--font-plus-jakarta, system-ui, sans-serif); font-size: 0.75rem; color: rgba(255,255,255,0.4); letter-spacing: 0.05em; }

        .lb-spinner { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; }
        .lb-spinner-ring {
          width: 40px; height: 40px; border: 3px solid rgba(247,138,6,0.2);
          border-top-color: #f78a06; border-radius: 50%; animation: spin 0.8s linear infinite;
        }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </>
  );
}
