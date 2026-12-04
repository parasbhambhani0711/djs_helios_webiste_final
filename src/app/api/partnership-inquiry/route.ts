import { NextResponse } from "next/server";
import { Resend } from "resend";

const ALLOWED_CATEGORIES = new Set([
  "Title Partner",
  "Gold Partner",
  "Technical Partner",
  "Sponsor / Corporate",
  "Technical Collaboration",
  "Media & Press",
  "Collegiate Team / Student",
]);

const EMAIL_RE =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;

const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const MAX_TRACKED_IPS = 500;
const ipRequests = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  if (ipRequests.size > MAX_TRACKED_IPS) {
    for (const [key, entry] of ipRequests.entries()) {
      if (entry.resetAt <= now) ipRequests.delete(key);
    }
  }
  const existing = ipRequests.get(ip);
  if (!existing || existing.resetAt <= now) {
    ipRequests.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  if (existing.count >= RATE_MAX_REQUESTS) {
    return true;
  }
  existing.count += 1;
  return false;
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeSingleLine(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\r\n]+/g, " ").trim().slice(0, maxLen);
}

export async function POST(request: Request) {
  try {
    const contentType = request.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) {
      return NextResponse.json(
        { error: "Unsupported media type." },
        { status: 415 }
      );
    }

    const contentLength = Number(request.headers.get("content-length") || "0");
    if (Number.isFinite(contentLength) && contentLength > 16_384) {
      return NextResponse.json(
        { error: "Request payload too large." },
        { status: 413 }
      );
    }

    const forwardedFor = request.headers.get("x-forwarded-for");
    const clientIp =
      forwardedFor?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip")?.trim() ||
      "unknown";

    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Email service is not configured." },
        { status: 500 }
      );
    }

    let rawBody: unknown;
    try {
      rawBody = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON request body." },
        { status: 400 }
      );
    }

    if (!rawBody || typeof rawBody !== "object") {
      return NextResponse.json(
        { error: "Invalid inquiry payload." },
        { status: 400 }
      );
    }

    const payload = rawBody as Record<string, unknown>;
    const fullName = sanitizeSingleLine(payload.fullName, 100);
    const email = sanitizeSingleLine(payload.email, 150);
    const organization = sanitizeSingleLine(payload.organization, 120);
    const rawCategory = sanitizeSingleLine(payload.category, 60);
    const category = ALLOWED_CATEGORIES.has(rawCategory)
      ? rawCategory
      : "General Inquiry";
    const message =
      typeof payload.message === "string"
        ? payload.message.trim().slice(0, 2000)
        : "";

    if (fullName.length < 2) {
      return NextResponse.json(
        { error: "Please enter a valid name." },
        { status: 400 }
      );
    }

    if (!EMAIL_RE.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (message.length < 5) {
      return NextResponse.json(
        { error: "Please enter a brief message." },
        { status: 400 }
      );
    }

    const safeName = escapeHtml(fullName);
    const safeEmail = escapeHtml(email);
    const safeOrg = escapeHtml(organization || "Not provided");
    const safeCategory = escapeHtml(category);
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br/>");

    const resend = new Resend(apiKey);
    const recipient =
      process.env.CONTACT_RECIPIENT_EMAIL?.trim() || "djshelios@gmail.com";

    const { error } = await resend.emails.send({
      from: "DJS Helios Website <onboarding@resend.dev>",
      to: [recipient],
      replyTo: email,
      subject: `DJS Helios Inquiry (${category}) — ${fullName}`,
      html: `
        <div style="font-family: system-ui, -apple-system, sans-serif; color: #0B121E; max-width: 600px; padding: 24px; border: 1px solid #E2E8F0; border-radius: 12px;">
          <h2 style="margin: 0 0 12px; color: #0B121E;">New DJS Helios Website Inquiry</h2>
          <p style="margin: 0 0 16px; color: #475569; font-size: 14px;">
            Received from the official DJS Helios Solar Electric Vehicle website.
          </p>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 18px; font-size: 14px;">
            <tr><td style="padding: 8px 0; font-weight: 600; width: 140px;">Full Name</td><td style="padding: 8px 0;">${safeName}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: 600;">Email</td><td style="padding: 8px 0;">${safeEmail}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: 600;">Organization</td><td style="padding: 8px 0;">${safeOrg}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: 600;">Category</td><td style="padding: 8px 0;">${safeCategory}</td></tr>
          </table>
          <div style="padding: 14px; background-color: #F8FAFC; border-left: 4px solid #D97706; border-radius: 6px; font-size: 14px; line-height: 1.6;">
            ${safeMessage}
          </div>
        </div>
      `,
    });

    if (error) {
      return NextResponse.json(
        { error: error.message || "Unable to send inquiry right now." },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Unable to process inquiry right now." },
      { status: 500 }
    );
  }
}
