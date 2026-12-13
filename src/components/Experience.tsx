import { ArrowUpRight, BriefcaseBusiness, CheckCircle2, Layers } from "lucide-react";
import type { Content } from "@/data/content";
import { Section } from "./ui/Section";
import { Reveal } from "./ui/Reveal";
import { Tag } from "./ui/Tag";

export function Experience({ content }: { content: Content }) {
  const { experience, projects, ui, locale } = content;
  return (
    <Section
      id="experience"
      eyebrow={ui.experience.eyebrow}
      title={ui.experience.title}
      description={ui.experience.description}
    >
      <ol className="relative space-y-6 before:absolute before:bottom-4 before:left-[1.35rem] before:top-4 before:w-px before:bg-gradient-to-b before:from-accent/60 before:via-line-strong before:to-accent2/40 sm:before:left-[1.6rem]">
        {experience.map((item, index) => {
          const related = (item.relatedProjects ?? [])
            .map((slug) => projects.find((p) => p.slug === slug))
            .filter((p) => p !== undefined);
          return (
            <Reveal as="li" key={item.id} delay={index * 60} className="relative pl-14 sm:pl-[4.5rem]">
              <span className="absolute left-0 top-6 grid size-11 place-items-center rounded-2xl border border-line-strong bg-ink-800 text-accent-soft sm:size-[3.25rem]">
                <BriefcaseBusiness className="size-5" aria-hidden="true" />
              </span>

              <article className="card card-hover p-6 sm:p-8">
                <header className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
                  <div>
                    <h3 className="font-display text-xl font-bold text-fg">{item.role}</h3>
                    <p className="mt-1 text-[15px] text-muted">
                      {item.organizationUrl ? (
                        <a
                          href={item.organizationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-accent2 hover:text-accent2-soft"
                        >
                          {item.organization}
                        </a>
                      ) : (
                        <span className="font-medium text-accent2">{item.organization}</span>
                      )}
                      {item.location ? <span> · {item.location}</span> : null}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {item.type ? <Tag>{item.type}</Tag> : null}
                    {item.period ? <Tag tone="accent">{item.period}</Tag> : null}
                  </div>
                </header>

                {item.summary ? <p className="mt-4 leading-relaxed text-muted">{item.summary}</p> : null}

                {item.highlights.length > 0 ? (
                  <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {item.highlights.map((point) => (
                      <li key={point} className="flex gap-2.5 text-[15px] leading-relaxed text-fg/90">
                        <CheckCircle2 className="mt-1 size-4 shrink-0 text-accent2" aria-hidden="true" />
                        {point}
                      </li>
                    ))}
                  </ul>
                ) : null}

                {item.technologies?.length || related.length || item.links?.length ? (
                  <footer className="mt-6 flex flex-wrap items-center gap-2 border-t border-line pt-5">
                    {item.technologies?.map((tech) => (
                      <Tag key={tech}>{tech}</Tag>
                    ))}
                    {related.map((project) => (
                      <a
                        key={project.slug}
                        href={`/${locale}/projects/${project.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-accent/35 bg-accent/10 px-3 py-1 text-[13px] text-accent-soft transition-colors hover:bg-accent/20"
                      >
                        <Layers className="size-3.5" aria-hidden="true" />
                        {ui.experience.project} {project.name}
                      </a>
                    ))}
                    {item.links?.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-[13px] text-muted transition-colors hover:text-fg"
                      >
                        {link.label}
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </a>
                    ))}
                  </footer>
                ) : null}
              </article>
            </Reveal>
          );
        })}
      </ol>
    </Section>
  );
}
