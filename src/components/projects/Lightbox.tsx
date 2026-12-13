"use client";

import { useCallback, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { ProjectImage } from "@/types";
import { useUi } from "../UiProvider";

interface LightboxProps {
  images: ProjectImage[];
  index: number;
  title: string;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}

/** Full-screen image viewer with keyboard navigation (←, →, Esc). */
export function Lightbox({ images, index, title, onIndexChange, onClose }: LightboxProps) {
  const { ui } = useUi();
  const g = ui.projects.gallery;
  const closeRef = useRef<HTMLButtonElement>(null);
  const image = images[index];
  const many = images.length > 1;

  const go = useCallback(
    (delta: number) => onIndexChange((index + delta + images.length) % images.length),
    [index, images.length, onIndexChange],
  );

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (many && e.key === "ArrowRight") go(1);
      if (many && e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [go, many, onClose]);

  if (!image) return null;

  // Portalled to <body> so transformed ancestors (hover effects) cannot trap the fixed overlay.
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${title}: ${g.screenshot} ${index + 1} ${g.of} ${images.length}`}
      className="fixed inset-0 z-[60] flex flex-col bg-ink-950/95 backdrop-blur-md"
      onClick={onClose}
    >
      <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6" onClick={(e) => e.stopPropagation()}>
        <p className="truncate font-mono text-xs uppercase tracking-[0.18em] text-muted">
          {title}
          {many ? (
            <span className="ml-3 text-subtle">
              {index + 1} / {images.length}
            </span>
          ) : null}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="grid size-10 place-items-center rounded-full border border-line-strong text-fg transition-colors hover:bg-ink-800"
          aria-label={g.close}
        >
          <X className="size-5" aria-hidden="true" />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-3 sm:px-20">
        <figure className="flex max-h-full max-w-full flex-col items-center" onClick={(e) => e.stopPropagation()}>
          <Image
            key={image.src}
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes="100vw"
            className="max-h-[calc(100dvh-10rem)] w-auto max-w-full rounded-xl object-contain shadow-2xl shadow-black/60"
          />
          <figcaption className="mt-4 max-w-2xl px-2 text-center font-display text-base italic text-muted">{image.caption}</figcaption>
        </figure>

        {many ? (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                go(-1);
              }}
              className="absolute left-2 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-line-strong bg-ink-800/80 text-fg transition-colors hover:bg-ink-700 sm:left-5"
              aria-label={g.previous}
            >
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                go(1);
              }}
              className="absolute right-2 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-line-strong bg-ink-800/80 text-fg transition-colors hover:bg-ink-700 sm:right-5"
              aria-label={g.next}
            >
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          </>
        ) : null}
      </div>
      <div className="h-6 shrink-0" />
    </div>,
    document.body,
  );
}
