import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

interface SectionProps {
  id: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  children: ReactNode;
  className?: string;
}

/** Standard page section with a numbered eyebrow, title and optional intro. */
export function Section({ id, eyebrow, title, description, children, className }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn("relative py-16 sm:py-24", className)}>
      <div className="mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <Reveal>
          <header className="mb-12 max-w-2xl sm:mb-16">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-accent2">{eyebrow}</p>
            <h2
              id={`${id}-title`}
              className="mt-3 font-display text-3xl font-bold tracking-tight text-fg sm:text-4xl"
            >
              {title}
            </h2>
            {description ? <p className="mt-4 font-display text-lg leading-relaxed text-muted sm:text-xl">{description}</p> : null}
          </header>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
