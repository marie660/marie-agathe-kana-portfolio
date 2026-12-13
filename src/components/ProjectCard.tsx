"use client";

import Link from "next/link";
import { ArrowRight, UserRound, Users } from "lucide-react";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";
import { ProjectGallery } from "./projects/ProjectGallery";
import { ProjectLinks } from "./projects/ProjectLinks";
import { ProjectLivePreview } from "./projects/ProjectLivePreview";
import { ProjectTech } from "./projects/ProjectTech";
import { StatusBadge } from "./projects/StatusBadge";
import { useUi } from "./UiProvider";

interface ProjectCardProps {
  project: Project;
  index: number;
}

/** Project summary on the Projects page. "Read case study" opens the project's own page. */
export function ProjectCard({ project, index }: ProjectCardProps) {
  const { locale, ui } = useUi();
  const t = ui.projects;
  const reversed = index % 2 === 1;
  const accentText = project.accent === "accent" ? "text-accent-soft" : "text-accent2";

  return (
    <article
      id={`project-${project.slug}`}
      aria-labelledby={`project-${project.slug}-title`}
      className="card scroll-mt-28 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -top-32 size-80 rounded-full blur-[110px]",
          project.accent === "accent" ? "bg-accent/15" : "bg-accent2/10",
          reversed ? "-left-24" : "-right-24",
        )}
      />

      <div className="relative grid grid-cols-1 gap-8 p-5 sm:p-8 lg:grid-cols-2 lg:gap-12 lg:p-10">
        <div className={cn("min-w-0", reversed && "lg:order-2")}>
          {project.images.length > 0 ? <ProjectGallery project={project} /> : <ProjectLivePreview project={project} />}
        </div>

        <div className="flex min-w-0 flex-col">
          <div className="flex flex-wrap items-center gap-3">
            <span className={cn("font-mono text-xs", accentText)}>{String(index + 1).padStart(2, "0")}</span>
            <span className="h-px w-6 bg-line-strong" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-subtle">{project.category}</span>
          </div>

          <h3 id={`project-${project.slug}-title`} className="mt-4 font-display text-3xl font-bold tracking-tight text-fg">
            <Link href={`/${locale}/projects/${project.slug}`} className="hover:text-accent">
              {project.name}
            </Link>
            <span className="mt-1 block font-display text-xl italic text-muted">{project.subtitle}</span>
          </h3>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <StatusBadge status={project.status} />
            {project.statusNote ? <span className="text-xs text-subtle">{project.statusNote}</span> : null}
          </div>

          <p className="mt-5 leading-relaxed text-muted">{project.summary}</p>

          <div className="mt-6 rounded-xl border border-line bg-ink-800/60 p-4">
            <p className="flex items-center gap-2 text-[13px] font-semibold text-fg">
              <UserRound className={cn("size-4", accentText)} aria-hidden="true" />
              {t.myRole} {project.contribution.role}
            </p>
            {project.teamContext ? (
              <p className="mt-1.5 flex items-center gap-2 text-[13px] text-muted">
                <Users className="size-4 text-subtle" aria-hidden="true" />
                {project.teamContext}
              </p>
            ) : null}
          </div>

          <div className="mt-5">
            <ProjectTech project={project} />
          </div>

          <div className="mt-auto flex flex-wrap items-center gap-3 pt-7">
            <ProjectLinks project={project} />
            <Link
              href={`/${locale}/projects/${project.slug}`}
              className="group inline-flex items-center gap-2 rounded-full px-3 py-2.5 text-sm font-semibold text-accent transition-colors hover:text-fg"
            >
              {t.readCase}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
