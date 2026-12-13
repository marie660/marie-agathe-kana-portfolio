"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/types";
import { LanguageSwitch } from "./LanguageSwitch";
import { ResumeButton } from "./ResumeButton";
import { ThemeToggle } from "./ThemeToggle";
import { Logo } from "@/components/ui/Logo";
import { useUi } from "./UiProvider";

interface NavbarProps {
  locale: Locale;
  navigation: NavItem[];
  name: string;
  shortName: string;
}

export function Navbar({ locale, navigation, name, shortName }: NavbarProps) {
  const { ui } = useUi();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const hrefOf = (id: string) => (id ? `/${locale}/${id}` : `/${locale}`);
  const isActive = (id: string) =>
    id ? pathname === hrefOf(id) || pathname.startsWith(`${hrefOf(id)}/`) : pathname === hrefOf(id);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu with Escape and lock page scroll while it is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);


  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all duration-300",
        scrolled || open
          ? "border-b border-line/80 bg-ink-900/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm"
      >
        {ui.nav.skip}
      </a>
      <nav aria-label={ui.nav.main} className="mx-auto flex h-[4.25rem] max-w-[1800px] items-center justify-between px-5 sm:px-8 lg:px-12 xl:px-16">
        <Link href={hrefOf("")} aria-label={name} className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <Logo className="h-10 transition-transform duration-300 group-hover:scale-105" />
          <span className="hidden whitespace-nowrap font-display text-[15px] font-bold tracking-tight text-fg sm:block">
            {shortName}
          </span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {navigation.map((item) => (
            <li key={item.id}>
              <Link
                href={hrefOf(item.id)}
                aria-current={isActive(item.id) ? "page" : undefined}
                className={cn(
                  "relative whitespace-nowrap rounded-full px-2.5 py-2 text-sm transition-colors xl:px-3",
                  isActive(item.id) ? "text-fg" : "text-muted hover:text-fg",
                )}
              >
                {item.label}
                <span
                  className={cn(
                    "absolute inset-x-3 -bottom-0.5 h-px bg-gradient-to-r from-accent to-accent2 transition-opacity",
                    isActive(item.id) ? "opacity-100" : "opacity-0",
                  )}
                />
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSwitch locale={locale} />
          <ThemeToggle />
          <div className="hidden 2xl:block">
            <ResumeButton variant="compact" />
          </div>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full border border-line-strong text-fg lg:hidden"
            aria-label={open ? ui.nav.closeMenu : ui.nav.openMenu}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="h-[calc(100dvh-4.25rem)] overflow-y-auto border-t border-line/80 bg-ink-900/95 px-5 pb-10 pt-4 lg:hidden"
      >
        <ul className="flex flex-col">
          {navigation.map((item) => (
            <li key={item.id}>
              <Link
                href={hrefOf(item.id)}
                aria-current={isActive(item.id) ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-center justify-between border-b border-line/70 py-4 font-display text-lg",
                  isActive(item.id) ? "text-fg" : "text-muted",
                )}
              >
                {item.label}
                <span className="font-mono text-xs text-subtle">/{item.id}</span>
              </Link>
            </li>
          ))}
        </ul>
        <ResumeButton variant="primary" className="mt-8 w-full" />
      </div>
    </header>
  );
}
