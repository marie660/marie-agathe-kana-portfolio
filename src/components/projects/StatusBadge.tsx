"use client";

import type { ProjectStatus } from "@/types";
import { cn } from "@/lib/utils";
import { useUi } from "../UiProvider";

const statusStyles: Record<ProjectStatus, { dot: string; badge: string }> = {
  Live: { dot: "bg-accent2", badge: "border-accent2/35 bg-accent2/10 text-accent2-soft" },
  "In production": { dot: "bg-accent2", badge: "border-accent2/35 bg-accent2/10 text-accent2-soft" },
  "Under development": {
    dot: "bg-amber-600",
    badge:
      "border-amber-700/40 bg-amber-500/15 text-amber-900 dark:border-amber-300/35 dark:bg-amber-300/10 dark:text-amber-200",
  },
};

export function StatusBadge({ status }: { status: ProjectStatus }) {
  const { ui } = useUi();
  const style = statusStyles[status];
  return (
    <span className={cn("inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium", style.badge)}>
      <span className={cn("size-1.5 rounded-full", style.dot)} aria-hidden="true" />
      {ui.projects.status[status]}
    </span>
  );
}
