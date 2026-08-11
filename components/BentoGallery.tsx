"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import type { CloudinaryImage } from "@/lib/cloudinary-types";

// ──────────────────────────────────────────────────────────────────────────────
// Types
// ──────────────────────────────────────────────────────────────────────────────
interface BentoGalleryProps {
  images: CloudinaryImage[];
}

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

// ── Smart bento class based on actual image aspect ratio ──────────────────
// Portrait (tall drawings) → bento-tall (col-span-1 row-span-2)
// Very portrait (ratio > 1.8) → bento-tall at double width (bento-tall-lg)
// Landscape → bento-wide (col-span-2 row-span-1)
// Very landscape (ratio > 2.2) or large → bento-lg (col-span-2 row-span-2)
// Square-ish → bento-sm (col-span-1 row-span-1)
// First image always gets bento-lg as the hero card
function getBentoClass(image: { width: number; height: number }, index: number): string {
  if (index === 0) return "bento-lg"; // first card always hero-sized

  const ratio = image.width / image.height;

  if (ratio < 0.6) return "bento-tall";  // portrait — col1 row2
  if (ratio < 0.85) return "bento-sm";  // slightly portrait — small cell
  if (ratio < 1.2) return "bento-sm";   // square-ish — small
  if (ratio < 1.8) return "bento-wide"; // landscape — col2 row1
  return "bento-lg";                     // very wide — col2 row2
}

// ──────────────────────────────────────────────────────────────────────────────
// Lightbox Component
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
  const [loaded, setLoaded] = useState(false);

  const prev = useCallback(() => {
    setLoaded(false);
    setCurrent((c) => (c - 1 + images.length) % images.length);
  }, [images.length]);

  const next = useCallback(() => {
    setLoaded(false);
    setCurrent((c) => (c + 1) % images.length);
  }, [images.length]);

  useEffect(() => {
    setLoaded(false);
  }, [current]);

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

  // ── History API: push a fake entry so mobile "back" closes the lightbox
  // instead of navigating away from the artworks page.
  // Same pattern used by Instagram, Pinterest, Google Photos.
  useEffect(() => {
    // // Track whether this lightbox was closed by the back button.
    // // If true, history is already popped — don't call history.back() in cleanup.
    // let closedByBack = false;

    // history.pushState({ lightbox: true }, "");

    // const handlePopState = () => {
    //   closedByBack = true;
    //   onClose();
    // };

    // window.addEventListener("popstate", handlePopState);
    // return () => {
    //   window.removeEventListener("popstate", handlePopState);
    //   // Only pop the fake entry if the user didn't already hit back.
    //   // (If they hit back, the entry is already gone — calling history.back()
    //   // again would navigate away from the artworks page.)
    //   if (!closedByBack && history.state?.lightbox) {
    //     history.back();
    //   }
    // };
  }, [onClose]);


  const img = images[current];

  return (
    <div
      className="bento-lightbox-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Image viewer: ${img.display_name}`}
    >
      {/* Close */}
      <button
        className="bento-lb-close"
        onClick={onClose}
        aria-label="Close lightbox"
      >
        ✕
      </button>

      {/* Counter */}
      <div className="bento-lb-counter">
        {current + 1} / {images.length}
      </div>

      {/* Prev */}
      <button
        className="bento-lb-nav bento-lb-prev"
        onClick={(e) => { e.stopPropagation(); prev(); }}
        aria-label="Previous image"
      >
        ‹
      </button>

      {/* Image */}
      <div
        className="bento-lb-img-wrap"
        onClick={(e) => e.stopPropagation()}
      >
        {!loaded && (
          <div className="bento-lb-spinner" aria-hidden="true">
            <div className="bento-lb-spinner-ring" />
          </div>
        )}
        <Image
          key={img.public_id}
          src={img.secure_url}
          alt={img.display_name}
          width={img.width}
          height={img.height}
          className={`bento-lb-img ${loaded ? "bento-lb-img--loaded" : ""}`}
          onLoad={() => setLoaded(true)}
          priority
          quality={90}
          sizes="(max-width: 768px) 100vw, 90vw"
        />
        <div className="bento-lb-meta">
          <span className="bento-lb-name">{capitalize(img.display_name)}</span>
          <span className="bento-lb-details">
            {img.width} × {img.height} &nbsp;·&nbsp; {formatBytes(img.bytes)}
          </span>
        </div>
      </div>

      {/* Next */}
      <button
        className="bento-lb-nav bento-lb-next"
        onClick={(e) => { e.stopPropagation(); next(); }}
        aria-label="Next image"
      >
        ›
      </button>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────────────────────
// Bento Card
// ──────────────────────────────────────────────────────────────────────────────
function BentoCard({
  image,
  index,
  onClick,
}: {
  image: CloudinaryImage;
  index: number;
  onClick: () => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <button
      ref={ref}
      className={`bento-card ${getBentoClass(image, index)} ${visible ? "bento-card--visible" : ""}`}
      style={{ "--delay": `${(index % 6) * 80}ms` } as React.CSSProperties}
      onClick={onClick}
      aria-label={`Open ${image.display_name}`}
    >
      <div className="bento-card-img-wrap">
        <Image
          src={image.secure_url}
          alt={image.display_name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="bento-card-img"
          quality={75}
        />
      </div>

      {/* Hover overlay */}
      <div className="bento-card-overlay" aria-hidden="true">
        <div className="bento-card-overlay-inner">
          <span className="bento-card-title">{capitalize(image.display_name)}</span>
          <div className="bento-card-badges">
            <span className="bento-badge bento-badge--dim">
              {image.width} × {image.height}
            </span>
          </div>
        </div>
      </div>
    </button>
  );
}

// ──────────────────────────────────────────────────────────────────────────────
// Main Gallery Component
// ──────────────────────────────────────────────────────────────────────────────
export default function BentoGallery({ images }: BentoGalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  if (images.length === 0) {
    return (
      <div className="bento-empty">
        <div className="bento-empty-icon">🖼️</div>
        <p className="bento-empty-text">No artworks yet</p>
        <p className="bento-empty-sub">Upload images to Cloudinary and they will appear here automatically.</p>
      </div>
    );
  }

  return (
    <>
      <div className="bento-grid" role="list" aria-label="Artwork gallery">
        {images.map((img, i) => (
          <BentoCard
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
        /* ── Grid ────────────────────────────────────────── */
        .bento-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          grid-auto-rows: 280px;
          gap: 12px;
          padding: 0;
          width: 100%;
        }
        @media (max-width: 1024px) {
          .bento-grid { grid-template-columns: repeat(3, 1fr); grid-auto-rows: 220px; }
        }
        @media (max-width: 640px) {
          .bento-grid { grid-template-columns: repeat(2, 1fr); grid-auto-rows: 190px; gap: 8px; }
        }

        /* Bento pattern classes */
        .bento-lg   { grid-column: span 2; grid-row: span 2; }
        .bento-sm   { grid-column: span 1; grid-row: span 1; }
        .bento-tall { grid-column: span 1; grid-row: span 2; }
        .bento-wide { grid-column: span 2; grid-row: span 1; }

        @media (max-width: 640px) {
          .bento-lg   { grid-column: span 2; grid-row: span 2; }
          .bento-tall { grid-column: span 1; grid-row: span 1; }
          .bento-wide { grid-column: span 2; grid-row: span 1; }
        }

        /* ── Card ────────────────────────────────────────── */
        .bento-card {
          position: relative;
          border-radius: 14px;
          overflow: hidden;
          cursor: pointer;
          border: 1px solid rgba(0,0,0,0.08);
          padding: 0;
          background: #f5f5f5;
          opacity: 0;
          transform: translateY(24px) scale(0.97);
          transition:
            opacity 0.55s ease var(--delay, 0ms),
            transform 0.55s ease var(--delay, 0ms),
            box-shadow 0.3s ease,
            border-color 0.3s ease;
        }
        .bento-card--visible {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
        .bento-card:hover {
          border-color: rgba(247, 138, 6, 0.4);
          box-shadow: 0 8px 30px rgba(0,0,0,0.06);
          z-index: 2;
        }
        .bento-card:focus-visible {
          outline: 2px solid #f78a06;
          outline-offset: 3px;
        }

        .bento-card-img-wrap {
          position: absolute;
          inset: 0;
        }
        .bento-card-img {
          object-fit: cover;
          transition: transform 0.5s ease;
        }
        .bento-card:hover .bento-card-img {
          transform: scale(1.05);
        }

        /* ── Hover overlay ────────────────────────────────── */
        .bento-card-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to top,
            rgba(0,0,0,0.75) 0%,
            rgba(0,0,0,0.2) 50%,
            transparent 100%
          );
          opacity: 1;
          transition: opacity 0.3s ease;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 16px;
        }
        .bento-card:hover .bento-card-overlay {
          opacity: 0;
        }
        .bento-card-overlay-inner {
          display: flex;
          flex-direction: column;
          gap: 6px;
          transform: translateY(0);
          transition: transform 0.3s ease;
        }
        .bento-card:hover .bento-card-overlay-inner {
          transform: translateY(6px);
        }
        .bento-card-title {
          font-family: var(--font-plus-jakarta, system-ui, sans-serif);
          font-size: 0.9rem;
          font-weight: 600;
          color: #fff;
          text-align: left;
          text-shadow: 0 1px 4px rgba(0,0,0,0.6);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .bento-card-badges {
          display: flex;
          gap: 6px;
          flex-wrap: wrap;
        }
        .bento-badge {
          font-family: var(--font-plus-jakarta, system-ui, sans-serif);
          font-size: 0.6rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          padding: 2px 8px;
          border-radius: 100px;
          text-transform: uppercase;
        }
        .bento-badge--format {
          background: rgba(247, 138, 6, 0.9);
          color: #fff;
        }
        .bento-badge--dim {
          background: rgba(255,255,255,0.18);
          color: rgba(255,255,255,0.9);
          backdrop-filter: blur(4px);
        }
        .bento-card-zoom-icon {
          position: absolute;
          top: 14px;
          right: 14px;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: rgba(247, 138, 6, 0.9);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          opacity: 0;
          transform: scale(0.7);
          transition: opacity 0.3s ease, transform 0.3s ease;
        }
        .bento-card:hover .bento-card-zoom-icon {
          opacity: 1;
          transform: scale(1);
        }

        /* ── Empty state ──────────────────────────────────── */
        .bento-empty {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 80px 24px;
          gap: 12px;
        }
        .bento-empty-icon { font-size: 3rem; }
        .bento-empty-text {
          font-family: var(--font-plus-jakarta, system-ui, sans-serif);
          font-size: 1.2rem;
          font-weight: 600;
          color: rgba(0,0,0,0.5);
          margin: 0;
        }
        .bento-empty-sub {
          font-family: var(--font-plus-jakarta, system-ui, sans-serif);
          font-size: 0.85rem;
          color: rgba(0,0,0,0.3);
          margin: 0;
          text-align: center;
          max-width: 380px;
        }

        /* ── Lightbox ─────────────────────────────────────── */
        .bento-lightbox-overlay {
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
        @keyframes lb-fade-in {
          from { opacity: 0; }
          to   { opacity: 1; }
        }

        .bento-lb-close {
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
          transition: background 0.2s ease, transform 0.2s ease;
          backdrop-filter: blur(8px);
          z-index: 10000;
          line-height: 1;
        }
        .bento-lb-close:hover {
          background: rgba(239,68,68,0.7);
          transform: scale(1.1);
        }

        .bento-lb-counter {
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

        .bento-lb-nav {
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
          transition: background 0.2s ease, transform 0.2s ease;
          backdrop-filter: blur(8px);
          z-index: 10000;
        }
        .bento-lb-nav:hover {
          background: rgba(247, 138, 6, 0.7);
          transform: translateY(-50%) scale(1.08);
        }
        .bento-lb-prev { left: 20px; }
        .bento-lb-next { right: 20px; }

        .bento-lb-img-wrap {
          position: relative;
          max-width: 90vw;
          max-height: 85vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
        }

        .bento-lb-img {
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
        .bento-lb-img--loaded { opacity: 1; }

        .bento-lb-meta {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
        }
        .bento-lb-name {
          font-family: var(--font-plus-jakarta, system-ui, sans-serif);
          font-size: 1rem;
          font-weight: 600;
          color: rgba(255,255,255,0.9);
        }
        .bento-lb-details {
          font-family: var(--font-plus-jakarta, system-ui, sans-serif);
          font-size: 0.75rem;
          color: rgba(255,255,255,0.4);
          letter-spacing: 0.05em;
        }

        .bento-lb-spinner {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .bento-lb-spinner-ring {
          width: 40px;
          height: 40px;
          border: 3px solid rgba(247,138,6,0.2);
          border-top-color: #f78a06;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        @media (max-width: 640px) {
          .bento-lb-nav { display: none; }
        }
      `}</style>
    </>
  );
}
