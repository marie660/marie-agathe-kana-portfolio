import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Inter, Playfair_Display } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { UiProvider } from "@/components/UiProvider";
import { getContent } from "@/data/content";
import { isLocale, locales } from "@/i18n/config";
import "../globals.css";

// Playfair Display: elegant serif titles. Inter: very legible text, labels and badges.
const display = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  style: ["normal", "italic"],
  display: "swap",
});
const sans = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { profile, ui } = getContent(lang);
  const title = `${profile.name} | ${ui.meta.role}`;
  const description = `${profile.name}: ${profile.tagline} ${ui.meta.basedIn} ${profile.location}.`;
  return {
    metadataBase: new URL(profile.siteUrl),
    title: { default: title, template: `%s | ${profile.name}` },
    description,
    authors: [{ name: profile.name }],
    keywords: ["Full-Stack Developer", "Software Engineer", "React", "Angular", "React Native", "Next.js", "Node.js", "Spring Boot", "Cameroon"],
    alternates: { canonical: `/${lang}`, languages: { en: "/en", fr: "/fr" } },
    openGraph: {
      type: "profile",
      locale: lang === "fr" ? "fr_FR" : "en_US",
      title,
      description,
      images: [{ url: profile.photo.src, width: profile.photo.width, height: profile.photo.height, alt: profile.photo.alt }],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FBF7F1" },
    { media: "(prefers-color-scheme: dark)", color: "#140B08" },
  ],
};

// Applies the saved theme before the first paint, so the page never flashes the wrong colours.
const themeScript = `try{var t=localStorage.getItem("theme");if(t!=="dark"&&t!=="light")t="light";document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme="light"}`;

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const content = getContent(lang);
  return (
    <html lang={lang} data-theme="light" suppressHydrationWarning className={`${display.variable} ${sans.variable} antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <noscript>
          {/* Without JavaScript, show scroll-reveal content immediately. */}
          <style>{".reveal{opacity:1!important;transform:none!important}"}</style>
        </noscript>
      </head>
      <body className="flex min-h-screen flex-col overflow-x-hidden">
        <UiProvider locale={lang} ui={content.ui}>
          <Navbar
            locale={lang}
            navigation={content.navigation}
            name={content.profile.name}
            shortName={content.profile.shortName}
          />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer content={content} />
        </UiProvider>
      </body>
    </html>
  );
}
