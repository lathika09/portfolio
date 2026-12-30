"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Download,
  ExternalLink,
} from "lucide-react";

import { DeveloperMascot } from "@/components/brand/developer-mascot";
import { Container } from "@/components/layout/container";
import { useSmoothScroll } from "@/components/layout/smooth-scroll-provider";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/ui/magnetic";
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

const HEADING_LINES = [
  ["Building", "Digital"],
  ["Experiences", "That"],
  ["Make", "An", "Impact."],
] as const;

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
  const headingWrapRef = useRef<HTMLDivElement>(null);
  const copyWrapRef = useRef<HTMLDivElement>(null);
  const sceneWrapRef = useRef<HTMLDivElement>(null);
  const terminalWrapRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const floaterARef = useRef<HTMLDivElement>(null);
  const floaterBRef = useRef<HTMLDivElement>(null);

  const { scrollToTarget, reducedMotion } = useSmoothScroll();
  const [wordIndex, setWordIndex] = useState(0);
  const [resumeNotice, setResumeNotice] = useState(false);

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const smoothX = useSpring(px, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(py, { stiffness: 120, damping: 24 });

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

  // Choreographed GSAP ScrollTrigger exit sequence
  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
      });

      if (headingWrapRef.current) {
        tl.to(
          headingWrapRef.current,
          { scale: 0.9, yPercent: -10, opacity: 0.55, ease: "none" },
          0,
        );
      }

      if (copyWrapRef.current) {
        tl.to(
          copyWrapRef.current,
          { yPercent: -18, opacity: 0.35, ease: "none" },
          0,
        );
      }

      if (sceneWrapRef.current) {
        tl.to(
          sceneWrapRef.current,
          {
            xPercent: 10,
            yPercent: 18,
            rotation: 16,
            scale: 0.84,
            opacity: 0.35,
            ease: "none",
          },
          0,
        );
      }

      if (terminalWrapRef.current) {
        tl.to(
          terminalWrapRef.current,
          { yPercent: -12, scale: 0.96, ease: "none" },
          0,
        );
      }

      if (floaterARef.current) {
        tl.to(
          floaterARef.current,
          { y: -90, x: -30, opacity: 0, ease: "none" },
          0,
        );
      }

      if (floaterBRef.current) {
        tl.to(
          floaterBRef.current,
          { y: -65, x: 35, opacity: 0, ease: "none" },
          0,
        );
      }

      if (glowRef.current) {
        tl.to(glowRef.current, { opacity: 0.15, scale: 1.15, ease: "none" }, 0);
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (reducedMotion || event.pointerType !== "mouse" || !sectionRef.current) {
      return;
    }
    const rect = sectionRef.current.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    px.set(nx * -22);
    py.set(ny * -18);
  };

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
      onPointerMove={handlePointerMove}
      className="relative flex min-h-[100dvh] flex-col justify-between overflow-x-clip border-b border-border bg-background pt-[72px]"
    >
      {/* Subtle drifting architectural grid */}
      <div
        aria-hidden="true"
        className="animate-grid-drift bg-tech-grid pointer-events-none absolute inset-0"
      />

      {/* Theme-aware focal glow */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 55% 45% at 76% 36%, var(--hero-glow-a), transparent 68%), radial-gradient(ellipse 42% 36% at 62% 20%, var(--hero-glow-b), transparent 70%)",
        }}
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
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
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
                <span className="text-muted-foreground">Focus:</span>
                <span className="relative inline-flex h-5 min-w-[6.3rem] items-center overflow-hidden text-highlight">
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
          {/* Left: Identity, Word-by-Word Reveal Heading, Magnetic CTAs */}
          <div className="space-y-8 lg:col-span-7">
            <div
              ref={headingWrapRef}
              className="origin-left space-y-3 will-change-transform"
            >
              <motion.p
                initial={reducedMotion ? false : { opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="inline-flex items-center gap-2.5 font-heading text-lg font-medium tracking-tight text-foreground sm:text-xl"
              >
                <span
                  aria-hidden="true"
                  className="inline-block h-px w-8 bg-highlight"
                />
                <span>{siteConfig.name}</span>
              </motion.p>

              <h1 className="text-display-hero font-heading font-semibold text-foreground">
                {HEADING_LINES.map((words, lineIdx) => (
                  <span key={lineIdx} className="block overflow-hidden pb-1">
                    {words.map((word, wIdx) => {
                      const isImpact = word === "Impact.";
                      const isMidLine = lineIdx === 1;
                      const delay = 0.08 + lineIdx * 0.1 + wIdx * 0.055;
                      return (
                        <motion.span
                          key={word}
                          initial={
                            reducedMotion ? false : { y: "105%", opacity: 0 }
                          }
                          animate={{ y: 0, opacity: 1 }}
                          transition={{
                            duration: 0.72,
                            delay,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className={
                            isImpact
                              ? "mr-[0.22em] inline-block text-highlight"
                              : isMidLine
                                ? "mr-[0.22em] inline-block bg-gradient-to-r from-foreground to-accent bg-clip-text text-transparent"
                                : "mr-[0.22em] inline-block"
                          }
                        >
                          {word}
                        </motion.span>
                      );
                    })}
                  </span>
                ))}
              </h1>
            </div>

            <div ref={copyWrapRef} className="space-y-6 will-change-transform">
              <motion.p
                initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.65,
                  delay: 0.36,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
              >
                I turn ideas into interactive digital experiences through
                thoughtful design, clean code and scalable engineering.
              </motion.p>

              {/* Magnetic CTAs + Resume + Socials */}
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: 0.45,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="space-y-4"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <Magnetic>
                    <Button
                      size="lg"
                      data-cursor="PROJECTS"
                      onClick={() => scrollToTarget("#projects")}
                      className="h-12 rounded-full bg-highlight px-6 font-mono text-xs font-semibold tracking-[0.14em] text-highlight-foreground uppercase hover:bg-highlight/90"
                    >
                      <span>Explore Projects</span>
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </Button>
                  </Magnetic>

                  <Magnetic>
                    <Button
                      size="lg"
                      variant="outline"
                      onClick={handleResumeClick}
                      className="h-12 rounded-full border-border bg-card/85 px-6 font-mono text-xs tracking-[0.14em] text-foreground uppercase hover:border-highlight/60 hover:text-highlight"
                    >
                      <Download className="size-4" aria-hidden="true" />
                      <span>Download Resume</span>
                    </Button>
                  </Magnetic>
                </div>

                {resumeNotice ? (
                  <p role="status" className="font-mono text-xs text-highlight">
                    Add your PDF to public/resume/ and set resumePath in
                    src/data/experience.ts to enable direct downloads.
                  </p>
                ) : null}

                <div className="flex flex-wrap items-center gap-5 pt-1 font-mono text-xs text-muted-foreground">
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

                <div className="max-w-[460px] pt-3">
                  <DeveloperTerminal />
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right: Custom Developer Mascot + Centered Ambient 3D Ring + Balanced Floating Snippets */}
          <div className="relative flex flex-col items-center justify-center lg:col-span-5">
            {/* Ambient 3D ring centered behind the mascot card */}
            <div
              ref={sceneWrapRef}
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 opacity-50 will-change-transform sm:h-[460px] sm:w-[460px]"
            >
              <HeroScene reducedMotion={reducedMotion} />
            </div>

            {/* Floating code snippet A (positioned clear of mascot face) */}
            <motion.div
              ref={floaterARef}
              style={{ x: smoothX, y: smoothY }}
              aria-hidden="true"
              className="animate-float-slow shadow-editorial pointer-events-none absolute -top-4 left-0 z-20 hidden rounded-lg border border-border bg-card/95 px-3 py-1.5 font-mono text-[10px] leading-snug backdrop-blur-sm xl:block"
            >
              <span className="text-primary">const</span>{" "}
              <span className="text-foreground">role</span>{" "}
              <span className="text-muted-foreground">= </span>
              <span className="text-highlight">&quot;Software Dev&quot;</span>
            </motion.div>

            {/* Floating code snippet B (positioned clear of bubble & edge) */}
            <motion.div
              ref={floaterBRef}
              style={{ x: smoothY, y: smoothX }}
              aria-hidden="true"
              className="animate-float-delayed shadow-editorial pointer-events-none absolute -right-2 bottom-20 z-20 hidden rounded-lg border border-border bg-card/95 px-3 py-1.5 font-mono text-[10px] leading-snug backdrop-blur-sm xl:block"
            >
              <span className="text-highlight">●</span>{" "}
              <span className="text-foreground">Invocreto · Current</span>
            </motion.div>

            <div
              ref={terminalWrapRef}
              className="relative z-10 w-full will-change-transform"
            >
              <DeveloperMascot
                pose="waving"
                size="hero"
                priority
                bubble="Software Developer at SharpSuite · Building Invocreto."
              />
            </div>
          </div>
        </div>
      </Container>

      {/* Bottom tech strip + animated scroll indicator */}
      <div className="relative z-10 border-t border-border bg-surface/85 backdrop-blur-sm">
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
                  <span aria-hidden="true" className="text-highlight/70">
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
            <motion.span
              animate={reducedMotion ? undefined : { y: [0, 4, 0] }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="inline-flex"
            >
              <ArrowDown className="size-3.5" aria-hidden="true" />
            </motion.span>
          </button>
        </Container>
      </div>
    </section>
  );
}
