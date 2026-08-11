function capitalize(str: string): string {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// ──────────────────────────────────────────────────────────────────────────────
// Folder Skeleton
// ──────────────────────────────────────────────────────────────────────────────
export default function FolderSkeleton({ name }: { name: string }) {
  return (
    <div className="mb-32">
      <div className="flex items-center gap-4 mb-8">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
          {capitalize(name)}
        </h2>
        <div className="h-6 w-12 rounded-full bg-black/[0.05] animate-pulse" />
      </div>

      <div className="masonry-skel-grid">
        <div className="masonry-skel-card h-[400px]" />
        <div className="masonry-skel-card h-[250px]" />
        <div className="masonry-skel-card h-[350px]" />
        <div className="masonry-skel-card h-[300px]" />
        <div className="masonry-skel-card h-[450px]" />
        <div className="masonry-skel-card h-[200px]" />
      </div>

      <style>{`
        .masonry-skel-grid {
          column-count: 3;
          column-gap: 16px;
          width: 100%;
        }
        @media (max-width: 1024px) {
          .masonry-skel-grid { column-count: 2; }
        }
        @media (max-width: 640px) {
          .masonry-skel-grid { column-count: 2; column-gap: 8px; }
        }

        .masonry-skel-card {
          break-inside: avoid;
          margin-bottom: 16px;
          border-radius: 14px;
          background: #f5f5f5;
          width: 100%;
          animation: masonry-shimmer 2s infinite linear;
          background-image: linear-gradient(
            90deg,
            rgba(0, 0, 0, 0.02) 0px,
            rgba(0, 0, 0, 0.06) 50%,
            rgba(0, 0, 0, 0.02) 100%
          );
          background-size: 800px 100%;
        }
        @media (max-width: 640px) {
          .masonry-skel-card { margin-bottom: 8px; }
        }

        @keyframes masonry-shimmer {
          0% { background-position: -400px 0; }
          100% { background-position: 400px 0; }
        }
      `}</style>
    </div>
  );
}
