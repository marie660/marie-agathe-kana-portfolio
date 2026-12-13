import { ArrowUpRight, MapPin, MailOpen } from "lucide-react";
import type { Content } from "@/data/content";
import { ContactForm } from "./ContactForm";
import { CopyEmailButton } from "./CopyEmailButton";
import { SocialIcon } from "./ui/SocialIcon";
import { Section } from "./ui/Section";
import { Reveal } from "./ui/Reveal";

export function Contact({ content }: { content: Content }) {
  const { profile, socialLinks, ui } = content;
  return (
    <Section
      id="contact"
      eyebrow={ui.contact.eyebrow}
      title={
        <>
          {ui.contact.title} <span className="text-gradient">{ui.contact.titleAccent}</span>
        </>
      }
      description={`${profile.availability ? `${profile.availability}. ` : ""}${ui.contact.quickest}`}
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
        <Reveal className="space-y-4">
          <ul className="space-y-3">
            {socialLinks.map((link) => {
              const content = (
                <>
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-line bg-ink-900 text-fg">
                    <SocialIcon platform={link.platform} className="size-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13px] text-subtle">{link.label}</span>
                    <span className="block truncate text-[15px] text-fg">{link.handle}</span>
                  </span>
                </>
              );
              return (
                <li key={link.platform}>
                  {link.href ? (
                    <div className="card card-hover flex items-center gap-4 p-4">
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex min-w-0 flex-1 items-center gap-4"
                      >
                        {content}
                        <ArrowUpRight className="size-4 shrink-0 text-subtle" aria-hidden="true" />
                      </a>
                      {link.platform === "email" ? (
                        <>
                          <a
                            href={`mailto:${profile.email}`}
                            className="grid size-9 shrink-0 place-items-center rounded-full border border-line text-subtle transition-colors hover:border-line-strong hover:text-fg"
                            aria-label={ui.contact.openMailApp}
                            title={ui.contact.openMailApp}
                          >
                            <MailOpen className="size-4" aria-hidden="true" />
                          </a>
                          <CopyEmailButton email={profile.email} />
                        </>
                      ) : null}
                    </div>
                  ) : (
                    <div className="flex items-center gap-4 rounded-[1.25rem] border border-dashed border-line-strong p-4 opacity-70">
                      {content}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
          <p className="flex items-center gap-2 px-1 pt-2 text-sm text-muted">
            <MapPin className="size-4 text-accent2" aria-hidden="true" />
            {profile.location}
          </p>
        </Reveal>

        <Reveal delay={100}>
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  );
}
