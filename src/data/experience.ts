import type { ExperienceItem } from "@/types";

/**
 * Professional experience, most relevant first.
 * Source: CV (CV/CV_Kana_Tsolefack_Marie-Agathe.pdf). `period: null` hides the dates.
 */
export const experience: ExperienceItem[] = [
  {
    id: "emako-tech",
    role: "Software Developer / Web Developer",
    organization: "Emako Tech",
    type: "Remote",
    period: "Jul 2025 – Dec 2026",
    location: "Cameroon",
    summary:
      "Developed and maintained features across the frontend and the backend of production web applications, within a multidisciplinary Agile/Scrum team.",
    highlights: [
      "Developed and maintained responsive interfaces with React.js and Tailwind CSS.",
      "Built full-stack features with Next.js, Node.js/Express, MongoDB and PostgreSQL.",
      "Integrated frontend applications with Spring Boot backend services.",
      "Implemented secure payment integrations: Stripe, PayPal and mobile money.",
      "Carried out functional testing (QA) and troubleshot technical issues.",
      "Collaborated with other developers in an Agile/Scrum team.",
    ],
    technologies: [
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "Spring Boot",
      "MongoDB",
      "PostgreSQL",
      "Stripe",
      "PayPal",
    ],
    relatedProjects: ["medi360"],
  },
  {
    id: "camsoft",
    role: "Software Developer Intern",
    organization: "Camsoft",
    type: "Internship",
    period: "Feb 2025 – Jun 2025",
    location: "Yaoundé",
    summary: "Designed a full-stack application to digitize operational tracking.",
    highlights: [
      "Built a REST API with role-based access control (RBAC).",
      "Developed the frontend with React and Redux and the backend with Node.js.",
      "Designed the MySQL database and optimized its queries.",
      "Wrote the full documentation: Swagger/OpenAPI, data model (ERD), deployment guide and user manual.",
    ],
    technologies: ["React", "Redux", "Node.js", "MySQL", "REST API", "RBAC", "Swagger / OpenAPI"],
  },
  {
    id: "freelance",
    role: "Full-Stack Developer & IT Consultant",
    organization: "Freelance",
    type: "Freelance",
    period: "2023 – Present",
    location: "Yaoundé / Remote",
    summary:
      "Developing and supporting software solutions for clients, from requirements to a maintainable working product.",
    highlights: [
      "Understanding client requirements and turning them into application features.",
      "Building full-stack systems and REST APIs for clients.",
      "Developing application interfaces and integrating backend services.",
      "Database-related development.",
      "Troubleshooting and providing technical support.",
      "Building maintainable solutions.",
    ],
  },
  {
    id: "gamaedu",
    role: "Founder & Director",
    organization: "GamaEdu Tutoring Center",
    organizationUrl: "https://www.linkedin.com/company/gamaedu-tutoring-center/",
    type: "Leadership",
    period: "2023 – Present",
    location: "Yaoundé",
    summary:
      "Grew private tutoring, started while I was in secondary school, into an educational initiative (formerly KTMA Hub), and built the digital tools that run it.",
    highlights: [
      "Small groups (8 students maximum) preparing for the GCE, combining teaching with hands-on computing practice.",
      "Recruit and coordinate university students as tutors, giving them an income while keeping support affordable for families.",
      "Designed the center's digital management system: students, tutors, attendance, courses, exams, payments and administration.",
      "Designed Immo, a SaaS property-management application (leases, bills, receipts, payment deadlines).",
    ],
    relatedProjects: ["gamaedu", "immo"],
    links: [
      { label: "Platform", href: "https://gamaedu.medi360-hms.com/" },
      { label: "LinkedIn page", href: "https://www.linkedin.com/company/gamaedu-tutoring-center/" },
      { label: "Facebook page", href: "https://www.facebook.com/profile.php?id=61594461024088" },
    ],
  },
];
