import type { Locale } from "@/i18n/config";
import { ui } from "@/i18n/ui";
import { activities } from "./activities";
import { education } from "./education";
import { experience } from "./experience";
import { navigation } from "./navigation";
import { profile } from "./profile";
import { otherProjects, projects } from "./projects";
import { skillCategories } from "./skills";
import { socialLinks } from "./social-links";
import { training } from "./training";
import * as fr from "./fr";

/** All portfolio content for one language. English lives in src/data, French in src/data/fr. */
const content = {
  en: {
    activities,
    education,
    experience,
    navigation,
    profile,
    projects,
    otherProjects,
    skillCategories,
    socialLinks,
    training,
  },
  fr,
};

export type Content = (typeof content)["en"] & { ui: (typeof ui)["en"]; locale: Locale };

export function getContent(locale: Locale): Content {
  return { ...content[locale], ui: ui[locale], locale };
}
