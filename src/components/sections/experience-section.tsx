"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Award,
  BookOpen,
  Briefcase,
  ChevronDown,
  Trophy,
  Zap,
} from "lucide-react";

import { Container } from "@/components/layout/container";
import { EditorialSectionHeader } from "@/components/layout/section-header";
import { useSmoothScroll } from "@/components/layout/smooth-scroll-provider";
import { achievements, experiences } from "@/data/experience";
import { cn } from "@/lib/utils";

const ACHIEVEMENT_ICONS = {
  award: Trophy,
  research: BookOpen,
  hackathon: Zap,
  recognition: Award,
} as const;

export function ExperienceSection() {
  const { reducedMotion } = useSmoothScroll();
  const [openId, setOpenId] = useState<string>(experiences[0]?.id ?? "");

  return (
    <section
      id="experience"
      className="relative border-b border-border bg-surface py-20 sm:py-28 lg:py-32"
    >
      <Container size="wide" className="space-y-20">
        {/* Experience Accordion Editorial List */}
        <div className="space-y-12">
          <EditorialSectionHeader
            index="03"
            label="Experience & Recognition"
            title="Hands-on engineering & academic milestones."
            description="Verified internships, industry frontend work, and 2024 recognitions. Dates marked editable can be updated directly in src/data/experience.ts."
          />

          <div className="divide-y divide-border border-y border-border">
            {experiences.map((exp, idx) => {
              const isOpen = openId === exp.id;
              return (
                <div key={exp.id} className="group">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? "" : exp.id)}
                    className="grid w-full grid-cols-1 gap-4 py-7 text-left transition-colors hover:bg-card/40 sm:px-4 md:grid-cols-12 md:items-center"
                  >
                    <div className="flex items-center gap-3 font-mono text-xs text-muted-foreground md:col-span-2">
                      <span className="text-highlight">0{idx + 1}</span>
                      <Briefcase className="size-3.5" aria-hidden="true" />
                      <span className="uppercase">{exp.employmentType}</span>
                    </div>

                    <div className="space-y-1 md:col-span-5">
                      <h3 className="font-heading text-xl font-semibold text-foreground sm:text-2xl">
                        {exp.role}
                        {exp.projectLabel ? (
                          <span className="ml-2 text-base font-normal text-accent">
                            · {exp.projectLabel}
                          </span>
                        ) : null}
                      </h3>
                      <p className="font-mono text-xs text-muted-foreground">
                        {exp.company}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 md:col-span-3">
                      {exp.technologies.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-border bg-background/70 px-2 py-0.5 font-mono text-[10px] text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between gap-2 md:col-span-2 md:justify-end">
                      <span className="font-mono text-xs text-muted-foreground">
                        {exp.startDate.includes("TODO")
                          ? "Dates TBD"
                          : exp.startDate}
                      </span>
                      <ChevronDown
                        aria-hidden="true"
                        className={cn(
                          "size-4 shrink-0 text-muted-foreground transition-transform duration-200",
                          isOpen && "rotate-180 text-highlight",
                        )}
                      />
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        initial={
                          reducedMotion ? false : { height: 0, opacity: 0 }
                        }
                        animate={{ height: "auto", opacity: 1 }}
                        exit={
                          reducedMotion ? undefined : { height: 0, opacity: 0 }
                        }
                        transition={{
                          duration: 0.28,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="overflow-hidden"
                      >
                        <div className="grid gap-6 pb-8 sm:px-4 md:grid-cols-12">
                          <div className="hidden md:col-span-2 md:block" />
                          <div className="space-y-4 md:col-span-10">
                            <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                              {exp.summary}
                            </p>
                            <ul className="grid gap-2.5 sm:grid-cols-2">
                              {exp.responsibilities.map((item) => (
                                <li
                                  key={item}
                                  className="flex items-start gap-2.5 rounded-lg border border-border/80 bg-card/60 p-3.5 text-sm text-foreground/90"
                                >
                                  <span
                                    aria-hidden="true"
                                    className="mt-1.5 size-1.5 shrink-0 rounded-full bg-highlight"
                                  />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        {/* Achievements Highlight Strip */}
        <div className="space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h3 className="font-heading text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Honors, research &amp; competitions
            </h3>
            <span className="font-mono text-xs tracking-[0.16em] text-highlight uppercase">
              2024 Highlights
            </span>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {achievements.map((item, idx) => {
              const Icon = ACHIEVEMENT_ICONS[item.category];
              return (
                <motion.article
                  key={item.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex flex-col justify-between gap-6 rounded-2xl border border-border bg-card/85 p-6 transition-colors hover:border-highlight/50"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="inline-flex size-11 items-center justify-center rounded-xl border border-highlight/30 bg-highlight/10 text-highlight">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-sm font-medium text-muted-foreground">
                      {item.year}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <p className="font-mono text-[11px] tracking-[0.14em] text-accent uppercase">
                      {item.subtitle}
                    </p>
                    <h4 className="font-heading text-xl font-semibold text-foreground">
                      {item.title}
                    </h4>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
