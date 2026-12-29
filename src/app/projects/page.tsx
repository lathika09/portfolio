import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Clock } from "lucide-react";

import { Container } from "@/components/layout/container";
import { EditorialSectionHeader } from "@/components/layout/section-header";
import { ProjectCard } from "@/components/projects/project-card";
import { Button } from "@/components/ui/button";
import { getAllProjects, upcomingProjects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Full archive of frontend, full-stack, mobile, and Python engineering projects by Lathika Kotian.",
};

export default function ProjectsPage() {
  const allProjects = getAllProjects();

  return (
    <section className="bg-tech-grid-fine relative bg-background pt-32 pb-24 sm:pt-36 sm:pb-32">
      <Container size="wide" className="space-y-16">
        <div className="space-y-8">
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="-ml-3 font-mono text-xs tracking-wider uppercase"
          >
            <Link href="/">
              <ArrowLeft aria-hidden="true" />
              <span>Back home</span>
            </Link>
          </Button>

          <EditorialSectionHeader
            index="ARCHIVE"
            label={`${allProjects.length} Case Studies`}
            title="Selected Engineering Work"
            description="Detailed walkthroughs covering problem framing, solution architecture, contributions, challenges, and interface previews across web, mobile, and Python applications."
          />
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {allProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>

        <div className="rounded-2xl border border-dashed border-border bg-surface/70 p-6 sm:p-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <p className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-muted-foreground uppercase">
                <Clock className="size-3.5 text-highlight" aria-hidden="true" />
                <span>Upcoming</span>
              </p>
              <p className="text-sm text-muted-foreground">
                <span className="font-medium text-foreground">
                  {upcomingProjects.map((u) => u.name).join(" and ")}
                </span>{" "}
                are currently in development and will be published here once
                implementation is complete.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
