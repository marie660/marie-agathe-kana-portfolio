import type { Training } from "@/types";

/** French version of src/data/training.ts. */
export const training: Training = {
  intro: "En parallèle de mes études, je continue à développer mes compétences en autoformation sur des plateformes en ligne.",
  platforms: [
    { name: "freeCodeCamp", description: "Cursus pratique de développement web, basé sur des projets." },
    { name: "Coursera", description: "Cours universitaires et professionnels en informatique et en logiciel." },
    { name: "Udemy", description: "Cours vidéo pratiques axés sur les technologies." },
    { name: "Programiz", description: "Bases de la programmation et pratique des langages." },
    {
      name: "Autres ressources en ligne",
      description: "Documentation officielle, tutoriels et communautés de développeurs.",
    },
  ],
  focusAreas: [
    "Développement web",
    "JavaScript et TypeScript",
    "Frameworks frontend",
    "Java et développement backend",
    "Bases de données et SQL",
    "Bonnes pratiques du génie logiciel",
  ],
  note: "L'apprentissage continue : certains cours sont terminés, d'autres encore en cours.",
};
