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

// The base 5 folder names as they appear in Cloudinary DAM.
// Order controls display sequence on the page for these base folders.
// Any newly discovered folders will automatically be appended after these.
export const BASE_ARTWORK_FOLDERS = [
  "highly detailed",
  "greeks drawings",
  "medium detailed",
  "freestyles",
  "paintings",
] as const;

export const ROOT_ARTWORKS_FOLDER = "more artworks";

export function toDisplayName(folder: string): string {
  return folder
    .replace(/[/_-]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export function toSectionId(folder: string): string {
  return `section-${folder
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")}`;
}
