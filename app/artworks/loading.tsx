// ──────────────────────────────────────────────────────────────────────────────
// Route-level loading boundary for /artworks matching ArtworksLayout styling.
// ──────────────────────────────────────────────────────────────────────────────
import { BASE_ARTWORK_FOLDERS, toDisplayName } from "@/lib/cloudinary-types";
import FolderSkeleton from "./FolderSkeleton";

export default function Loading() {
  return (
    <div
      style={{
        overflowX: "clip",
        background:
          "linear-gradient(180deg, #f4f3ef 0%, #ffffff 28%, #faf9f6 75%, #e9eae3 100%)",
      }}
      className="text-black min-h-[100svh] relative"
    >
      <main className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 md:px-12 pt-24 sm:pt-28 md:pt-32 pb-16 sm:pb-24">
        <div className="pb-8 sm:pb-12 mb-10 sm:mb-14 border-b border-black/[0.08] animate-pulse">
          <div className="h-3 w-36 rounded bg-black/[0.06] mb-4" />
          <div className="h-12 sm:h-16 w-48 sm:w-64 rounded-lg bg-black/[0.07] mb-4" />
          <div className="h-6 w-72 sm:w-96 rounded bg-black/[0.05] mb-6" />
          <div className="flex flex-wrap gap-4 mt-6">
            {BASE_ARTWORK_FOLDERS.map((f) => (
              <div key={f} className="h-3.5 w-24 rounded bg-black/[0.05]" />
            ))}
          </div>
        </div>

        {BASE_ARTWORK_FOLDERS.map((folder) => (
          <FolderSkeleton key={folder} name={toDisplayName(folder)} />
        ))}
      </main>
    </div>
  );
}
