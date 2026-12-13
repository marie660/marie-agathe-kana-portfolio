import type { ExperienceItem } from "@/types";
import { experience as en } from "../experience";

type ExperienceText = Pick<ExperienceItem, "role" | "type" | "period" | "location" | "summary" | "highlights"> & {
  linkLabels?: string[];
};

/** French text for each item of src/data/experience.ts (matched by id). */
const text: Record<string, ExperienceText> = {
  "emako-tech": {
    role: "Développeuse logiciel / Développeuse web",
    type: "À distance",
    period: "Juil. 2025 – Déc. 2026",
    location: "Cameroun",
    summary:
      "J'ai développé et maintenu des fonctionnalités frontend et backend d'applications web en production, au sein d'une équipe pluridisciplinaire Agile/Scrum.",
    highlights: [
      "Développement et maintenance d'interfaces responsives avec React.js et Tailwind CSS.",
      "Réalisation de fonctionnalités full-stack avec Next.js, Node.js/Express, MongoDB et PostgreSQL.",
      "Intégration des applications frontend aux services backend Spring Boot.",
      "Mise en place d'intégrations de paiement sécurisées : Stripe, PayPal et mobile money.",
      "Tests fonctionnels (QA) et résolution des problèmes techniques.",
      "Collaboration avec les autres développeurs dans une équipe Agile/Scrum.",
    ],
  },
  camsoft: {
    role: "Stagiaire développeuse logiciel",
    type: "Stage",
    period: "Févr. 2025 – Juin 2025",
    location: "Yaoundé",
    summary: "Conception d'une application full-stack pour digitaliser le suivi des opérations.",
    highlights: [
      "Développement d'une API REST avec contrôle d'accès par rôles (RBAC).",
      "Frontend en React et Redux, backend en Node.js.",
      "Conception de la base de données MySQL et optimisation des requêtes.",
      "Rédaction de la documentation complète : Swagger/OpenAPI, modèle de données (ERD), guide de déploiement et manuel utilisateur.",
    ],
  },
  freelance: {
    role: "Développeuse Full-Stack et consultante IT",
    type: "Freelance",
    period: "2023 – Aujourd'hui",
    location: "Yaoundé / À distance",
    summary:
      "Développement et accompagnement de solutions logicielles pour des clients, de l'expression des besoins à un produit fonctionnel et maintenable.",
    highlights: [
      "Comprendre les besoins des clients et les traduire en fonctionnalités.",
      "Réaliser des systèmes full-stack et des API REST.",
      "Développer des interfaces et intégrer des services backend.",
      "Développement lié aux bases de données.",
      "Dépannage et support technique.",
      "Concevoir des solutions maintenables.",
    ],
  },
  gamaedu: {
    role: "Fondatrice et directrice",
    type: "Leadership",
    period: "2023 – Aujourd'hui",
    location: "Yaoundé",
    summary:
      "J'ai transformé des cours particuliers, commencés au lycée, en une initiative éducative (anciennement KTMA Hub), et j'ai conçu les outils numériques qui la font fonctionner.",
    highlights: [
      "Petits groupes (8 élèves maximum) préparant le GCE, alliant enseignement et pratique de l'informatique.",
      "Recrutement et coordination d'étudiants comme tuteurs : un revenu pour eux, un accompagnement abordable pour les familles.",
      "Conception du système de gestion numérique du centre : élèves, tuteurs, présences, cours, examens, paiements et administration.",
      "Conception d'Immo, une application SaaS de gestion locative (baux, factures, reçus, échéances de paiement).",
    ],
    linkLabels: ["Plateforme", "Page LinkedIn", "Page Facebook"],
  },
};

export const experience: ExperienceItem[] = en.map((item) => {
  const t = text[item.id];
  if (!t) return item;
  const { linkLabels, ...fr } = t;
  return {
    ...item,
    ...fr,
    links: item.links?.map((link, i) => ({ ...link, label: linkLabels?.[i] ?? link.label })),
  };
});
