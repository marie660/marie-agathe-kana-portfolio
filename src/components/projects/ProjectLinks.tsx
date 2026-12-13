"use client";

import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";
import { useUi } from "../UiProvider";

/** External links of a project (live app, store, website). The first live link is highlighted. */
export function ProjectLinks({ project }: { project: Project }) {
  const { ui } = useUi();
  if (project.links.length === 0) {
    return <span className="text-[13px] text-subtle">{ui.projects.noLink}</span>;
  }
  return (
    <>
      {project.links.map((link, i) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all",
            i === 0
              ? "btn-shiny font-semibold hover:-translate-y-0.5"
              : "border border-line-strong text-fg hover:border-accent/60 hover:text-accent",
          )}
        >
          {link.label}
          <ArrowUpRight className="size-4" aria-hidden="true" />
          <span className="sr-only">{ui.common.opensNewTab}</span>
        </a>
      ))}
    </>
  );
}
