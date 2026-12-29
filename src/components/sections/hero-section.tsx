"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Download,
  ExternalLink,
} from "lucide-react";

import { Container } from "@/components/layout/container";
import { useSmoothScroll } from "@/components/layout/smooth-scroll-provider";
import { Button } from "@/components/ui/button";
import { DeveloperTerminal } from "@/components/visuals/developer-terminal";
import { siteConfig } from "@/data/experience";

gsap.registerPlugin(ScrollTrigger);

const HeroScene = dynamic(
  () => import("@/components/visuals/hero-scene").then((mod) => mod.HeroScene),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden="true"
        className="flex h-full w-full items-center justify-center"
      >
        <div className="relative size-60 sm:size-72">
          <div className="absolute inset-0 rounded-full border border-primary/25" />
          <div className="absolute inset-8 rotate-45 rounded-2xl border border-accent/30" />
        </div>
      </div>
    ),
  },
);

const SEQUENCE_WORDS = ["DESIGN.", "DEVELOP.", "BUILD.", "INNOVATE."] as const;

const TECH_TICKER = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Python",
  "Java",
  "PostgreSQL",
  "MongoDB",
  "MySQL",
  "Flutter & Dart",
  "Firebase",
  "Git · Postman · Docker",
] as const;

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const visualWrapRef = useRef<HTMLDivElement>(null);
  const { scrollToTarget, reducedMotion } = useSmoothScroll();
  const [wordIndex, setWordIndex] = useState(0);
  const [resumeNotice, setResumeNotice] = useState(false);

  const githubLink = siteConfig.socialLinks.find(
    (l) => l.platform === "github",
  );
  const linkedinLink = siteConfig.socialLinks.find(
    (l) => l.platform === "linkedin",
  );

  useEffect(() => {
    if (reducedMotion) return;
    const interval = window.setInterval(() => {
      setWordIndex((prev) => (prev + 1) % SEQUENCE_WORDS.length);
    }, 2400);
    return () => window.clearInterval(interval);
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !visualWrapRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(visualWrapRef.current, {
        yPercent: 12,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleResumeClick = () => {
    if (siteConfig.resumePath) {
      const link = document.createElement("a");
      link.href = siteConfig.resumePath;
      link.download = "Lathika-Kotian-Resume.pdf";
      link.click();
      return;
    }
    setResumeNotice(true);
    window.setTimeout(() => setResumeNotice(false), 4200);
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="bg-tech-grid relative flex min-h-[100dvh] flex-col justify-between overflow-x-clip border-b border-border pt-[72px]"
    >
      {/* Subtle architectural rim lighting (no excessive blobs) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_76%_36%,rgba(59,130,246,0.12),transparent_68%),radial-gradient(ellipse_40%_35%_at_65%_22%,rgba(124,58,237,0.14),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="bg-noise-subtle pointer-events-none absolute inset-0"
      />

      <Container
        size="wide"
        className="relative z-10 flex flex-1 flex-col justify-center py-12 sm:py-16 lg:py-20"
      >
        {/* Top identity rail */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-border/80 pb-5"
        >
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs tracking-[0.18em] uppercase">
            <span className="text-highlight">Beyond The Interface</span>
            <span aria-hidden="true" className="text-border">
              {"//"}
            </span>
            <span className="text-muted-foreground">
              {siteConfig.profession}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {siteConfig.availabilityConfirmed &&
            siteConfig.availabilityLabel ? (
              <span className="inline-flex items-center gap-2 rounded-full border border-highlight/35 bg-highlight/10 px-3 py-1 font-mono text-[11px] text-highlight">
                <span className="size-1.5 rounded-full bg-highlight" />
                {siteConfig.availabilityLabel}
              </span>
            ) : (
              <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-foreground uppercase">
                <span className="text-muted-foreground">Mode:</span>
                <span className="relative inline-flex h-5 min-w-[6.2rem] items-center overflow-hidden text-highlight">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={SEQUENCE_WORDS[wordIndex]}
                      initial={reducedMotion ? false : { y: 12, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={reducedMotion ? undefined : { y: -12, opacity: 0 }}
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {SEQUENCE_WORDS[wordIndex]}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </div>
            )}
          </div>
        </motion.div>

        {/* Main 12-col hero composition */}
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left: Identity, Display Heading, CTAs */}
          <div className="space-y-8 lg:col-span-7">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="space-y-3"
            >
              <p className="inline-flex items-center gap-2 font-heading text-lg font-medium tracking-tight text-foreground sm:text-xl">
                <span
                  aria-hidden="true"
                  className="inline-block h-px w-8 bg-highlight"
                />
                <span>{siteConfig.name}</span>
              </p>

              <h1 className="text-display-hero font-heading font-semibold text-foreground">
                <span className="block">Building Digital</span>
                <span className="block bg-gradient-to-r from-foreground via-foreground to-accent bg-clip-text text-transparent">
                  Experiences That
                </span>
                <span className="block">
                  Make An <span className="text-highlight">Impact.</span>
                </span>
              </h1>
            </motion.div>

            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              I turn ideas into interactive digital experiences through
              thoughtful design, clean code and scalable engineering.
            </motion.p>

            {/* Primary CTA + Resume + Socials */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.3,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="space-y-4"
            >
              <div className="flex flex-wrap items-center gap-3">
                <Button
                  size="lg"
                  data-cursor="WORK"
                  onClick={() => scrollToTarget("#projects")}
                  className="h-12 rounded-full bg-highlight px-6 font-mono text-xs font-semibold tracking-[0.14em] text-[#090B12] uppercase hover:bg-highlight/90"
                >
                  <span>View My Work</span>
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  onClick={handleResumeClick}
                  className="h-12 rounded-full border-border bg-card/70 px-6 font-mono text-xs tracking-[0.14em] text-foreground uppercase hover:border-highlight/60 hover:text-highlight"
                >
                  <Download className="size-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </Button>
              </div>

              {resumeNotice ? (
                <p role="status" className="font-mono text-xs text-highlight">
                  Add your PDF to public/resume/ and set resumePath in
                  src/data/experience.ts to enable direct downloads.
                </p>
              ) : null}

              <div className="flex flex-wrap items-center gap-5 pt-2 font-mono text-xs text-muted-foreground">
                {githubLink?.href ? (
                  <a
                    href={githubLink.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
                  >
                    <Code2
                      className="size-3.5 text-highlight"
                      aria-hidden="true"
                    />
                    <span>GitHub</span>
                    <ExternalLink className="size-3" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => scrollToTarget("#contact")}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
                  >
                    <Code2
                      className="size-3.5 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <span>GitHub (Add URL)</span>
                  </button>
                )}

                {linkedinLink?.href ? (
                  <a
                    href={linkedinLink.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
                  >
                    <span
                      className="size-1.5 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    <span>LinkedIn</span>
                    <ExternalLink className="size-3" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => scrollToTarget("#contact")}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
                  >
                    <span
                      className="size-1.5 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    <span>LinkedIn (Add URL)</span>
                  </button>
                )}
              </div>
            </motion.div>
          </div>

          {/* Right: 3D Geometric Visual + Floating Interactive Terminal */}
          <div
            ref={visualWrapRef}
            className="relative flex flex-col items-center lg:col-span-5"
          >
            <div className="relative h-[280px] w-full max-w-[460px] sm:h-[340px] lg:h-[380px]">
              <HeroScene reducedMotion={reducedMotion} />
            </div>

            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.36,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative z-10 -mt-12 w-full max-w-[440px]"
            >
              <DeveloperTerminal />
            </motion.div>
          </div>
        </div>
      </Container>

      {/* Bottom tech strip + scroll indicator */}
      <div className="relative z-10 border-t border-border bg-surface/80 backdrop-blur-sm">
        <Container
          size="wide"
          className="flex items-center justify-between gap-6 py-4"
        >
          <div className="relative flex-1 overflow-hidden">
            <div className="animate-marquee flex w-max items-center gap-8 font-mono text-xs tracking-[0.14em] whitespace-nowrap text-muted-foreground uppercase">
              {[...TECH_TICKER, ...TECH_TICKER].map((item, idx) => (
                <span
                  key={`${item}-${idx}`}
                  className="inline-flex items-center gap-8"
                >
                  <span>{item}</span>
                  <span aria-hidden="true" className="text-highlight/60">
                    ✦
                  </span>
                </span>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => scrollToTarget("#about")}
            className="hidden shrink-0 items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-foreground uppercase transition-colors hover:text-highlight sm:inline-flex"
          >
            <span>Scroll</span>
            <ArrowDown className="size-3.5" aria-hidden="true" />
          </button>
        </Container>
      </div>
    </section>
  );
}
