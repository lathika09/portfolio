import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

import { contactFormSchema } from "@/lib/validations";

// Nodemailer requires the Node.js runtime (not Edge).
export const runtime = "nodejs";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/**
 * Contact submission endpoint powered by Gmail SMTP + Nodemailer.
 * - Validates input strictly with Zod.
 * - Escapes HTML to prevent injection inside email clients.
 * - Reads credentials strictly from server-side environment variables (.env.local / Vercel).
 * - Never exposes SMTP credentials in logs or API responses.
 */
export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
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

  const host = (process.env.SMTP_HOST ?? "smtp.gmail.com").trim();
  const port = Number.parseInt(process.env.SMTP_PORT ?? "465", 10);
  const secure = process.env.SMTP_SECURE
    ? process.env.SMTP_SECURE.toLowerCase() === "true"
    : port === 465;
  const user = (process.env.SMTP_USER ?? "").trim();
  const pass = (process.env.SMTP_PASS ?? "").replaceAll(" ", "").trim();
  const recipient = (
    process.env.CONTACT_EMAIL_TO ??
    user ??
    "lathikakotian34@gmail.com"
  ).trim();
  const fromAddress = (
    process.env.CONTACT_EMAIL_FROM ?? `Portfolio Contact <${user}>`
  ).trim();

  if (!user || !pass) {
    return NextResponse.json(
      {
        error:
          "SMTP credentials are not configured yet. Add SMTP_USER and SMTP_PASS (your Gmail App Password) to lathika-portfolio/.env.local and restart the server.",
      },
      { status: 501 },
    );
  }

  if (Number.isNaN(port) || port <= 0) {
    return NextResponse.json(
      { error: "Invalid SMTP_PORT configuration." },
      { status: 500 },
    );
  }

  const { name, email, subject, message } = parsed.data;
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message).replaceAll("\n", "<br />");

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: {
      user,
      pass,
    },
  });

  try {
    const info = await transporter.sendMail({
      from: fromAddress,
      to: recipient || "lathikakotian34@gmail.com",
      replyTo: email,
      subject: `[Portfolio] ${subject}`,
      text: [
        "New portfolio contact message",
        `Name: ${name}`,
        `Email: ${email}`,
        `Subject: ${subject}`,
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
          "Unable to send email right now. Please verify your SMTP_USER and Gmail App Password in .env.local.",
      },
      { status: 502 },
    );
  }
}
