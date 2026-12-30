"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Braces,
  Code2,
  Database,
  FileCode2,
  Flame,
  GitBranch,
  Layers,
  Layout,
  Link2,
  Network,
  Search,
  Server,
  Webhook,
  Wrench,
} from "lucide-react";

import { DeveloperMascot } from "@/components/brand/developer-mascot";
import { Container } from "@/components/layout/container";
import { EditorialSectionHeader } from "@/components/layout/section-header";
import { useSmoothScroll } from "@/components/layout/smooth-scroll-provider";
import { skillCategories, skillCategoryMeta, skills } from "@/data/skills";
import { cn } from "@/lib/utils";
import type { Skill, SkillCategory } from "@/types";

gsap.registerPlugin(ScrollTrigger);

type ActiveFilter = "all" | SkillCategory;

const CATEGORY_ICONS = {
  languages: Code2,
  frontend: Layout,
  backend: Server,
  apis: Webhook,
  database: Database,
  baas: Flame,
  orm: Layers,
  architecture: Network,
  templating: FileCode2,
  tools: Wrench,
  other: Search,
} as const;

export function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const svgFlowRef = useRef<SVGSVGElement>(null);
  const { reducedMotion } = useSmoothScroll();
  const [activeCategory, setActiveCategory] = useState<ActiveFilter>("all");
  const [selectedSkill, setSelectedSkill] = useState<Skill>(
    skills.find((s) => s.id === "react") ?? skills[0]!,
  );

  const visibleSkills =
    activeCategory === "all"
      ? skills
      : skills.filter((s) => s.category === activeCategory);

  const activeConnections = new Set(selectedSkill.connections);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !svgFlowRef.current) return;

    const ctx = gsap.context(() => {
      const paths = svgFlowRef.current?.querySelectorAll("[data-draw-line]");
      if (paths && paths.length > 0) {
        gsap.fromTo(
          paths,
          { strokeDashoffset: 100 },
          {
            strokeDashoffset: 0,
            stagger: 0.12,
            ease: "none",
            scrollTrigger: {
              trigger: svgFlowRef.current,
              start: "top 88%",
              end: "bottom 60%",
              scrub: 0.5,
            },
          },
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="bg-tech-grid-fine relative overflow-x-clip border-b border-border bg-background py-24 transition-colors sm:py-28 lg:py-36"
    >
      <Container size="wide" className="space-y-14">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <EditorialSectionHeader
            index="02"
            label="Tech Ecosystem"
            title="Tools connected by engineering intent."
            description="Hover or select any technology node to illuminate how layers communicate across frontend interfaces, APIs, databases, and developer tooling. No invented proficiency scores."
          />

          <div
            role="tablist"
            aria-label="Filter technologies by category"
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === "all"}
              onClick={() => setActiveCategory("all")}
              className={cn(
                "rounded-full border px-4 py-2 font-mono text-xs tracking-wider uppercase transition-colors",
                activeCategory === "all"
                  ? "border-highlight bg-highlight/15 text-highlight"
                  : "border-border bg-card text-muted-foreground hover:text-foreground",
              )}
            >
              All ({skills.length})
            </button>
            {skillCategories.map((cat) => {
              const meta = skillCategoryMeta[cat];
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs tracking-wider uppercase transition-colors",
                    isActive
                      ? "bg-card text-foreground shadow-sm"
                      : "border-border bg-card/60 text-muted-foreground hover:text-foreground",
                  )}
                  style={
                    isActive
                      ? { borderColor: meta.accent, color: meta.accent }
                      : undefined
                  }
                >
                  <span
                    className="size-1.5 rounded-full"
                    style={{ backgroundColor: meta.accent }}
                    aria-hidden="true"
                  />
                  <span>{meta.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Scroll-drawn Ecosystem Constellation Connector Bar */}
        <div className="hidden rounded-2xl border border-border bg-card/85 px-6 py-5 sm:block">
          <div className="relative">
            <svg
              ref={svgFlowRef}
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-0 h-8 w-full -translate-y-1/2 overflow-visible"
              viewBox="0 0 1000 32"
              preserveAspectRatio="none"
            >
              <path
                d="M 80 16 C 180 4, 240 28, 340 16"
                fill="none"
                stroke="var(--accent-secondary)"
                strokeWidth="2"
                pathLength="100"
                strokeDasharray="100"
                strokeDashoffset={reducedMotion ? 0 : 100}
                data-draw-line
                opacity="0.7"
              />
              <path
                d="M 380 16 C 480 28, 540 4, 640 16"
                fill="none"
                stroke="var(--accent-primary)"
                strokeWidth="2"
                pathLength="100"
                strokeDasharray="100"
                strokeDashoffset={reducedMotion ? 0 : 100}
                data-draw-line
                opacity="0.7"
              />
              <path
                d="M 680 16 C 780 4, 840 28, 920 16"
                fill="none"
                stroke="var(--accent-highlight)"
                strokeWidth="2"
                pathLength="100"
                strokeDasharray="100"
                strokeDashoffset={reducedMotion ? 0 : 100}
                data-draw-line
                opacity="0.8"
              />
            </svg>

            <div className="relative z-10 grid grid-cols-5 gap-3">
              {(
                [
                  "frontend",
                  "backend",
                  "apis",
                  "architecture",
                  "database",
                ] as const
              ).map((cat) => {
                const meta = skillCategoryMeta[cat];
                const isSelectedGroup = selectedSkill.category === cat;
                const Icon = CATEGORY_ICONS[cat];
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={cn(
                      "flex items-center justify-center gap-2.5 rounded-xl border bg-background px-4 py-2.5 transition-all",
                      isSelectedGroup
                        ? "scale-[1.03] shadow-sm"
                        : "border-border opacity-85 hover:opacity-100",
                    )}
                    style={
                      isSelectedGroup ? { borderColor: meta.accent } : undefined
                    }
                  >
                    <Icon
                      className="size-4"
                      style={{ color: meta.accent }}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs font-medium tracking-[0.12em] text-foreground uppercase">
                      {meta.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Ecosystem Nodes Grid + Inspector Panel */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:col-span-8">
            {visibleSkills.map((skill, idx) => {
              const meta = skillCategoryMeta[skill.category];
              const isSelected = selectedSkill.id === skill.id;
              const isConnected = activeConnections.has(skill.id);
              const CategoryIcon = CATEGORY_ICONS[skill.category];

              return (
                <motion.button
                  key={skill.id}
                  type="button"
                  layout
                  initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  whileHover={reducedMotion ? undefined : { y: -4 }}
                  transition={{
                    duration: 0.36,
                    delay: idx * 0.02,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onMouseEnter={() => setSelectedSkill(skill)}
                  onFocus={() => setSelectedSkill(skill)}
                  onClick={() => setSelectedSkill(skill)}
                  data-cursor="INSPECT"
                  className={cn(
                    "group relative flex flex-col justify-between gap-4 rounded-xl border p-4 text-left transition-all duration-200",
                    isSelected
                      ? "shadow-editorial bg-card"
                      : isConnected
                        ? "border-border bg-surface"
                        : "border-border/80 bg-surface/60 opacity-80 hover:opacity-100",
                  )}
                  style={
                    isSelected
                      ? { borderColor: meta.accent }
                      : isConnected
                        ? {
                            borderColor: `color-mix(in srgb, ${meta.accent} 58%, transparent)`,
                          }
                        : undefined
                  }
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="inline-flex size-8 items-center justify-center rounded-lg border border-border bg-background"
                      style={{ color: meta.accent }}
                    >
                      <CategoryIcon className="size-4" aria-hidden="true" />
                    </span>

                    {isConnected ? (
                      <span
                        className="inline-flex items-center gap-1 font-mono text-[10px] tracking-wider uppercase"
                        style={{ color: meta.accent }}
                      >
                        <Link2 className="size-3" aria-hidden="true" />
                        <span>Linked</span>
                      </span>
                    ) : skill.note ? (
                      <span className="rounded border border-border px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground uppercase">
                        {skill.note}
                      </span>
                    ) : (
                      <span className="font-mono text-[10px] text-muted-foreground uppercase">
                        {meta.shortLabel}
                      </span>
                    )}
                  </div>

                  <div>
                    <p className="font-heading text-lg font-semibold text-foreground">
                      {skill.name}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-muted-foreground">
                      {skill.role}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>

          <aside
            aria-live="polite"
            className="lg:sticky lg:top-24 lg:col-span-4"
          >
            <div
              className="shadow-editorial space-y-6 rounded-2xl border bg-card p-6 transition-colors sm:p-7"
              style={{
                borderColor: `color-mix(in srgb, ${skillCategoryMeta[selectedSkill.category].accent} 52%, var(--border-default))`,
              }}
            >
              <div className="flex items-center justify-between gap-2 border-b border-border/80 pb-4">
                <span
                  className="font-mono text-xs tracking-[0.16em] uppercase"
                  style={{
                    color: skillCategoryMeta[selectedSkill.category].accent,
                  }}
                >
                  {skillCategoryMeta[selectedSkill.category].label}
                </span>
                <Braces
                  className="size-4 text-muted-foreground"
                  aria-hidden="true"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-baseline gap-2.5">
                  <h3 className="font-heading text-3xl font-semibold text-foreground">
                    {selectedSkill.name}
                  </h3>
                  {selectedSkill.note ? (
                    <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 font-mono text-[10px] text-muted-foreground uppercase">
                      {selectedSkill.note}
                    </span>
                  ) : null}
                </div>
                <p className="font-mono text-xs text-highlight">
                  {selectedSkill.role}
                </p>
              </div>

              <p className="text-sm leading-relaxed text-muted-foreground">
                {selectedSkill.description}
              </p>

              <div className="space-y-2.5">
                <p className="flex items-center gap-1.5 font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
                  <GitBranch className="size-3.5" aria-hidden="true" />
                  <span>Connected stack</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {selectedSkill.connections.map((connId) => {
                    const target = skills.find((s) => s.id === connId);
                    if (!target) return null;
                    return (
                      <button
                        key={connId}
                        type="button"
                        onClick={() => {
                          setSelectedSkill(target);
                          if (
                            activeCategory !== "all" &&
                            activeCategory !== target.category
                          ) {
                            setActiveCategory("all");
                          }
                        }}
                        className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-xs text-foreground transition-colors hover:border-highlight/60 hover:text-highlight"
                      >
                        {target.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2.5 border-t border-border/80 pt-4">
                <p className="font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
                  Used in
                </p>
                {selectedSkill.relatedProjects.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {selectedSkill.relatedProjects.map((projectName) => (
                      <span
                        key={projectName}
                        className="rounded-full border border-highlight/35 bg-highlight/10 px-3 py-1 font-mono text-xs text-highlight"
                      >
                        {projectName}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-muted-foreground">
                    Foundational / tooling knowledge ready for future builds.
                  </p>
                )}
              </div>
              <div className="border-t border-border/80 pt-4">
                <DeveloperMascot
                  pose="pointing"
                  compact
                  size="sm"
                  bubble={`Currently inspecting ${selectedSkill.name} in ${skillCategoryMeta[selectedSkill.category].shortLabel}.`}
                />
              </div>
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
}
