import { NextResponse } from "next/server";

import { contactFormSchema } from "@/lib/validations";

/**
 * Contact submission endpoint skeleton.
 * Validates incoming payloads with Zod and returns 501 until a real email provider is configured.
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

  const isEmailConfigured = Boolean(
    process.env.EMAIL_API_KEY &&
    process.env.CONTACT_EMAIL_TO &&
    process.env.CONTACT_EMAIL_FROM,
  );

  if (!isEmailConfigured) {
    return NextResponse.json(
      {
        error:
          "Contact delivery is not configured yet. Set EMAIL_API_KEY, CONTACT_EMAIL_FROM, and CONTACT_EMAIL_TO to enable email sending.",
      },
      { status: 501 },
    );
  }

  // Wire up your chosen email provider (e.g. Resend, Postmark, SMTP) here.
  return NextResponse.json(
    {
      error:
        "Email provider integration has not been implemented yet in src/app/api/contact/route.ts.",
    },
    { status: 501 },
  );
}
