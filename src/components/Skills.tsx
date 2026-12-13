import {
  Blocks,
  BrainCircuit,
  Database,
  LayoutTemplate,
  ServerCog,
  Sparkles,
  Workflow,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { Content } from "@/data/content";
import type { SkillCategory } from "@/types";
import { cn } from "@/lib/utils";
import { Section } from "./ui/Section";
import { Reveal } from "./ui/Reveal";

const icons: Record<SkillCategory["icon"], LucideIcon> = {
  layout: LayoutTemplate,
  server: ServerCog,
  database: Database,
  wrench: Wrench,
  blocks: Blocks,
  cloud: Workflow,
  chart: BrainCircuit,
  sparkles: Sparkles,
};

// Desktop rows alternate: two wide cards (3/6 columns), then three narrower ones (2/6).
// The last card stretches to fill its row when the row is incomplete.
const PATTERN = [3, 3, 2, 2, 2];
const SPAN_CLASS: Record<number, string> = {
  2: "lg:col-span-2",
  3: "lg:col-span-3",
  4: "lg:col-span-4",
  6: "lg:col-span-6",
};
function computeSpans(count: number): string[] {
  const spans: number[] = [];
  let used = 0;
  for (let i = 0; i < count; i++) {
    const span = PATTERN[i % PATTERN.length];
    spans.push(span);
    used = (used + span) % 6;
  }
  if (used !== 0 && count > 0) spans[count - 1] += 6 - used;
  return spans.map((span) => SPAN_CLASS[span] ?? "lg:col-span-2");
}
export function Skills({ content }: { content: Content }) {
  const { skillCategories, ui } = content;
  const desktopSpans = computeSpans(skillCategories.length);
  return (
    <Section
      id="skills"
      eyebrow={ui.skills.eyebrow}
      title={ui.skills.title}
      description={ui.skills.description}
    >
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
        {skillCategories.map((category, index) => {
          const Icon = icons[category.icon];
          const span = desktopSpans[index];
          return (
            <Reveal key={category.id} delay={index * 70} className={cn("card card-hover p-6 sm:p-7", span)}>
              <div className="flex items-start gap-4">
                <span
                  className={cn(
                    "grid size-11 shrink-0 place-items-center rounded-xl",
                    index % 2 === 0 ? "bg-accent/12 text-accent-soft" : "bg-accent2/10 text-accent2",
                  )}
                >
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-fg">{category.title}</h3>
                  <p className="mt-1 text-sm text-muted">{category.description}</p>
                </div>
              </div>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${category.title}: ${ui.skills.skillsOf}`}>
                {category.skills.map((skill) => (
                  <li key={skill.name}>
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[13px] leading-5 transition-colors",
                        skill.usedInProjects
                          ? "border-accent/35 bg-accent/10 text-fg"
                          : "border-line bg-ink-900/50 text-muted hover:border-line-strong hover:text-fg",
                      )}
                    >
                      {skill.usedInProjects ? (
                        <span className="size-1.5 rounded-full bg-accent2" aria-hidden="true" />
                      ) : null}
                      {skill.name}
                      {skill.usedInProjects ? <span className="sr-only"> {ui.skills.usedSr}</span> : null}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          );
        })}
      </div>
      <p className="mt-6 flex items-center gap-2 text-[13px] text-subtle">
        <span className="size-1.5 rounded-full bg-accent2" aria-hidden="true" />
        {ui.skills.legend}
      </p>
    </Section>
  );
}
