/**
 * Server-only environment variable reader and validator.
 * Never import this module into Client Components.
 */
export interface SmtpConfig {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
  to: string;
  from: string;
}

export function getSmtpConfig(): SmtpConfig | null {
  const user = (process.env.SMTP_USER ?? "").trim();
  const pass = (process.env.SMTP_PASS ?? "").replaceAll(" ", "").trim();

  if (!user || !pass) {
    return null;
  }

  const host = (process.env.SMTP_HOST ?? "smtp.gmail.com").trim();
  const parsedPort = Number.parseInt(process.env.SMTP_PORT ?? "465", 10);
  const port = Number.isFinite(parsedPort) && parsedPort > 0 ? parsedPort : 465;
  const secure = process.env.SMTP_SECURE
    ? process.env.SMTP_SECURE.toLowerCase() === "true"
    : port === 465;
  const to = (
    process.env.CONTACT_EMAIL_TO ??
    user ??
    "lathikakotian34@gmail.com"
  ).trim();
  const from = (
    process.env.CONTACT_EMAIL_FROM ?? `Portfolio Contact <${user}>`
  ).trim();

  return { host, port, secure, user, pass, to, from };
}
