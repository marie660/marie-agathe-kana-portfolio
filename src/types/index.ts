/**
 * Shared content types.
 * Every section of the portfolio reads from a file in `src/data/` that follows one of these shapes.
 */

export interface Profile {
  name: string;
  /** Short name used in the navbar and footer. */
  shortName: string;
  headline: string;
  /** One-line positioning statement shown in the hero. */
  tagline: string;
  location: string;
  email: string;
  /** Short list of core technologies shown on the hero portrait card. */
  coreStack: string[];
  /** Short availability badge in the hero. Set to null to hide it. */
  availability: string | null;
  /** Paragraphs for the About section. */
  about: string[];
  /** Interests listed in the About section. */
  interests: string[];
  photo: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  /** Path (inside /public) of the CV served by the "Download CV" button. */
  resumePath: string;
  /** Public URL of the deployed site, used for SEO metadata. */
  siteUrl: string;
}

export type SocialPlatform = "email" | "whatsapp" | "linkedin" | "gitlab" | "github";

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  /** Visible handle or short URL. */
  handle: string;
  /** Set to null while the link is not available yet: it is then shown as "coming soon". */
  href: string | null;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  icon: "layout" | "server" | "database" | "wrench" | "blocks" | "cloud" | "chart" | "sparkles";
  skills: Skill[];
}

export interface Skill {
  name: string;
  /**
   * true when the technology is used in one of the featured projects.
   * This is a factual "used in projects" marker, not a proficiency rating.
   */
  usedInProjects?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  organizationUrl?: string;
  /** Employment type, e.g. "Full-time", "Internship", "Freelance". Leave undefined to hide. */
  type?: string;
  /** Free-text period, e.g. "Jan 2025 – Mar 2026". Leave null until confirmed: nothing is shown. */
  period: string | null;
  location?: string;
  summary?: string;
  highlights: string[];
  technologies?: string[];
  /** Slugs of projects (from projects.ts) to link from this entry. */
  relatedProjects?: string[];
  links?: { label: string; href: string }[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  /** Leave null until confirmed: nothing is shown. */
  period: string | null;
  /** Optional badge, e.g. "In progress". */
  status?: string;
  highlights: { label: string; value: string }[];
}

export interface Fellowship {
  title: string;
  role: string;
  period: string;
  details: string[];
}

export interface Volunteering {
  organization: string;
  description: string;
  period: string;
}

export interface Activities {
  fellowships: Fellowship[];
  volunteering: Volunteering[];
  /** `rating`: self-assessed level out of 5, shown as stars. */
  languages: { name: string; rating: number }[];
}

export interface TrainingPlatform {
  name: string;
  description: string;
}

export interface Training {
  intro: string;
  platforms: TrainingPlatform[];
  focusAreas: string[];
  note: string;
}

export type ProjectStatus = "Live" | "In production" | "Under development";

/**
 * Status of a group of features.
 * - implemented: visible and working in the application
 * - interface: interface built (e.g. running on demo data), back-end integration pending
 * - specified: specified in the requirements document and currently being implemented
 * - planned: planned, not yet built
 * - platform: a capability of the whole platform (not a claim about my individual work)
 */
export type FeatureStatus = "implemented" | "interface" | "specified" | "planned" | "platform";

export interface FeatureGroup {
  title: string;
  items: string[];
  status?: FeatureStatus;
}

export interface ProjectImage {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  /** "promotional" marks official marketing material rather than a raw screenshot. */
  kind?: "screenshot" | "promotional";
}

export interface ProjectLink {
  label: string;
  href: string;
  kind: "live" | "website" | "repository";
}

export interface Project {
  slug: string;
  name: string;
  /** Short subtitle under the name. */
  subtitle: string;
  category: string;
  status: ProjectStatus;
  /** Optional clarification of the status, shown next to the badge. */
  statusNote?: string;
  /** "Team project" or "Individual project" etc. */
  teamContext?: string;
  summary: string;
  problem: string;
  /** Explains where the feature list comes from and how to read it. */
  featuresNote?: string;
  featureGroups: FeatureGroup[];
  contribution: {
    role: string;
    points: string[];
  };
  technologies: string[];
  /** Technologies planned but not yet in use (shown with a dashed outline). */
  plannedTechnologies?: string[];
  /** Clarifies which parts of the stack are confirmed. */
  technologiesNote?: string;
  links: ProjectLink[];
  images: ProjectImage[];
  /** Shown above the gallery, e.g. to explain redactions or the source of images. */
  imagesNote?: string;
  accent: "accent" | "accent2";
}

export interface OtherProject {
  name: string;
  description: string;
  technologies: string[];
  href: string;
  host: "GitLab" | "GitHub";
}

/** A navbar entry. `id` is the page path after the language ("" for the home page). */
export interface NavItem {
  id: string;
  label: string;
}
