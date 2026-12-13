"use client";

import { ArrowUpRight, LayoutGrid } from "lucide-react";
import type { Project } from "@/types";
import { hostOf } from "@/lib/utils";
import { useUi } from "../UiProvider";

/**
 * Shown instead of a gallery when a project has no screenshots yet.
 * Lists the project's functional areas (from projects.ts) and links to the live app.
 * Deliberately text-based: no mock-up pretends to be a screenshot.
 */
export function ProjectLivePreview({ project }: { project: Project }) {
  const { ui } = useUi();
  const p = ui.projects.preview;
  const live = project.links.find((link) => link.kind === "live") ?? project.links[0];

  return (
    <div className="overflow-hidden rounded-2xl border border-line-strong bg-ink-950 shadow-[0_30px_80px_-40px_rgb(90_30_18/0.4)]">
      <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-[#ff5f57]/80" aria-hidden="true" />
        <span className="size-2.5 rounded-full bg-[#febc2e]/80" aria-hidden="true" />
        <span className="size-2.5 rounded-full bg-[#28c840]/80" aria-hidden="true" />
        {live ? (
          <span className="ml-3 truncate rounded-md bg-ink-800 px-3 py-0.5 font-mono text-[11px] text-subtle">
            {hostOf(live.href)}
          </span>
        ) : null}
      </div>

      <div className="relative p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="absolute -right-16 -top-16 size-56 rounded-full bg-accent/20 blur-3xl"
        />
        <p className="relative flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-accent2">
          <LayoutGrid className="size-3.5" aria-hidden="true" />
          {p.modules}
        </p>
        <ul className="relative mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {project.featureGroups.map((group) => (
            <li
              key={group.title}
              className="flex items-center justify-between gap-3 rounded-xl border border-line bg-ink-900/70 px-4 py-3"
            >
              <span className="text-sm text-fg">{group.title}</span>
              <span className="font-mono text-[11px] text-subtle">{group.items.length}</span>
            </li>
          ))}
        </ul>

        {live ? (
          <a
            href={live.href}
            target="_blank"
            rel="noopener noreferrer"
            className="relative mt-6 flex items-center justify-between gap-4 rounded-xl border border-accent/40 bg-accent/10 px-5 py-4 transition-colors hover:bg-accent/20"
          >
            <span>
              <span className="block text-sm font-semibold text-fg">{p.explore}</span>
              <span className="block font-mono text-[12px] text-accent-soft">{hostOf(live.href)}</span>
            </span>
            <ArrowUpRight className="size-5 text-accent-soft" aria-hidden="true" />
          </a>
        ) : null}
        <p className="relative mt-4 text-[12px] italic text-subtle">{p.soon}</p>
      </div>
    </div>
  );
}
