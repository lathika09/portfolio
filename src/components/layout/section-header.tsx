import { cn } from "@/lib/utils";

export interface EditorialSectionHeaderProps {
  index: string;
  label: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

/**
 * Editorial chapter header pairing a monospaced section index with fluid Space Grotesk display typography.
 */
export function EditorialSectionHeader({
  index,
  label,
  title,
  description,
  align = "left",
  className,
}: EditorialSectionHeaderProps) {
  return (
    <header
      className={cn(
        "space-y-5",
        align === "center" && "mx-auto max-w-3xl text-center",
        className,
      )}
    >
      <div
        className={cn(
          "inline-flex items-center gap-3 font-mono text-xs tracking-chapter uppercase",
          align === "center" && "justify-center",
        )}
      >
        <span className="text-highlight">{index}</span>
        <span aria-hidden="true" className="h-px w-8 bg-border" />
        <span className="text-muted-foreground">{label}</span>
      </div>

      <h2 className="text-display-section font-heading font-semibold text-foreground">
        {title}
      </h2>

      {description ? (
        <p
          className={cn(
            "text-base leading-relaxed text-muted-foreground sm:text-lg",
            align === "left" && "max-w-2xl",
          )}
        >
          {description}
        </p>
      ) : null}
    </header>
  );
}
