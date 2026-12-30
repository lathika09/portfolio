"use client";

import Link from "next/link";
import { ArrowUp } from "lucide-react";

import { LKLogoMark } from "@/components/brand/lk-logo";
import { Container } from "@/components/layout/container";
import { useSmoothScroll } from "@/components/layout/smooth-scroll-provider";
import { siteConfig } from "@/data/experience";

const quickLinks = [
  { href: "/#about", label: "About" },
  { href: "/#skills", label: "Skills" },
  { href: "/#experience", label: "Experience" },
  { href: "/#achievements", label: "Achievements" },
  { href: "/projects", label: "Projects" },
  { href: "/#contact", label: "Contact" },
] as const;

export function Footer() {
  const { scrollToTarget } = useSmoothScroll();
  const configuredLinks = siteConfig.socialLinks.filter(
    (link): link is typeof link & { href: string } => Boolean(link.href),
  );
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-border bg-surface">
      <Container size="wide" className="py-12 sm:py-16">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <LKLogoMark size={38} />
              <p className="font-mono text-xs tracking-[0.2em] text-highlight uppercase">
                Beyond The Interface
              </p>
            </div>
            <p className="font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
              {siteConfig.name}
            </p>
            <p className="max-w-md text-sm text-muted-foreground">
              {siteConfig.profession}. Crafted with Next.js, TypeScript,
              Tailwind CSS, GSAP, Lenis, Motion, and React Three Fiber.
            </p>
          </div>

          <div className="flex flex-col items-start gap-6 md:items-end">
            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground"
            >
              {quickLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              ))}
              {configuredLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  target={link.platform === "email" ? undefined : "_blank"}
                  rel={
                    link.platform === "email"
                      ? undefined
                      : "noopener noreferrer"
                  }
                  className="transition-colors hover:text-highlight"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <button
              type="button"
              onClick={() => scrollToTarget(0)}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 font-mono text-xs tracking-wider text-foreground uppercase transition-colors hover:border-highlight/60 hover:text-highlight"
            >
              <span>Back to top</span>
              <ArrowUp className="size-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-2 border-t border-border/80 pt-6 font-mono text-xs text-muted-foreground sm:flex-row">
          <span>
            © {currentYear} {siteConfig.name}
          </span>
          <span>Designed &amp; engineered from scratch</span>
        </div>
      </Container>
    </footer>
  );
}
