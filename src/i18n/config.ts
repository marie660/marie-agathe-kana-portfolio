/** Supported languages. The site is served at /en and /fr. */
export const locales = ["en", "fr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Native language names, for the language switcher. */
export const localeNames: Record<Locale, string> = { en: "English", fr: "Français" };
