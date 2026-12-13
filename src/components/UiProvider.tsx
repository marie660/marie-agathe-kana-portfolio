"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Locale } from "@/i18n/config";
import type { UiStrings } from "@/i18n/ui";

const UiContext = createContext<{ locale: Locale; ui: UiStrings } | null>(null);

/** Gives client components the interface text of the current language. */
export function UiProvider({ locale, ui, children }: { locale: Locale; ui: UiStrings; children: ReactNode }) {
  return <UiContext value={{ locale, ui }}>{children}</UiContext>;
}

export function useUi() {
  const value = useContext(UiContext);
  if (!value) throw new Error("useUi must be used inside <UiProvider>");
  return value;
}
