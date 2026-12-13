"use client";

import { useState } from "react";
import Image from "next/image";
import { Expand, Images } from "lucide-react";
import type { Project } from "@/types";
import { hostOf } from "@/lib/utils";
import { useUi } from "../UiProvider";
import { Lightbox } from "./Lightbox";

/**
 * Cover image (framed like a browser window) + thumbnail strip.
 * Images keep their original proportions: nothing is stretched or cropped.
 */
export function ProjectGallery({ project }: { project: Project }) {
  const { ui } = useUi();
  const g = ui.projects.gallery;
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [cover, ...rest] = project.images;
  if (!cover) return null;

  const isPromotional = cover.kind === "promotional";
  const frameHost = hostOf(project.links[0]?.href ?? project.name);
  const title = `${project.name} ${project.subtitle}`;

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpenIndex(0)}
        className="group block w-full overflow-hidden rounded-2xl border border-line-strong bg-ink-950 text-left shadow-[0_30px_80px_-40px_rgb(90_30_18/0.4)] transition-colors hover:border-accent/50"
        aria-label={`${g.enlargeImage} ${cover.caption}`}
      >
        <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
          <span className="size-2.5 rounded-full bg-[#ff5f57]/80" aria-hidden="true" />
          <span className="size-2.5 rounded-full bg-[#febc2e]/80" aria-hidden="true" />
          <span className="size-2.5 rounded-full bg-[#28c840]/80" aria-hidden="true" />
          <span className="ml-3 truncate rounded-md bg-ink-800 px-3 py-0.5 font-mono text-[11px] text-subtle">
            {isPromotional ? g.promotional : frameHost}
          </span>
          <span className="ml-auto inline-flex items-center gap-1.5 text-[11px] text-subtle opacity-0 transition-opacity group-hover:opacity-100">
            <Expand className="size-3.5" aria-hidden="true" />
            {g.enlarge}
          </span>
        </div>
        <div className="relative">
          <Image
            src={cover.src}
            alt={cover.alt}
            width={cover.width}
            height={cover.height}
            sizes="(min-width: 1024px) 560px, 100vw"
            className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.015]"
          />
        </div>
      </button>

      {rest.length > 0 ? (
        <div className="mt-3">
          <p className="mb-2 flex items-center gap-2 text-[12px] text-subtle">
            <Images className="size-3.5" aria-hidden="true" />
            {project.images.length} {g.images}
          </p>
          <ul className="grid grid-cols-4 gap-2 sm:grid-cols-5">
            {rest.map((image, i) => (
              <li key={image.src}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(i + 1)}
                  className="group relative block aspect-[4/3] w-full overflow-hidden rounded-lg border border-line bg-ink-950 transition-colors hover:border-accent/50"
                  aria-label={`${g.enlargeImage} ${image.caption}`}
                >
                  <Image
                    src={image.src}
                    alt=""
                    fill
                    sizes="120px"
                    className="object-contain p-1 transition-transform duration-300 group-hover:scale-105"
                  />
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {project.imagesNote ? <p className="mt-3 text-[12px] italic text-subtle">{project.imagesNote}</p> : null}

      {openIndex !== null ? (
        <Lightbox
          images={project.images}
          index={openIndex}
          title={title}
          onIndexChange={setOpenIndex}
          onClose={() => setOpenIndex(null)}
        />
      ) : null}
    </div>
  );
}
