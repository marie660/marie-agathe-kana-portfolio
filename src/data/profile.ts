import type { Profile } from "@/types";

/**
 * Personal information used across the site (hero, about, contact, metadata).
 * Edit this file to update your identity, introduction or photo.
 */
export const profile: Profile = {
  // Family name first, as on official documents.
  name: "Kana Tsolefack Marie-Agathe",
  shortName: "Kana Tsolefack",
  headline:
    "Full-Stack Developer | Software Engineer | Aspiring Data Scientist & AI Engineer | Building Practical Digital Solutions",
  tagline:
    "Software Engineering graduate (First-Class Honours) building web applications end to end: interfaces, APIs, data and CI/CD.",
  location: "Yaoundé, Cameroon",
  email: "kanaagathe7@gmail.com",
  coreStack: ["React.js", "Angular", "React Native", "Next.js", "Node.js / Express", "Spring Boot", "CI/CD"],
  availability: "Open to remote roles, full-stack software development and paid internships",
  about: [
    "I am a Software Engineering graduate and full-stack developer passionate about designing, developing, and integrating practical digital solutions. My experience includes frontend development, backend integration, database-driven applications, collaborative software development, and solving technical problems through structured development workflows.",
    "I enjoy working across the software development lifecycle, from understanding requirements and designing interfaces to connecting APIs, managing data, testing functionality, and improving applications based on feedback.",
    "I am particularly interested in full-stack engineering, backend development, web applications, mobile development, and building reliable systems that address real-world needs.",
    "What I enjoy most is solving problems through software. Since earning my Bachelor's degree, I analyse each situation, model the system and write the documents it needs (requirements specification, analysis and technical specification, data models and API documentation), then structure the architecture and implement the solution around users' needs.",
    "I am also an aspiring data scientist and AI engineer. I have working knowledge of Python and the basics of R, and I am currently learning data analytics, machine learning and data science.",
    "Every project here answers a concrete problem in its context. Continuous learning and building are how I spend my free time.",
  ],
  interests: [
    "Full-stack engineering",
    "Backend development",
    "Web applications",
    "Mobile development",
    "Reliable, real-world systems",
    "Data science & AI engineering",
  ],
  photo: {
    src: "/images/profile/profile-photo.jpg",
    alt: "Portrait of Kana Tsolefack Marie-Agathe",
    width: 1254,
    height: 1012,
  },
  resumePath: "/documents/resume.pdf",
  // TODO: replace with your Vercel URL (or custom domain) once deployed.
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.vercel.app",
};
