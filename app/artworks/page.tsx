import type { Metadata } from "next";
import { Suspense } from "react";
import { v2 as cloudinary } from "cloudinary";
import ArtworksLayout from "./ArtworksLayout";
import FolderGallery from "./FolderGallery";
import FolderSkeleton from "./FolderSkeleton";
import type { CloudinaryImage } from "@/lib/cloudinary-types";
import { BASE_ARTWORK_FOLDERS, toDisplayName } from "@/lib/cloudinary-types";

// ──────────────────────────────────────────────────────────────────────────────
// SEO
// ──────────────────────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  title: "Artworks",
  description:
    "A gallery of artworks, sketches, and digital art by Shaurya Tiwari — freestyles, Greek drawings, highly detailed, medium detailed, and paintings.",
  openGraph: {
    title: "Artworks — Shaurya Tiwari",
    description: "Artworks and sketches by Shaurya Tiwari.",
    type: "website",
  },
};

// ──────────────────────────────────────────────────────────────────────────────
// On-demand revalidation only — webhook busts cache instantly on new uploads.
// No time-based polling, saving unnecessary Cloudinary API calls.
// ──────────────────────────────────────────────────────────────────────────────
export const revalidate = false;

// ──────────────────────────────────────────────────────────────────────────────
// Server-side Cloudinary setup
// ──────────────────────────────────────────────────────────────────────────────
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

function mapResource(r: Record<string, unknown>, folder: string): CloudinaryImage {
  const rawUrl = r.secure_url as string;
  // Force WebP + cap at 1600px — prevents Next.js from downloading 4032px originals
  // and ensures HEIC images are converted to a web-safe format.
  const optimizedUrl = rawUrl
    .replace("/upload/", "/upload/f_webp,q_auto,c_limit,w_1600/")
    .replace(/\.[^/.]+$/, ".webp");

  return {
    public_id: r.public_id as string,
    secure_url: optimizedUrl,
    display_name: String(r.public_id)
      .split("/")
      .pop()!
      .replace(/[-_]/g, " ")
      .replace(/\.[^.]+$/, ""),
    folder,
    width: r.width as number,
    height: r.height as number,
    format: r.format as string,
    bytes: r.bytes as number,
    created_at: r.created_at as string,
  };
}

async function fetchFolder(folder: string): Promise<CloudinaryImage[]> {
  try {
    const result = await cloudinary.api.resources_by_asset_folder(folder, {
      max_results: 100,
      resource_type: "image",
      secure: true,
    });
    return (result.resources as Record<string, unknown>[]).map((r) =>
      mapResource(r, folder)
    );
  } catch (err) {
    console.error(`[Artworks] Failed to fetch folder "${folder}":`, err);
    return [];
  }
}

// ──────────────────────────────────────────────────────────────────────────────
// Async server component — each one triggers independent Suspense streaming.
// Whichever folder loads first from Cloudinary, appears first on screen.
// ──────────────────────────────────────────────────────────────────────────────
async function FolderData({ folder, index }: { folder: string; index: number }) {
  const images = await fetchFolder(folder);
  if (images.length === 0) return null;
  return (
    <FolderGallery
      folder={folder}
      displayName={toDisplayName(folder)}
      images={images}
      index={index}
    />
  );
}

// ──────────────────────────────────────────────────────────────────────────────
// Fetch dynamic list of folders. Sorts by BASE_ARTWORK_FOLDERS first, then
// appends any newly discovered folders (like "Digital") to the end.
// ──────────────────────────────────────────────────────────────────────────────
async function fetchFolderList(): Promise<string[]> {
  try {
    const result = await cloudinary.api.root_folders();
    const fetchedFolders = (result.folders as Record<string, unknown>[]).map(
      (f) => f.name as string
    );

    const finalFolders: string[] = [];
    
    // 1. Add base folders first (if they exist in Cloudinary)
    for (const folder of BASE_ARTWORK_FOLDERS) {
      if (fetchedFolders.includes(folder)) {
        finalFolders.push(folder);
      }
    }
    
    // 2. Append any newly discovered folders at the bottom
    for (const folder of fetchedFolders) {
      if (!BASE_ARTWORK_FOLDERS.includes(folder as any)) {
        finalFolders.push(folder);
      }
    }

    return finalFolders.length > 0 ? finalFolders : [...BASE_ARTWORK_FOLDERS];
  } catch (err) {
    console.error("[Artworks] Failed to fetch root folders:", err);
    return [...BASE_ARTWORK_FOLDERS]; // Fallback
  }
}

// ──────────────────────────────────────────────────────────────────────────────
// Page — renders shell INSTANTLY, then streams folder sections progressively.
// ──────────────────────────────────────────────────────────────────────────────
export default async function ArtworksPage() {
  const folders = await fetchFolderList();

  return (
    <ArtworksLayout folders={folders}>
      {folders.map((folder, i) => (
        <div key={folder} id={`section-${folder.replace(/\s+/g, "-")}`}>
          <Suspense fallback={<FolderSkeleton name={toDisplayName(folder)} />}>
            <FolderData folder={folder} index={i} />
          </Suspense>
        </div>
      ))}
    </ArtworksLayout>
  );
}
