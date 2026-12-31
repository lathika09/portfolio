import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Code2,
  ExternalLink,
  Info,
  Layers,
} from "lucide-react";

import { Container } from "@/components/layout/container";
import { ProjectMockup } from "@/components/projects/project-mockups";
import { Button } from "@/components/ui/button";
import {
  getAdjacentProjects,
  getAllProjectSlugs,
  getProjectBySlug,
} from "@/data/projects";
import { cn } from "@/lib/utils";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams(): Array<{ slug: string }> {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.title,
    description: project.summary,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} | Lathika Kotian`,
      description: project.summary,
      url: `/projects/${project.slug}`,
      type: "article",
      images: [
        {
          url: "/images/og/og-banner.jpg",
          width: 1733,
          height: 907,
          alt: `${project.title} — Lathika Kotian`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | Lathika Kotian`,
      description: project.summary,
      images: ["/images/og/og-banner.jpg"],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const { previous, next } = getAdjacentProjects(slug);

  return (
    <article className="bg-background pt-28 pb-24 sm:pt-36 sm:pb-32">
      {/* Hero Band */}
      <header className="bg-tech-grid-fine relative overflow-x-clip border-b border-border pb-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-15"
          style={{
            background: `radial-gradient(ellipse 50% 45% at 75% 30%, ${project.accentHex}, transparent 72%)`,
          }}
        />
        <Container size="wide" className="relative z-10 space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Button
              asChild
              variant="ghost"
              size="sm"
              className="-ml-3 font-mono text-xs tracking-wider uppercase"
            >
              <Link href="/projects">
                <ArrowLeft aria-hidden="true" />
                <span>All Projects</span>
              </Link>
            </Button>

            <span
              className="rounded-full border px-3 py-1 font-mono text-xs tracking-label uppercase"
              style={{
                borderColor: `color-mix(in srgb, ${project.accentHex} 50%, #252d3d)`,
                color: project.accentHex,
              }}
            >
              Project {project.index} · {project.categoryLabel}
            </span>
          </div>

          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-8">
              <h1 className="text-display-hero font-heading font-semibold text-foreground">
                {project.title}
              </h1>
              <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
                {project.tagline}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              {project.liveUrl ? (
                <Button
                  asChild
                  size="lg"
                  className="rounded-full bg-highlight font-mono text-xs font-semibold tracking-wider text-highlight-foreground uppercase hover:bg-highlight/90"
                >
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="size-4" aria-hidden="true" />
                  </a>
                </Button>
              ) : (
                <span className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-card px-5 font-mono text-xs tracking-wider text-muted-foreground uppercase">
                  <ExternalLink className="size-3.5" aria-hidden="true" />
                  <span>Live Demo Pending</span>
                </span>
              )}

              {project.repositoryUrl ? (
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="rounded-full font-mono text-xs tracking-wider uppercase"
                >
                  <a
                    href={project.repositoryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Code2 className="size-4" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                </Button>
              ) : (
                <span className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-surface px-5 font-mono text-xs tracking-wider text-muted-foreground uppercase">
                  <Code2 className="size-3.5" aria-hidden="true" />
                  <span>Repo Link Pending</span>
                </span>
              )}
            </div>
          </div>

          {/* Metadata Rail */}
          <dl className="grid gap-6 rounded-2xl border border-border bg-card/85 p-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-1">
              <dt className="font-mono text-label tracking-label text-muted-foreground uppercase">
                Role
              </dt>
              <dd className="text-sm font-medium text-foreground">
                {project.role}
              </dd>
            </div>
            <div className="space-y-1">
              <dt className="font-mono text-label tracking-label text-muted-foreground uppercase">
                Platform
              </dt>
              <dd className="text-sm font-medium text-foreground">
                {project.platform}
              </dd>
            </div>
            <div className="space-y-1">
              <dt className="font-mono text-label tracking-label text-muted-foreground uppercase">
                Timeline
              </dt>
              <dd className="text-sm font-medium text-foreground">
                {project.timeline.includes("TODO")
                  ? "Editable / TBD"
                  : project.timeline}
              </dd>
            </div>
            <div className="space-y-1">
              <dt className="font-mono text-label tracking-label text-muted-foreground uppercase">
                Status
              </dt>
              <dd className="text-sm font-medium text-highlight">
                {project.statusLabel}
              </dd>
            </div>
          </dl>
        </Container>
      </header>

      {/* Main Content */}
      <Container size="wide" className="space-y-20 pt-16">
        {/* Interactive Visual Preview */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-mono text-xs tracking-eyebrow text-highlight uppercase">
              Interface Preview
            </h2>
            <p className="font-mono text-label text-muted-foreground">
              Interactive product mockup · Replace with live screenshots when
              uploaded
            </p>
          </div>
          <ProjectMockup type={project.mockupType} accent={project.accentHex} />
        </section>

        {/* Overview / Problem / Solution */}
        <div className="grid gap-12 lg:grid-cols-12">
          <section className="space-y-4 lg:col-span-5">
            <h2 className="font-mono text-xs tracking-eyebrow text-highlight uppercase">
              01 // Overview
            </h2>
            <p className="text-base leading-relaxed text-foreground/90 sm:text-lg">
              {project.description}
            </p>
          </section>

          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
            <section className="space-y-3 rounded-2xl border border-border bg-card/80 p-6">
              <h2 className="font-mono text-xs tracking-meta text-accent uppercase">
                The Problem
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {project.problem}
              </p>
            </section>

            <section className="space-y-3 rounded-2xl border border-border bg-card/80 p-6">
              <h2 className="font-mono text-xs tracking-meta text-highlight uppercase">
                The Solution
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {project.solution}
              </p>
            </section>
          </div>
        </div>

        {/* Contribution & Features */}
        <div className="grid gap-10 border-t border-border pt-14 md:grid-cols-2">
          <section className="space-y-5">
            <h2 className="font-heading text-2xl font-semibold text-foreground sm:text-3xl">
              {project.contributionHeading ?? "My Contribution"}
            </h2>
            <ul className="space-y-3">
              {project.contribution.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-xl border border-border bg-surface p-4 text-sm leading-relaxed text-foreground/90"
                >
                  <CheckCircle2
                    className="mt-0.5 size-4 shrink-0 text-highlight"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-5">
            <h2 className="font-heading text-2xl font-semibold text-foreground sm:text-3xl">
              Key Features
            </h2>
            <ul className="space-y-3">
              {project.features.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-xl border border-border bg-surface p-4 text-sm leading-relaxed text-muted-foreground"
                >
                  <span
                    aria-hidden="true"
                    className="mt-1.5 size-2 shrink-0 rounded-full"
                    style={{ backgroundColor: project.accentHex }}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Architecture Flow & Tech Stack */}
        <section className="space-y-8 rounded-2xl border border-border bg-surface p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-2">
              <p className="inline-flex items-center gap-2 font-mono text-xs tracking-eyebrow text-highlight uppercase">
                <Layers className="size-3.5" aria-hidden="true" />
                <span>System Architecture</span>
              </p>
              <h2 className="font-heading text-2xl font-semibold text-foreground sm:text-3xl">
                {project.techStackHeading ?? "Layers & Technology Stack"}
              </h2>
            </div>

            <ul className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-md border border-border bg-card px-3 py-1 font-mono text-xs text-foreground"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {project.architecture.map((layer, idx) => (
              <div
                key={layer.label}
                className={cn(
                  "relative flex flex-col justify-between gap-3 rounded-xl border bg-card p-5",
                  layer.accent === "highlight"
                    ? "border-highlight/40"
                    : layer.accent === "primary"
                      ? "border-primary/45"
                      : "border-accent/40",
                )}
              >
                <span className="font-mono text-label text-muted-foreground">
                  LAYER 0{idx + 1}
                </span>
                <div className="space-y-1">
                  <h3 className="font-heading text-lg font-semibold text-foreground">
                    {layer.label}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {layer.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Challenges & Note */}
        <section className="space-y-6 border-t border-border pt-14">
          <h2 className="font-heading text-2xl font-semibold text-foreground sm:text-3xl">
            Challenges &amp; Engineering Focus
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {project.challenges.map((challenge) => (
              <div
                key={challenge}
                className="rounded-xl border border-border bg-card/70 p-6 text-sm leading-relaxed text-muted-foreground"
              >
                {challenge}
              </div>
            ))}
          </div>

          {project.note ? (
            <div className="flex items-start gap-3 rounded-xl border border-accent/35 bg-accent/10 p-4 text-xs leading-relaxed text-foreground">
              <Info
                className="mt-0.5 size-4 shrink-0 text-accent"
                aria-hidden="true"
              />
              <span>{project.note}</span>
            </div>
          ) : null}
        </section>

        {/* Previous / Next Navigation */}
        <nav
          aria-label="Adjacent project navigation"
          className="grid gap-4 border-t border-border pt-12 sm:grid-cols-2"
        >
          {previous ? (
            <Link
              href={`/projects/${previous.slug}`}
              className="group flex items-center justify-between gap-4 rounded-2xl border border-border bg-card p-6 transition-colors hover:border-highlight/50"
            >
              <div className="space-y-1">
                <p className="inline-flex items-center gap-1.5 font-mono text-label tracking-wider text-muted-foreground uppercase">
                  <ArrowLeft className="size-3" aria-hidden="true" />
                  <span>Previous</span>
                </p>
                <p className="font-heading text-xl font-semibold text-foreground transition-colors group-hover:text-highlight">
                  {previous.title}
                </p>
              </div>
              <span className="font-mono text-sm text-muted-foreground">
                {previous.index}
              </span>
            </Link>
          ) : null}

          {next ? (
            <Link
              href={`/projects/${next.slug}`}
              className="group flex items-center justify-between gap-4 rounded-2xl border border-border bg-card p-6 text-right transition-colors hover:border-highlight/50 sm:flex-row-reverse"
            >
              <div className="space-y-1">
                <p className="inline-flex items-center justify-end gap-1.5 font-mono text-label tracking-wider text-muted-foreground uppercase">
                  <span>Next</span>
                  <ArrowRight className="size-3" aria-hidden="true" />
                </p>
                <p className="font-heading text-xl font-semibold text-foreground transition-colors group-hover:text-highlight">
                  {next.title}
                </p>
              </div>
              <span className="font-mono text-sm text-muted-foreground">
                {next.index}
              </span>
            </Link>
          ) : null}
        </nav>
      </Container>
    </article>
  );
}
