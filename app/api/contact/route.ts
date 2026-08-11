import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

// ──────────────────────────────────────────────────────────────────────────────
// Simple in-memory rate limiter — resets on cold start (good enough for a
// portfolio where serverless functions wake fresh on every deploy).
// Max 3 submissions per IP per 15 minutes.
// ──────────────────────────────────────────────────────────────────────────────
const rateMap = new Map<string, { count: number; reset: number }>();
const RATE_LIMIT = 3;
const RATE_WINDOW_MS = 15 * 60 * 1000;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateMap.get(ip);
  if (entry && now < entry.reset) {
    if (entry.count >= RATE_LIMIT) return false;
    entry.count++;
  } else {
    rateMap.set(ip, { count: 1, reset: now + RATE_WINDOW_MS });
  }
  return true;
}

export async function POST(req: NextRequest) {
  // ── Rate limiting
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again in a few minutes." },
      { status: 429 }
    );
  }

  // ── Server-side env var — never shipped to the browser
  const contactEmail = process.env.CONTACT_EMAIL;
  if (!contactEmail) {
    console.error("[Contact] CONTACT_EMAIL env var is not set.");
    return NextResponse.json({ error: "Server misconfiguration." }, { status: 500 });
  }

  // ── Parse body
  let body: Record<string, string>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { name, email, subject, message, _honeypot } = body;

  // ── Honeypot spam check — bots fill hidden fields, humans don't
  if (_honeypot) {
    // Silently accept but don't send (bot trap)
    return NextResponse.json({ success: true }, { status: 200 });
  }

  // ── Validate required fields
  if (!name?.trim() || !email?.trim() || !subject?.trim() || !message?.trim()) {
    return NextResponse.json({ error: "All fields are required." }, { status: 400 });
  }

  // ── Basic email format check
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Invalid email address." }, { status: 400 });
  }

  // ── Length guards
  if (name.length > 100 || subject.length > 200 || message.length > 5000) {
    return NextResponse.json({ error: "Input exceeds maximum length." }, { status: 400 });
  }

  // ── Forward to Formsubmit — email is server-side only, never in the browser
  try {
    const formData = new FormData();
    formData.append("name", name.trim());
    formData.append("email", email.trim());
    formData.append("subject", subject.trim());
    formData.append("message", message.trim());

    const res = await fetch(`https://formsubmit.co/ajax/${contactEmail}`, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: formData,
    });

    if (!res.ok) {
      throw new Error(`Upstream returned ${res.status}`);
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (err) {
    console.error("[Contact] Failed to forward message:", err);
    return NextResponse.json(
      { error: "Failed to send message. Please try again." },
      { status: 500 }
    );
  }
}
