"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

import { useSmoothScroll } from "@/components/layout/smooth-scroll-provider";
import { cn } from "@/lib/utils";

const CHAPTERS = [
  { id: "hero", num: "00", label: "Intro" },
  { id: "about", num: "01", label: "About" },
  { id: "skills", num: "02", label: "Skills" },
  { id: "experience", num: "03", label: "Experience" },
  { id: "achievements", num: "04", label: "Achievements" },
  { id: "projects", num: "05", label: "Projects" },
  { id: "contact", num: "06", label: "Contact" },
] as const;

export function ScrollHud() {
  const pathname = usePathname();
  const { scrollToTarget } = useSmoothScroll();
  const [active, setActive] = useState("hero");
  const [progress, setProgress] = useState(0);

  const isHome = pathname === "/";

  useEffect(() => {
    if (!isHome) return;

    const onScroll = () => {
      const y = window.scrollY;
      const max =
        document.documentElement.scrollHeight - window.innerHeight || 1;
      setProgress(Math.min(1, Math.max(0, y / max)));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        }
      },
      { rootMargin: "-42% 0px -42% 0px", threshold: 0 },
    );

    for (const chapter of CHAPTERS) {
      const el = document.getElementById(chapter.id);
      if (el) observer.observe(el);
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, [isHome]);

  if (!isHome) return null;

  return (
    <aside
      aria-label="Section progress navigation"
      className="fixed top-1/2 right-4 z-30 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex"
    >
      <div className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground">
        {Math.round(progress * 100)
          .toString()
          .padStart(2, "0")}
        %
      </div>

      <div className="flex flex-col items-end gap-2">
        {CHAPTERS.map((chapter) => {
          const isCurrent = active === chapter.id;
          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => scrollToTarget(`#${chapter.id}`)}
              aria-label={`Jump to ${chapter.label}`}
              className="group flex items-center gap-2 py-0.5"
            >
              <span
                className={cn(
                  "font-mono text-[10px] tracking-[0.14em] uppercase transition-all",
                  isCurrent
                    ? "translate-x-0 text-highlight opacity-100"
                    : "translate-x-1 text-muted-foreground opacity-0 group-hover:translate-x-0 group-hover:opacity-100",
                )}
              >
                {chapter.label}
              </span>
              <span
                className={cn(
                  "block h-1.5 rounded-full transition-all duration-300",
                  isCurrent
                    ? "w-6 bg-highlight"
                    : "w-2 bg-border group-hover:w-4 group-hover:bg-muted-foreground",
                )}
              />
            </button>
          );
        })}
      </div>
    </aside>
  );
}
