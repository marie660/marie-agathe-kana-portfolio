import type { Activities } from "@/types";

/** Leadership, fellowship, volunteering and languages. Source: CV. */
export const activities: Activities = {
  fellowships: [
    {
      title: "Jim Leech Mastercard Foundation Fellowship on Entrepreneurship",
      role: "Fellow (laureate)",
      period: "2025 – 2026",
      details: [
        "Completed the Explore and Ignite phases (completion badges).",
        "Ongoing participation in the programme's sessions and virtual meetings.",
      ],
    },
  ],
  volunteering: [
    {
      organization: "Tic Summit Alumni Program (ENSPY)",
      description: "Volunteer mentor for secondary-school students working on technology projects.",
      period: "2024 – Present",
    },
    {
      organization: "World Cleanup Day · Let's Do It Association",
      description: "Annual clean-up operations and environmental awareness campaigns.",
      period: "2023 – Present",
    },
    {
      organization: "Mboa Hub Environmental Initiative",
      description: "Volunteer for environmental protection.",
      period: "2024 – Present",
    },
    {
      organization: "Talent House Speakers",
      description: "Public speaking and communication training.",
      period: "2024 – Present",
    },
    {
      organization: "Open Dreams Community (Aviva Day) · AEFS",
      description: "Supporting underprivileged children and youth education.",
      period: "Occasional volunteering",
    },
    {
      organization: "Cameroon International Tech Summit (CITS)",
      description: "Participant.",
      period: "2024",
    },
  ],
  languages: [
    { name: "English", level: "Bilingual" },
    { name: "French", level: "Bilingual" },
  ],
};
