import type { NavItem } from "@/types";

/**
 * Navbar pages. `id` is the page path after the language (/en/<id>); "" is the home page.
 * Leadership is shown on the About page.
 */
export const navigation: NavItem[] = [
  { id: "", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];
