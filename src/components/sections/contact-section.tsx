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
  const [website, setWebsite] = useState("");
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
      website,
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

  return (
    <section
      id="contact"
      className="bg-tech-grid relative scroll-mt-nav overflow-x-clip bg-surface py-18 transition-colors"
    >
      <div
        aria-hidden="true"
        className="bg-contact-glow pointer-events-none absolute inset-0"
      />

      <Container size="wide" className="relative z-10 space-y-16">
        {/* Cinematic kinetic typography reveal */}
        <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-6 lg:col-span-8">
            <div className="inline-flex items-center gap-3 font-mono text-xs tracking-chapter uppercase">
              <span className="text-highlight">06</span>
              <span aria-hidden="true" className="h-px w-8 bg-border" />
              <span className="text-muted-foreground">
                Start a conversation
              </span>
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

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, scale: 0.94, x: 24 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            whileHover={reducedMotion ? undefined : { y: -5 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{
              duration: 0.75,
              delay: 0.35,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative hidden aspect-square min-h-72 items-center justify-center rounded-full lg:col-span-4 lg:flex"
            aria-hidden="true"
          >
            <div className="absolute inset-2 rounded-full bg-[radial-gradient(circle_at_center,rgba(var(--highlight-rgb),0.13)_0%,transparent_52%,rgba(var(--foreground-rgb),0.025)_70%,transparent_72%)]" />

            <motion.div
              animate={reducedMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
              className="absolute inset-[12%] rounded-full border border-dashed border-highlight/30"
            >
              <motion.span
                animate={reducedMotion ? undefined : { scale: [1, 1.55, 1] }}
                transition={{
                  duration: 2.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute top-0 left-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-card bg-highlight shadow-[0_0_22px_var(--highlight)]"
              />
              <span className="absolute right-[5%] bottom-[18%] size-2.5 rounded-full bg-accent shadow-[0_0_16px_var(--accent)]" />
              <span className="absolute bottom-[6%] left-[20%] size-1.5 rounded-full bg-primary" />
            </motion.div>

            <motion.div
              animate={reducedMotion ? undefined : { rotate: -360 }}
              transition={{ duration: 17, repeat: Infinity, ease: "linear" }}
              className="absolute inset-[23%] rounded-full border border-border/80"
            >
              <span className="absolute top-[8%] right-[8%] size-2 rounded-full bg-foreground/50" />
              <span className="absolute bottom-[8%] left-[8%] size-2 rounded-full bg-highlight/70" />
            </motion.div>

            <motion.div
              animate={
                reducedMotion
                  ? undefined
                  : { scale: [0.82, 1.28], opacity: [0.5, 0] }
              }
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeOut" }}
              className="absolute size-44 rounded-full border border-highlight/25"
            />
            <motion.div
              animate={
                reducedMotion
                  ? undefined
                  : { scale: [0.82, 1.28], opacity: [0.35, 0] }
              }
              transition={{
                duration: 3.2,
                delay: 1.6,
                repeat: Infinity,
                ease: "easeOut",
              }}
              className="absolute size-44 rounded-full border border-accent/20"
            />

            <motion.div
              animate={
                reducedMotion
                  ? undefined
                  : { y: [0, -7, 0], rotateY: [0, 4, 0] }
              }
              transition={{
                duration: 4.8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="shadow-editorial relative z-10 flex size-40 flex-col items-center justify-center rounded-full border border-highlight/30 bg-card/90 text-center backdrop-blur-xl"
              style={{ transformPerspective: 800 }}
            >
              <motion.span
                animate={reducedMotion ? undefined : { scale: [1, 1.08, 1] }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="mb-3 flex size-12 items-center justify-center rounded-full border border-highlight/20 bg-highlight/10 text-highlight"
              >
                <Mail className="size-5" aria-hidden="true" />
              </motion.span>
              <p className="font-mono text-[9px] tracking-[0.24em] text-muted-foreground uppercase">
                Current status
              </p>
              <p className="mt-1.5 max-w-28 font-heading text-sm leading-tight font-semibold text-foreground">
                Open to opportunities
              </p>
            </motion.div>

            <motion.div
              animate={
                reducedMotion
                  ? undefined
                  : { y: [0, -5, 0], rotate: [-2, 2, -2] }
              }
              transition={{
                duration: 5.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute top-[16%] right-[2%] z-20 rounded-full border border-border bg-card/95 px-3 py-1.5 font-mono text-[9px] tracking-[0.16em] text-foreground shadow-lg backdrop-blur-md"
            >
              <span className="mr-1.5 inline-block size-1.5 rounded-full bg-highlight shadow-[0_0_8px_var(--highlight)]" />
              AVAILABLE
            </motion.div>

            <motion.div
              animate={
                reducedMotion ? undefined : { y: [0, 6, 0], rotate: [2, -2, 2] }
              }
              transition={{
                duration: 6.2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.4,
              }}
              className="absolute bottom-[18%] left-[-1%] z-20 rounded-lg border border-border bg-card/95 px-3 py-2 font-mono text-[9px] tracking-[0.12em] text-muted-foreground shadow-lg backdrop-blur-md"
            >
              <span className="text-highlight">&lt;/&gt;</span> BUILDING IDEAS
            </motion.div>

            <div className="absolute top-10 left-5 font-mono text-[9px] tracking-[0.28em] text-muted-foreground/60 uppercase">
              {new Date().getFullYear()}
            </div>
            <span className="absolute right-3 bottom-5 font-mono text-[9px] tracking-[0.22em] text-highlight uppercase">
              Let&apos;s talk
            </span>
          </motion.div>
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
              bubble="Open to exciting ideas and opportunities!"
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
                TO · lathikakotian34@gmail.com
              </span>
            </div>

            <div className="sr-only" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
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
