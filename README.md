# Kana Tsolefack Marie-Agathe: Developer Portfolio

<p align="center">
  <img src="public/brand/logo-kt.png" alt="KT logo" width="220" />
</p>

Personal portfolio of **Kana Tsolefack Marie-Agathe**, Software Engineering graduate (First-Class Honours) and
full-stack developer based in Yaoundé, Cameroon, and aspiring data scientist and AI engineer.

The site presents my projects, skills, professional experience, education and contact details. It is bilingual
(English / French), has light and dark themes, and works on desktop and mobile.

## Featured projects

| Project | Description |
| --- | --- |
| **Medi360** | Hospital management system that centralizes and coordinates hospital operations on one connected platform. |
| **hiSchool** | AI document assistant for schools: the administration uploads its documents, and students and staff ask questions in a chat that answers from them (web console and Android app). |
| **Immuhub** | Immunization database system for managing patient immunization records, vaccine stock and coverage reporting. |
| **Immo** | Property management application for landlords: properties, tenants, contracts, billing and rental operations. |
| **GamaEdu** | Management platform for my tutoring center: online exams with automatic marking, shared courses and resources, timetables, attendance and tuition. |

Each project has its own page with screenshots, the problem it addresses, my contribution and its main features.

## Features

- Multi-page site: Home, About, Skills, Experience, Projects (with a page per project), Education and Contact
- English and French versions of every page (`/en/...` and `/fr/...`)
- Light and dark themes, remembered between visits
- Responsive layout for phones, tablets and desktops
- Screenshot galleries with a full-screen viewer
- Contact by email, WhatsApp, LinkedIn, GitHub and GitLab
- Statically generated pages for fast loading and good SEO

## Technologies

- [Next.js](https://nextjs.org/) 16 (App Router) and [React](https://react.dev/) 19
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) 4
- [Lucide](https://lucide.dev/) icons
- Google Fonts through `next/font`: Playfair Display and Inter
- ESLint

## Getting started

Requirements: [Node.js](https://nodejs.org/) 20.9 or newer and npm.

```bash
git clone https://github.com/marie660/marie-agathe-kana-portfolio.git
cd marie-agathe-kana-portfolio
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000). The site opens on the English version (`/en`).

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server (also reachable from other devices on the local network) |
| `npm run build` | Create an optimized production build (includes type checking) |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Project structure

```text
src/
  app/
    [lang]/            Pages for each language: home, about, skills, experience,
                       projects, projects/[slug], education, contact
    globals.css        Theme colours (light and dark), fonts and shared styles
  components/          Page sections (Hero, Skills, Experience, Projects, Contact, ...)
    projects/          Project pages: gallery, viewer, case study, links
    ui/                Small shared components (section, tags, icons, logo)
  data/                Site content in English (profile, skills, experience, projects, ...)
    fr/                French text for the same content
  i18n/                Supported languages and interface text
  types/               TypeScript types for the content
  lib/                 Helpers
public/
  brand/               Logo files
  images/              Profile photo and project screenshots
  documents/           CV (resume.pdf)
```

All content lives in typed data files in `src/data/`, separate from the components, so the site can be updated
without changing the interface code.

## Privacy

Project screenshots were prepared for publication: names, email addresses and other personal data of users,
students and staff were blurred or cropped, and screens showing such data were left out.

## License

© Kana Tsolefack Marie-Agathe. All rights reserved. The code, text, photographs, screenshots and logo in this
repository may not be reused without permission.
