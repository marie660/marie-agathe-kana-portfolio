import type { SocialLink } from "@/types";
import { gmailCompose } from "@/lib/utils";

/**
 * Contact and profile links (hero, contact section, footer).
 * A link with `href: null` is shown as "coming soon".
 */
export const socialLinks: SocialLink[] = [
  {
    platform: "email",
    label: "Email",
    handle: "kanaagathe7@gmail.com",
    // Opens a new email in Gmail on the web: works on any device, even without an email app installed.
    // The contact page also offers "open in my email app" (mailto) and "copy address".
    href: gmailCompose("kanaagathe7@gmail.com"),
  },
  {
    platform: "whatsapp",
    label: "WhatsApp",
    handle: "+237 659 125 688",
    // Opens a WhatsApp chat (app or web) with a ready-to-send greeting.
    href: "https://wa.me/237659125688?text=" + encodeURIComponent("Hello Marie-Agathe, I found your portfolio and would like to get in touch."),
  },
  {
    platform: "linkedin",
    label: "LinkedIn",
    handle: "in/marie-agathe-kana",
    href: "https://www.linkedin.com/in/marie-agathe-kana-58a56b286",
  },
  {
    platform: "github",
    label: "GitHub",
    handle: "github.com/marie660",
    href: "https://github.com/marie660",
  },
  {
    platform: "gitlab",
    label: "GitLab",
    handle: "gitlab.com/marie660",
    href: "https://gitlab.com/marie660/",
  },
];
