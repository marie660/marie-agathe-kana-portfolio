import type { EducationItem } from "@/types";

/** French version of src/data/education.ts. */
export const education: EducationItem[] = [
  {
    id: "siantou-bsc",
    degree: "Licence professionnelle en génie logiciel (B-Tech)",
    institution: "Institut Universitaire Siantou, École Supérieure de Technologie et d'Industrie",
    location: "Yaoundé, Cameroun",
    period: "2022 – 2025",
    highlights: [
      { label: "Mention", value: "Très Bien (First-Class Honours)" },
      { label: "Moyenne (GPA)", value: "3,75 / 4,00" },
      { label: "Durée", value: "Programme de trois ans" },
      { label: "Langue d'enseignement", value: "Anglais" },
    ],
  },
  {
    id: "prep",
    degree: "Année préparatoire aux concours d'entrée en écoles d'ingénieurs",
    institution: "Intelligentsia Corporation",
    location: "Yaoundé, Cameroun",
    period: "2021 – 2022",
    highlights: [],
  },
  {
    id: "gce",
    degree: "GCE Advanced Level (2021) · GCE Ordinary Level (2019)",
    institution: "GBHS Yaoundé · Cameroon GCE Board",
    location: "Yaoundé, Cameroun",
    period: "2019 – 2021",
    highlights: [],
  },
];
