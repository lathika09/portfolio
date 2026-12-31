import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

import { getSmtpConfig } from "@/lib/env";
import { contactFormSchema } from "@/lib/validations";

// Nodemailer requires the Node.js runtime (not Edge).
export const runtime = "nodejs";

const MAX_BODY_BYTES = 16_384; // 16 KB
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;

const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/**
 * Strips CR/LF and ASCII control characters to prevent email header injection.
 */
function stripHeaderControls(value: string): string {
  return value.replaceAll(/[\r\n\u0000-\u001F\u007F]/g, " ").trim();
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfter: number } {
  const now = Date.now();

  // Prune expired buckets opportunistically
  for (const [key, entry] of rateLimitStore.entries()) {
    if (entry.resetAt <= now) {
      rateLimitStore.delete(key);
    }
  }

  const existing = rateLimitStore.get(ip);
  if (!existing || existing.resetAt <= now) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return { allowed: true, retryAfter: 0 };
  }

  if (existing.count >= RATE_LIMIT_MAX_REQUESTS) {
    const retryAfter = Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
    return { allowed: false, retryAfter };
  }

  existing.count += 1;
  return { allowed: true, retryAfter: 0 };
}

/**
 * Hardened contact endpoint powered by Gmail SMTP + Nodemailer.
 * Protections: body size cap, IP rate limiting, honeypot trap, Zod validation,
 * header-injection stripping, HTML escaping, and safe error responses.
 */
export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return NextResponse.json(
      { error: "Request body is too large." },
      { status: 413 },
    );
  }

  const ip = getClientIp(request);
  const rate = checkRateLimit(ip);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        error: "Too many messages sent recently. Please try again later.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfter) },
      },
    );
  }

  let body: unknown;
  try {
    const rawText = await request.text();
    if (rawText.length > MAX_BODY_BYTES) {
      return NextResponse.json(
        { error: "Request body is too large." },
        { status: 413 },
      );
    }
    body = JSON.parse(rawText);
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 },
    );
  }

  const parsed = contactFormSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Validation failed.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  const { name, email, subject, message, website } = parsed.data;

  // Honeypot triggered — respond neutrally without calling SMTP
  if (website && website.trim().length > 0) {
    return NextResponse.json(
      {
        message:
          "Message sent successfully! Thank you for reaching out — I'll get back to you soon.",
      },
      { status: 200 },
    );
  }

  const smtp = getSmtpConfig();
  if (!smtp) {
    return NextResponse.json(
      {
        error:
          "SMTP credentials are not configured yet. Add SMTP_USER and SMTP_PASS (your Gmail App Password) to .env.local and restart the server.",
      },
      { status: 501 },
    );
  }

  const cleanName = stripHeaderControls(name);
  const cleanEmail = stripHeaderControls(email);
  const cleanSubject = stripHeaderControls(subject);

  const safeName = escapeHtml(cleanName);
  const safeEmail = escapeHtml(cleanEmail);
  const safeSubject = escapeHtml(cleanSubject);
  const safeMessage = escapeHtml(message).replaceAll("\n", "<br />");

  const transporter = nodemailer.createTransport({
    host: smtp.host,
    port: smtp.port,
    secure: smtp.secure,
    auth: {
      user: smtp.user,
      pass: smtp.pass,
    },
  });

  try {
    const info = await transporter.sendMail({
      from: smtp.from,
      to: smtp.to,
      replyTo: cleanEmail,
      subject: `[Portfolio] ${cleanSubject}`,
      text: [
        "New portfolio contact message",
        `Name: ${cleanName}`,
        `Email: ${cleanEmail}`,
        `Subject: ${cleanSubject}`,
        "",
        message,
      ].join("\n"),
      html: `
        <div style="font-family: Inter, system-ui, sans-serif; line-height: 1.6; color: #111827; max-width: 600px;">
          <h2 style="margin: 0 0 12px; color: #6D28D9;">New Portfolio Contact Message</h2>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px;">
            <tr>
              <td style="padding: 6px 0; font-weight: 600; width: 90px;">Name:</td>
              <td style="padding: 6px 0;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; font-weight: 600;">Email:</td>
              <td style="padding: 6px 0;"><a href="mailto:${safeEmail}">${safeEmail}</a></td>
            </tr>
            <tr>
              <td style="padding: 6px 0; font-weight: 600;">Subject:</td>
              <td style="padding: 6px 0;">${safeSubject}</td>
            </tr>
          </table>
          <div style="padding: 14px 16px; border: 1px solid #E5E7EB; border-radius: 10px; background: #F8F9FC;">
            ${safeMessage}
          </div>
        </div>
      `,
    });

    return NextResponse.json(
      {
        message:
          "Message sent successfully! Thank you for reaching out — I'll get back to you soon.",
        messageId: info.messageId ?? null,
      },
      { status: 200 },
    );
  } catch {
    return NextResponse.json(
      {
        error:
          "Unable to send email right now. Please try again later or email directly.",
      },
      { status: 502 },
    );
  }
}
