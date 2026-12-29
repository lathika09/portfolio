"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  Braces,
  Database,
  GitBranch,
  Layout,
  Link2,
  Server,
  Wrench,
} from "lucide-react";

import { Container } from "@/components/layout/container";
import { EditorialSectionHeader } from "@/components/layout/section-header";
import { useSmoothScroll } from "@/components/layout/smooth-scroll-provider";
import { skillCategories, skillCategoryMeta, skills } from "@/data/skills";
import { cn } from "@/lib/utils";
import type { Skill, SkillCategory } from "@/types";

type ActiveFilter = "all" | SkillCategory;

const CATEGORY_ICONS = {
  frontend: Layout,
  backend: Server,
  database: Database,
  tools: Wrench,
} as const;

export function SkillsSection() {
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

  return (
    <section
      id="skills"
      className="bg-tech-grid-fine relative overflow-x-clip border-b border-border bg-background py-20 sm:py-28 lg:py-32"
    >
      <Container size="wide" className="space-y-14">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <EditorialSectionHeader
            index="02"
            label="Tech Ecosystem"
            title="Tools connected by engineering intent."
            description="Select or hover any technology to explore how it connects across frontend interfaces, APIs, databases, and developer workflows. No arbitrary percentages."
          />

          {/* Category filter pills */}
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
                      ? "bg-card text-foreground"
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

        {/* Ecosystem Grid + Inspector Panel */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Interactive Nodes Canvas */}
          <div className="space-y-6 lg:col-span-8">
            <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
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
                    initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.38,
                      delay: idx * 0.025,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    onMouseEnter={() => setSelectedSkill(skill)}
                    onFocus={() => setSelectedSkill(skill)}
                    onClick={() => setSelectedSkill(skill)}
                    data-cursor="INSPECT"
                    className={cn(
                      "group relative flex flex-col justify-between gap-4 rounded-xl border p-4 text-left transition-all duration-200",
                      isSelected
                        ? "bg-card shadow-lg shadow-black/30"
                        : isConnected
                          ? "border-border bg-surface/90"
                          : "border-border/80 bg-surface/55 opacity-75 hover:opacity-100",
                    )}
                    style={
                      isSelected
                        ? { borderColor: meta.accent }
                        : isConnected
                          ? {
                              borderColor: `color-mix(in srgb, ${meta.accent} 55%, transparent)`,
                            }
                          : undefined
                    }
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="inline-flex size-8 items-center justify-center rounded-lg border border-border bg-background/80"
                        style={{ color: meta.accent }}
                      >
                        <CategoryIcon className="size-4" aria-hidden="true" />
                      </span>

                      {isConnected ? (
                        <span
                          title="Connected to active selection"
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

            {/* Conceptual Full-Stack Flow Diagram (connecting lines) */}
            <div className="hidden items-center justify-between rounded-xl border border-border bg-surface/80 px-6 py-4 sm:flex">
              {skillCategories.map((cat, index) => {
                const meta = skillCategoryMeta[cat];
                const isSelectedGroup = selectedSkill.category === cat;
                return (
                  <div key={cat} className="flex flex-1 items-center">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={cn(
                          "size-2.5 rounded-full transition-transform",
                          isSelectedGroup && "scale-125",
                        )}
                        style={{ backgroundColor: meta.accent }}
                      />
                      <span
                        className={cn(
                          "font-mono text-[11px] tracking-[0.14em] uppercase transition-colors",
                          isSelectedGroup
                            ? "text-foreground"
                            : "text-muted-foreground",
                        )}
                      >
                        {meta.shortLabel}
                      </span>
                    </div>
                    {index < skillCategories.length - 1 ? (
                      <div
                        aria-hidden="true"
                        className="mx-4 h-px flex-1 bg-gradient-to-r from-border via-muted-foreground/40 to-border"
                      />
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Sticky Inspector Panel */}
          <aside
            aria-live="polite"
            className="lg:sticky lg:top-24 lg:col-span-4"
          >
            <div
              className="space-y-6 rounded-2xl border bg-card p-6 transition-colors sm:p-7"
              style={{
                borderColor: `color-mix(in srgb, ${skillCategoryMeta[selectedSkill.category].accent} 50%, #252d3d)`,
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

              {/* Connected ecosystem nodes */}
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

              {/* Related projects */}
              <div className="space-y-2.5 border-t border-border/80 pt-4">
                <p className="font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
                  Used in
                </p>
                {selectedSkill.relatedProjects.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {selectedSkill.relatedProjects.map((projectName) => (
                      <span
                        key={projectName}
                        className="rounded-full border border-highlight/30 bg-highlight/10 px-3 py-1 font-mono text-xs text-highlight"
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
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
}
