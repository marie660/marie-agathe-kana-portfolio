import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getContent } from "@/data/content";
import { isLocale } from "@/i18n/config";
import { ogImage, pages as seoPages } from "@/lib/seo";

/** Reads the language from the route and returns its content (404 for unknown languages). */
export async function loadContent(params: Promise<{ lang: string }>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return getContent(lang);
}

/** Title, description, canonical and language links for a page (texts in src/lib/seo.ts). */
export async function pageMetadata(params: Promise<{ lang: string }>, id: string): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { title, description } = seoPages[lang][id];
  const path = (l: string) => (id ? `/${l}/${id}` : `/${l}`);
  return {
    title,
    description,
    alternates: { canonical: path(lang), languages: { en: path("en"), fr: path("fr"), "x-default": path("en") } },
    openGraph: { title, description, url: path(lang), images: [ogImage(lang)] },
    twitter: { card: "summary_large_image", title, description, images: [ogImage(lang).url] },
  };
}
