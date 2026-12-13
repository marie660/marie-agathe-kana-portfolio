import { ArrowUpRight, FolderGit2 } from "lucide-react";
import type { Content } from "@/data/content";
import { ProjectCard } from "./ProjectCard";
import { Section } from "./ui/Section";
import { Reveal } from "./ui/Reveal";
import { Tag } from "./ui/Tag";

export function Projects({ content }: { content: Content }) {
  const { projects, otherProjects, socialLinks, ui } = content;
  const repoProfiles = socialLinks.filter(
    (link) => (link.platform === "github" || link.platform === "gitlab") && link.href,
  );

  return (
    <Section
      id="projects"
      eyebrow={ui.projects.eyebrow}
      title={ui.projects.title}
      description={ui.projects.description}
    >
      <div className="space-y-10">
        {projects.map((project, index) => (
          <Reveal key={project.slug}>
            <ProjectCard project={project} index={index} />
          </Reveal>
        ))}
      </div>

      {/* Smaller repositories */}
      <Reveal className="mt-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h3 className="font-display text-2xl font-bold text-fg">{ui.projects.moreTitle}</h3>
            <p className="mt-2 max-w-xl text-muted">
              {ui.projects.moreText}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {repoProfiles.map((link) => (
              <a
                key={link.platform}
                href={link.href!}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-sm text-fg transition-colors hover:border-accent2/60 hover:text-accent2-soft"
              >
                {link.label}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        {otherProjects.length > 0 ? (
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {otherProjects.map((repo) => (
              <li key={repo.href}>
                <a
                  href={repo.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card card-hover flex h-full flex-col p-6"
                >
                  <div className="flex items-center justify-between">
                    <FolderGit2 className="size-6 text-accent-soft" aria-hidden="true" />
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-subtle">{repo.host}</span>
                  </div>
                  <h4 className="mt-4 font-display text-lg font-bold text-fg">{repo.name}</h4>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{repo.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {repo.technologies.map((tech) => (
                      <Tag key={tech}>{tech}</Tag>
                    ))}
                  </div>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-8 rounded-2xl border border-dashed border-line-strong p-8 text-center">
            <FolderGit2 className="mx-auto size-7 text-subtle" aria-hidden="true" />
            <p className="mt-3 text-sm text-muted">
              {ui.projects.noRepos}
            </p>
          </div>
        )}
      </Reveal>
    </Section>
  );
}
