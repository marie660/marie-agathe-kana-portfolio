import type { Training } from "@/types";

/**
 * Training & professional development.
 * No certificate names, credential IDs or verification links are listed on purpose:
 * add one only if you can link to a verifiable credential.
 */
export const training: Training = {
  intro:
    "Alongside my degree, I keep building my skills through self-directed learning on online platforms.",
  platforms: [
    {
      name: "freeCodeCamp",
      description: "Hands-on, project-based web development curriculum.",
    },
    {
      name: "Coursera",
      description: "University and industry courses in computing and software.",
    },
    {
      name: "Udemy",
      description: "Practical, technology-focused video courses.",
    },
    {
      name: "Programiz",
      description: "Programming fundamentals and language practice.",
    },
    {
      name: "Other online resources",
      description: "Official documentation, tutorials and developer communities.",
    },
  ],
  // TODO(confirm): adjust to the subjects you actually studied.
  focusAreas: [
    "Web development",
    "JavaScript & TypeScript",
    "Frontend frameworks",
    "Java & backend development",
    "Databases & SQL",
    "Software engineering practices",
  ],
  note: "Learning is ongoing. Some courses are completed and others are still in progress.",
};
