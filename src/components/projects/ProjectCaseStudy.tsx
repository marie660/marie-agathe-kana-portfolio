"use client";

import { CheckCircle2, CircleDashed, Globe, Hammer, Info, Target, UserRound } from "lucide-react";
import type { FeatureStatus, Project } from "@/types";
import { cn } from "@/lib/utils";
import { useUi } from "../UiProvider";

const featureStatus: Record<FeatureStatus, { className: string; icon: typeof CheckCircle2 }> = {
  implemented: { className: "text-accent2-soft border-accent2/30 bg-accent2/10", icon: CheckCircle2 },
  interface: { className: "text-accent-soft border-accent/30 bg-accent/10", icon: Hammer },
  specified: {
    className:
      "text-amber-900 border-amber-700/40 bg-amber-500/15 dark:text-amber-200 dark:border-amber-300/35 dark:bg-amber-300/10",
    icon: Hammer,
  },
  planned: { className: "text-muted border-line-strong border-dashed", icon: CircleDashed },
  platform: { className: "text-muted border-line-strong bg-ink-800", icon: Globe },
};

/** Problem, personal contribution and functional areas of a project. */
export function ProjectCaseStudy({ project }: { project: Project }) {
  const { ui } = useUi();
  const t = ui.projects;
  const accentText = project.accent === "accent" ? "text-accent-soft" : "text-accent2";

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.5fr] lg:gap-12">
      <div className="space-y-8">
        <div className="card p-6 sm:p-7">
          <h2 className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-subtle">
            <Target className="size-4" aria-hidden="true" />
            {t.problem}
          </h2>
          <p className="mt-3 leading-relaxed text-muted">{project.problem}</p>
        </div>
        <div className="card p-6 sm:p-7">
          <h2 className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-subtle">
            <UserRound className="size-4" aria-hidden="true" />
            {t.contribution}
          </h2>
          <p className="mt-3 font-display text-lg font-bold text-fg">{project.contribution.role}</p>
          <ul className="mt-3 space-y-2.5">
            {project.contribution.points.map((point) => (
              <li key={point} className="flex gap-2.5 text-[15px] leading-relaxed text-fg/90">
                <CheckCircle2 className={cn("mt-1 size-4 shrink-0", accentText)} aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div>
        <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-subtle">{t.functionalities}</h2>
        {project.featuresNote ? (
          <p className="mt-3 flex gap-2 rounded-xl border border-line bg-ink-800/70 p-3.5 text-[13px] leading-relaxed text-muted">
            <Info className="mt-0.5 size-4 shrink-0 text-accent2" aria-hidden="true" />
            {project.featuresNote}
          </p>
        ) : null}
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {project.featureGroups.map((group) => {
            const status = group.status ? featureStatus[group.status] : null;
            const StatusIcon = status?.icon;
            return (
              <section key={group.title} className="rounded-xl border border-line bg-ink-800/60 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-fg">{group.title}</h3>
                  {status && StatusIcon && group.status !== "platform" ? (
                    <span
                      className={cn(
                        "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px]",
                        status.className,
                      )}
                    >
                      <StatusIcon className="size-3" aria-hidden="true" />
                      {t.featureStatus[group.status!]}
                    </span>
                  ) : null}
                </div>
                <ul className="mt-3 space-y-1.5">
                  {group.items.map((item) => (
                    <li key={item} className="flex gap-2 text-[13px] leading-relaxed text-muted">
                      <span className="mt-2 size-1 shrink-0 rounded-full bg-line-strong" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
