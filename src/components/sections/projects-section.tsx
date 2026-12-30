"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  ExternalLink,
} from "lucide-react";

import { DeveloperMascot } from "@/components/brand/developer-mascot";
import { Container } from "@/components/layout/container";
import { EditorialSectionHeader } from "@/components/layout/section-header";
import { useSmoothScroll } from "@/components/layout/smooth-scroll-provider";
import { ProjectMockup } from "@/components/projects/project-mockups";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/ui/magnetic";
import { personalProjects, professionalProjects } from "@/data/projects";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useSmoothScroll();
  const [activeSlide, setActiveSlide] = useState(0);

  // Desktop pinned horizontal ScrollTrigger showcase for Personal Projects
  useEffect(() => {
    if (
      reducedMotion ||
      !pinRef.current ||
      !trackRef.current ||
      personalProjects.length <= 1
    ) {
      return;
    }

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const track = trackRef.current;
      const pinEl = pinRef.current;
      if (!track || !pinEl) return;

      const getScrollAmount = () =>
        Math.max(0, track.scrollWidth - window.innerWidth);

      const tween = gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: "none",
        scrollTrigger: {
          trigger: pinEl,
          pin: true,
          scrub: 0.65,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          end: () => `+=${getScrollAmount()}`,
          onUpdate: (self) => {
            const idx = Math.min(
              personalProjects.length - 1,
              Math.round(self.progress * (personalProjects.length - 1)),
            );
            setActiveSlide(idx);
          },
        },
      });

      return () => {
        tween.kill();
      };
    });

    return () => mm.revert();
  }, [reducedMotion]);

  const scrollToSlide = (index: number) => {
    const pinEl = pinRef.current;
    if (!pinEl) return;
    const trigger = ScrollTrigger.getAll().find((t) => t.trigger === pinEl);
    if (trigger) {
      const targetProgress = index / Math.max(1, personalProjects.length - 1);
      const y = trigger.start + (trigger.end - trigger.start) * targetProgress;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative overflow-x-clip border-b border-border bg-background transition-colors"
    >
      {/* Header */}
      <div className="py-20 sm:py-24">
        <Container
          size="wide"
          className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end"
        >
          <EditorialSectionHeader
            index="05"
            label="Projects"
            title="Projects"
            description="Organized clearly into Professional Projects completed at SharpSuite Business Solutions LLP and independently developed Personal Projects."
          />

          <div className="flex flex-col items-start gap-4 lg:items-end">
            <DeveloperMascot
              pose="thinking"
              bubble="Company projects and personal builds, clearly separated."
              size="sm"
              compact
            />
            <Button
              asChild
              variant="outline"
              className="w-fit shrink-0 rounded-full font-mono text-xs tracking-wider uppercase"
            >
              <Link href="/projects">
                <span>Explore Projects</span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </Container>
      </div>

      {/* A. PROFESSIONAL PROJECTS (Single Source of Truth from professional-projects.ts) */}
      <div className="border-t border-border bg-surface/40 py-16 sm:py-20">
        <Container size="wide" className="space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.18em] text-highlight uppercase">
                <Building2 className="size-3.5" aria-hidden="true" />
                <span>A. Professional Projects</span>
              </p>
              <h3 className="font-heading text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                SharpSuite Business Solutions LLP
              </h3>
            </div>
            <span className="font-mono text-xs text-muted-foreground">
              {professionalProjects.length} company projects
            </span>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {professionalProjects.map((project) => {
              const isCurrent = project.status === "current";
              return (
                <motion.article
                  key={project.slug}
                  initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="shadow-editorial flex flex-col justify-between overflow-hidden rounded-3xl border border-border bg-card transition-colors hover:border-highlight/50"
                >
                  <div className="border-b border-border bg-background/70 p-4 sm:p-6">
                    <ProjectMockup
                      type={project.mockupType}
                      accent={project.accentHex}
                    />
                  </div>

                  <div className="flex flex-1 flex-col gap-5 p-6 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
                        {project.classificationLabel}
                      </span>
                      <span
                        className={cn(
                          "rounded-full border px-3 py-0.5 font-mono text-[10px] font-medium uppercase",
                          isCurrent
                            ? "border-highlight/40 bg-highlight/10 text-highlight"
                            : "border-accent/35 bg-accent/10 text-accent",
                        )}
                      >
                        {project.statusLabel}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h4 className="font-heading text-2xl font-semibold text-foreground sm:text-3xl">
                        {project.title}
                      </h4>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {project.summary}
                      </p>
                    </div>

                    <ul className="flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-xs text-muted-foreground"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto flex flex-wrap items-center gap-3 pt-2">
                      <Magnetic>
                        <Button
                          asChild
                          data-cursor="OPEN"
                          className="rounded-full bg-highlight px-5 font-mono text-xs font-semibold tracking-wider text-highlight-foreground uppercase hover:bg-highlight/90"
                        >
                          <Link href={`/projects/${project.slug}`}>
                            <span>View Case Study</span>
                            <ArrowUpRight
                              className="size-4"
                              aria-hidden="true"
                            />
                          </Link>
                        </Button>
                      </Magnetic>
                      {project.liveUrl ? (
                        <Button
                          asChild
                          variant="outline"
                          className="rounded-full font-mono text-xs tracking-wider uppercase"
                        >
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <span>Visit Site</span>
                            <ExternalLink
                              className="size-3.5"
                              aria-hidden="true"
                            />
                          </a>
                        </Button>
                      ) : null}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </Container>
      </div>

      {/* B. PERSONAL PROJECTS (Header) */}
      <div className="border-t border-border pt-16 pb-10 sm:pt-20">
        <Container
          size="wide"
          className="flex flex-wrap items-end justify-between gap-4"
        >
          <div className="space-y-1.5">
            <p className="font-mono text-xs tracking-[0.18em] text-accent uppercase">
              B. Personal Projects
            </p>
            <h3 className="font-heading text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Independently developed applications
            </h3>
          </div>
          <span className="font-mono text-xs text-muted-foreground">
            {personalProjects.length} personal builds
          </span>
        </Container>
      </div>

      {/* DESKTOP: Signature Pinned Horizontal Showcase for Personal Projects */}
      {!reducedMotion && personalProjects.length > 0 ? (
        <div
          ref={pinRef}
          className="relative hidden min-h-[100dvh] flex-col justify-center overflow-hidden border-t border-border bg-surface/35 lg:flex"
        >
          <div
            ref={trackRef}
            className="flex will-change-transform"
            style={{ width: `${personalProjects.length * 100}vw` }}
          >
            {personalProjects.map((project) => (
              <article
                key={project.slug}
                className="relative flex h-[calc(100dvh-148px)] min-h-[540px] w-screen shrink-0 items-center overflow-hidden px-8 xl:px-14"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-[0.09]"
                  style={{
                    background: `radial-gradient(ellipse 46% 52% at 68% 50%, ${project.accentHex}, transparent 72%)`,
                  }}
                />

                <div className="relative z-10 mx-auto grid w-full max-w-[82rem] items-center gap-12 lg:grid-cols-12">
                  <div className="space-y-6 lg:col-span-5">
                    <div className="flex items-center gap-4">
                      <span
                        className="font-heading text-5xl font-semibold tracking-tighter xl:text-6xl"
                        style={{ color: project.accentHex }}
                      >
                        {project.index}
                      </span>
                      <div className="space-y-0.5 font-mono text-[11px] tracking-[0.16em] uppercase">
                        <p className="text-foreground">
                          {project.categoryLabel}
                        </p>
                        <p className="text-muted-foreground">
                          {project.platform}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-heading text-4xl font-semibold tracking-tight text-foreground xl:text-5xl">
                        {project.title}
                      </h4>
                      <p className="text-base font-medium text-foreground/90">
                        {project.tagline}
                      </p>
                      <p className="text-sm leading-relaxed text-muted-foreground xl:text-base">
                        {project.summary}
                      </p>
                    </div>

                    <ul className="flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-md border border-border bg-card px-2.5 py-1 font-mono text-xs text-muted-foreground"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>

                    <Magnetic>
                      <Button
                        asChild
                        data-cursor="OPEN"
                        className="h-11 rounded-full bg-highlight px-6 font-mono text-xs font-semibold tracking-[0.14em] text-highlight-foreground uppercase hover:bg-highlight/90"
                      >
                        <Link href={`/projects/${project.slug}`}>
                          <span>View Case Study</span>
                          <ArrowUpRight className="size-4" aria-hidden="true" />
                        </Link>
                      </Button>
                    </Magnetic>
                  </div>

                  <div className="lg:col-span-7" data-cursor="VIEW">
                    <div className="shadow-editorial rounded-3xl border border-border bg-card/60 p-4 backdrop-blur-sm xl:p-6">
                      <ProjectMockup
                        type={project.mockupType}
                        accent={project.accentHex}
                      />
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="relative z-20 mx-auto flex w-full max-w-[82rem] items-center justify-between gap-6 px-8 pt-6 pb-8 xl:px-14">
            <div className="flex items-center gap-3 font-mono text-xs">
              <span className="text-highlight">
                {String(activeSlide + 1).padStart(2, "0")}
              </span>
              <span className="text-muted-foreground">/</span>
              <span className="text-muted-foreground">
                {String(personalProjects.length).padStart(2, "0")}
              </span>
              <span className="ml-2 text-foreground">
                {personalProjects[activeSlide]?.title}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {personalProjects.map((p, idx) => (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => scrollToSlide(idx)}
                  aria-label={`Jump to ${p.title}`}
                  className={cn(
                    "h-2 rounded-full transition-all duration-300",
                    activeSlide === idx
                      ? "w-10 bg-highlight"
                      : "w-2.5 bg-border hover:bg-muted-foreground",
                  )}
                />
              ))}
            </div>

            <span className="font-mono text-[10px] tracking-[0.18em] text-muted-foreground uppercase">
              Keep scrolling →
            </span>
          </div>
        </div>
      ) : null}

      {/* MOBILE / TABLET (and reduced-motion fallback): Vertical personal projects */}
      <div className={cn("pb-16", !reducedMotion && "lg:hidden")}>
        <Container size="wide" className="space-y-14">
          {personalProjects.map((project) => (
            <motion.article
              key={project.slug}
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-6 border-t border-border pt-10"
            >
              <div className="shadow-editorial rounded-2xl border border-border bg-card/70 p-3 sm:p-5">
                <ProjectMockup
                  type={project.mockupType}
                  accent={project.accentHex}
                />
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span
                    className="font-heading text-3xl font-semibold"
                    style={{ color: project.accentHex }}
                  >
                    {project.index}
                  </span>
                  <span className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
                    {project.categoryLabel} · {project.platform}
                  </span>
                </div>

                <h4 className="font-heading text-3xl font-semibold text-foreground">
                  {project.title}
                </h4>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {project.summary}
                </p>

                <ul className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-border bg-card px-2.5 py-1 font-mono text-xs text-muted-foreground"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <Button
                  asChild
                  className="rounded-full bg-highlight font-mono text-xs font-semibold tracking-wider text-highlight-foreground uppercase hover:bg-highlight/90"
                >
                  <Link href={`/projects/${project.slug}`}>
                    <span>View Case Study</span>
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </motion.article>
          ))}
        </Container>
      </div>
    </section>
  );
}
