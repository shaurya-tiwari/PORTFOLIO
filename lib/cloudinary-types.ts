// ──────────────────────────────────────────────────────────────────────────────
// Shared types and constants for the Cloudinary gallery.
// This file has NO server-side imports — safe to use in both client and server.
// ──────────────────────────────────────────────────────────────────────────────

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
  folder: string;
  displayName: string;
  images: CloudinaryImage[];
}

// The exact 5 folder names as they appear in Cloudinary DAM.
// Order controls display sequence on the page.
export const ARTWORK_FOLDERS = [
  "highly detailed",
  "greeks drawings",
  "medium detailed",
  "freestyles",
  "paintings",
] as const;

export function toDisplayName(folder: string): string {
  return folder
    .split(" ")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}
