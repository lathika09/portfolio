"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";

import { Container } from "@/components/layout/container";
import { useSmoothScroll } from "@/components/layout/smooth-scroll-provider";
import { siteConfig } from "@/data/experience";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/#about", sectionId: "about", label: "About" },
  { href: "/#skills", sectionId: "skills", label: "Skills" },
  { href: "/#experience", sectionId: "experience", label: "Experience" },
  { href: "/#projects", sectionId: "projects", label: "Work" },
  { href: "/#contact", sectionId: "contact", label: "Contact" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { scrollToTarget } = useSmoothScroll();

  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const max =
        document.documentElement.scrollHeight - window.innerHeight || 1;
      setProgress(Math.min(1, Math.max(0, y / max)));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: 0 },
    );

    for (const item of navItems) {
      const el = document.getElementById(item.sectionId);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [isHome]);

  const currentActiveSection = isHome
    ? activeSection
    : pathname.startsWith("/projects")
      ? "projects"
      : "";

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    sectionId: string,
  ) => {
    setMobileOpen(false);
    if (isHome) {
      event.preventDefault();
      scrollToTarget(`#${sectionId}`);
      window.history.replaceState(null, "", href);
    }
  };

  return (
    <header
      className={cn(
        "fixed top-0 right-0 left-0 z-40 transition-colors duration-300",
        scrolled || mobileOpen
          ? "border-b border-border/90 bg-background/88 backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <Container
        size="wide"
        className="flex h-[72px] items-center justify-between gap-4"
      >
        <Link
          href="/"
          onClick={(e) => {
            if (isHome) {
              e.preventDefault();
              scrollToTarget(0);
              window.history.replaceState(null, "", "/");
            }
            setMobileOpen(false);
          }}
          className="group inline-flex items-center gap-2.5 text-foreground"
        >
          <span className="relative flex size-8 items-center justify-center rounded-lg border border-border bg-card font-mono text-xs font-semibold text-highlight transition-colors group-hover:border-highlight/60">
            LK
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-heading text-sm font-semibold tracking-tight text-foreground">
              {siteConfig.name}
            </span>
            <span className="mt-1 hidden font-mono text-[10px] tracking-[0.14em] text-muted-foreground uppercase sm:block">
              Full Stack Dev
            </span>
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {navItems.map((item) => {
            const isActive = currentActiveSection === item.sectionId;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href, item.sectionId)}
                className={cn(
                  "relative inline-flex h-9 items-center rounded-full px-3.5 text-sm font-medium transition-colors",
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full border border-border bg-card"
                  />
                ) : null}
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Link
            href="/projects"
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-surface px-4 font-mono text-xs font-medium tracking-wider text-foreground uppercase transition-colors hover:border-highlight/60 hover:text-highlight"
          >
            <span>All Projects</span>
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>

        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex size-10 items-center justify-center rounded-lg border border-border bg-card text-foreground md:hidden"
        >
          {mobileOpen ? (
            <X className="size-5" aria-hidden="true" />
          ) : (
            <Menu className="size-5" aria-hidden="true" />
          )}
        </button>
      </Container>

      {/* Hairline scroll progress bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none h-px w-full bg-transparent"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-primary via-accent to-highlight transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      {/* Mobile menu drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-border bg-background/95 backdrop-blur-md md:hidden"
          >
            <Container className="flex flex-col gap-1 py-4">
              {navItems.map((item, idx) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href, item.sectionId)}
                  className="flex items-center justify-between rounded-lg px-3 py-3 text-base font-medium text-foreground transition-colors hover:bg-card"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-muted-foreground">
                    0{idx + 1}
                  </span>
                </Link>
              ))}
              <Link
                href="/projects"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-card px-4 py-3 font-mono text-xs font-medium tracking-wider text-highlight uppercase"
              >
                <span>Browse All Projects</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </Container>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
