import { v2 as cloudinary } from "cloudinary";
import { NextResponse } from "next/server";
import type { CloudinaryImage, FolderGroup } from "@/lib/cloudinary-types";
import { ARTWORK_FOLDERS, toDisplayName } from "@/lib/cloudinary-types";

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

function mapResource(r: Record<string, unknown>, folder: string): CloudinaryImage {
  const publicId = r.public_id as string;
  const rawUrl = r.secure_url as string;
  const optimizedUrl = rawUrl
    .replace("/upload/", "/upload/f_webp,q_auto,c_limit,w_1600/")
    .replace(/\.[^/.]+$/, ".webp");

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
