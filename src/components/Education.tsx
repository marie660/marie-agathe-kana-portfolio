import { GraduationCap } from "lucide-react";
import type { Content } from "@/data/content";
import { Section } from "./ui/Section";
import { Reveal } from "./ui/Reveal";
import { Certifications } from "./Certifications";

/** Education (degrees as cards, earlier schooling as compact rows) + Training & Professional Development. */
export function Education({ content }: { content: Content }) {
  const { education, training, ui } = content;
  const detailed = education.filter((item) => item.highlights.length > 0);
  const compact = education.filter((item) => item.highlights.length === 0);

  return (
    <Section id="education" eyebrow={ui.education.eyebrow} title={ui.education.title}>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.1fr_1fr]">
        <div className="space-y-5">
          {detailed.map((item, index) => (
            <Reveal key={item.id} delay={index * 80} className="card relative overflow-hidden p-7 sm:p-8">
              <div aria-hidden="true" className="absolute -right-20 -top-20 size-56 rounded-full bg-accent/15 blur-3xl" />
              <div className="relative">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="grid size-11 place-items-center rounded-2xl btn-shiny">
                    <GraduationCap className="size-5" aria-hidden="true" />
                  </span>
                  {item.period ? (
                    <span className="font-mono text-xs uppercase tracking-[0.16em] text-subtle">{item.period}</span>
                  ) : null}
                  {item.status ? (
                    <span className="rounded-full border border-accent2/35 bg-accent2/10 px-2.5 py-0.5 text-[11px] font-medium text-accent2-soft">
                      {item.status}
                    </span>
                  ) : null}
                </div>
                <h3 className="mt-5 font-display text-xl font-bold leading-snug text-fg sm:text-2xl">{item.degree}</h3>
                <p className="mt-2 text-[15px] text-muted">
                  {item.institution} · {item.location}
                </p>

                <dl className="mt-6 grid grid-cols-2 gap-3">
                  {item.highlights.map((h, i) => (
                    <div
                      key={h.label}
                      className={
                        i < 2
                          ? "rounded-xl border border-accent/30 bg-accent/[0.08] p-3.5"
                          : "rounded-xl border border-line bg-ink-900/60 p-3.5"
                      }
                    >
                      <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-subtle">{h.label}</dt>
                      <dd className={i < 2 ? "mt-1 font-display text-base font-bold text-fg" : "mt-1 text-sm text-fg"}>
                        {h.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          ))}

          {compact.length > 0 ? (
            <Reveal className="card divide-y divide-line">
              {compact.map((item) => (
                <div key={item.id} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-6 py-4">
                  <div>
                    <p className="font-display text-base font-bold text-fg">{item.degree}</p>
                    <p className="mt-0.5 text-[13px] text-muted">
                      {item.institution} · {item.location}
                    </p>
                  </div>
                  {item.period ? <span className="font-mono text-xs text-subtle">{item.period}</span> : null}
                </div>
              ))}
            </Reveal>
          ) : null}
        </div>

        <Reveal delay={100}>
          <Certifications training={training} ui={ui} />
        </Reveal>
      </div>
    </Section>
  );
}
