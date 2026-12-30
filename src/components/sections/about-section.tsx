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

import { DeveloperMascot } from "@/components/brand/developer-mascot";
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
    label: "Frontend Development",
    meta: "Angular · Next.js · React.js · Tailwind CSS",
    icon: Layers,
    accent: "text-accent border-accent/40 bg-accent/10",
  },
  {
    id: "api",
    label: "Services & Messaging",
    meta: "Express.js · REST APIs · RabbitMQ · Microservices",
    icon: Server,
    accent: "text-primary border-primary/45 bg-primary/10",
  },
  {
    id: "db",
    label: "Database & ORM",
    meta: "PostgreSQL · Sequelize",
    icon: Database,
    accent: "text-highlight border-highlight/40 bg-highlight/10",
  },
  {
    id: "ops",
    label: "Tools & Design",
    meta: "Figma · Git · GitHub",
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
  const blueprintRef = useRef<HTMLDivElement>(null);
  const timelineWrapRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGLineElement>(null);
  const { reducedMotion } = useSmoothScroll();
  const [filter, setFilter] = useState<FilterKind>("all");
  const [activeIndex, setActiveIndex] = useState(0);

  const visibleMilestones =
    filter === "all"
      ? journeyMilestones
      : journeyMilestones.filter((item) => item.kind === filter);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Word-by-word scrubbed reading highlight
      if (statementRef.current) {
        const words = statementRef.current.querySelectorAll("[data-word]");
        gsap.fromTo(
          words,
          { opacity: 0.24 },
          {
            opacity: 1,
            stagger: 0.05,
            ease: "none",
            scrollTrigger: {
              trigger: statementRef.current,
              start: "top 82%",
              end: "bottom 52%",
              scrub: 0.5,
            },
          },
        );
      }

      // Clip-path mask reveal for the developer blueprint / profile frame
      if (blueprintRef.current) {
        gsap.fromTo(
          blueprintRef.current,
          { clipPath: "inset(14% 0% 14% 0% round 16px)", opacity: 0.5, y: 24 },
          {
            clipPath: "inset(0% 0% 0% 0% round 16px)",
            opacity: 1,
            y: 0,
            ease: "power2.out",
            scrollTrigger: {
              trigger: blueprintRef.current,
              start: "top 88%",
              end: "top 46%",
              scrub: 0.6,
            },
          },
        );
      }

      // Progressive SVG path drawing & active node tracking
      if (pathRef.current && timelineWrapRef.current) {
        const line = pathRef.current;
        gsap.fromTo(
          line,
          { strokeDashoffset: 100 },
          {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: {
              trigger: timelineWrapRef.current,
              start: "top 78%",
              end: "bottom 58%",
              scrub: 0.4,
              onUpdate: (self) => {
                const count = visibleMilestones.length || 1;
                const idx = Math.min(
                  count - 1,
                  Math.floor(self.progress * count),
                );
                setActiveIndex(idx);
              },
            },
          },
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion, filter, visibleMilestones.length]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative border-b border-border bg-surface py-24 transition-colors sm:py-28 lg:py-36"
    >
      <Container size="wide" className="space-y-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Chapter label + Mask-revealed Blueprint visual */}
          <div className="space-y-10 lg:col-span-5">
            <EditorialSectionHeader
              index="01"
              label="Developer Story"
              title="Beyond pixels into systems."
            />

            <DeveloperMascot
              pose="laptop"
              bubble="From MCA coursework to real frontend & full-stack builds."
              size="sm"
            />

            <div
              ref={blueprintRef}
              className="shadow-editorial bg-tech-grid-fine relative overflow-hidden rounded-2xl border border-border bg-card/90 p-6 will-change-transform"
            >
              <div className="mb-5 flex items-center justify-between font-mono text-[11px] text-muted-foreground">
                <span>SYSTEM_STACK.MAP</span>
                <span className="text-highlight">FRONTEND ⇄ FULL STACK</span>
              </div>

              <div className="relative space-y-3">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-6 bottom-6 left-5 w-px bg-gradient-to-b from-accent via-primary to-highlight opacity-65"
                />
                {ARCHITECTURE_LAYERS.map((layer) => {
                  const Icon = layer.icon;
                  return (
                    <div
                      key={layer.id}
                      className="group relative flex items-center gap-4 rounded-xl border border-border/80 bg-background/85 p-3.5 transition-all hover:translate-x-1 hover:border-highlight/60"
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

            <div className="grid gap-4 sm:grid-cols-2">
              {education.map((edu) => (
                <article
                  key={edu.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/55"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-highlight uppercase">
                        <GraduationCap
                          className="size-3.5"
                          aria-hidden="true"
                        />
                        <span>Education</span>
                      </div>
                      {edu.id === "mca-sterling" ? (
                        <span className="rounded-full border border-highlight/40 bg-highlight/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-highlight">
                          8.92 CGPA
                        </span>
                      ) : null}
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

        {/* Interactive Progressive SVG Journey Timeline */}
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
                    onClick={() => {
                      setFilter(item.id);
                      setActiveIndex(0);
                    }}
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

          <div ref={timelineWrapRef} className="relative pl-8 sm:pl-12">
            {/* Progressive SVG drawing path */}
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute top-2 bottom-2 left-2.5 h-[calc(100%-16px)] w-2 overflow-visible sm:left-3.5"
              viewBox="0 0 2 100"
              preserveAspectRatio="none"
            >
              <line
                x1="1"
                y1="0"
                x2="1"
                y2="100"
                stroke="var(--border-default)"
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
              />
              <line
                ref={pathRef}
                x1="1"
                y1="0"
                x2="1"
                y2="100"
                stroke="url(#about-timeline-gradient)"
                strokeWidth="2.5"
                pathLength="100"
                strokeDasharray="100"
                strokeDashoffset={reducedMotion ? 0 : 100}
                vectorEffect="non-scaling-stroke"
              />
              <defs>
                <linearGradient
                  id="about-timeline-gradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="0%" stopColor="var(--accent-highlight)" />
                  <stop offset="50%" stopColor="var(--accent-secondary)" />
                  <stop offset="100%" stopColor="var(--accent-primary)" />
                </linearGradient>
              </defs>
            </svg>

            <ol className="space-y-5">
              {visibleMilestones.map((item, idx) => {
                const Icon =
                  item.kind === "education"
                    ? GraduationCap
                    : item.kind === "experience"
                      ? Briefcase
                      : Award;
                const isActive = reducedMotion || idx <= activeIndex;

                return (
                  <motion.li
                    key={item.id}
                    layout
                    initial={reducedMotion ? false : { opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.48,
                      delay: idx * 0.04,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="relative"
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute top-6 -left-[25px] flex size-4 items-center justify-center rounded-full border-2 bg-background transition-all duration-300 sm:-left-[37px]",
                        isActive ? "scale-110" : "scale-90 opacity-50",
                        item.kind === "achievement"
                          ? "border-highlight"
                          : item.kind === "experience"
                            ? "border-accent"
                            : "border-primary",
                      )}
                    >
                      {isActive ? (
                        <span
                          className={cn(
                            "size-1.5 rounded-full",
                            item.kind === "achievement"
                              ? "bg-highlight"
                              : item.kind === "experience"
                                ? "bg-accent"
                                : "bg-primary",
                          )}
                        />
                      ) : null}
                    </span>

                    <div
                      className={cn(
                        "group grid gap-3 rounded-xl border p-5 transition-all duration-300 sm:grid-cols-12 sm:items-center sm:gap-6 sm:p-6",
                        isActive
                          ? "border-border bg-card shadow-sm"
                          : "border-border/70 bg-card/60 opacity-80",
                      )}
                    >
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
