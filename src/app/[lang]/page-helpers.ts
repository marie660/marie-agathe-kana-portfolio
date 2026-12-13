import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getContent } from "@/data/content";
import { isLocale } from "@/i18n/config";

/** Reads the language from the route and returns its content (404 for unknown languages). */
export async function loadContent(params: Promise<{ lang: string }>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return getContent(lang);
}

/** Page title = the page's label in the navbar. */
export async function pageMetadata(params: Promise<{ lang: string }>, id: string): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { navigation } = getContent(lang);
  const label = navigation.find((item) => item.id === id)?.label;
  return { title: label, alternates: { canonical: `/${lang}/${id}`, languages: { en: `/en/${id}`, fr: `/fr/${id}` } } };
}
