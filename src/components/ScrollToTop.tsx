"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Every page opens at its top:
 * - after moving to another page (menu, footer, logo, buttons), the window scrolls to the top;
 * - clicking a link to the page you are already on (e.g. "Home" while reading the projects)
 *   scrolls smoothly back to the top instead of doing nothing.
 * Links with a #section are left alone so they still jump to that section.
 */
export function ScrollToTop() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.location.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      // Next.js links call preventDefault on every click, so defaultPrevented cannot be used here.
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement) || link.target === "_blank") return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || url.hash) return;
      if (url.pathname.replace(/\/$/, "") === window.location.pathname.replace(/\/$/, "")) {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "instant" : "smooth" });
      }
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
