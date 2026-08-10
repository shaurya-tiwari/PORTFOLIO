import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

// ──────────────────────────────────────────────────────────────────────────────
// CLOUDINARY WEBHOOK ENDPOINT
//
// Security model:
//   1. Cloudinary signs every webhook payload with HMAC-SHA256 using your
//      "webhook secret" as the key.
//   2. This route validates that signature BEFORE doing anything.
//   3. Any request with an invalid/missing signature → 401 immediately.
//   4. On a valid "upload" or "delete" event → busts the ISR cache for
//      /artworks so the gallery auto-refreshes with the new images.
//
// Configure in Cloudinary Dashboard:
//   Settings → Webhooks → Add Notification URL:
//     https://www.shauryatiwari.me/api/cloudinary/webhook
//   Events: Upload, Delete (Destroy)
// ──────────────────────────────────────────────────────────────────────────────

export const runtime = "nodejs";

/**
 * Verify the HMAC-SHA256 signature Cloudinary sends in the X-Cld-Signature header.
 * Cloudinary computes: HMAC-SHA256(body + timestamp, webhookSecret)
 */
function verifyCloudinarySignature(
  rawBody: string,
  signature: string,
  timestamp: string,
  secret: string
): boolean {
  const payload = rawBody + timestamp;
  const expected = crypto
    .createHmac("sha256", secret)
    .update(payload)
    .digest("hex");

  // Use timingSafeEqual to prevent timing attacks
  try {
    return crypto.timingSafeEqual(
      Buffer.from(signature, "hex"),
      Buffer.from(expected, "hex")
    );
  } catch {
    return false;
  }
}

export async function POST(req: NextRequest) {
  const webhookSecret = process.env.CLOUDINARY_WEBHOOK_SECRET;

  if (!webhookSecret) {
    console.error("[Webhook] CLOUDINARY_WEBHOOK_SECRET is not set.");
    return NextResponse.json({ error: "Server misconfiguration." }, { status: 500 });
  }

  // Read raw body as text (we need the exact bytes for HMAC)
  const rawBody = await req.text();

  // Extract Cloudinary signature headers
  const signature = req.headers.get("x-cld-signature") ?? "";
  const timestamp = req.headers.get("x-cld-timestamp") ?? "";

  // ── Guard: reject if signature is missing
  if (!signature || !timestamp) {
    console.warn("[Webhook] Missing signature or timestamp header — rejected.");
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  // ── Guard: reject requests older than 5 minutes (replay attack protection)
  const tsNum = parseInt(timestamp, 10);
  const ageSeconds = Math.floor(Date.now() / 1000) - tsNum;
  if (ageSeconds > 300) {
    console.warn(`[Webhook] Stale request (${ageSeconds}s old) — rejected.`);
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  // ── Guard: reject if HMAC doesn't match
  const isValid = verifyCloudinarySignature(rawBody, signature, timestamp, webhookSecret);
  if (!isValid) {
    console.warn("[Webhook] HMAC signature mismatch — rejected.");
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  // ── Parse the verified payload
  let payload: Record<string, unknown>;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  }

  const notificationType = payload.notification_type as string;
  const publicId = payload.public_id as string | undefined;

  console.log(`[Webhook] ✅ Verified event: ${notificationType} | public_id: ${publicId ?? "n/a"}`);

  // ── Bust ISR cache on upload or delete so gallery auto-refreshes
  const refreshTriggers = ["upload", "delete", "destroy", "rename", "copy", "resource_tags_changed"];
  if (refreshTriggers.includes(notificationType)) {
    revalidatePath("/artworks");
    console.log(`[Webhook] 🔄 Revalidated /artworks after "${notificationType}" event.`);
  }

  // Cloudinary expects a 200 within a few seconds — always respond promptly
  return NextResponse.json({ received: true, event: notificationType }, { status: 200 });
}
