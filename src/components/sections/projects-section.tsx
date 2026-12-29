"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Clock } from "lucide-react";

import { Container } from "@/components/layout/container";
import { EditorialSectionHeader } from "@/components/layout/section-header";
import { useSmoothScroll } from "@/components/layout/smooth-scroll-provider";
import { ProjectMockup } from "@/components/projects/project-mockups";
import { Button } from "@/components/ui/button";
import { projects, upcomingProjects } from "@/data/projects";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

type ProjectFilter = "all" | "web" | "mobile" | "python";

const PROJECT_FILTERS: Array<{ id: ProjectFilter; label: string }> = [
  { id: "all", label: "All (6)" },
  { id: "web", label: "Web & Full Stack" },
  { id: "mobile", label: "Mobile Apps" },
  { id: "python", label: "Python" },
];

function matchesFilter(category: string, filter: ProjectFilter) {
  if (filter === "all") return true;
  if (filter === "web")
    return category === "frontend" || category === "fullstack";
  if (filter === "mobile") return category === "mobile";
  if (filter === "python") return category === "python";
  return true;
}

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { reducedMotion } = useSmoothScroll();
  const [filter, setFilter] = useState<ProjectFilter>("all");

  const visibleProjects = projects.filter((p) =>
    matchesFilter(p.category, filter),
  );

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const mockups = sectionRef.current?.querySelectorAll(
        "[data-parallax-mockup]",
      );
      mockups?.forEach((el) => {
        gsap.fromTo(
          el,
          { y: 24 },
          {
            y: -18,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 92%",
              end: "bottom 15%",
              scrub: true,
            },
          },
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion, filter]);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative overflow-x-clip border-b border-border bg-background py-20 sm:py-28 lg:py-32"
    >
      <Container size="wide" className="space-y-16">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <EditorialSectionHeader
            index="04"
            label="Selected Work"
            title="Products built from idea to interface."
            description="Interactive UI previews and full engineering case studies across web platforms, mobile apps, internship work, and Python systems."
          />

          <div
            role="tablist"
            aria-label="Filter projects"
            className="flex flex-wrap gap-2"
          >
            {PROJECT_FILTERS.map((item) => {
              const active = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(item.id)}
                  className={cn(
                    "rounded-full border px-4 py-2 font-mono text-xs tracking-wider uppercase transition-colors",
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

        {/* Alternating editorial project showcases */}
        <div className="space-y-20 lg:space-y-28">
          {visibleProjects.map((project, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <motion.article
                key={project.slug}
                initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="grid items-center gap-8 border-t border-border/80 pt-12 lg:grid-cols-12 lg:gap-12 lg:pt-16"
              >
                {/* Interactive Device/Browser Mockup */}
                <div
                  data-parallax-mockup
                  data-cursor="VIEW"
                  className={cn("lg:col-span-7", reversed && "lg:order-2")}
                >
                  <div className="group relative">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-3 rounded-3xl opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-25"
                      style={{ backgroundColor: project.accentHex }}
                    />
                    <ProjectMockup
                      type={project.mockupType}
                      accent={project.accentHex}
                    />
                  </div>
                </div>

                {/* Editorial Project Narrative */}
                <div
                  className={cn(
                    "space-y-6 lg:col-span-5",
                    reversed && "lg:order-1",
                  )}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className="font-heading text-4xl font-semibold tracking-tighter opacity-90 sm:text-5xl"
                      style={{ color: project.accentHex }}
                    >
                      {project.index}
                    </span>
                    <div className="space-y-0.5 font-mono text-[11px] tracking-[0.16em] uppercase">
                      <p className="text-foreground">{project.categoryLabel}</p>
                      <p className="text-muted-foreground">
                        {project.platform}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="transition-colors hover:text-highlight"
                      >
                        {project.title}
                      </Link>
                    </h3>
                    <p className="text-sm font-medium text-foreground/90 sm:text-base">
                      {project.tagline}
                    </p>
                    <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {project.summary}
                    </p>
                  </div>

                  <ul
                    aria-label="Technologies used"
                    className="flex flex-wrap gap-2"
                  >
                    {project.techStack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md border border-border bg-card px-2.5 py-1 font-mono text-xs text-muted-foreground"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className="pt-2">
                    <Button
                      asChild
                      data-cursor="OPEN"
                      className="rounded-full border border-border bg-card px-6 font-mono text-xs tracking-[0.14em] text-foreground uppercase hover:border-highlight hover:bg-highlight hover:text-[#090B12]"
                    >
                      <Link href={`/projects/${project.slug}`}>
                        <span>Explore Case Study</span>
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Upcoming honest build note */}
        <div className="flex flex-col justify-between gap-6 rounded-2xl border border-dashed border-border bg-surface/60 p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="space-y-1.5">
            <p className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-muted-foreground uppercase">
              <Clock className="size-3.5 text-highlight" aria-hidden="true" />
              <span>Currently in development</span>
            </p>
            <p className="text-sm text-muted-foreground">
              <span className="font-medium text-foreground">
                {upcomingProjects.map((u) => u.name).join(" & ")}
              </span>{" "}
              — case studies will be added once real implementations are ready.
            </p>
          </div>
          <Button
            asChild
            variant="outline"
            className="shrink-0 rounded-full font-mono text-xs tracking-wider uppercase"
          >
            <Link href="/projects">View Full Archive</Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
