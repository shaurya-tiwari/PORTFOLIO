import type { Metadata } from "next";
import { Suspense } from "react";
import { v2 as cloudinary } from "cloudinary";
import ArtworksLayout from "./ArtworksLayout";
import FolderGallery from "./FolderGallery";
import FolderSkeleton from "./FolderSkeleton";
import type { CloudinaryImage } from "@/lib/cloudinary-types";
import {
  BASE_ARTWORK_FOLDERS,
  ROOT_ARTWORKS_FOLDER,
  toDisplayName,
  toSectionId,
} from "@/lib/cloudinary-types";

const BASE_URL = "https://shauryatiwari.is-a.dev";

// ──────────────────────────────────────────────────────────────────────────────
// SEO
// ──────────────────────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  title: "Artworks & Graphite Sketches",
  description:
    "Original graphite portraits, charcoal drawings, Greek mythology sketches, and digital artworks by Shaurya Tiwari — AI/ML engineer and artist from Noida, India.",
  alternates: {
    canonical: "/artworks",
  },
  openGraph: {
    title: "Artworks & Graphite Sketches — Shaurya Tiwari",
    description:
      "Gallery of graphite portraits, charcoal drawings, Greek mythology sketches, and digital art by Shaurya Tiwari.",
    url: `${BASE_URL}/artworks`,
    images: [
      {
        url: "/shaurya-tiwari-og.jpg",
        width: 1200,
        height: 630,
        alt: "Shaurya Tiwari Artworks & Graphite Sketches",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Artworks & Graphite Sketches — Shaurya Tiwari",
    description:
      "Gallery of graphite portraits, charcoal drawings, Greek mythology sketches, and digital art by Shaurya Tiwari.",
    images: ["/shaurya-tiwari-og.jpg"],
  },
};

// ──────────────────────────────────────────────────────────────────────────────
// Instant webhook revalidation via /api/cloudinary/webhook + 60s ISR safety net
// so uploads, replacements, and folder edits always surface promptly.
// ──────────────────────────────────────────────────────────────────────────────
export const revalidate = 60;

// ──────────────────────────────────────────────────────────────────────────────
// Server-side Cloudinary setup
// ──────────────────────────────────────────────────────────────────────────────
const MAX_PAGINATION_PAGES = 10;
const CLOUDINARY_DEMO_PUBLIC_ID_RE = /^(sample|cld-sample(-\d+)?)$/i;

function hasCloudinaryCredentials(): boolean {
  return Boolean(
    process.env.CLOUDINARY_URL ||
      (process.env.CLOUDINARY_CLOUD_NAME &&
        process.env.CLOUDINARY_API_KEY &&
        process.env.CLOUDINARY_API_SECRET)
  );
}

function ensureCloudinaryConfigured(): boolean {
  if (!hasCloudinaryCredentials()) {
    console.warn(
      "[Artworks] Cloudinary credentials not found locally. Add CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET (or CLOUDINARY_URL) to .env.local."
    );
    return false;
  }

  // Only pass defined env vars so lodash/extend never overwrites values parsed from CLOUDINARY_URL.
  cloudinary.config({
    ...(process.env.CLOUDINARY_CLOUD_NAME
      ? { cloud_name: process.env.CLOUDINARY_CLOUD_NAME }
      : {}),
    ...(process.env.CLOUDINARY_API_KEY
      ? { api_key: process.env.CLOUDINARY_API_KEY }
      : {}),
    ...(process.env.CLOUDINARY_API_SECRET
      ? { api_secret: process.env.CLOUDINARY_API_SECRET }
      : {}),
    secure: true,
  });

  return true;
}

function mapResource(r: Record<string, unknown>, folder: string): CloudinaryImage {
  const rawUrl = typeof r.secure_url === "string" ? r.secure_url : "";
  const format = typeof r.format === "string" ? r.format.trim() : "";

  // Force WebP + cap at 1600px — prevents oversized downloads and ensures HEIC
  // originals are delivered in a web-safe format. Preserves Cloudinary's /v<ver>/.
  const withTransform = rawUrl.includes("/image/upload/")
    ? rawUrl.replace("/image/upload/", "/image/upload/f_webp,q_auto,c_limit,w_1600/")
    : rawUrl.replace("/upload/", "/upload/f_webp,q_auto,c_limit,w_1600/");

  const optimizedUrl = format
    ? withTransform.replace(
        new RegExp(`\\.${format.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, "i"),
        ".webp"
      )
    : withTransform.replace(/\.(jpe?g|png|webp|gif|heic|heif|avif|tiff?)$/i, ".webp");

  // Prefer Cloudinary DAM display_name (avoids random public_id suffixes on unedited uploads)
  const rawDisplayName =
    typeof r.display_name === "string" && r.display_name.trim().length > 0
      ? r.display_name.trim()
      : String(r.public_id ?? "Artwork").split("/").pop() || "Artwork";

  const displayName =
    rawDisplayName
      .replace(/[-_]+/g, " ")
      .replace(/\.(jpe?g|png|webp|gif|heic|heif|avif|svg|tiff?)$/i, "")
      .trim() || "Artwork";

  return {
    public_id: String(r.public_id ?? rawUrl),
    secure_url: optimizedUrl,
    display_name: displayName,
    folder,
    width: Number(r.width) > 0 ? Number(r.width) : 1200,
    height: Number(r.height) > 0 ? Number(r.height) : 1200,
    format: format || "webp",
    bytes: Number(r.bytes) > 0 ? Number(r.bytes) : 0,
    created_at: typeof r.created_at === "string" ? r.created_at : "",
  };
}

async function fetchFolder(folder: string): Promise<CloudinaryImage[]> {
  if (!ensureCloudinaryConfigured()) return [];

  const images: CloudinaryImage[] = [];
  let nextCursor: string | undefined;

  try {
    for (let page = 0; page < MAX_PAGINATION_PAGES; page++) {
      const result = await cloudinary.api.resources_by_asset_folder(folder, {
        max_results: 500,
        ...(nextCursor ? { next_cursor: nextCursor } : {}),
      });

      const resources = Array.isArray(result.resources) ? result.resources : [];
      for (const r of resources as Record<string, unknown>[]) {
        if (r.resource_type && r.resource_type !== "image") continue;
        if (typeof r.secure_url !== "string" || !r.secure_url) continue;
        images.push(mapResource(r, folder));
      }

      nextCursor = typeof result.next_cursor === "string" ? result.next_cursor : undefined;
      if (!nextCursor) break;
    }

    images.sort((a, b) => b.created_at.localeCompare(a.created_at));
    return images;
  } catch (err) {
    console.error(`[Artworks] Failed to fetch folder "${folder}":`, err);
    return images;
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
// Fetch dynamic list of root folders. Sorts by BASE_ARTWORK_FOLDERS first, then
// appends any newly discovered folders (like "Digital") to the end.
// ──────────────────────────────────────────────────────────────────────────────
async function fetchFolderList(): Promise<string[]> {
  if (!ensureCloudinaryConfigured()) return [...BASE_ARTWORK_FOLDERS];

  const fetchedSet = new Set<string>();
  let nextCursor: string | undefined;

  try {
    const rootFoldersApi = cloudinary.api.root_folders as unknown as (options?: {
      max_results?: number;
      next_cursor?: string;
    }) => Promise<{
      folders?: Array<{ name?: string; path?: string }>;
      next_cursor?: string;
    }>;

    for (let page = 0; page < MAX_PAGINATION_PAGES; page++) {
      const result = await rootFoldersApi({
        max_results: 500,
        ...(nextCursor ? { next_cursor: nextCursor } : {}),
      });

      const folders = Array.isArray(result.folders) ? result.folders : [];
      for (const f of folders) {
        const folderName = (f.path || f.name || "").trim();
        if (folderName) fetchedSet.add(folderName);
      }

      nextCursor = typeof result.next_cursor === "string" ? result.next_cursor : undefined;
      if (!nextCursor) break;
    }

    const finalFolders: string[] = [];

    // 1. Add base folders first (if they exist in Cloudinary)
    for (const folder of BASE_ARTWORK_FOLDERS) {
      if (fetchedSet.has(folder)) {
        finalFolders.push(folder);
      }
    }

    // 2. Append any newly discovered root folders at the bottom
    for (const folder of fetchedSet) {
      if (!BASE_ARTWORK_FOLDERS.includes(folder as (typeof BASE_ARTWORK_FOLDERS)[number])) {
        finalFolders.push(folder);
      }
    }

    return finalFolders.length > 0 ? finalFolders : [...BASE_ARTWORK_FOLDERS];
  } catch (err) {
    console.error("[Artworks] Failed to fetch root folders:", err);
    return [...BASE_ARTWORK_FOLDERS];
  }
}

// ──────────────────────────────────────────────────────────────────────────────
// Discover root-level ("Home") images uploaded outside any folder, as well as
// any nested subfolder paths not returned by root_folders().
// ──────────────────────────────────────────────────────────────────────────────
async function fetchSupplementalAssets(): Promise<{
  rootImages: CloudinaryImage[];
  discoveredFolders: string[];
}> {
  if (!ensureCloudinaryConfigured()) {
    return { rootImages: [], discoveredFolders: [] };
  }

  const rootImages: CloudinaryImage[] = [];
  const discoveredFolders = new Set<string>();
  let nextCursor: string | undefined;

  try {
    for (let page = 0; page < MAX_PAGINATION_PAGES; page++) {
      const result = await cloudinary.api.resources({
        type: "upload",
        resource_type: "image",
        max_results: 500,
        direction: "desc",
        ...(nextCursor ? { next_cursor: nextCursor } : {}),
      });

      const resources = Array.isArray(result.resources) ? result.resources : [];
      for (const r of resources as Record<string, unknown>[]) {
        if (typeof r.secure_url !== "string" || !r.secure_url) continue;

        const hasFolderField =
          typeof r.asset_folder === "string" || typeof r.folder === "string";
        if (!hasFolderField) continue;

        const assetFolder =
          typeof r.asset_folder === "string"
            ? r.asset_folder.trim()
            : (r.folder as string).trim();

        if (!assetFolder) {
          const publicId = String(r.public_id ?? "");
          if (CLOUDINARY_DEMO_PUBLIC_ID_RE.test(publicId)) continue;
          rootImages.push(mapResource(r, ROOT_ARTWORKS_FOLDER));
        } else {
          discoveredFolders.add(assetFolder);
        }
      }

      nextCursor = typeof result.next_cursor === "string" ? result.next_cursor : undefined;
      if (!nextCursor) break;
    }

    rootImages.sort((a, b) => b.created_at.localeCompare(a.created_at));
    return {
      rootImages,
      discoveredFolders: Array.from(discoveredFolders),
    };
  } catch (err) {
    console.error("[Artworks] Failed to fetch supplemental assets:", err);
    return { rootImages: [], discoveredFolders: [] };
  }
}

// ──────────────────────────────────────────────────────────────────────────────
// Page — renders shell INSTANTLY, then streams folder sections progressively.
// ──────────────────────────────────────────────────────────────────────────────
export default async function ArtworksPage() {
  const [rootFolders, supplemental] = await Promise.all([
    fetchFolderList(),
    fetchSupplementalAssets(),
  ]);

  const seenFolders = new Set(rootFolders);
  const allFolders = [...rootFolders];
  for (const folder of supplemental.discoveredFolders) {
    if (!seenFolders.has(folder)) {
      seenFolders.add(folder);
      allFolders.push(folder);
    }
  }

  const hasRootImages = supplemental.rootImages.length > 0;
  const layoutFolders = hasRootImages
    ? [...allFolders, ROOT_ARTWORKS_FOLDER]
    : allFolders;

  const gallerySchema = {
    "@context": "https://schema.org",
    "@type": ["CollectionPage", "ImageGallery"],
    "@id": `${BASE_URL}/artworks#gallery`,
    name: "Artworks & Graphite Sketches — Shaurya Tiwari",
    description:
      "Curated studio archive of graphite portraits, charcoal drawings, Greek mythology sketches, and digital artworks by Shaurya Tiwari.",
    url: `${BASE_URL}/artworks`,
    isPartOf: {
      "@id": `${BASE_URL}/#website`,
    },
    creator: {
      "@id": `${BASE_URL}/#shaurya-tiwari`,
    },
    about: layoutFolders.map((folder) => toDisplayName(folder)),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(gallerySchema) }}
      />
      <ArtworksLayout folders={layoutFolders}>
        {allFolders.map((folder, i) => (
          <div key={folder} id={toSectionId(folder)}>
            <Suspense fallback={<FolderSkeleton name={toDisplayName(folder)} />}>
              <FolderData folder={folder} index={i} />
            </Suspense>
          </div>
        ))}

        {hasRootImages && (
          <div key={ROOT_ARTWORKS_FOLDER} id={toSectionId(ROOT_ARTWORKS_FOLDER)}>
            <FolderGallery
              folder={ROOT_ARTWORKS_FOLDER}
              displayName={toDisplayName(ROOT_ARTWORKS_FOLDER)}
              images={supplemental.rootImages}
              index={allFolders.length}
            />
          </div>
        )}
      </ArtworksLayout>
    </>
  );
}
