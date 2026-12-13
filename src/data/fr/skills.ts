import type { SkillCategory } from "@/types";
import { skillCategories as en } from "../skills";

/** French titles, descriptions and skill names. Highlights and order come from src/data/skills.ts. */
const categories: Record<string, { title: string; description: string }> = {
  frontend: {
    title: "Développement frontend",
    description: "Interfaces responsives, composants réutilisables et applications mobiles.",
  },
  backend: {
    title: "Backend et API",
    description: "Langages côté serveur, API sécurisées et intégrations de services.",
  },
  databases: { title: "Bases de données", description: "Modélisation des données et requêtes complexes." },
  devops: {
    title: "DevOps et CI/CD",
    description: "Pipelines automatisés, conteneurs et déploiement sur serveurs Linux.",
  },
  data: {
    title: "Data science et IA (parcours d'apprentissage actuel, 2026)",
    description: "Future data scientist et ingénieure IA : les langages que j'utilise et ce que j'apprends actuellement.",
  },
  ai: {
    title: "Développement assisté par l'IA",
    description: "Assistants et agents de code IA avec lesquels je conçois, développe et relis du logiciel plus vite.",
  },
  tools: { title: "Outils et méthodes", description: "Gestion de versions, tests, design et travail d'équipe." },
  concepts: {
    title: "Concepts du génie logiciel",
    description: "Des pratiques pour un code maintenable et des équipes synchronisées.",
  },
};

const names: Record<string, string> = {
  "Redis (BullMQ job queues)": "Redis (files de tâches BullMQ)",
  "REST API design & integration": "Conception et intégration d'API REST",
  "JWT authentication": "Authentification JWT",
  "Two-factor authentication (2FA)": "Authentification à deux facteurs (2FA)",
  "Role-Based Access Control (RBAC)": "Contrôle d'accès par rôles (RBAC)",
  "Payment integrations: Stripe, PayPal, Mobile Money": "Intégrations de paiement : Stripe, PayPal, Mobile Money",
  "OWASP security basics": "Bases de la sécurité OWASP",
  "Data modelling (ERD)": "Modélisation des données (MCD / ERD)",
  "CI/CD pipelines": "Pipelines CI/CD",
  "GitLab CI/CD (multi-stage pipelines, job dependencies, manual jobs)":
    "GitLab CI/CD (pipelines multi-étapes, dépendances entre jobs, jobs manuels)",
  "Deployment documentation": "Documentation de déploiement",
  "Functional testing (QA)": "Tests fonctionnels (QA)",
  "Modular Architecture": "Architecture modulaire",
  "Separation of Concerns": "Séparation des responsabilités",
  "Reusable Components": "Composants réutilisables",
  "API Integration": "Intégration d'API",
  "Database Management": "Gestion de bases de données",
  "Collaborative Development": "Développement collaboratif",
  "Issue Tracking": "Suivi des tickets",
  "Pull Request Workflows": "Workflows de pull requests",
  "Technical documentation": "Documentation technique",
  "Claude Code (terminal)": "Claude Code (terminal)",
  "Prompt engineering": "Ingénierie de prompts",
  "Python (working knowledge)": "Python (bonne connaissance)",
  "R (basics)": "R (bases)",
  "Currently learning: Data analytics": "En apprentissage : analyse de données",
  "Currently learning: Machine learning": "En apprentissage : machine learning",
  "Currently learning: Data science": "En apprentissage : data science",
};

export const skillCategories: SkillCategory[] = en.map((category) => ({
  ...category,
  ...categories[category.id],
  skills: category.skills.map((skill) => ({ ...skill, name: names[skill.name] ?? skill.name })),
}));
