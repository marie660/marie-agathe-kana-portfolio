import type { EducationItem } from "@/types";

/**
 * Academic background, most recent first. Source: CV.
 * Items with `highlights` are shown as large cards; the others as compact rows.
 */
export const education: EducationItem[] = [
  {
    id: "siantou-bsc",
    degree: "Bachelor's Degree in Software Engineering (Professional B-Tech)",
    institution: "Siantou University Institute, Higher School of Technology and Industry",
    location: "Yaoundé, Cameroon",
    period: "2022 – 2025",
    highlights: [
      { label: "Classification", value: "First-Class Honours" },
      { label: "GPA", value: "3.75 / 4.00" },
      { label: "Duration", value: "Three-year programme" },
      { label: "Language of instruction", value: "English" },
    ],
  },
  {
    id: "prep",
    degree: "Preparatory Year for Engineering School Entrance Exams",
    institution: "Intelligentsia Corporation",
    location: "Yaoundé, Cameroon",
    period: "2021 – 2022",
    highlights: [],
  },
  {
    id: "gce",
    degree: "GCE Advanced Level (2021) · GCE Ordinary Level (2019)",
    institution: "GBHS Yaoundé · Cameroon GCE Board",
    location: "Yaoundé, Cameroon",
    period: "2019 – 2021",
    highlights: [],
  },
];
