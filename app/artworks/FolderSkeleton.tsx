"use client";

// ──────────────────────────────────────────────────────────────────────────────
// Animated skeleton placeholder for a folder section while data streams in.
// Matches the bento grid layout so there's no visual jump when real content loads.
// ──────────────────────────────────────────────────────────────────────────────

export default function FolderSkeleton({ name }: { name: string }) {
  return (
    <section className="mb-24 animate-pulse" aria-label={`Loading ${name}`}>
      {/* Heading skeleton — matches Pastamore heading layout */}
      <div className="mb-8 pb-4 border-b border-black/[0.07]">
        <div className="h-3 w-16 rounded bg-black/[0.06] mb-3" />
        <div className="h-16 md:h-24 w-3/4 rounded-lg bg-black/[0.06]" />
      </div>

      {/* Bento grid skeleton */}
      <div className="skel-grid">
        {/* Tall card */}
        <div className="skel-card skel-tall" />
        {/* Small card */}
        <div className="skel-card" />
        {/* Tall card */}
        <div className="skel-card skel-tall" />
        {/* Small card */}
        <div className="skel-card" />
        {/* Wide card */}
        <div className="skel-card skel-wide" />
        {/* Small card */}
        <div className="skel-card" />
      </div>

      <style>{`
        .skel-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          grid-auto-rows: 240px;
          grid-auto-flow: dense;
          gap: 12px;
        }
        @media (max-width: 1024px) {
          .skel-grid { grid-template-columns: repeat(3, 1fr); grid-auto-rows: 220px; }
        }
        @media (max-width: 640px) {
          .skel-grid { grid-template-columns: repeat(2, 1fr); grid-auto-rows: 140px; gap: 8px; }
        }

        .skel-card {
          border-radius: 14px;
          background: linear-gradient(
            110deg,
            rgba(0,0,0,0.04) 8%,
            rgba(0,0,0,0.07) 18%,
            rgba(0,0,0,0.04) 33%
          );
          background-size: 200% 100%;
          animation: skel-shimmer 1.5s ease-in-out infinite;
        }
        .skel-lg   { grid-column: span 2; grid-row: span 2; }
        .skel-tall { grid-column: span 1; grid-row: span 2; }
        .skel-wide { grid-column: span 2; grid-row: span 1; }

        @media (max-width: 640px) {
          .skel-tall { grid-row: span 2; }
        }

        @keyframes skel-shimmer {
          0%   { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
      `}</style>
    </section>
  );
}
