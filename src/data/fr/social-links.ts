import type { SocialLink } from "@/types";
import { socialLinks as en } from "../social-links";

const whatsappFr =
  "https://wa.me/237659125688?text=" +
  encodeURIComponent("Bonjour Marie-Agathe, j'ai découvert votre portfolio et j'aimerais vous contacter.");

export const socialLinks: SocialLink[] = en.map((link) => {
  if (link.platform === "email") return { ...link, label: "E-mail" };
  if (link.platform === "whatsapp") return { ...link, href: whatsappFr };
  return link;
});
