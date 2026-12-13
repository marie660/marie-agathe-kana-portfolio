import { Mail } from "lucide-react";
import type { SocialPlatform } from "@/types";
import { GithubIcon, GitlabIcon, LinkedinIcon, WhatsappIcon } from "./BrandIcons";

export function SocialIcon({ platform, className }: { platform: SocialPlatform; className?: string }) {
  switch (platform) {
    case "whatsapp":
      return <WhatsappIcon className={className} />;
    case "linkedin":
      return <LinkedinIcon className={className} />;
    case "github":
      return <GithubIcon className={className} />;
    case "gitlab":
      return <GitlabIcon className={className} />;
    default:
      return <Mail className={className} aria-hidden="true" />;
  }
}
