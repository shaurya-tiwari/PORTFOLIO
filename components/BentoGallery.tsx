"use client";

import { useEffect, useState, useCallback } from "react";
import Image, { type ImageLoaderProps } from "next/image";
import type { CloudinaryImage } from "@/lib/cloudinary-types";
import "./BentoGallery.css";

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
// Lightbox Component
// ──────────────────────────────────────────────────────────────────────────────
function Lightbox({
  images,
  index,
  collectionName,
  onClose,
}: {
  images: CloudinaryImage[];
  index: number;
  collectionName?: string;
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
      aria-label={capitalize(img.display_name)}
    >
      <button
        type="button"
        aria-label="Close artwork lightbox"
        className="lb-close"
        onClick={onClose}
      >
        ✕
      </button>
      <div className="lb-counter">
        {safeIndex + 1} / {images.length}
      </div>
      <button
        type="button"
        aria-label="Previous artwork"
        className="lb-nav lb-prev"
        onClick={(e) => {
          e.stopPropagation();
          prev();
        }}
      >
        ‹
      </button>

      <div className="lb-img-wrap" onClick={(e) => e.stopPropagation()}>
        {!loaded && (
          <div className="lb-spinner">
            <div className="lb-spinner-ring" />
          </div>
        )}
        <Image
          key={img.secure_url}
          loader={cloudinaryLoader}
          src={img.secure_url}
          alt={
            collectionName
              ? `${capitalize(img.display_name)} — ${collectionName} artwork by Shaurya Tiwari`
              : `${capitalize(img.display_name)} — artwork by Shaurya Tiwari`
          }
          width={img.width}
          height={img.height}
          className={`lb-img ${loaded ? "lb-img--loaded" : ""}`}
          onLoad={() => setLoadedSrc(img.secure_url)}
          onError={() => setLoadedSrc(img.secure_url)}
          priority
          quality={90}
          sizes="(max-width: 768px) 95vw, 90vw"
        />
        <div className="lb-meta">
          <span className="lb-name">{capitalize(img.display_name)}</span>
          <span className="lb-details">
            {img.width} × {img.height} &nbsp;·&nbsp; {formatBytes(img.bytes)}
          </span>
        </div>
      </div>

      <button
        type="button"
        aria-label="Next artwork"
        className="lb-nav lb-next"
        onClick={(e) => {
          e.stopPropagation();
          next();
        }}
      >
        ›
      </button>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────────────────────
// Masonry Card (lightweight DOM + capped mobile thumbnail decoding)
// ──────────────────────────────────────────────────────────────────────────────
function MasonryCard({
  image,
  collectionName,
  onClick,
}: {
  image: CloudinaryImage;
  collectionName?: string;
  onClick: () => void;
}) {
  const altText = collectionName
    ? `${capitalize(image.display_name)} — ${collectionName} artwork by Shaurya Tiwari`
    : `${capitalize(image.display_name)} — artwork by Shaurya Tiwari`;

  return (
    <div className="masonry-item">
      <button
        type="button"
        className="masonry-card"
        onClick={onClick}
        aria-label={`Open ${image.display_name}`}
      >
        <Image
          key={image.secure_url}
          loader={cloudinaryLoader}
          src={image.secure_url}
          alt={altText}
          width={image.width}
          height={image.height}
          sizes="(max-width: 640px) 190px, (max-width: 1024px) 340px, 420px"
          className="masonry-img"
          loading="lazy"
          decoding="async"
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
    </div>
  );
}

// ──────────────────────────────────────────────────────────────────────────────
// Main Gallery Component (Exported as BentoGallery for compatibility)
// ──────────────────────────────────────────────────────────────────────────────
export default function BentoGallery({
  images,
  collectionName,
}: {
  images: CloudinaryImage[];
  collectionName?: string;
}) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  if (images.length === 0) {
    return (
      <div className="masonry-empty">
        <div className="masonry-empty-icon">🖼️</div>
        <p className="masonry-empty-text">No artworks yet</p>
        <p className="masonry-empty-sub">
          Upload images to Cloudinary and they will appear here automatically.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="masonry-grid">
        {images.map((img, i) => (
          <MasonryCard
            key={img.public_id}
            image={img}
            collectionName={collectionName}
            onClick={() => setLightboxIndex(i)}
          />
        ))}
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          images={images}
          index={lightboxIndex}
          collectionName={collectionName}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </>
  );
}
