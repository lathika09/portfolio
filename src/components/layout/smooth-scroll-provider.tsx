"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const NAVBAR_OFFSET = 72;

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia(REDUCED_MOTION_QUERY);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getServerReducedMotionSnapshot() {
  return false;
}

interface SmoothScrollContextValue {
  scrollToTarget: (target: string | number) => void;
  reducedMotion: boolean;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollToTarget: () => {},
  reducedMotion: false,
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotionSnapshot,
  );

  const scrollToTarget = useCallback(
    (target: string | number) => {
      if (typeof target === "string") {
        const element = document.querySelector(target);
        if (!element) return;

        // Refresh ScrollTrigger so pinned spacers report exact final vertical offsets
        ScrollTrigger.refresh();

        const rect = element.getBoundingClientRect();
        const targetTop = Math.max(
          0,
          rect.top + window.scrollY - NAVBAR_OFFSET,
        );

        if (lenisRef.current && !reducedMotion) {
          lenisRef.current.scrollTo(targetTop, {
            duration: 1.05,
            easing: (t) => 1 - Math.pow(1 - t, 3),
          });
        } else {
          window.scrollTo({
            top: targetTop,
            behavior: reducedMotion ? "auto" : "smooth",
          });
        }
        return;
      }

      const safeTop = Math.max(0, target);
      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(safeTop, {
          duration: 1.0,
          easing: (t) => 1 - Math.pow(1 - t, 3),
        });
      } else {
        window.scrollTo({
          top: safeTop,
          behavior: reducedMotion ? "auto" : "smooth",
        });
      }
    },
    [reducedMotion],
  );

  useEffect(() => {
    if (reducedMotion) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.35,
    });

    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const updateLenis = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    // Ensure ScrollTrigger calculates pin positions cleanly after initial paint
    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 180);

    return () => {
      window.clearTimeout(refreshId);
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  // Handle cross-route hash navigation and browser back/forward smoothly
  useEffect(() => {
    const scrollToHash = () => {
      const hash = window.location.hash;
      if (hash && hash.length > 1) {
        window.setTimeout(() => scrollToTarget(hash), 120);
      }
    };

    scrollToHash();
    window.addEventListener("hashchange", scrollToHash);
    window.addEventListener("popstate", scrollToHash);

    return () => {
      window.removeEventListener("hashchange", scrollToHash);
      window.removeEventListener("popstate", scrollToHash);
    };
  }, [pathname, scrollToTarget]);

  return (
    <SmoothScrollContext.Provider value={{ scrollToTarget, reducedMotion }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
