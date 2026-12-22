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
  const contactEmail = process.env.CONTACT_EMAIL?.trim();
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

  // ── Forward to Formsubmit with domain Origin/Referer + JSON body + real response validation
  try {
    const reqOrigin = req.headers.get("origin")?.trim() || "https://www.shauryatiwari.me";
    const referer = req.headers.get("referer")?.trim() || `${reqOrigin}/`;

    const res = await fetch(
      `https://formsubmit.co/ajax/${encodeURIComponent(contactEmail)}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Origin: reqOrigin,
          Referer: referer,
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          _subject: subject.trim(),
          _replyto: email.trim(),
          message: message.trim(),
        }),
      }
    );

    const rawText = await res.text();
    let parsed: { success?: boolean | string; message?: string } = {};
    try {
      parsed = rawText ? JSON.parse(rawText) : {};
    } catch {
      console.error("[Contact] Non-JSON upstream response:", res.status, rawText.slice(0, 200));
    }

    const ok =
      res.ok && (parsed.success === true || parsed.success === "true");

    if (!ok) {
      const reason =
        typeof parsed.message === "string" && parsed.message.trim().length > 0
          ? parsed.message.trim()
          : `Upstream returned ${res.status}`;
      console.error("[Contact] FormSubmit rejected request:", res.status, reason);
      return NextResponse.json(
        { error: `${reason} Please email shauryatiwari120@gmail.com directly.` },
        { status: 502 }
      );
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
