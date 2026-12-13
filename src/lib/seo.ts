import type { Locale } from "@/i18n/config";

/**
 * Search-engine text for each page, in both languages.
 * Titles and descriptions are what Google shows in its results: each page gets its own,
 * written around what recruiters and clients search for (role + stack + location + name).
 */

export const keywords: Record<Locale, string[]> = {
  en: [
    "Kana Tsolefack Marie-Agathe",
    "Marie-Agathe Kana",
    "Kana Tsolefack",
    "full-stack developer",
    "software engineer",
    "full-stack developer Cameroon",
    "software engineer Yaoundé",
    "web developer Cameroon",
    "mobile app developer",
    "remote full-stack developer",
    "React developer",
    "Angular developer",
    "React Native developer",
    "Next.js developer",
    "Node.js developer",
    "Spring Boot developer",
    "TypeScript",
    "hire a developer in Africa",
    "developer portfolio",
    "aspiring AI engineer",
    "aspiring data scientist",
    "AI engineer",
  ],
  fr: [
    "Kana Tsolefack Marie-Agathe",
    "Marie-Agathe Kana",
    "Kana Tsolefack",
    "développeuse full-stack",
    "ingénieure logiciel",
    "développeuse full-stack Cameroun",
    "ingénieure logiciel Yaoundé",
    "développeur web Cameroun",
    "développeuse d'applications mobiles",
    "développeuse full-stack à distance",
    "développeuse React",
    "développeuse Angular",
    "développeuse React Native",
    "développeuse Next.js",
    "développeuse Node.js",
    "Spring Boot",
    "TypeScript",
    "recruter un développeur au Cameroun",
    "portfolio développeur",
    "future data scientist",
    "ingénieure IA",
  ],
};

type PageSeo = { title: string; description: string };

export const pages: Record<Locale, Record<string, PageSeo>> = {
  en: {
    "": {
      title: "Kana Tsolefack Marie-Agathe | Full-Stack Developer & Software Engineer in Cameroon",
      description:
        "Full-stack developer and software engineer in Yaoundé, Cameroon (First-Class Honours). I build web and mobile apps with React, Angular, React Native, Next.js, Node.js and Spring Boot. Open to on-site and remote roles.",
    },
    about: {
      title: "About",
      description:
        "About Kana Tsolefack Marie-Agathe: full-stack developer who analyses, models and documents software before building it, from requirements to deployment. Founder of GamaEdu Tutoring Center.",
    },
    skills: {
      title: "Skills",
      description:
        "Technical skills: React, Angular, React Native, Next.js, TypeScript, Node.js, Express, Spring Boot, MySQL, PostgreSQL, MongoDB, Docker, CI/CD, Git, plus Python and R for data science.",
    },
    experience: {
      title: "Experience",
      description:
        "Professional experience of Kana Tsolefack Marie-Agathe: software developer at Emako Tech, intern at Camsoft, freelance full-stack developer and IT consultant, and founder of GamaEdu Tutoring Center.",
    },
    projects: {
      title: "Projects",
      description:
        "Projects by Kana Tsolefack Marie-Agathe: Medi360 hospital management, hiSchool AI document assistant, Immuhub immunization database, Immo property management and GamaEdu.",
    },
    education: {
      title: "Education",
      description:
        "Education: Bachelor's degree in Software Engineering (B-Tech), First-Class Honours, GPA 3.75/4, Siantou University Institute, Yaoundé, plus continuous training.",
    },
    contact: {
      title: "Contact",
      description:
        "Contact Kana Tsolefack Marie-Agathe, full-stack developer in Cameroon, by email, WhatsApp or LinkedIn. Open to full-stack development roles, on-site and remote, and to paid internships.",
    },
  },
  fr: {
    "": {
      title: "Kana Tsolefack Marie-Agathe | Développeuse Full-Stack et Ingénieure Logiciel au Cameroun",
      description:
        "Développeuse full-stack et ingénieure logiciel à Yaoundé, Cameroun (mention Très Bien). Je conçois des applications web et mobiles avec React, Angular, React Native, Next.js, Node.js et Spring Boot. Ouverte aux postes sur site et à distance.",
    },
    about: {
      title: "À propos",
      description:
        "À propos de Kana Tsolefack Marie-Agathe : développeuse full-stack qui analyse, modélise et documente un logiciel avant de le construire, du cahier des charges au déploiement. Fondatrice de GamaEdu.",
    },
    skills: {
      title: "Compétences",
      description:
        "Compétences techniques : React, Angular, React Native, Next.js, TypeScript, Node.js, Express, Spring Boot, MySQL, PostgreSQL, MongoDB, Docker, CI/CD, Git, ainsi que Python et R pour la data science.",
    },
    experience: {
      title: "Expérience",
      description:
        "Expérience professionnelle de Kana Tsolefack Marie-Agathe : développeuse chez Emako Tech, stagiaire chez Camsoft, développeuse full-stack et consultante informatique freelance, et fondatrice du GamaEdu Tutoring Center.",
    },
    projects: {
      title: "Projets",
      description:
        "Projets de Kana Tsolefack Marie-Agathe : Medi360 (gestion hospitalière), hiSchool (assistant documentaire IA), Immuhub (vaccination), Immo (gestion locative) et GamaEdu.",
    },
    education: {
      title: "Formation",
      description:
        "Formation : licence professionnelle en génie logiciel (B-Tech), mention Très Bien, moyenne 3,75/4, Institut Universitaire Siantou, Yaoundé, et formation continue.",
    },
    contact: {
      title: "Contact",
      description:
        "Contactez Kana Tsolefack Marie-Agathe, développeuse full-stack au Cameroun, par e-mail, WhatsApp ou LinkedIn. Ouverte aux postes de développement full-stack, sur site et à distance, ainsi qu'aux stages rémunérés.",
    },
  },
};

/** Social preview image (LinkedIn, WhatsApp, X, Facebook): 1200 × 630, one per language. */
export function ogImage(locale: Locale) {
  return {
    url: `/og/og-${locale}.jpg`,
    width: 1200,
    height: 630,
    alt:
      locale === "fr"
        ? "Kana Tsolefack Marie-Agathe, développeuse full-stack et ingénieure logiciel à Yaoundé, Cameroun"
        : "Kana Tsolefack Marie-Agathe, full-stack developer and software engineer in Yaoundé, Cameroon",
  };
}
