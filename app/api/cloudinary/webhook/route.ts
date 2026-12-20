import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { v2 as cloudinary } from "cloudinary";

// ──────────────────────────────────────────────────────────────────────────────
// CLOUDINARY WEBHOOK ENDPOINT
//
// Security model:
//   1. Cloudinary signs every webhook payload using your CLOUDINARY_API_SECRET
//      (SHA-1 by default, or SHA-256 when enabled) over rawBody + timestamp.
//   2. This route validates that signature via Cloudinary's SDK helper
//      `cloudinary.utils.verifyNotificationSignature` BEFORE doing anything.
//   3. Any request with an invalid, stale, or missing signature → 401 immediately.
//   4. On asset or folder mutation events → busts the ISR cache for /artworks
//      so the gallery auto-refreshes with new, replaced, moved, or deleted images.
//
// Configure in Cloudinary Dashboard:
//   Settings → Webhook Notifications → Add Notification URL:
//     https://www.shauryatiwari.me/api/cloudinary/webhook
//   Events: Upload, Delete (Destroy), Rename, Move, Folder changes, Display name
// ──────────────────────────────────────────────────────────────────────────────

export const runtime = "nodejs";

const VALID_FOR_SECONDS = 7200; // Cloudinary SDK default (2 hours)

const REFRESH_TRIGGERS = new Set([
  "upload",
  "delete",
  "destroy",
  "rename",
  "copy",
  "move",
  "restore",
  "create_folder",
  "delete_folder",
  "rename_folder",
  "move_or_rename_asset_folder",
  "delete_asset_folder",
  "asset_folder_changed",
  "resource_display_name_changed",
  "resource_tags_changed",
  "resource_context_changed",
  "resource_metadata_changed",
]);

export async function POST(req: NextRequest) {
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (!apiSecret) {
    console.error("[Webhook] CLOUDINARY_API_SECRET is not set.");
    return NextResponse.json({ error: "Server misconfiguration." }, { status: 500 });
  }

  // Read raw body as text (exact bytes are required for signature verification)
  const rawBody = await req.text();

  // Extract Cloudinary signature headers
  const signature = req.headers.get("x-cld-signature")?.trim().toLowerCase() ?? "";
  const timestamp = req.headers.get("x-cld-timestamp")?.trim() ?? "";

  // ── Guard: reject if signature or timestamp is missing
  if (!signature || !timestamp) {
    console.warn("[Webhook] Missing signature or timestamp header — rejected.");
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  // ── Guard: reject malformed or out-of-window timestamps (replay / clock skew protection)
  const tsNum = Number(timestamp);
  if (!Number.isInteger(tsNum) || tsNum <= 0 || String(tsNum) !== timestamp) {
    console.warn("[Webhook] Invalid timestamp header — rejected.");
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const ageSeconds = Math.floor(Date.now() / 1000) - tsNum;
  if (Math.abs(ageSeconds) > VALID_FOR_SECONDS) {
    console.warn(`[Webhook] Stale or future request (${ageSeconds}s) — rejected.`);
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  // ── Guard: validate hex format & infer SHA-1 (40 chars) vs SHA-256 (64 chars)
  if (!/^[0-9a-f]+$/.test(signature) || (signature.length !== 40 && signature.length !== 64)) {
    console.warn("[Webhook] Malformed signature header — rejected.");
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const signatureAlgorithm = signature.length === 64 ? "sha256" : "sha1";

  cloudinary.config({
    ...(process.env.CLOUDINARY_CLOUD_NAME
      ? { cloud_name: process.env.CLOUDINARY_CLOUD_NAME }
      : {}),
    ...(process.env.CLOUDINARY_API_KEY
      ? { api_key: process.env.CLOUDINARY_API_KEY }
      : {}),
    api_secret: apiSecret,
    signature_algorithm: signatureAlgorithm,
    secure: true,
  });

  let isValid = false;
  try {
    isValid = cloudinary.utils.verifyNotificationSignature(
      rawBody,
      tsNum,
      signature,
      VALID_FOR_SECONDS
    );
  } catch (err) {
    console.error("[Webhook] Signature verification error:", err);
    isValid = false;
  }

  if (!isValid) {
    console.warn("[Webhook] Cloudinary signature mismatch — rejected.");
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  // ── Parse the verified payload
  let payload: Record<string, unknown>;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  }

  const notificationType =
    typeof payload.notification_type === "string" ? payload.notification_type : "";
  const publicId =
    typeof payload.public_id === "string" ? payload.public_id : undefined;

  console.log(
    `[Webhook] Verified event: ${notificationType || "unknown"} | public_id: ${publicId ?? "n/a"}`
  );

  // ── Bust ISR cache on asset or folder mutation events
  const shouldRevalidate = REFRESH_TRIGGERS.has(notificationType);
  if (shouldRevalidate) {
    revalidatePath("/artworks");
    console.log(`[Webhook] Revalidated /artworks after "${notificationType}" event.`);
  }

  // Cloudinary expects a 200 within a few seconds — always respond promptly
  return NextResponse.json(
    { received: true, event: notificationType, revalidated: shouldRevalidate },
    { status: 200 }
  );
}
