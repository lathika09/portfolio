import { cn } from "@/lib/utils";

export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  headingLevel?: "h1" | "h2" | "h3";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  headingLevel = "h2",
  className,
}: SectionHeadingProps) {
  const HeadingTag = headingLevel;

  return (
    <header
      className={cn(
        "space-y-3",
        align === "center" && "mx-auto max-w-2xl text-center",
        className,
      )}
    >
      {eyebrow ? (
        <p className="font-mono text-xs font-medium tracking-[0.2em] text-highlight uppercase">
          {eyebrow}
        </p>
      ) : null}

      <HeadingTag
        className={cn(
          "font-heading font-semibold tracking-tight text-foreground",
          headingLevel === "h1"
            ? "text-3xl sm:text-4xl lg:text-5xl"
            : headingLevel === "h2"
              ? "text-2xl sm:text-3xl lg:text-4xl"
              : "text-xl sm:text-2xl",
        )}
      >
        {title}
      </HeadingTag>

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
