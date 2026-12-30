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
const HEADING_LINES = [["Software"], ["Developer"]] as const;

const TECH_TICKER = [
  "Angular",
  "Next.js",
  "React.js",
  "TypeScript",
  "JavaScript",
  "Tailwind CSS",
  "Express.js",
  "REST APIs",
  "RabbitMQ",
  "Microservices",
  "PostgreSQL",
  "Sequelize",
  "Figma · Git · Docker",
] as const;

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingWrapRef = useRef<HTMLDivElement>(null);
  const mascotWrapRef = useRef<HTMLDivElement>(null);
  const sceneWrapRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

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

  // Subtle GPU-friendly scroll transition out of Hero
  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.5,
        },
      });

      if (headingWrapRef.current) {
        tl.to(
          headingWrapRef.current,
          { scale: 0.94, yPercent: -6, opacity: 0.65, ease: "none" },
          0,
        );
      }

      if (mascotWrapRef.current) {
        tl.to(
          mascotWrapRef.current,
          { yPercent: 8, scale: 0.95, ease: "none" },
          0,
        );
      }

      if (sceneWrapRef.current) {
        tl.to(
          sceneWrapRef.current,
          { rotation: 14, scale: 0.9, opacity: 0.3, ease: "none" },
          0,
        );
      }

      if (glowRef.current) {
        tl.to(glowRef.current, { opacity: 0.25, ease: "none" }, 0);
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
    px.set(nx * -16);
    py.set(ny * -12);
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
    <>
      {/* Primary Above-the-Fold Hero Stage */}
      <section
        ref={sectionRef}
        id="hero"
        onPointerMove={handlePointerMove}
        className="bg-tech-grid animate-grid-drift relative flex min-h-dvh scroll-mt-nav flex-col justify-between overflow-x-clip border-b border-border bg-background pt-nav"
      >
        <div
          ref={glowRef}
          aria-hidden="true"
          className="bg-hero-glow pointer-events-none absolute inset-0"
        />
        <div
          aria-hidden="true"
          className="bg-noise-subtle pointer-events-none absolute inset-0"
        />

        <Container
          size="wide"
          className="relative z-10 flex flex-1 flex-col justify-center py-6 sm:py-8 lg:py-10"
        >
          {/* Compact Top Identity Rail */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-border/80 pb-3.5"
          >
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-label tracking-eyebrow uppercase">
              <span className="text-highlight">Beyond The Interface</span>
              <span aria-hidden="true" className="text-border">
                {"//"}
              </span>
              <span className="text-muted-foreground">{siteConfig.profession}</span>
            </div>

            <div className="inline-flex items-center gap-2 font-mono text-label tracking-meta text-foreground uppercase">
              <span className="text-muted-foreground">Focus:</span>
              <span className="relative inline-flex h-5 min-w-track-word items-center overflow-hidden text-highlight">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={SEQUENCE_WORDS[wordIndex]}
                    initial={reducedMotion ? false : { y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={reducedMotion ? undefined : { y: -10, opacity: 0 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {SEQUENCE_WORDS[wordIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </div>
          </motion.div>

          {/* Balanced Two-Column Above-the-Fold Grid */}
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left: Identity, H1 Headline, Supporting Copy, CTAs */}
            <div
              ref={headingWrapRef}
              className="space-y-5 will-change-transform lg:col-span-7"
            >
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-2"
              >
                <p className="inline-flex items-center gap-2.5 font-heading text-base font-medium tracking-tight text-foreground sm:text-lg">
                  <span
                    aria-hidden="true"
                    className="inline-block h-px w-7 bg-highlight"
                  />
                  <span>{siteConfig.name}</span>
                </p>

                <h1 className="text-display-hero font-heading font-semibold text-foreground">
                  <span className="block">Driven by Curiosity.</span>

                  <span className="block bg-gradient-to-r from-primary via-accent to-highlight bg-clip-text text-transparent">
                    Defined by Code.
                  </span>
                </h1>
                {/* <p className="font-mono text-xs leading-relaxed text-highlight/90 sm:text-sm">
                  {siteConfig.profession}
                </p> */}
              </motion.div>

              <motion.p
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: 0.28,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base lg:text-lg"
              >
                I&apos;m a Software Developer passionate about building modern,
                scalable web applications. I enjoy working across the
                development stack, and creating efficient, reliable solutions
                with a focus on clean code and great user experiences. Always
                learning, exploring, and improving.
              </motion.p>

              {/* Primary CTAs */}
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: 0.36,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="space-y-3 pt-1"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <Magnetic>
                    <Button
                      size="lg"
                      data-cursor="PROJECTS"
                      onClick={() => {
                        window.history.pushState(null, "", "/#projects");
                        scrollToTarget("#projects");
                      }}
                      className="h-11 rounded-full bg-highlight px-6 font-mono text-xs font-semibold tracking-label text-highlight-foreground uppercase hover:bg-highlight/90"
                    >
                      <span>View Projects</span>
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </Button>
                  </Magnetic>

                  <Magnetic>
                    <Button
                      size="lg"
                      variant="outline"
                      onClick={() => {
                        window.history.pushState(null, "", "/#contact");
                        scrollToTarget("#contact");
                      }}
                      className="h-11 rounded-full border-border bg-card/85 px-6 font-mono text-xs tracking-label text-foreground uppercase hover:border-highlight/60 hover:text-highlight"
                    >
                      <span>Contact Me</span>
                    </Button>
                  </Magnetic>

                  <button
                    type="button"
                    onClick={handleResumeClick}
                    className="inline-flex h-11 items-center gap-1.5 rounded-full px-3 font-mono text-xs tracking-ui text-muted-foreground uppercase transition-colors hover:text-highlight"
                  >
                    <Download className="size-3.5" aria-hidden="true" />
                    <span>Resume</span>
                  </button>
                </div>

                {resumeNotice ? (
                  <p role="status" className="font-mono text-xs text-highlight">
                    Add your PDF to public/resume/ and set resumePath in
                    src/data/experience.ts to enable direct downloads.
                  </p>
                ) : null}

                <div className="flex flex-wrap items-center gap-5 font-mono text-xs text-muted-foreground">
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
                      <span>GitHub</span>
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
                      <span>LinkedIn</span>
                    </button>
                  )}
                </div>
              </motion.div>
            </div>

            {/* Right: Prominently Framed Mascot with Centered Ambient 3D Ring */}
            <div className="relative flex flex-col items-center justify-center lg:col-span-5">
              <div
                ref={sceneWrapRef}
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 size-scene-sm -translate-x-1/2 -translate-y-1/2 opacity-45 will-change-transform sm:size-scene"
              >
                <HeroScene reducedMotion={reducedMotion} />
              </div>

              <motion.div
                style={{ x: smoothX, y: smoothY }}
                aria-hidden="true"
                className="animate-float-slow shadow-editorial pointer-events-none absolute -top-2 left-0 z-20 hidden rounded-lg border border-border bg-card/95 px-3 py-1.5 font-mono text-micro leading-snug backdrop-blur-sm xl:block"
              >
                <span className="text-primary">const</span>{" "}
                <span className="text-foreground">role</span>{" "}
                <span className="text-muted-foreground">= </span>
                <span className="text-highlight">&quot;Software Dev&quot;</span>
              </motion.div>

              <motion.div
                style={{ x: smoothY, y: smoothX }}
                aria-hidden="true"
                className="animate-float-delayed shadow-editorial pointer-events-none absolute right-0 bottom-16 z-20 hidden rounded-lg border border-border bg-card/95 px-3 py-1.5 font-mono text-micro leading-snug backdrop-blur-sm xl:block"
              >
                <span className="text-highlight">●</span>{" "}
                <span className="text-foreground">Invocreto · Current</span>
              </motion.div>

              <div
                ref={mascotWrapRef}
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

        {/* Bottom Tech Marquee + Scroll Cue */}
        <div className="relative z-10 border-t border-border bg-surface/85 backdrop-blur-sm">
          <Container
            size="wide"
            className="flex items-center justify-between gap-6 py-3.5"
          >
            <div className="relative flex-1 overflow-hidden">
              <div className="animate-marquee flex w-max items-center gap-8 font-mono text-xs tracking-label whitespace-nowrap text-muted-foreground uppercase">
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
              className="hidden shrink-0 items-center gap-2 font-mono text-label tracking-eyebrow text-foreground uppercase transition-colors hover:text-highlight sm:inline-flex"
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

      {/* Secondary Developer Terminal Strip (below fold so Hero stays uncluttered) */}
      <section
        aria-label="Interactive developer terminal"
        className="border-b border-border bg-surface/60 py-10 sm:py-12"
      >
        <Container size="wide">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="space-y-2 lg:col-span-5">
              <p className="font-mono text-label tracking-eyebrow text-highlight uppercase">
                Interactive CLI
              </p>
              <h2 className="font-heading text-2xl font-semibold text-foreground sm:text-3xl">
                Explore my profile via terminal.
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Run commands like{" "}
                <code className="rounded bg-card px-1.5 py-0.5 font-mono text-xs text-foreground">
                  whoami
                </code>
                ,{" "}
                <code className="rounded bg-card px-1.5 py-0.5 font-mono text-xs text-foreground">
                  stack
                </code>
                ,{" "}
                <code className="rounded bg-card px-1.5 py-0.5 font-mono text-xs text-foreground">
                  projects
                </code>
                , or{" "}
                <code className="rounded bg-card px-1.5 py-0.5 font-mono text-xs text-foreground">
                  awards
                </code>
                .
              </p>
            </div>
            <div className="lg:col-span-7">
              <DeveloperTerminal />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
