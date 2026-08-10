import type { Metadata } from "next";
import { v2 as cloudinary } from "cloudinary";
import ArtworksClient from "./ArtworksClient";
import type { CloudinaryImage, FolderGroup } from "@/app/api/cloudinary/images/route";
import { ARTWORK_FOLDERS } from "@/app/api/cloudinary/images/route";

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
// ISR: Revalidate every hour as a baseline.
// Webhook at /api/cloudinary/webhook busts this instantly on new uploads.
// ──────────────────────────────────────────────────────────────────────────────
export const revalidate = 3600;

// ──────────────────────────────────────────────────────────────────────────────
// Server-side helpers
// ──────────────────────────────────────────────────────────────────────────────
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

function toDisplayName(folder: string): string {
  return folder
    .split(" ")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function mapResource(r: Record<string, unknown>, folder: string): CloudinaryImage {
  const rawUrl = r.secure_url as string;
  // Force WebP so Next.js Image can handle HEIC originals
  const optimizedUrl = rawUrl
    .replace("/upload/", "/upload/f_webp,q_auto/")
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

async function getFolderGroups(): Promise<FolderGroup[]> {
  // Fetch all 5 folders in parallel — root is never touched
  const results = await Promise.all(
    ARTWORK_FOLDERS.map(async (folder) => {
      try {
        // resources_by_asset_folder is the correct API for Cloudinary DAM folders.
        // Unlike prefix-based queries, it works even when public_ids don't
        // include the folder name in their path.
        const result = await cloudinary.api.resources_by_asset_folder(folder, {
          max_results: 100,
          resource_type: "image",
          secure: true,
        });
        return {
          folder,
          displayName: toDisplayName(folder),
          images: (result.resources as Record<string, unknown>[]).map((r) =>
            mapResource(r, folder)
          ),
        } satisfies FolderGroup;
      } catch (err) {
        console.error(`[Artworks] Failed to fetch folder "${folder}":`, err);
        return { folder, displayName: toDisplayName(folder), images: [] } satisfies FolderGroup;
      }
    })
  );

  // Drop empty folders so we don't render heading-only sections
  return results.filter((g) => g.images.length > 0);
}

// ──────────────────────────────────────────────────────────────────────────────
// Page (Server Component)
// ──────────────────────────────────────────────────────────────────────────────
export default async function ArtworksPage() {
  const groups = await getFolderGroups();
  const totalImages = groups.reduce((sum, g) => sum + g.images.length, 0);

  return <ArtworksClient groups={groups} totalImages={totalImages} />;
}
