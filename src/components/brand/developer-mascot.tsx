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
 * Displays Lathika Kotian's custom developer mascot illustration (`1223 x 1286`).
 * Framed using semantic theme tokens with exact portrait aspect ratio so it fits
 * cleanly above the fold with zero awkward cropping in Dark and Light themes.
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
          "relative mx-auto flex w-full max-w-xs flex-col items-center gap-3 sm:max-w-sm lg:max-w-mascot-hero",
          className,
        )}
      >
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.95, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          whileHover={reducedMotion ? undefined : { y: -4 }}
          className="shadow-editorial group relative w-full overflow-hidden rounded-frame border border-border bg-black p-2 transition-colors hover:border-highlight/60"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-primary/20 via-accent/10 to-transparent"
          />

          <div className="relative aspect-mascot w-full overflow-hidden rounded-screen bg-black">
            <Image
              src={config.assetPath}
              alt={config.alt}
              fill
              priority={priority}
              sizes="(max-width: 640px) 320px, (max-width: 1024px) 384px, 368px"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        </motion.div>

        {displayBubble ? (
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.3 }}
            className="shadow-editorial inline-flex max-w-full items-center gap-2 rounded-full border border-border bg-card/95 px-4 py-1.5 text-center backdrop-blur-md"
          >
            <span
              aria-hidden="true"
              className="size-2 shrink-0 rounded-full bg-highlight"
            />
            <p className="font-mono text-label font-medium text-foreground">
              {displayBubble}
            </p>
          </motion.div>
        ) : null}
      </div>
    );
  }

  const dimensions =
    size === "lg"
      ? "h-28 w-26 sm:h-32 sm:w-30"
      : size === "sm"
        ? "h-16 w-15 sm:h-mascot-sm sm:w-16"
        : "h-22 w-20 sm:h-24 sm:w-22";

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
          "shadow-editorial relative shrink-0 overflow-hidden rounded-2xl border border-border bg-black",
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
          className="shadow-editorial relative max-w-bubble rounded-2xl rounded-bl-sm border border-border bg-card/95 px-4 py-2.5 backdrop-blur-sm"
        >
          <p className="text-xs leading-snug font-medium text-foreground">
            {displayBubble}
          </p>
        </motion.div>
      ) : null}
    </div>
  );
}
