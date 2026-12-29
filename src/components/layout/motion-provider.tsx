"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";

export interface MotionProviderProps {
  children: ReactNode;
}

/**
 * Configures Motion globally to respect the user's reduced-motion OS preference.
 */
export function MotionProvider({ children }: MotionProviderProps) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
