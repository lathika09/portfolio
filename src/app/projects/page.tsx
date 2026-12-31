import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Building2, Code2 } from "lucide-react";

import { Container } from "@/components/layout/container";
import { EditorialSectionHeader } from "@/components/layout/section-header";
import { ProjectCard } from "@/components/projects/project-card";
import { Button } from "@/components/ui/button";
import { personalProjects, professionalProjects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Professional company projects at SharpSuite Business Solutions LLP and independently developed personal projects by Lathika Kotian.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: "Projects | Lathika Kotian",
    description:
      "Professional company projects at SharpSuite Business Solutions LLP and independently developed personal projects by Lathika Kotian.",
    url: "/projects",
    type: "website",
    images: [
      {
        url: "/images/og/og-banner.jpg",
        width: 1733,
        height: 907,
        alt: "Lathika Kotian — Software Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects | Lathika Kotian",
    description:
      "Professional company projects at SharpSuite Business Solutions LLP and independently developed personal projects by Lathika Kotian.",
    images: ["/images/og/og-banner.jpg"],
  },
};

export default function ProjectsPage() {
  return (
    <section className="bg-tech-grid-fine relative bg-background pt-32 pb-24 sm:pt-36 sm:pb-32">
      <Container size="wide" className="space-y-20">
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
            index="SELECTED PROJECTS"
            label={`${professionalProjects.length + personalProjects.length} Projects`}
            title="Projects"
            description="Organized into Professional Projects at SharpSuite Business Solutions LLP and independently developed Personal Projects."
          />
        </div>

        {/* Professional Projects */}
        <div className="space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
            <h2 className="inline-flex items-center gap-2 font-heading text-2xl font-semibold text-foreground sm:text-3xl">
              <Building2 className="size-5 text-highlight" aria-hidden="true" />
              <span>Professional Projects</span>
            </h2>
            <span className="font-mono text-xs text-muted-foreground">
              SharpSuite Business Solutions LLP
            </span>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {professionalProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>

        {/* Personal Projects */}
        <div className="space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
            <h2 className="inline-flex items-center gap-2 font-heading text-2xl font-semibold text-foreground sm:text-3xl">
              <Code2 className="size-5 text-accent" aria-hidden="true" />
              <span>Personal Projects</span>
            </h2>
            <span className="font-mono text-xs text-muted-foreground">
              Independently developed
            </span>
          </div>

          {personalProjects.length > 0 ? (
            <div className="grid gap-8 md:grid-cols-2">
              {personalProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-border bg-surface p-10 text-center">
              <p className="text-sm text-muted-foreground">
                Personal projects will be added here as they are completed.
              </p>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
