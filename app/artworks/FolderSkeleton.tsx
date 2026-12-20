function capitalize(str: string): string {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// ──────────────────────────────────────────────────────────────────────────────
// Folder Skeleton — warm paper shimmer matching the main site aesthetic
// ──────────────────────────────────────────────────────────────────────────────
export default function FolderSkeleton({ name }: { name: string }) {
  const heights = [280, 210, 320, 240, 300, 190];

  return (
    <div className="mb-14 sm:mb-20">
      <div className="flex items-baseline justify-between gap-4 mb-6 pb-3 border-b border-black/[0.08]">
        <h2 className="font-editorial text-2xl sm:text-4xl tracking-[-0.02em] text-black/75">
          {capitalize(name)}
        </h2>
        <div className="h-4 w-14 rounded-full bg-black/[0.05] animate-pulse" />
      </div>

      <div className="columns-2 lg:columns-3 gap-2 sm:gap-4">
        {heights.map((h, i) => (
          <div
            key={i}
            style={{ height: `${h}px` }}
            className="mb-2 sm:mb-4 break-inside-avoid rounded-[12px] sm:rounded-[16px] border border-black/[0.05] bg-[#ebe9e2]/80 animate-pulse"
          />
        ))}
      </div>
    </div>
  );
}
