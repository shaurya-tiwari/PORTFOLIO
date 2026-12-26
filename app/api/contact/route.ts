import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

// ──────────────────────────────────────────────────────────────────────────────
// Simple in-memory rate limiter — resets on cold start.
// Max 5 submissions per IP per 15 minutes.
// ──────────────────────────────────────────────────────────────────────────────
const rateMap = new Map<string, { count: number; reset: number }>();
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 15 * 60 * 1000;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FORMSUBMIT_TOKEN_RE = /^[a-f0-9]{24,64}$/i;
const GENERIC_ERROR = "Something went wrong. Please try again.";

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

  // ── Server-side env vars — never shipped to the browser
  const contactEmail = process.env.CONTACT_EMAIL?.trim();
  if (!contactEmail || (!EMAIL_RE.test(contactEmail) && !FORMSUBMIT_TOKEN_RE.test(contactEmail))) {
    console.error("[Contact] CONTACT_EMAIL env var is missing or invalid.");
    return NextResponse.json({ error: GENERIC_ERROR }, { status: 500 });
  }

  // ── Parse body
  let body: Record<string, string>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: GENERIC_ERROR }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const honeypot = typeof body._honeypot === "string" ? body._honeypot : "";

  // ── Honeypot spam trap
  if (honeypot) {
    return NextResponse.json({ success: true }, { status: 200 });
  }

  // ── Validate required fields
  if (!name || !email || !subject || !message) {
    return NextResponse.json({ error: "All fields are required." }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (name.length > 100 || subject.length > 200 || message.length > 5000) {
    return NextResponse.json({ error: "Message is too long." }, { status: 400 });
  }

  // ── Primary: Resend REST API when RESEND_API_KEY is configured (best for Vercel)
  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (resendKey) {
    try {
      const fromAddress =
        process.env.RESEND_FROM?.trim() || "Portfolio <onboarding@resend.dev>";
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [contactEmail],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
        }),
      });

      if (!res.ok) {
        const errBody = await res.text().catch(() => "");
        console.error("[Contact] Resend error:", res.status, errBody.slice(0, 300));
        return NextResponse.json({ error: GENERIC_ERROR }, { status: 502 });
      }

      return NextResponse.json({ success: true }, { status: 200 });
    } catch (err) {
      console.error("[Contact] Resend request failed:", err);
      return NextResponse.json({ error: GENERIC_ERROR }, { status: 502 });
    }
  }

  // ── Fallback: FormSubmit AJAX endpoint (unencoded email/hash + domain Origin/Referer)
  try {
    const reqOrigin =
      req.headers.get("origin")?.trim() || "https://shauryatiwari.is-a.dev";
    const referer = req.headers.get("referer")?.trim() || `${reqOrigin}/`;

    const res = await fetch(`https://formsubmit.co/ajax/${contactEmail}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Origin: reqOrigin,
        Referer: referer,
      },
      body: JSON.stringify({
        name,
        email,
        _subject: subject,
        _replyto: email,
        message,
      }),
    });

    const rawText = await res.text();
    let parsed: { success?: boolean | string; message?: string } = {};
    try {
      parsed = rawText ? JSON.parse(rawText) : {};
    } catch {
      console.error(
        "[Contact] FormSubmit non-JSON response:",
        res.status,
        rawText.slice(0, 300)
      );
    }

    const ok = res.ok && (parsed.success === true || parsed.success === "true");
    if (!ok) {
      console.error(
        "[Contact] FormSubmit rejected:",
        res.status,
        parsed.message ?? "no message"
      );
      return NextResponse.json({ error: GENERIC_ERROR }, { status: 502 });
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (err) {
    console.error("[Contact] Failed to forward message:", err);
    return NextResponse.json({ error: GENERIC_ERROR }, { status: 500 });
  }
}
