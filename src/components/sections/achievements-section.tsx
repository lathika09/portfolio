"use client";

import { motion } from "motion/react";
import { Award, BookOpen, Trophy, Zap } from "lucide-react";

import { DeveloperMascot } from "@/components/brand/developer-mascot";
import { Container } from "@/components/layout/container";
import { EditorialSectionHeader } from "@/components/layout/section-header";
import { useSmoothScroll } from "@/components/layout/smooth-scroll-provider";
import { achievements } from "@/data/experience";

const ACHIEVEMENT_ICONS = {
  award: Trophy,
  research: BookOpen,
  hackathon: Zap,
  recognition: Award,
} as const;

export function AchievementsSection() {
  const { reducedMotion } = useSmoothScroll();

  return (
    <section
      id="achievements"
      className="bg-tech-grid-fine relative scroll-mt-nav overflow-x-clip border-b border-border bg-background py-20 transition-colors sm:py-28 lg:py-32"
    >
      <Container size="wide" className="space-y-14">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <EditorialSectionHeader
            index="04"
            label="Achievements"
            title="Recognition, research & hackathon milestones."
            description="Verified academic honors, research presentations, and national hackathon participation from 2024."
          />

          <DeveloperMascot
            pose="celebrating"
            bubble="Consistent curiosity & execution pay off."
            size="sm"
            compact
          />
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {achievements.map((item, idx) => {
            const Icon = ACHIEVEMENT_ICONS[item.category];
            return (
              <motion.article
                key={item.id}
                initial={reducedMotion ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                whileHover={reducedMotion ? undefined : { y: -6 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.09,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="shadow-editorial group flex flex-col justify-between gap-8 rounded-2xl border border-border bg-card p-7 transition-colors hover:border-highlight/60"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="inline-flex size-12 items-center justify-center rounded-xl border border-highlight/35 bg-highlight/10 text-highlight transition-transform duration-300 group-hover:scale-105">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="font-heading text-2xl font-semibold tracking-tight text-muted-foreground/80">
                    {item.year}
                  </span>
                </div>

                <div className="space-y-2.5">
                  <p className="font-mono text-label tracking-meta text-accent uppercase">
                    {item.subtitle}
                  </p>
                  <h3 className="font-heading text-2xl font-semibold tracking-tight text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
