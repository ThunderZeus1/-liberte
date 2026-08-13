import { NextResponse } from "next/server";
import { Resend } from "resend";
import { siteConfig } from "@/lib/site-config";

type InquiryPayload = {
  name?: string;
  phone?: string;
  email?: string;
  destination?: string;
  departureDate?: string;
  returnDate?: string;
  travelers?: string;
  travelType?: string;
  message?: string;
  // Honeypot — a real visitor never sees or fills this field (hidden via CSS).
  // Bots that blindly fill every form field trip it, so we can silently drop the submission.
  company?: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const FIELD_MAX_LENGTHS: Record<keyof Omit<InquiryPayload, "message" | "company">, number> = {
  name: 200,
  phone: 40,
  email: 200,
  destination: 200,
  departureDate: 40,
  returnDate: 40,
  travelers: 20,
  travelType: 40,
};

/** Returns the trimmed string if `value` is a string within `maxLength`, otherwise `undefined`. */
function asBoundedString(value: unknown, maxLength: number): string | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > maxLength) return undefined;
  return trimmed;
}

const INQUIRY_TO_EMAIL = process.env.INQUIRY_TO_EMAIL || siteConfig.email;
// Must be an address on a domain verified in Resend (or "onboarding@resend.dev" for testing).
const INQUIRY_FROM_EMAIL = process.env.INQUIRY_FROM_EMAIL || "onboarding@resend.dev";

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildEmailHtml(payload: InquiryPayload) {
  const rows: [string, string | undefined][] = [
    ["Name", payload.name],
    ["Phone", payload.phone],
    ["Email", payload.email],
    ["Destination", payload.destination],
    ["Departure date", payload.departureDate],
    ["Return date", payload.returnDate],
    ["Travelers", payload.travelers],
    ["Travel type", payload.travelType],
  ];

  const rowsHtml = rows
    .filter(([, value]) => value?.trim())
    .map(
      ([label, value]) =>
        `<tr><td style="padding:6px 12px;color:#666;font-weight:600;">${escapeHtml(label)}</td><td style="padding:6px 12px;">${escapeHtml(value!)}</td></tr>`
    )
    .join("");

  const messageHtml = payload.message?.trim()
    ? `<p style="margin-top:16px;white-space:pre-wrap;">${escapeHtml(payload.message.slice(0, 500))}</p>`
    : "";

  return `
    <div style="font-family:sans-serif;">
      <h2>New travel inquiry — ${escapeHtml(siteConfig.name)}</h2>
      <table style="border-collapse:collapse;">${rowsHtml}</table>
      ${messageHtml}
    </div>
  `;
}

/**
 * Lead-capture endpoint — validates the inquiry and emails it to the
 * business inbox via Resend. Set RESEND_API_KEY (and optionally
 * INQUIRY_TO_EMAIL / INQUIRY_FROM_EMAIL) in .env.local to enable delivery;
 * without a key, inquiries are still accepted and logged, just not emailed.
 */
export async function POST(request: Request) {
  let raw: unknown;

  try {
    raw = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  // Honeypot tripped — pretend success so bots don't learn to leave it blank.
  if (asBoundedString((raw as InquiryPayload).company, 200)) {
    return NextResponse.json({ success: true });
  }

  const payload: InquiryPayload = {};
  for (const [key, maxLength] of Object.entries(FIELD_MAX_LENGTHS)) {
    payload[key as keyof typeof FIELD_MAX_LENGTHS] = asBoundedString(
      (raw as Record<string, unknown>)[key],
      maxLength
    );
  }
  const rawMessage = (raw as Record<string, unknown>).message;
  const message = typeof rawMessage === "string" ? rawMessage.trim().slice(0, 500) : undefined;

  const { name, phone, email, destination } = payload;

  if (!name || !phone || !email || !destination) {
    return NextResponse.json(
      { error: "Name, phone, email, and destination are required." },
      { status: 400 }
    );
  }

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Please provide a valid email address." }, { status: 400 });
  }

  console.info("[inquiry]", {
    ...payload,
    message,
    receivedAt: new Date().toISOString(),
  });

  if (resend) {
    try {
      await resend.emails.send({
        from: `${siteConfig.name} Website <${INQUIRY_FROM_EMAIL}>`,
        to: INQUIRY_TO_EMAIL,
        replyTo: email,
        subject: `New inquiry from ${name} — ${destination}`,
        html: buildEmailHtml({ ...payload, message }),
      });
    } catch (err) {
      console.error("[inquiry] Failed to send email via Resend:", err);
      // Inquiry was still captured in logs above; don't fail the request over email delivery.
    }
  } else {
    console.warn(
      "[inquiry] RESEND_API_KEY not set — skipping email delivery. See .env.example."
    );
  }

  return NextResponse.json({ success: true });
}
