"use client";

import Image from "next/image";
import { motion } from "motion/react";

import { useSmoothScroll } from "@/components/layout/smooth-scroll-provider";
import { mascotPoses, type MascotPose } from "@/data/mascot";
import { cn } from "@/lib/utils";

export interface DeveloperMascotProps {
  pose: MascotPose;
  bubble?: string;
  size?: "sm" | "md" | "lg" | "hero";
  className?: string;
  compact?: boolean;
  priority?: boolean;
}

/**
 * Displays Lathika Kotian's custom developer mascot illustration (`1223 × 1286`).
 * Framed with a matching deep-obsidian studio mat so the RGB cutout looks crisp
 * and intentional with zero awkward letterbox bars in both Dark and Light themes.
 */
export function DeveloperMascot({
  pose,
  bubble,
  size = "md",
  className,
  compact = false,
  priority = false,
}: DeveloperMascotProps) {
  const { reducedMotion } = useSmoothScroll();
  const config = mascotPoses[pose];
  const displayBubble = bubble ?? config.defaultBubble;

  if (size === "hero") {
    return (
      <div
        className={cn(
          "relative mx-auto flex w-full max-w-[380px] flex-col items-center gap-4 sm:max-w-[420px]",
          className,
        )}
      >
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.95, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          whileHover={reducedMotion ? undefined : { y: -4 }}
          className="shadow-editorial group relative w-full overflow-hidden rounded-[2rem] border border-border bg-[#030408] p-2 transition-colors hover:border-highlight/60"
        >
          {/* Subtle top violet/mint ambient rim */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-primary/20 via-accent/10 to-transparent"
          />

          <div className="relative aspect-[1223/1286] w-full overflow-hidden rounded-[1.5rem] bg-[#000000]">
            <Image
              src={config.assetPath}
              alt={config.alt}
              fill
              priority={priority}
              sizes="(max-width: 640px) 380px, 420px"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.025]"
            />
          </div>
        </motion.div>

        {displayBubble ? (
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.34 }}
            className="shadow-editorial inline-flex max-w-full items-center gap-2.5 rounded-full border border-border bg-card/95 px-4 py-2 text-center backdrop-blur-md"
          >
            <span
              aria-hidden="true"
              className="size-2 shrink-0 rounded-full bg-highlight"
            />
            <p className="font-mono text-[11px] font-medium text-foreground">
              {displayBubble}
            </p>
          </motion.div>
        ) : null}
      </div>
    );
  }

  const dimensions =
    size === "lg"
      ? "h-28 w-[6.6rem] sm:h-32 sm:w-[7.6rem]"
      : size === "sm"
        ? "h-16 w-[3.8rem] sm:h-[4.25rem] sm:w-16"
        : "h-22 w-[5.2rem] sm:h-24 sm:w-[5.7rem]";

  return (
    <div
      className={cn(
        "inline-flex items-center gap-3.5",
        compact && "gap-2.5",
        className,
      )}
    >
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, scale: 0.94 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        animate={reducedMotion ? undefined : { y: [0, -3, 0] }}
        transition={{
          y: { duration: 4.8, repeat: Infinity, ease: "easeInOut" },
          opacity: { duration: 0.42 },
          scale: { duration: 0.42 },
        }}
        className={cn(
          "shadow-editorial relative shrink-0 overflow-hidden rounded-2xl border border-border bg-[#000000]",
          dimensions,
        )}
      >
        <Image
          src={config.assetPath}
          alt={config.alt}
          fill
          sizes="128px"
          className="object-cover object-top"
        />
      </motion.div>

      {displayBubble ? (
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, x: -8 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="shadow-editorial relative max-w-[240px] rounded-2xl rounded-bl-sm border border-border bg-card/95 px-4 py-2.5 backdrop-blur-sm"
        >
          <p className="text-xs leading-snug font-medium text-foreground">
            {displayBubble}
          </p>
        </motion.div>
      ) : null}
    </div>
  );
}
