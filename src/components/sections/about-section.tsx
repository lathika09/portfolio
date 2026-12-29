"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Award,
  Briefcase,
  Database,
  GraduationCap,
  Layers,
  Server,
  Wrench,
} from "lucide-react";

import { Container } from "@/components/layout/container";
import { EditorialSectionHeader } from "@/components/layout/section-header";
import { useSmoothScroll } from "@/components/layout/smooth-scroll-provider";
import { education, journeyMilestones } from "@/data/experience";
import { cn } from "@/lib/utils";
import type { JourneyMilestone } from "@/types";

gsap.registerPlugin(ScrollTrigger);

type FilterKind = "all" | JourneyMilestone["kind"];

const FILTERS: Array<{ id: FilterKind; label: string }> = [
  { id: "all", label: "All" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "achievement", label: "Achievements" },
];

const ARCHITECTURE_LAYERS = [
  {
    id: "ui",
    label: "Interface Layer",
    meta: "React · Next.js · Tailwind · Responsive UI",
    icon: Layers,
    accent: "text-accent border-accent/40 bg-accent/10",
  },
  {
    id: "api",
    label: "Logic & APIs",
    meta: "Python · Java · REST Integration · Validation",
    icon: Server,
    accent: "text-primary border-primary/45 bg-primary/10",
  },
  {
    id: "db",
    label: "Data Layer",
    meta: "PostgreSQL · MySQL · MongoDB · Firebase",
    icon: Database,
    accent: "text-highlight border-highlight/40 bg-highlight/10",
  },
  {
    id: "ops",
    label: "Workflow & Tooling",
    meta: "Git · VS Code · Postman · Docker",
    icon: Wrench,
    accent: "text-foreground border-border bg-card",
  },
] as const;

const STORY_HIGHLIGHT_WORDS = [
  "I",
  "build",
  "responsive",
  "web",
  "applications",
  "and",
  "interactive",
  "interfaces",
  "that",
  "connect",
  "thoughtful",
  "frontend",
  "craft",
  "with",
  "reliable",
  "backend",
  "engineering.",
];

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const statementRef = useRef<HTMLParagraphElement>(null);
  const spineRef = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useSmoothScroll();
  const [filter, setFilter] = useState<FilterKind>("all");

  const visibleMilestones =
    filter === "all"
      ? journeyMilestones
      : journeyMilestones.filter((item) => item.kind === filter);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (statementRef.current) {
        const words = statementRef.current.querySelectorAll("[data-word]");
        gsap.fromTo(
          words,
          { opacity: 0.2 },
          {
            opacity: 1,
            stagger: 0.05,
            ease: "none",
            scrollTrigger: {
              trigger: statementRef.current,
              start: "top 82%",
              end: "bottom 52%",
              scrub: true,
            },
          },
        );
      }

      if (spineRef.current) {
        gsap.fromTo(
          spineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: spineRef.current.parentElement,
              start: "top 78%",
              end: "bottom 58%",
              scrub: true,
            },
          },
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion, filter]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative border-b border-border bg-surface py-20 sm:py-28 lg:py-32"
    >
      <Container size="wide" className="space-y-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Chapter label + Blueprint visual */}
          <div className="space-y-10 lg:col-span-5">
            <EditorialSectionHeader
              index="01"
              label="Developer Story"
              title="Beyond pixels into systems."
            />

            {/* Custom interactive system blueprint illustration (no stock photo) */}
            <div className="bg-tech-grid-fine relative overflow-hidden rounded-2xl border border-border bg-background/80 p-6">
              <div className="mb-5 flex items-center justify-between font-mono text-[11px] text-muted-foreground">
                <span>SYSTEM_STACK.MAP</span>
                <span className="text-highlight">FRONTEND ⇄ FULL STACK</span>
              </div>

              <div className="relative space-y-3">
                {/* Connecting vertical line */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-6 bottom-6 left-5 w-px bg-gradient-to-b from-accent via-primary to-highlight opacity-55"
                />
                {ARCHITECTURE_LAYERS.map((layer) => {
                  const Icon = layer.icon;
                  return (
                    <div
                      key={layer.id}
                      className="group relative flex items-center gap-4 rounded-xl border border-border/80 bg-card/85 p-3.5 transition-colors hover:border-highlight/50"
                    >
                      <span
                        className={cn(
                          "relative z-10 flex size-10 shrink-0 items-center justify-center rounded-lg border",
                          layer.accent,
                        )}
                      >
                        <Icon className="size-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-heading text-sm font-semibold text-foreground">
                          {layer.label}
                        </p>
                        <p className="truncate font-mono text-[11px] text-muted-foreground">
                          {layer.meta}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right column: Scroll-reveal narrative + Education cards */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-7">
            <div className="space-y-8">
              <p
                ref={statementRef}
                className="font-heading text-2xl leading-[1.28] font-medium tracking-tight text-foreground sm:text-3xl lg:text-[2.15rem]"
              >
                {STORY_HIGHLIGHT_WORDS.map((word, idx) => (
                  <span
                    key={`${word}-${idx}`}
                    data-word
                    className="mr-[0.28em] inline-block"
                  >
                    {word}
                  </span>
                ))}
              </p>

              <div className="grid gap-6 border-t border-border/80 pt-8 text-base leading-relaxed text-muted-foreground sm:grid-cols-2">
                <p>
                  With a foundation in Computer Science and ongoing postgraduate
                  studies in Master of Computer Applications (MCA) at
                  NCRD&apos;s Sterling Institute of Management Studies, I
                  approach software development across both the interface and
                  the systems beneath it.
                </p>
                <p>
                  From translating Figma designs into responsive public web
                  pages to building React/PostgreSQL platforms, mobile Android
                  experiences, and Python applications, I care deeply about
                  clarity, maintainability, and real user impact.
                </p>
              </div>
            </div>

            {/* Education highlights */}
            <div className="grid gap-4 sm:grid-cols-2">
              {education.map((edu) => (
                <article
                  key={edu.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-border bg-card/70 p-6 transition-colors hover:border-primary/50"
                >
                  <div className="space-y-2">
                    <div className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-highlight uppercase">
                      <GraduationCap className="size-3.5" aria-hidden="true" />
                      <span>Education</span>
                    </div>
                    <h3 className="font-heading text-lg font-semibold text-foreground">
                      {edu.degree}
                    </h3>
                    <p className="text-sm font-medium text-foreground/90">
                      {edu.institution}
                    </p>
                  </div>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {edu.highlights[0]}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive Journey Timeline */}
        <div className="space-y-8 border-t border-border/80 pt-16">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div className="space-y-2">
              <p className="font-mono text-xs tracking-[0.2em] text-highlight uppercase">
                Timeline
              </p>
              <h3 className="font-heading text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Education, internships &amp; milestones
              </h3>
            </div>

            <div
              role="tablist"
              aria-label="Filter timeline"
              className="flex flex-wrap gap-2"
            >
              {FILTERS.map((item) => {
                const active = filter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(item.id)}
                    className={cn(
                      "rounded-full border px-4 py-1.5 font-mono text-xs tracking-wider uppercase transition-colors",
                      active
                        ? "border-highlight bg-highlight/15 text-highlight"
                        : "border-border bg-card text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="relative pl-7 sm:pl-10">
            {/* Background & animated scroll spine */}
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-2 w-px bg-border sm:left-3"
            />
            <div
              ref={spineRef}
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-2 w-px origin-top bg-gradient-to-b from-highlight via-accent to-primary sm:left-3"
            />

            <ol className="space-y-5">
              {visibleMilestones.map((item, idx) => {
                const Icon =
                  item.kind === "education"
                    ? GraduationCap
                    : item.kind === "experience"
                      ? Briefcase
                      : Award;

                return (
                  <motion.li
                    key={item.id}
                    layout
                    initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.04,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="relative"
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute top-6 -left-[25px] flex size-4 items-center justify-center rounded-full border-2 bg-background sm:-left-[34px]",
                        item.kind === "achievement"
                          ? "border-highlight"
                          : item.kind === "experience"
                            ? "border-accent"
                            : "border-primary",
                      )}
                    />

                    <div className="group grid gap-3 rounded-xl border border-border bg-card/75 p-5 transition-colors hover:border-border hover:bg-card sm:grid-cols-12 sm:items-center sm:gap-6 sm:p-6">
                      <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground sm:col-span-3">
                        <Icon
                          className="size-3.5 shrink-0 text-highlight"
                          aria-hidden="true"
                        />
                        <span className="uppercase">{item.dateLabel}</span>
                      </div>

                      <div className="space-y-1 sm:col-span-4">
                        <h4 className="font-heading text-base font-semibold text-foreground sm:text-lg">
                          {item.title}
                        </h4>
                        <p className="font-mono text-xs text-accent">
                          {item.organization}
                        </p>
                      </div>

                      <p className="text-sm leading-relaxed text-muted-foreground sm:col-span-5">
                        {item.description}
                      </p>
                    </div>
                  </motion.li>
                );
              })}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}
