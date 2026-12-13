import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import type { Content } from "@/data/content";
import { StatusBadge } from "./projects/StatusBadge";
import { Reveal } from "./ui/Reveal";

/** Home page: compact project cards linking to each project's page, then a contact call to action. */
export function FeaturedProjects({ content }: { content: Content }) {
  const { projects, ui, locale } = content;
  const h = ui.home;

  return (
    <>
      <section aria-labelledby="featured-title" className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-accent2">{h.featuredEyebrow}</p>
              <h2 id="featured-title" className="mt-3 font-display text-3xl font-bold tracking-tight text-fg sm:text-4xl">
                {h.featuredTitle}
              </h2>
              <p className="mt-4 font-display text-lg leading-relaxed text-muted sm:text-xl">{h.featuredText}</p>
            </div>
            <Link
              href={`/${locale}/projects`}
              className="group inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-2.5 text-sm font-semibold text-fg transition-colors hover:border-accent/60 hover:text-accent"
            >
              {h.allProjects}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </Reveal>

          <ul className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5">
            {projects.map((project, index) => {
              const cover = project.images[0];
              return (
                <Reveal as="li" key={project.slug} delay={index * 60} className="min-w-0">
                  <Link
                    href={`/${locale}/projects/${project.slug}`}
                    className="card card-hover group flex h-full flex-col overflow-hidden"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-ink-950">
                      {cover ? (
                        <Image
                          src={cover.src}
                          alt=""
                          fill
                          sizes="(min-width: 1024px) 360px, (min-width: 768px) 50vw, 100vw"
                          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      ) : null}
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">{project.category}</p>
                      <h3 className="mt-3 font-display text-xl font-bold text-fg">{project.name}</h3>
                      <p className="mt-1 font-display text-base italic text-muted">{project.subtitle}</p>
                      <div className="mt-4">
                        <StatusBadge status={project.status} />
                      </div>
                      <p className="mt-4 line-clamp-3 flex-1 text-[14px] leading-relaxed text-muted">{project.summary}</p>
                      <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent">
                        {h.explore}
                        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      <section aria-labelledby="cta-title" className="pb-20 pt-4">
        <Reveal className="mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="card relative overflow-hidden p-8 sm:p-12">
            <div aria-hidden="true" className="absolute -right-20 -top-24 size-72 rounded-full bg-accent/20 blur-3xl" />
            <div className="relative flex flex-wrap items-center justify-between gap-6">
              <div className="max-w-xl">
                <h2 id="cta-title" className="font-display text-2xl font-bold tracking-tight text-fg sm:text-3xl">
                  {h.ctaTitle}
                </h2>
                <p className="mt-3 text-muted">{h.ctaText}</p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href={`/${locale}/contact`}
                  className="btn-shiny inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all hover:-translate-y-0.5"
                >
                  <Mail className="size-4" aria-hidden="true" />
                  {h.ctaButton}
                </Link>
                <Link href={`/${locale}/about`} className="px-3 py-3 text-sm font-semibold text-muted hover:text-fg">
                  {h.aboutLink}
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
