import type { Profile } from "@/types";
import { profile as en } from "../profile";

/** French version of src/data/profile.ts. Non-text fields (email, photo, links) come from the English file. */
export const profile: Profile = {
  ...en,
  headline:
    "Développeuse Full-Stack | Ingénieure Logiciel | Future ingénieure IA | Data science : en apprentissage (2026)",
  tagline:
    "Diplômée en génie logiciel (mention Très Bien), je conçois des applications web de bout en bout : interfaces, API, données et CI/CD.",
  location: "Yaoundé, Cameroun",
  availability: "Ouverte aux postes de développement logiciel full-stack, sur site et à distance, ainsi qu'aux stages rémunérés",
  about: [
    "Diplômée en génie logiciel et développeuse full-stack, je suis passionnée par la conception, le développement et l'intégration de solutions numériques concrètes. Mon expérience couvre le développement frontend, l'intégration backend, les applications pilotées par les données, le développement collaboratif et la résolution de problèmes techniques avec des méthodes de travail structurées.",
    "J'aime intervenir sur tout le cycle de vie du logiciel : comprendre les besoins, concevoir les interfaces, connecter les API, gérer les données, tester les fonctionnalités et améliorer les applications à partir des retours.",
    "Je m'intéresse particulièrement à l'ingénierie full-stack, au développement backend, aux applications web et mobiles, et à la construction de systèmes fiables qui répondent à des besoins réels.",
    "Ce que je préfère, c'est résoudre des problèmes grâce au logiciel. Depuis l'obtention de ma licence, j'analyse chaque situation, je modélise le système et je rédige les documents nécessaires (cahier des charges, cahier d'analyse, cahier technique, modèles de données et documentation d'API), puis je structure l'architecture et j'implémente la solution autour des besoins des utilisateurs.",
    "J'aspire aussi à devenir ingénieure en intelligence artificielle. J'ai une bonne connaissance de Python et les bases de R, et j'apprends actuellement la data science, l'analyse de données et le machine learning (2026).",
    "Chaque projet présenté ici répond à un problème concret dans son contexte. Apprendre en continu et construire, c'est ainsi que j'occupe mon temps libre.",
  ],
  interests: [
    "Ingénierie full-stack",
    "Développement backend",
    "Applications web",
    "Développement mobile",
    "Systèmes fiables et concrets",
    "Data science et ingénierie IA",
  ],
  photo: { ...en.photo, alt: "Portrait de Kana Tsolefack Marie-Agathe" },
};
