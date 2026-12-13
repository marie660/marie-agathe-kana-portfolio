import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface TagProps {
  children: ReactNode;
  tone?: "default" | "accent" | "accent2";
  className?: string;
  title?: string;
}

/** Compact pill used for skills and technologies. */
export function Tag({ children, tone = "default", className, title }: TagProps) {
  return (
    <span
      title={title}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[13px] leading-5 transition-colors",
        tone === "default" && "border-line bg-ink-800/70 text-muted hover:border-line-strong hover:text-fg",
        tone === "accent" && "border-accent/30 bg-accent/10 text-accent-soft",
        tone === "accent2" && "border-accent2/30 bg-accent2/10 text-accent2-soft",
        className,
      )}
    >
      {children}
    </span>
  );
}
