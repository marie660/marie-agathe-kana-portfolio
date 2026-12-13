import type { Content } from "@/data/content";
import { siteUrl } from "@/lib/site";
import { pages as seoPages } from "@/lib/seo";

/** Renders a schema.org JSON-LD block (read by Google, not shown on the page). */
function JsonLd({ data }: { data: object }) {
  // Escape "<" so the JSON can never close the script tag.
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

/** Home page: who I am (Person), the website, and the profile page that ties them together. */
export function HomeStructuredData({ content }: { content: Content }) {
  const { profile, socialLinks, skillCategories, education, projects, locale } = content;
  const url = `${siteUrl}/${locale}`;
  const personId = `${siteUrl}/#person`;
  const degree = education[0];
  const person = {
    "@type": "Person",
    "@id": personId,
    name: profile.name,
    alternateName: ["Marie-Agathe Kana Tsolefack", "Marie-Agathe Kana", "Kana Tsolefack"],
    givenName: "Marie-Agathe",
    familyName: "Kana Tsolefack",
    gender: "Female",
    jobTitle: locale === "fr" ? "Développeuse Full-Stack et Ingénieure Logiciel" : "Full-Stack Developer & Software Engineer",
    description: seoPages[locale][""].description,
    url,
    image: `${siteUrl}${profile.photo.src}`,
    email: `mailto:${profile.email}`,
    address: { "@type": "PostalAddress", addressLocality: "Yaoundé", addressCountry: "CM" },
    nationality: { "@type": "Country", name: "Cameroon" },
    knowsLanguage: ["en", "fr"],
    alumniOf: degree ? { "@type": "CollegeOrUniversity", name: degree.institution } : undefined,
    hasCredential: degree
      ? { "@type": "EducationalOccupationalCredential", credentialCategory: "degree", name: degree.degree }
      : undefined,
    knowsAbout: skillCategories.flatMap((category) => category.skills.map((skill) => skill.name)).slice(0, 60),
    sameAs: socialLinks
      .filter((link) => link.href && /^https:\/\/(www\.)?(linkedin|github|gitlab)\./.test(link.href))
      .map((link) => link.href),
    founder: { "@type": "EducationalOrganization", name: "GamaEdu Tutoring Center" },
  };
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          person,
          {
            "@type": "WebSite",
            "@id": `${siteUrl}/#website`,
            url: siteUrl,
            name: profile.name,
            inLanguage: ["en", "fr"],
            publisher: { "@id": personId },
          },
          {
            "@type": "ProfilePage",
            "@id": `${url}#profile`,
            url,
            name: seoPages[locale][""].title,
            inLanguage: locale,
            mainEntity: { "@id": personId },
            hasPart: projects.map((project) => ({
              "@type": "CreativeWork",
              name: `${project.name}: ${project.subtitle}`,
              url: `${siteUrl}/${locale}/projects/${project.slug}`,
            })),
          },
        ],
      }}
    />
  );
}

/** Project page: the application and its author, plus breadcrumbs (Home > Projects > Project). */
export function ProjectStructuredData({ content, slug }: { content: Content; slug: string }) {
  const { profile, projects, navigation, locale } = content;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return null;
  const url = `${siteUrl}/${locale}/projects/${project.slug}`;
  const label = (id: string) => navigation.find((item) => item.id === id)?.label ?? id;
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "SoftwareApplication",
            name: project.name,
            alternateName: project.subtitle,
            description: project.summary,
            url,
            applicationCategory: project.category,
            image: project.images[0] ? `${siteUrl}${project.images[0].src}` : undefined,
            keywords: project.technologies.join(", "),
            author: { "@type": "Person", "@id": `${siteUrl}/#person`, name: profile.name },
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: label(""), item: `${siteUrl}/${locale}` },
              { "@type": "ListItem", position: 2, name: label("projects"), item: `${siteUrl}/${locale}/projects` },
              { "@type": "ListItem", position: 3, name: project.name, item: url },
            ],
          },
        ],
      }}
    />
  );
}
