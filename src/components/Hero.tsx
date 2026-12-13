import Image from "next/image";
import Link from "next/link";
import { ArrowRight, GraduationCap, MapPin } from "lucide-react";
import type { Content } from "@/data/content";
import { ResumeButton } from "./ResumeButton";
import { SocialIcon } from "./ui/SocialIcon";

export function Hero({ content }: { content: Content }) {
  const { profile, education, projects, socialLinks, ui, locale } = content;
  // Family name on the first line, given name on the second.
  const nameParts = profile.name.split(" ");
  const roles = profile.headline.split("|").map((part) => part.trim());
  // First highlight of the main degree (its classification).
  const honours = education.find((item) => item.highlights.length > 0)?.highlights[0]?.value;
  const heroStack = profile.coreStack;

  return (
    <section id="top" className="relative isolate overflow-hidden pb-12 pt-32 sm:pt-40 lg:pb-16">
      {/* Background: faint grid + two soft glows */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
        <div className="absolute -left-40 top-10 size-[34rem] rounded-full bg-accent/20 blur-[120px]" />
        <div className="absolute -right-32 top-52 size-[28rem] rounded-full bg-accent2/10 blur-[120px]" />
      </div>

      <div className="mx-auto grid max-w-[1800px] grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:px-12 xl:px-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <div>
          {profile.availability ? (
            <p className="animate-fade-up inline-flex items-center gap-2.5 rounded-full border border-accent2/25 bg-accent2/[0.07] px-4 py-1.5 text-[13px] text-accent2-soft">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent2 opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-accent2" />
              </span>
              {profile.availability}
            </p>
          ) : null}

          <h1
            className="animate-fade-up mt-6 font-display text-[2.6rem] font-extrabold leading-[1.05] tracking-tight text-fg sm:text-6xl lg:text-[4.1rem] 2xl:text-[5rem]"
            style={{ animationDelay: "80ms" }}
          >
            {nameParts.slice(0, 2).join(" ")}
            <br />
            <span className="text-gradient italic">{nameParts.slice(2).join(" ")}</span>
          </h1>

          <p className="sr-only">{profile.headline}</p>
          <ul
            aria-hidden="true"
            className="animate-fade-up mt-6 flex flex-wrap items-center gap-2 font-mono text-[12px] uppercase tracking-[0.12em] text-muted"
            style={{ animationDelay: "160ms" }}
          >
            {roles.map((role, i) => (
              <li
                key={role}
                className={
                  i === 0
                    ? "rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-accent-soft"
                    : "rounded-full border border-line-strong px-3 py-1"
                }
              >
                {role}
              </li>
            ))}
          </ul>

          <p
            className="animate-fade-up mt-6 max-w-xl font-display text-xl leading-relaxed text-muted"
            style={{ animationDelay: "240ms" }}
          >
            {profile.tagline}
          </p>

          <div className="animate-fade-up mt-9 flex flex-wrap items-center gap-3" style={{ animationDelay: "320ms" }}>
            <Link
              href={`/${locale}/projects`}
              className="group inline-flex items-center gap-2 btn-shiny rounded-full px-6 py-3 text-sm font-semibold transition-all hover:-translate-y-0.5"
            >
              {ui.hero.viewProjects}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
            <ResumeButton variant="secondary" />
            <Link href={`/${locale}/contact`} className="px-3 py-3 text-sm font-medium text-muted transition-colors hover:text-fg">
              {ui.hero.getInTouch}
            </Link>
          </div>

          <div
            className="animate-fade-up mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted"
            style={{ animationDelay: "400ms" }}
          >
            <span className="inline-flex items-center gap-2">
              <MapPin className="size-4 text-accent2" aria-hidden="true" />
              {profile.location}
            </span>
            <span className="h-4 w-px bg-line-strong" aria-hidden="true" />
            <ul className="flex items-center gap-2" aria-label={ui.hero.profiles}>
              {socialLinks
                .filter((link) => link.href && link.platform !== "email")
                .map((link) => (
                  <li key={link.platform}>
                    <a
                      href={link.href!}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${link.label} ${ui.common.opensNewTab}`}
                      className="grid size-9 place-items-center rounded-full border border-line text-muted transition-colors hover:border-line-strong hover:text-fg"
                    >
                      <SocialIcon platform={link.platform} className="size-4" />
                    </a>
                  </li>
                ))}
            </ul>
          </div>
        </div>

        {/* Portrait */}
        <div className="animate-fade-up relative mx-auto w-full max-w-[22rem] lg:mr-0 lg:max-w-[34rem]" style={{ animationDelay: "200ms" }}>
          <div className="photo-frame relative rounded-[2rem] p-3 sm:p-4">
            <div className="relative overflow-hidden rounded-[1.4rem] bg-gradient-to-b from-[#f6f0e8] to-[#e8ddcf]">
              <Image
                src={profile.photo.src}
                alt={profile.photo.alt}
                width={profile.photo.width}
                height={profile.photo.height}
                preload
                fetchPriority="high"
                sizes="(min-width: 1024px) 420px, 22rem"
                className="aspect-[4/5] w-full object-cover object-[50%_20%]"
              />
              <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink-900/55 to-transparent" />
              <p className="absolute bottom-4 left-4 right-4 font-mono text-[11px] uppercase tracking-[0.2em] text-fg/80">
                {ui.hero.photoCaption} · {profile.location.split(",")[0]}
              </p>
            </div>
          </div>

          {/* Factual floating labels */}
          {honours ? (
            <div className="animate-float absolute -left-4 top-10 hidden rounded-2xl border border-line-strong bg-ink-800/90 px-4 py-3 shadow-xl backdrop-blur sm:block lg:-left-10">
              <p className="flex items-center gap-2 text-[13px] font-medium text-fg">
                <GraduationCap className="size-4 text-accent2" aria-hidden="true" />
                {honours}
              </p>
              <p className="mt-0.5 text-[11px] text-muted">{ui.hero.degree}</p>
            </div>
          ) : null}
          <div
            className="animate-float absolute -right-3 bottom-16 hidden rounded-2xl border border-line-strong bg-ink-800/90 px-4 py-3 shadow-xl backdrop-blur sm:block lg:-right-8"
            style={{ animationDelay: "-4s" }}
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-subtle">
              {projects.length} {ui.hero.featuredProjects}
            </p>
            <p className="mt-1 font-mono text-[12px] text-accent-soft">{heroStack.join(" · ")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
