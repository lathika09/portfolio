import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="bg-tech-grid-fine flex min-h-screen items-center bg-background pt-28 pb-20">
      <Container size="narrow" className="space-y-8 text-center">
        <p className="font-mono text-xs tracking-wide-code text-highlight uppercase">
          Error 404 // Route Not Found
        </p>
        <h1 className="text-display-hero font-heading font-semibold text-foreground">
          Off the map.
        </h1>
        <p className="mx-auto max-w-md text-base leading-relaxed text-muted-foreground">
          The page you requested does not exist or may have been moved. Head
          back to the portfolio or browse the full project archive.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button
            asChild
            size="lg"
            className="rounded-full bg-highlight font-mono text-xs font-semibold tracking-wider text-highlight-foreground uppercase hover:bg-highlight/90"
          >
            <Link href="/">
              <ArrowLeft aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="rounded-full font-mono text-xs tracking-wider uppercase"
          >
            <Link href="/projects">Explore Projects</Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
