import { BookOpen } from "lucide-react";
import type { UiStrings } from "@/i18n/ui";
import type { Training } from "@/types";

/**
 * "Training & Professional Development".
 * Lists learning platforms and focus areas only: no certificate names, IDs or verification links.
 */
export function Certifications({ training, ui }: { training: Training; ui: UiStrings }) {
  return (
    <div className="card h-full p-7 sm:p-9">
      <div className="flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-xl bg-accent2/10 text-accent2">
          <BookOpen className="size-5" aria-hidden="true" />
        </span>
        <h3 className="font-display text-xl font-bold text-fg">{ui.education.training}</h3>
      </div>
      <p className="mt-4 leading-relaxed text-muted">{training.intro}</p>

      <ul className="mt-6 divide-y divide-line rounded-xl border border-line">
        {training.platforms.map((platform) => (
          <li key={platform.name} className="flex items-start justify-between gap-4 px-4 py-3.5">
            <div>
              <p className="font-display text-base font-bold text-fg">{platform.name}</p>
              <p className="mt-0.5 text-[13px] text-muted">{platform.description}</p>
            </div>
          </li>
        ))}
      </ul>

      <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-subtle">{ui.education.learningFocus}</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {training.focusAreas.map((area) => (
          <li key={area} className="rounded-full border border-line bg-ink-900/60 px-3 py-1 text-[13px] text-muted">
            {area}
          </li>
        ))}
      </ul>
      <p className="mt-5 text-[13px] italic text-subtle">{training.note}</p>
    </div>
  );
}
