import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { ProjectMockup } from "@/components/projects/project-mockups";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

export interface ProjectCardProps {
  project: Project;
  className?: string;
}

export function ProjectCard({ project, className }: ProjectCardProps) {
  return (
    <article
      data-cursor="VIEW"
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:border-highlight/50",
        className,
      )}
    >
      <div className="border-b border-border bg-background/60 p-4">
        <ProjectMockup type={project.mockupType} accent={project.accentHex} />
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="flex items-center justify-between gap-2 font-mono text-xs uppercase">
          <span style={{ color: project.accentHex }}>
            {project.statusLabel}
          </span>
          <span className="text-muted-foreground">
            {project.organization ?? project.classificationLabel}
          </span>
        </div>

        <div className="space-y-2">
          <h3 className="font-heading text-2xl font-semibold tracking-tight text-foreground">
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex items-start gap-1.5 after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
            >
              <span>{project.title}</span>
              <ArrowUpRight
                aria-hidden="true"
                className="mt-1.5 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-highlight"
              />
            </Link>
          </h3>

          <p className="text-sm leading-relaxed text-muted-foreground">
            {project.summary}
          </p>
        </div>

        <ul
          aria-label="Technologies used"
          className="mt-auto flex flex-wrap gap-2 pt-2"
        >
          {project.techStack.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-xs text-muted-foreground"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
