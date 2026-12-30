import { cn } from "@/lib/utils";

export interface LKLogoMarkProps {
  className?: string;
  size?: number;
}

/**
 * Minimal geometric LK monogram inside a chamfered code-bracket emblem.
 * Automatically adapts to Light and Dark themes via CSS custom properties.
 */
export function LKLogoMark({ className, size = 36 }: LKLogoMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      {/* Chamfered geometric badge */}
      <path
        d="M12 4H36L44 12V36L36 44H12L4 36V12L12 4Z"
        fill="var(--bg-card)"
        stroke="var(--border-default)"
        strokeWidth="2"
      />
      {/* Corner code-node highlight */}
      <path
        d="M36 4L44 12H36V4Z"
        fill="var(--accent-highlight)"
        fillOpacity="0.88"
      />
      {/* L stroke */}
      <path
        d="M14 14V33H24"
        stroke="var(--accent-primary)"
        strokeWidth="3.6"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* K stroke */}
      <path
        d="M27.5 14V33M35.5 14L27.5 23.5L36 33"
        stroke="var(--text-primary)"
        strokeWidth="3.4"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

export interface LKLogoProps {
  variant?: "full" | "compact";
  className?: string;
  name?: string;
  subtitle?: string;
}

export function LKLogo({
  variant = "full",
  className,
  name = "Lathika Kotian",
  subtitle = "Full Stack Dev",
}: LKLogoProps) {
  if (variant === "compact") {
    return (
      <span className={cn("inline-flex items-center", className)}>
        <LKLogoMark size={34} />
      </span>
    );
  }

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LKLogoMark
        size={36}
        className="transition-transform duration-300 group-hover:scale-105"
      />
      <span className="flex flex-col leading-none">
        <span className="font-heading text-sm font-semibold tracking-tight text-foreground">
          {name}
        </span>
        <span className="mt-1 hidden font-mono text-[10px] tracking-[0.14em] text-muted-foreground uppercase sm:block">
          {subtitle}
        </span>
      </span>
    </span>
  );
}
