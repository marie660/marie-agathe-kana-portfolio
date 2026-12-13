/**
 * Public address of the site, used for SEO (canonical links, sitemap, social previews).
 * Order: NEXT_PUBLIC_SITE_URL (set it in Vercel once you have a custom domain)
 *   → VERCEL_PROJECT_PRODUCTION_URL (filled in automatically by Vercel)
 *   → localhost for local development.
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export const siteUrl = resolveSiteUrl();
