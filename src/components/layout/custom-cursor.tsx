"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

const POINTER_QUERY =
  "(pointer: fine) and (prefers-reduced-motion: no-preference)";

function subscribePointer(callback: () => void) {
  const mq = window.matchMedia(POINTER_QUERY);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getPointerSnapshot() {
  return window.matchMedia(POINTER_QUERY).matches;
}

function getServerPointerSnapshot() {
  return false;
}

/**
 * Subtle desktop-only pointer ring that provides contextual feedback on elements
 * annotated with `data-cursor="LABEL"`. Automatically disabled on touch devices
 * and when prefers-reduced-motion is active.
 */
export function CustomCursor() {
  const enabled = useSyncExternalStore(
    subscribePointer,
    getPointerSnapshot,
    getServerPointerSnapshot,
  );
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [interactive, setInteractive] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 420, damping: 32, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 420, damping: 32, mass: 0.45 });

  useEffect(() => {
    if (!enabled) {
      return;
    }

    const handleMove = (event: MouseEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
      setVisible(true);

      const target = event.target as HTMLElement | null;
      const cursorEl = target?.closest<HTMLElement>("[data-cursor]");
      const interactiveEl = target?.closest<HTMLElement>(
        "a, button, input, textarea, select, [role='button'], [role='tab']",
      );

      if (cursorEl) {
        setLabel(cursorEl.dataset.cursor ?? null);
        setInteractive(true);
      } else {
        setLabel(null);
        setInteractive(Boolean(interactiveEl));
      }
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          opacity: visible ? 1 : 0,
          width: label ? 76 : interactive ? 40 : 22,
          height: label ? 76 : interactive ? 40 : 22,
          marginLeft: label ? -38 : interactive ? -20 : -11,
          marginTop: label ? -38 : interactive ? -20 : -11,
          backgroundColor: label
            ? "rgba(63, 255, 163, 0.94)"
            : interactive
              ? "rgba(124, 58, 237, 0.14)"
              : "rgba(248, 250, 252, 0.04)",
          borderColor: label
            ? "rgba(63, 255, 163, 1)"
            : interactive
              ? "rgba(124, 58, 237, 0.65)"
              : "rgba(148, 163, 184, 0.45)",
        }}
        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-center justify-center rounded-full border"
      >
        {label ? (
          <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#090B12] uppercase">
            {label}
          </span>
        ) : null}
      </motion.div>
    </div>
  );
}
