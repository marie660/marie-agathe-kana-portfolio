import Link from "next/link";
import { ArrowUp } from "lucide-react";
import type { Content } from "@/data/content";
import { Logo } from "@/components/ui/Logo";
import { SocialIcon } from "./ui/SocialIcon";

export function Footer({ content }: { content: Content }) {
  const { navigation, profile, socialLinks, ui, locale } = content;
  return (
    <footer className="border-t border-line bg-ink-950/60">
      <div className="mx-auto flex max-w-[1800px] flex-col gap-8 px-5 py-12 sm:px-8 lg:px-12 xl:px-16 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="flex items-center gap-3 font-display text-lg font-bold text-fg">
            <Logo className="h-9" />
            {profile.name}
          </p>
          <p className="mt-1 text-sm text-muted">
            {ui.meta.role} · {profile.location}
          </p>
        </div>

        <nav aria-label={ui.footer.nav}>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
            {navigation.map((item) => (
              <li key={item.id}>
                <Link href={item.id ? `/${locale}/${item.id}` : `/${locale}`} className="transition-colors hover:text-fg">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {socialLinks
            .filter((link) => link.href)
            .map((link) => (
              <a
                key={link.platform}
                href={link.href!}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                className="grid size-9 place-items-center rounded-full border border-line text-muted transition-colors hover:border-line-strong hover:text-fg"
              >
                <SocialIcon platform={link.platform} className="size-4" />
              </a>
            ))}
          <a
            href="#main"
            aria-label={ui.footer.backToTop}
            className="ml-2 grid size-9 place-items-center rounded-full bg-ink-800 text-muted transition-colors hover:text-fg"
          >
            <ArrowUp className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="border-t border-line/60 py-5 text-center text-[12px] text-subtle">
        {ui.footer.builtWith.replace("{name}", profile.name)}
      </div>
    </footer>
  );
}
