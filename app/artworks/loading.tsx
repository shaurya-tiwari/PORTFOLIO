// ──────────────────────────────────────────────────────────────────────────────
// Route-level loading boundary for /artworks.
// Shows shimmer skeletons while the server component streams folder data.
// This triggers before any Suspense boundary — covers the full page load.
// ──────────────────────────────────────────────────────────────────────────────
import { BASE_ARTWORK_FOLDERS, toDisplayName } from "@/lib/cloudinary-types";
import FolderSkeleton from "./FolderSkeleton";

export default function Loading() {
  return (
    <div
      className="bg-white text-black min-h-[100svh] relative"
      style={{ overflowX: "clip" }}
    >
      {/* Back nav placeholder */}
      <div className="fixed top-0 left-0 w-full p-6 md:p-10 z-50" />

      <main className="relative z-10 max-w-6xl mx-auto px-6 md:px-12 pt-32 pb-24">
        {/* Page header skeleton */}
        <div className="mb-20 animate-pulse">
          <div className="h-16 md:h-24 w-1/2 rounded-lg bg-black/[0.06] mb-6" />
          <div className="h-4 w-72 rounded bg-black/[0.06] mb-6" />
          <div className="flex flex-wrap gap-3 mt-6">
            {BASE_ARTWORK_FOLDERS.map((f) => (
              <div key={f} className="h-3 w-20 rounded bg-black/[0.05]" />
            ))}
          </div>
        </div>

        {/* Folder section skeletons */}
        {BASE_ARTWORK_FOLDERS.map((folder) => (
          <FolderSkeleton key={folder} name={toDisplayName(folder)} />
        ))}
      </main>
    </div>
  );
}
