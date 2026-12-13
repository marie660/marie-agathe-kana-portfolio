import { Award, HeartHandshake, Languages, Star } from "lucide-react";
import type { Content } from "@/data/content";
import { Section } from "./ui/Section";
import { Reveal } from "./ui/Reveal";

/** Fellowship, volunteering and languages (from src/data/activities.ts). */
export function Leadership({ content }: { content: Content }) {
  const { activities, ui } = content;
  return (
    <Section
      id="leadership"
      eyebrow={ui.leadership.eyebrow}
      title={
        <>
          {ui.leadership.title} <span className="text-gradient">{ui.leadership.titleAccent}</span>
        </>
      }
      description={ui.leadership.description}
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-6">
          {activities.fellowships.map((fellowship) => (
            <Reveal key={fellowship.title} className="card relative overflow-hidden p-7 sm:p-8">
              <div aria-hidden="true" className="absolute -left-16 -top-16 size-56 rounded-full bg-accent2/10 blur-3xl" />
              <div className="relative">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="grid size-11 place-items-center rounded-2xl bg-accent2/10 text-accent2">
                    <Award className="size-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-subtle">{fellowship.period}</span>
                </div>
                <h3 className="mt-5 font-display text-xl font-bold leading-snug text-fg">{fellowship.title}</h3>
                <p className="mt-1 font-display text-base italic text-accent2">{fellowship.role}</p>
                <ul className="mt-4 space-y-2">
                  {fellowship.details.map((detail) => (
                    <li key={detail} className="flex gap-2.5 text-[15px] leading-relaxed text-muted">
                      <span className="mt-2.5 size-1 shrink-0 rounded-full bg-accent2" aria-hidden="true" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}

          <Reveal delay={80} className="card p-7 sm:p-8">
            <h3 className="flex items-center gap-3 font-display text-lg font-bold text-fg">
              <Languages className="size-5 text-accent-soft" aria-hidden="true" />
              {ui.leadership.languages}
            </h3>
            <ul className="mt-5 grid grid-cols-2 gap-3">
              {activities.languages.map((language) => (
                <li key={language.name} className="rounded-xl border border-line bg-ink-900/60 p-4">
                  <p className="font-display text-base font-bold text-fg">{language.name}</p>
                  <p className="mt-1.5 flex items-center gap-0.5" role="img" aria-label={ui.leadership.rating.replace("{n}", String(language.rating))}>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star
                        key={n}
                        aria-hidden="true"
                        className={n <= language.rating ? "size-4 fill-accent text-accent" : "size-4 text-line"}
                      />
                    ))}
                    <span className="ml-1.5 text-[13px] text-muted" aria-hidden="true">{language.rating}/5</span>
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={120} className="card p-7 sm:p-8">
          <h3 className="flex items-center gap-3 font-display text-lg font-bold text-fg">
            <HeartHandshake className="size-5 text-accent-soft" aria-hidden="true" />
            {ui.leadership.volunteering}
          </h3>
          <ul className="mt-5 divide-y divide-line">
            {activities.volunteering.map((item) => (
              <li key={item.organization} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-4">
                <div className="min-w-0 flex-1">
                  <p className="text-[15px] font-medium text-fg">{item.organization}</p>
                  <p className="mt-0.5 text-[13px] leading-relaxed text-muted">{item.description}</p>
                </div>
                <span className="shrink-0 font-mono text-xs text-subtle">{item.period}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
