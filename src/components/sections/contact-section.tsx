"use client";

import { useState, type FormEvent } from "react";
import { motion } from "motion/react";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Download,
  Mail,
  Send,
} from "lucide-react";

import { DeveloperMascot } from "@/components/brand/developer-mascot";
import { Container } from "@/components/layout/container";
import { useSmoothScroll } from "@/components/layout/smooth-scroll-provider";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/ui/magnetic";
import { siteConfig } from "@/data/experience";
import { contactFormSchema } from "@/lib/validations";

type SubmitState =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success"; message: string }
  | { kind: "info"; message: string }
  | { kind: "error"; message: string };

const ENDING_LINES = [
  { text: "LET'S BUILD", highlight: false },
  { text: "SOMETHING", highlight: false },
  { text: "GREAT.", highlight: true },
] as const;

export function ContactSection() {
  const { reducedMotion } = useSmoothScroll();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ kind: "idle" });
  const [resumeHint, setResumeHint] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setFieldErrors({});

    const parsed = contactFormSchema.safeParse({
      name,
      email,
      subject,
      message,
    });

    if (!parsed.success) {
      setFieldErrors(parsed.error.flatten().fieldErrors);
      setSubmitState({
        kind: "error",
        message: "Please review the highlighted fields before sending.",
      });
      return;
    }

    setSubmitState({ kind: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const data = (await response.json()) as {
        error?: string;
        message?: string;
        fieldErrors?: Record<string, string[]>;
      };

      if (response.ok) {
        setSubmitState({
          kind: "success",
          message: data.message ?? "Your message has been sent.",
        });
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
        return;
      }

      if (response.status === 501) {
        setSubmitState({
          kind: "info",
          message:
            data.error ??
            "Email delivery is not configured yet. Connect an email provider in /api/contact to enable submissions.",
        });
        return;
      }

      if (data.fieldErrors) {
        setFieldErrors(data.fieldErrors);
      }

      setSubmitState({
        kind: "error",
        message: data.error ?? "Unable to send your message right now.",
      });
    } catch {
      setSubmitState({
        kind: "error",
        message: "Network error while sending message. Please try again.",
      });
    }
  };

  const handleResume = () => {
    if (siteConfig.resumePath) {
      const link = document.createElement("a");
      link.href = siteConfig.resumePath;
      link.download = "Lathika-Kotian-Resume.pdf";
      link.click();
      return;
    }
    setResumeHint(true);
    window.setTimeout(() => setResumeHint(false), 4500);
  };

  const [headingStarted, setHeadingStarted] = useState(false);

  return (
    <section
      id="contact"
      className="bg-tech-grid relative scroll-mt-nav overflow-x-clip bg-surface py-10 transition-colors sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="bg-contact-glow pointer-events-none absolute inset-0"
      />

      <Container size="wide" className="relative z-10 space-y-16">
        {/* Cinematic kinetic typography reveal */}
        <div className="space-y-6">
          <div className="inline-flex items-center gap-3 font-mono text-xs tracking-chapter uppercase">
            <span className="text-highlight">06</span>
            <span aria-hidden="true" className="h-px w-8 bg-border" />
            <span className="text-muted-foreground">Start a conversation</span>
          </div>

          <h2 className="text-display-contact font-heading font-semibold text-foreground uppercase">
            {ENDING_LINES.map((line, idx) => (
              <span key={line.text} className="block pb-1">
                <motion.span
                  initial={
                    reducedMotion
                      ? false
                      : {
                          y: "110%",
                          opacity: 0,
                          filter: "blur(8px)",
                        }
                  }
                  whileInView={{
                    y: "0%",
                    opacity: 1,
                    filter: "blur(0px)",
                  }}
                  viewport={{
                    once: true,
                    amount: 0.3,
                  }}
                  transition={{
                    duration: 0.9,
                    delay: idx * 0.16,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`inline-block ${
                    line.highlight ? "text-highlight" : ""
                  }`}
                >
                  {line.text}
                </motion.span>
              </span>
            ))}
          </h2>
        </div>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Direct channels */}
          <div className="space-y-6 lg:col-span-5">
            <p className="max-w-md text-base leading-relaxed text-muted-foreground">
              Open to conversations about Frontend Developer and Full Stack
              Developer opportunities, collaborations, and meaningful software
              projects.
            </p>

            <DeveloperMascot
              pose="welcoming"
              bubble="Let's chat about your next role or product idea!"
              size="sm"
            />

            <div className="shadow-editorial divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
              {siteConfig.socialLinks.map((link) => {
                if (link.href) {
                  return (
                    <a
                      key={link.id}
                      href={link.href}
                      target={link.platform === "email" ? undefined : "_blank"}
                      rel={
                        link.platform === "email"
                          ? undefined
                          : "noopener noreferrer"
                      }
                      data-cursor="OPEN"
                      className="group flex items-center justify-between gap-4 p-5 transition-colors hover:bg-surface"
                    >
                      <div>
                        <p className="font-mono text-label tracking-meta text-muted-foreground uppercase">
                          {link.label}
                        </p>
                        <p className="mt-1 font-heading text-base font-medium text-foreground">
                          {link.handle}
                        </p>
                      </div>
                      <ArrowUpRight
                        className="size-5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-highlight"
                        aria-hidden="true"
                      />
                    </a>
                  );
                }

                return (
                  <div
                    key={link.id}
                    className="flex items-center justify-between gap-4 p-5"
                  >
                    <div>
                      <p className="font-mono text-label tracking-meta text-muted-foreground uppercase">
                        {link.label}
                      </p>
                      <p className="mt-1 font-mono text-xs text-muted-foreground/85">
                        {link.handle}
                      </p>
                    </div>
                    <Mail
                      className="size-4 text-muted-foreground/60"
                      aria-hidden="true"
                    />
                  </div>
                );
              })}

              <button
                type="button"
                onClick={handleResume}
                className="group flex w-full items-center justify-between gap-4 p-5 text-left transition-colors hover:bg-surface"
              >
                <div>
                  <p className="font-mono text-label tracking-meta text-highlight uppercase">
                    Resume
                  </p>
                  <p className="mt-1 font-heading text-base font-medium text-foreground">
                    {siteConfig.resumePath
                      ? "Download PDF Resume"
                      : "Resume PDF (Pending upload)"}
                  </p>
                </div>
                <Download
                  className="size-5 text-muted-foreground transition-colors group-hover:text-highlight"
                  aria-hidden="true"
                />
              </button>
            </div>

            {resumeHint ? (
              <p role="status" className="font-mono text-xs text-highlight">
                Place your PDF in public/resume/ and set resumePath in
                src/data/experience.ts to activate direct download.
              </p>
            ) : null}
          </div>

          {/* Interactive validated form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="shadow-editorial space-y-5 rounded-2xl border border-border bg-card p-6 sm:p-8 lg:col-span-7"
          >
            <div className="flex items-center justify-between border-b border-border/80 pb-4">
              <p className="font-mono text-xs tracking-meta text-foreground uppercase">
                Send a message
              </p>
              <span className="font-mono text-label text-muted-foreground">
                SMTP · lathikakotian34@gmail.com
              </span>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-label tracking-wider text-muted-foreground uppercase"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  autoComplete="name"
                  aria-invalid={Boolean(fieldErrors.name?.length)}
                  className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground transition-colors placeholder:text-muted-foreground/65 focus:border-highlight focus:outline-none"
                />
                {fieldErrors.name?.[0] ? (
                  <p className="text-xs text-destructive">
                    {fieldErrors.name[0]}
                  </p>
                ) : null}
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-label tracking-wider text-muted-foreground uppercase"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                  aria-invalid={Boolean(fieldErrors.email?.length)}
                  className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground transition-colors placeholder:text-muted-foreground/65 focus:border-highlight focus:outline-none"
                />
                {fieldErrors.email?.[0] ? (
                  <p className="text-xs text-destructive">
                    {fieldErrors.email[0]}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="contact-subject"
                className="block font-mono text-label tracking-wider text-muted-foreground uppercase"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Role opportunity, collaboration, or project inquiry"
                aria-invalid={Boolean(fieldErrors.subject?.length)}
                className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground transition-colors placeholder:text-muted-foreground/65 focus:border-highlight focus:outline-none"
              />
              {fieldErrors.subject?.[0] ? (
                <p className="text-xs text-destructive">
                  {fieldErrors.subject[0]}
                </p>
              ) : null}
            </div>

            <div className="space-y-2">
              <label
                htmlFor="contact-message"
                className="block font-mono text-label tracking-wider text-muted-foreground uppercase"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your idea, role, or timeline..."
                aria-invalid={Boolean(fieldErrors.message?.length)}
                className="w-full resize-y rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground transition-colors placeholder:text-muted-foreground/65 focus:border-highlight focus:outline-none"
              />
              {fieldErrors.message?.[0] ? (
                <p className="text-xs text-destructive">
                  {fieldErrors.message[0]}
                </p>
              ) : null}
            </div>

            {submitState.kind === "success" ? (
              <div
                role="status"
                className="flex items-start gap-2.5 rounded-lg border border-highlight/40 bg-highlight/10 p-3.5 text-sm text-highlight"
              >
                <CheckCircle2
                  className="mt-0.5 size-4 shrink-0"
                  aria-hidden="true"
                />
                <span>{submitState.message}</span>
              </div>
            ) : null}

            {submitState.kind === "info" ? (
              <div
                role="status"
                className="flex items-start gap-2.5 rounded-lg border border-accent/40 bg-accent/10 p-3.5 text-xs leading-relaxed text-foreground"
              >
                <AlertCircle
                  className="mt-0.5 size-4 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <span>{submitState.message}</span>
              </div>
            ) : null}

            {submitState.kind === "error" ? (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-lg border border-destructive/40 bg-destructive/10 p-3.5 text-xs text-destructive"
              >
                <AlertCircle
                  className="mt-0.5 size-4 shrink-0"
                  aria-hidden="true"
                />
                <span>{submitState.message}</span>
              </div>
            ) : null}

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <p className="font-mono text-label text-muted-foreground">
                Validated with Zod · Delivered via Nodemailer SMTP
              </p>
              <Magnetic>
                <Button
                  type="submit"
                  size="lg"
                  disabled={submitState.kind === "submitting"}
                  data-cursor="SEND"
                  className="h-12 rounded-full bg-highlight px-7 font-mono text-xs font-semibold tracking-label text-highlight-foreground uppercase hover:bg-highlight/90"
                >
                  <span>
                    {submitState.kind === "submitting"
                      ? "Sending..."
                      : "Send Message"}
                  </span>
                  <Send className="size-3.5" aria-hidden="true" />
                </Button>
              </Magnetic>
            </div>
          </form>
        </div>
      </Container>
    </section>
  );
}
