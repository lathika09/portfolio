"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";

import { useSmoothScroll } from "@/components/layout/smooth-scroll-provider";

/**
 * Polished route entrance transition between Home, Projects archive, and Case Study pages.
 */
export default function Template({ children }: { children: ReactNode }) {
  const { reducedMotion } = useSmoothScroll();

  if (reducedMotion) {
    return <>{children}</>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
