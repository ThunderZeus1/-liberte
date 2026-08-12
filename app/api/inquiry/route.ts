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
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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
  let payload: InquiryPayload;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { name, phone, email, destination, message } = payload;

  if (!name?.trim() || !phone?.trim() || !email?.trim() || !destination?.trim()) {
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
    message: message?.slice(0, 500),
    receivedAt: new Date().toISOString(),
  });

  if (resend) {
    try {
      await resend.emails.send({
        from: `${siteConfig.name} Website <${INQUIRY_FROM_EMAIL}>`,
        to: INQUIRY_TO_EMAIL,
        replyTo: email,
        subject: `New inquiry from ${name} — ${destination}`,
        html: buildEmailHtml(payload),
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
