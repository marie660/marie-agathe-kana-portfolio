import { ClipboardList, Database, FlaskConical, LayoutTemplate, Plug, RefreshCcw } from "lucide-react";
import type { Content } from "@/data/content";
import { Section } from "./ui/Section";
import { Reveal } from "./ui/Reveal";

// Icons for the stages of the development lifecycle (labels come from the UI dictionary).
const lifecycleIcons = [ClipboardList, LayoutTemplate, Plug, Database, FlaskConical, RefreshCcw];

export function About({ content }: { content: Content }) {
  const { profile, ui } = content;
  const lifecycle = ui.about.lifecycle.map((label, i) => ({ label, icon: lifecycleIcons[i] }));
  return (
    <Section
      id="about"
      eyebrow={ui.about.eyebrow}
      title={
        <>
          {ui.about.title} <span className="text-gradient">{ui.about.titleAccent}</span>
        </>
      }
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
        <Reveal className="space-y-5 text-[17px] leading-relaxed text-muted">
          {profile.about.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </Reveal>

        <Reveal delay={120} className="space-y-6">
          <div className="card p-6 sm:p-7">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-subtle">{ui.about.howIWork}</p>
            <ol className="mt-5 grid grid-cols-2 gap-3">
              {lifecycle.map(({ icon: Icon, label }, index) => (
                <li
                  key={label}
                  className="flex items-center gap-3 rounded-xl border border-line bg-ink-900/60 px-3 py-3 text-[13px] text-fg"
                >
                  <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-accent/10 text-accent-soft">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="sr-only">
                      {ui.about.step} {index + 1}:{" "}
                    </span>
                    {label}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div className="card p-6 sm:p-7">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-subtle">{ui.about.interestedIn}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {profile.interests.map((interest) => (
                <li
                  key={interest}
                  className="rounded-full border border-accent2/25 bg-accent2/[0.06] px-3 py-1 text-[13px] text-accent2-soft"
                >
                  {interest}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
