import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { locales } from "@/i18n/config";
import { siteUrl } from "@/lib/site";

/** Every page in both languages, with links between the English and French versions. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    { path: "", priority: 1 },
    { path: "/projects", priority: 0.9 },
    { path: "/about", priority: 0.8 },
    { path: "/skills", priority: 0.8 },
    { path: "/experience", priority: 0.8 },
    { path: "/contact", priority: 0.7 },
    { path: "/education", priority: 0.6 },
    ...projects.map((project) => ({ path: `/projects/${project.slug}`, priority: 0.8 })),
  ];
  const lastModified = new Date();
  return paths.flatMap(({ path, priority }) =>
    locales.map((locale) => ({
      url: `${siteUrl}/${locale}${path}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: locale === "en" ? priority : Math.max(priority - 0.1, 0.1),
      alternates: { languages: Object.fromEntries(locales.map((l) => [l, `${siteUrl}/${l}${path}`])) },
    })),
  );
}
