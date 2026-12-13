import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Users } from "lucide-react";
import { ProjectCaseStudy } from "@/components/projects/ProjectCaseStudy";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { ProjectLinks } from "@/components/projects/ProjectLinks";
import { ProjectLivePreview } from "@/components/projects/ProjectLivePreview";
import { ProjectTech } from "@/components/projects/ProjectTech";
import { StatusBadge } from "@/components/projects/StatusBadge";
import { Reveal } from "@/components/ui/Reveal";
import { getContent } from "@/data/content";
import { projects } from "@/data/projects";
import { ProjectStructuredData } from "@/components/StructuredData";
import { isLocale, locales } from "@/i18n/config";

export function generateStaticParams() {
  return locales.flatMap((lang) => projects.map((project) => ({ lang, slug: project.slug })));
}

async function load(params: PageProps<"/[lang]/projects/[slug]">["params"]) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return null;
  const content = getContent(lang);
  const project = content.projects.find((p) => p.slug === slug);
  return project ? { lang, content, project } : null;
}

export async function generateMetadata({ params }: PageProps<"/[lang]/projects/[slug]">): Promise<Metadata> {
  const data = await load(params);
  if (!data) return {};
  const { lang, project } = data;
  const cover = project.images[0];
  const title = `${project.name}: ${project.subtitle}`;
  const path = (l: string) => `/${l}/projects/${project.slug}`;
  return {
    title,
    description: project.summary,
    keywords: [project.name, project.subtitle, ...project.technologies],
    alternates: {
      canonical: path(lang),
      languages: { en: path("en"), fr: path("fr"), "x-default": path("en") },
    },
    openGraph: {
      type: "article",
      title,
      description: project.summary,
      url: path(lang),
      images: cover ? [{ url: cover.src, width: cover.width, height: cover.height, alt: cover.alt }] : undefined,
    },
    twitter: { card: "summary_large_image", title, description: project.summary },
  };
}

export default async function ProjectPage({ params }: PageProps<"/[lang]/projects/[slug]">) {
  const data = await load(params);
  if (!data) notFound();
  const { lang, content, project } = data;
  const t = content.ui.projects;

  return (
    <article className="mx-auto max-w-[1800px] px-5 pb-20 pt-28 sm:px-8 sm:pt-32 lg:px-12 xl:px-16">
      <ProjectStructuredData content={content} slug={project.slug} />
      <Link
        href={`/${lang}/projects`}
        className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-accent"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        {t.allProjects}
      </Link>

      <header className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-start">
        <div className="min-w-0">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent2">{project.category}</p>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-fg sm:text-5xl">{project.name}</h1>
          <p className="mt-2 font-display text-2xl italic text-muted">{project.subtitle}</p>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <StatusBadge status={project.status} />
            {project.statusNote ? <span className="text-xs text-subtle">{project.statusNote}</span> : null}
          </div>
          <p className="mt-6 font-display text-xl leading-relaxed text-muted">{project.summary}</p>
          {project.teamContext ? (
            <p className="mt-4 flex items-center gap-2 text-[14px] text-muted">
              <Users className="size-4 text-subtle" aria-hidden="true" />
              {project.teamContext}
            </p>
          ) : null}
          <div className="mt-6">
            <ProjectTech project={project} />
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ProjectLinks project={project} />
          </div>
        </div>
        <div className="min-w-0">
          {project.images.length > 0 ? <ProjectGallery project={project} /> : <ProjectLivePreview project={project} />}
        </div>
      </header>

      <Reveal className="mt-16 border-t border-line pt-12">
        <ProjectCaseStudy project={project} />
      </Reveal>
    </article>
  );
}
