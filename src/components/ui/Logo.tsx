/* eslint-disable @next/next/no-img-element -- small static logo, already optimized */
import { cn } from "@/lib/utils";

/**
 * Portfolio logo (KT with circuit orbit), background removed.
 * Deep red on the light theme, light copper on the dark theme so it stays visible.
 * Files: public/brand/logo-kt(.png|.webp) and logo-kt-light(.png|.webp).
 * Aspect ratio 1331 × 743: set the height with className (e.g. "h-10") and the width follows.
 */
export function Logo({ className }: { className?: string }) {
  const base = cn("w-auto select-none", className);
  return (
    <>
      <img src="/brand/logo-kt.webp" alt="" width={480} height={268} className={cn(base, "dark:hidden")} draggable={false} />
      <img
        src="/brand/logo-kt-light.webp"
        alt=""
        width={480}
        height={268}
        className={cn(base, "hidden dark:block")}
        draggable={false}
      />
    </>
  );
}
