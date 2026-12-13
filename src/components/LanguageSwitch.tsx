"use client";

import { usePathname } from "next/navigation";
import { locales, type Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";
import { useUi } from "./UiProvider";

/** EN / FR switch. Opens the same page in the other language (full load, so <html lang> updates). */
export function LanguageSwitch({ locale }: { locale: Locale }) {
  const { ui } = useUi();
  const pathname = usePathname();
  const rest = pathname.replace(/^\/(en|fr)(?=\/|$)/, "");

  return (
    <div
      role="group"
      aria-label={ui.controls.language}
      className="flex items-center rounded-full border border-line-strong p-0.5 font-mono text-[11px] font-semibold"
    >
      {locales.map((lang) => {
        const active = lang === locale;
        return (
          <a
            key={lang}
            href={`/${lang}${rest}`}
            hrefLang={lang}
            lang={lang}
            aria-current={active ? "true" : undefined}
            title={active ? undefined : ui.controls.switchTo}
            className={cn(
              "rounded-full px-2.5 py-1.5 uppercase transition-colors",
              active ? "btn-shiny" : "text-muted hover:text-fg",
            )}
          >
            {lang}
          </a>
        );
      })}
    </div>
  );
}
