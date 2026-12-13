"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useUi } from "./UiProvider";

type Theme = "light" | "dark";

/** Light / dark switch. The choice is saved in localStorage and applied before paint (see the layout). */
export function ThemeToggle() {
  const { ui } = useUi();
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    const current = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    // Sync with the theme the inline script applied before hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTheme(current);
  }, []);

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage unavailable: the theme still changes for this visit.
    }
    setTheme(next);
  };

  const label = theme === "dark" ? ui.controls.toLight : ui.controls.toDark;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="grid size-10 place-items-center rounded-full border border-line-strong text-fg transition-colors hover:border-accent/60 hover:text-accent"
    >
      {theme === "dark" ? <Sun className="size-[18px]" aria-hidden="true" /> : <Moon className="size-[18px]" aria-hidden="true" />}
    </button>
  );
}
