"use client";

import type { Project } from "@/types";
import { Tag } from "../ui/Tag";
import { useUi } from "../UiProvider";

/** Technology tags, with planned technologies shown dashed. */
export function ProjectTech({ project }: { project: Project }) {
  const { ui } = useUi();
  const t = ui.projects;
  return (
    <>
      <ul className="flex flex-wrap gap-2" aria-label={t.technologies}>
        {project.technologies.map((tech) => (
          <li key={tech}>
            <Tag>{tech}</Tag>
          </li>
        ))}
        {project.plannedTechnologies?.length ? (
          <li className="flex items-center pl-1 font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">
            {t.plannedBackend}
          </li>
        ) : null}
        {project.plannedTechnologies?.map((tech) => (
          <li key={tech}>
            <Tag className="border-dashed" title={t.planned}>
              {tech}
              <span className="sr-only"> ({t.planned})</span>
            </Tag>
          </li>
        ))}
      </ul>
      {project.technologiesNote ? <p className="mt-2 text-[12px] text-subtle">{project.technologiesNote}</p> : null}
    </>
  );
}
