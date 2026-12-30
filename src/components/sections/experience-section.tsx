"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CalendarClock,
  CheckCircle2,
  ExternalLink,
  FolderGit2,
} from "lucide-react";

import { Container } from "@/components/layout/container";
import { EditorialSectionHeader } from "@/components/layout/section-header";
import { useSmoothScroll } from "@/components/layout/smooth-scroll-provider";
import { Button } from "@/components/ui/button";
import { experiences } from "@/data/experience";
import { getProfessionalProjectBySlug } from "@/data/projects";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const careerLineRef = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useSmoothScroll();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !careerLineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        careerLineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: careerLineRef.current?.parentElement,
            start: "top 82%",
            end: "bottom 55%",
            scrub: 0.45,
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const company = experiences[0];
  if (!company) return null;

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative border-b border-border bg-surface py-24 transition-colors sm:py-28 lg:py-32"
    >
      <Container size="wide" className="space-y-12">
        <EditorialSectionHeader
          index="03"
          label="Professional Experience"
          title="Career progression at one company."
          description="My sole employer is SharpSuite Business Solutions LLP, where I progressed from a 6-month Frontend Developer Internship to my current role as Software Developer."
        />

        {/* Single Employer Card with Nested Chronological Roles */}
        <div className="relative pl-6 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute top-6 bottom-6 left-1.5 w-px bg-border sm:left-2.5"
          />
          <div
            ref={careerLineRef}
            aria-hidden="true"
            className="absolute top-6 bottom-6 left-1.5 w-px origin-top bg-gradient-to-b from-highlight via-accent to-primary sm:left-2.5"
          />

          <motion.article
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="shadow-editorial relative rounded-3xl border border-border bg-card p-6 sm:p-8 lg:p-10"
          >
            {/* Single employer timeline node */}
            <span
              aria-hidden="true"
              className="absolute top-10 -left-[25px] flex size-4 items-center justify-center rounded-full border-2 border-highlight bg-background sm:-left-[35px]"
            >
              <span className="size-1.5 rounded-full bg-highlight" />
            </span>

            {/* Single Company Header */}
            <div className="flex flex-col justify-between gap-6 border-b border-border pb-8 lg:flex-row lg:items-start">
              <div className="space-y-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-highlight/35 bg-highlight/10 px-3 py-1 font-mono text-[11px] font-medium tracking-[0.14em] text-highlight uppercase">
                  <Building2 className="size-3.5" aria-hidden="true" />
                  <span>Sole Employer</span>
                </span>

                <h3 className="font-heading text-2xl font-semibold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
                  {company.company}
                </h3>

                {/* Visual Career Progression Bar */}
                <div className="inline-flex flex-wrap items-center gap-2 rounded-xl border border-border bg-surface px-3.5 py-2 font-mono text-xs">
                  <span className="text-muted-foreground">
                    Frontend Developer Intern
                  </span>
                  <ArrowRight
                    className="size-3.5 shrink-0 text-highlight"
                    aria-hidden="true"
                  />
                  <span className="font-semibold text-highlight">
                    Software Developer
                  </span>
                </div>
              </div>

              <p className="max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base lg:text-right">
                {company.summary}
              </p>
            </div>

            {/* Nested Chronological Roles Timeline under SharpSuite */}
            <div className="relative mt-8 space-y-6 pl-6 sm:pl-8">
              <div
                aria-hidden="true"
                className="absolute top-4 bottom-4 left-2 w-px bg-gradient-to-b from-highlight via-accent to-border"
              />

              {company.roles.map((role) => {
                const project = getProfessionalProjectBySlug(role.projectSlug);
                if (!project) return null;

                return (
                  <div
                    key={role.id}
                    className={cn(
                      "relative rounded-2xl border bg-surface/75 p-5 transition-colors sm:p-7",
                      role.isCurrent
                        ? "border-highlight/45 hover:border-highlight/70"
                        : "border-border hover:border-accent/60",
                    )}
                  >
                    {/* Role node on nested timeline */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute top-7 -left-[21px] flex size-3 items-center justify-center rounded-full border-2 bg-card sm:-left-[29px]",
                        role.isCurrent ? "border-highlight" : "border-accent",
                      )}
                    >
                      {role.isCurrent ? (
                        <span className="size-1 rounded-full bg-highlight" />
                      ) : null}
                    </span>

                    <div className="grid gap-6 lg:grid-cols-12">
                      {/* Left: Role & Project Header */}
                      <div className="space-y-4 lg:col-span-5">
                        <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] tracking-[0.14em] uppercase">
                          <span
                            className={cn(
                              "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-medium",
                              role.isCurrent
                                ? "border-highlight/40 bg-highlight/10 text-highlight"
                                : "border-accent/35 bg-accent/10 text-accent",
                            )}
                          >
                            {role.isCurrent ? (
                              <span
                                aria-hidden="true"
                                className="size-1.5 rounded-full bg-highlight"
                              />
                            ) : null}
                            <span>{role.statusLabel}</span>
                          </span>

                          {role.duration ? (
                            <span className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-2.5 py-0.5 text-muted-foreground">
                              <CalendarClock
                                className="size-3"
                                aria-hidden="true"
                              />
                              <span>{role.duration}</span>
                            </span>
                          ) : null}
                        </div>

                        <div>
                          <h4 className="font-heading text-2xl font-semibold text-foreground">
                            {role.designation}
                          </h4>
                          <p className="mt-1 inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                            <FolderGit2
                              className="size-3.5 text-highlight"
                              aria-hidden="true"
                            />
                            <span>
                              {role.isCurrent
                                ? "Current project:"
                                : "Previous project:"}{" "}
                              <strong className="font-medium text-foreground">
                                {project.title}
                              </strong>
                            </span>
                          </p>
                        </div>

                        <p className="text-sm leading-relaxed text-muted-foreground">
                          {project.description}
                        </p>

                        <div className="space-y-2">
                          <p className="font-mono text-[10px] tracking-[0.14em] text-muted-foreground uppercase">
                            {project.techStackHeading ?? "Technologies"}
                          </p>
                          <ul className="flex flex-wrap gap-1.5">
                            {project.techStack.map((tech) => (
                              <li
                                key={tech}
                                className="rounded-md border border-border bg-card px-2.5 py-1 font-mono text-[11px] text-foreground"
                              >
                                {tech}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="flex flex-wrap items-center gap-2.5 pt-1">
                          <Button
                            asChild
                            size="sm"
                            className="rounded-full bg-highlight px-4 font-mono text-[11px] font-semibold tracking-wider text-highlight-foreground uppercase hover:bg-highlight/90"
                          >
                            <Link href={`/projects/${project.slug}`}>
                              <span>View Case Study</span>
                              <ArrowUpRight
                                className="size-3.5"
                                aria-hidden="true"
                              />
                            </Link>
                          </Button>

                          {project.liveUrl ? (
                            <Button
                              asChild
                              size="sm"
                              variant="outline"
                              className="rounded-full font-mono text-[11px] tracking-wider uppercase"
                            >
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <span>Visit Website</span>
                                <ExternalLink
                                  className="size-3"
                                  aria-hidden="true"
                                />
                              </a>
                            </Button>
                          ) : null}
                        </div>
                      </div>

                      {/* Right: Confirmed Responsibilities */}
                      <div className="space-y-3 border-t border-border/80 pt-5 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-7">
                        <p className="font-mono text-[11px] tracking-[0.14em] text-foreground uppercase">
                          {project.contributionHeading ?? "My Responsibilities"}
                        </p>
                        <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                          {project.contribution.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 rounded-xl border border-border/75 bg-card/85 p-3 text-xs leading-relaxed text-muted-foreground sm:text-sm"
                            >
                              <CheckCircle2
                                className="mt-0.5 size-3.5 shrink-0 text-highlight"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                        {project.note ? (
                          <p className="font-mono text-[11px] leading-relaxed text-muted-foreground/85">
                            Note: {project.note}
                          </p>
                        ) : null}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.article>
        </div>
      </Container>
    </section>
  );
}
