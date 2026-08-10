import { v2 as cloudinary } from "cloudinary";
import { NextResponse } from "next/server";

// ──────────────────────────────────────────────────────────────────────────────
// Cloudinary is configured entirely from server-side environment variables.
// These values are NEVER sent to the browser. The route acts as a secure proxy.
// ──────────────────────────────────────────────────────────────────────────────
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

export const runtime = "nodejs";
// Cache for 1 hour — webhook will bust this instantly on new uploads
export const revalidate = 3600;

export interface CloudinaryImage {
  public_id: string;
  secure_url: string;
  display_name: string;
  folder: string;
  width: number;
  height: number;
  format: string;
  bytes: number;
  created_at: string;
}

export interface FolderGroup {
  folder: string;       // raw folder name, e.g. "greeks drawings"
  displayName: string;  // pretty label for heading, e.g. "Greeks Drawings"
  images: CloudinaryImage[];
}

// The exact 5 folder names as they appear in Cloudinary DAM
// Order controls display sequence on the page
export const ARTWORK_FOLDERS = [
  "highly detailed",
  "greeks drawings",
  "medium detailed",
  "freestyles",
  "paintings",
] as const;

function toDisplayName(folder: string): string {
  return folder
    .split(" ")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function mapResource(r: Record<string, unknown>, folder: string): CloudinaryImage {
  const publicId = r.public_id as string;
  const rawUrl = r.secure_url as string;
  
  // Next.js Image component downloads the image on the server before serving it.
  // The server doesn't send browser-like 'Accept' headers, so f_auto sometimes fails to convert HEIC.
  // Next.js itself also cannot parse HEIC.
  // FIX: Force Cloudinary to convert it by changing the extension to .webp explicitly.
  const optimizedUrl = rawUrl
    .replace("/upload/", "/upload/f_webp,q_auto/") // Force WebP format
    .replace(/\.[^/.]+$/, ".webp"); // Replace original extension (like .heic) with .webp

  return {
    public_id: publicId,
    secure_url: optimizedUrl,
    display_name: publicId
      .split("/")
      .pop()!
      .replace(/[-_]/g, " "),
    folder,
    width: r.width as number,
    height: r.height as number,
    format: r.format as string,
    bytes: r.bytes as number,
    created_at: r.created_at as string,
  };
}

export async function GET() {
  try {
    // Use resources_by_asset_folder — the correct API for DAM folder-based
    // organisation. Works regardless of public_id prefix.
    const folderResults = await Promise.all(
      ARTWORK_FOLDERS.map(async (folder) => {
        try {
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
          console.error(`[Cloudinary] Failed to fetch folder "${folder}":`, err);
          return { folder, displayName: toDisplayName(folder), images: [] } satisfies FolderGroup;
        }
      })
    );

    const groups = folderResults.filter((g) => g.images.length > 0);
    return NextResponse.json({ groups }, { status: 200 });
  } catch (error) {
    console.error("[Cloudinary] Failed to fetch images:", error);
    return NextResponse.json(
      { error: "Failed to fetch images from Cloudinary." },
      { status: 500 }
    );
  }
}
