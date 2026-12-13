import type { OtherProject, Project } from "@/types";

/**
 * Featured projects, in display order.
 * To add a project: copy one object, change the fields, and put screenshots in
 * /public/images/projects/<slug>/. `width` and `height` must be the image's real pixel size.
 */
export const projects: Project[] = [
  // ------------------------------------------------------------------ Medi360
  {
    slug: "medi360",
    name: "Medi360",
    subtitle: "Hospital Management System",
    category: "Healthcare · Full-Stack Web Development",
    status: "In production",
    statusNote: "Commercial product",
    teamContext: "Team project · Emako Tech",
    summary:
      "Medi360 is a comprehensive hospital management system designed to centralize and coordinate hospital operations through a connected digital platform.",
    problem:
      "Hospitals often run on paper files and disconnected tools, so patient records get lost, services go unbilled and departments cannot see each other's work. Medi360 puts every department on the same patient record, on computer, tablet and phone, in French and English.",
    featuresNote:
      "These are the platform's capabilities as documented on the official Medi360 website. They describe the whole product built by the team, not modules I developed individually. My own contribution is listed separately.",
    featureGroups: [
      {
        title: "Patient administration & reception",
        status: "platform",
        items: [
          "Patient records",
          "Appointment management",
          "Emergency management",
          "Admissions",
          "Visitor management",
          "Consent & documents",
          "Consultations & hospital stays",
        ],
      },
      {
        title: "Diagnostics & medication",
        status: "platform",
        items: ["Laboratory", "Radiology", "Blood bank", "Pharmacy", "Safety alerts"],
      },
      {
        title: "Clinical care",
        status: "platform",
        items: [
          "Nursing records",
          "Care plans",
          "Bed & room management",
          "Operating theatre",
          "Sterilization",
          "Intensive care",
          "Wound care",
          "Nutrition",
          "Physiotherapy",
          "Infection control",
        ],
      },
      {
        title: "Specialized services",
        status: "platform",
        items: ["Maternity", "Paediatrics", "Vaccination", "Mental health", "Ophthalmology", "Dental services"],
      },
      {
        title: "Administration",
        status: "platform",
        items: [
          "Billing & insurance",
          "Accounting",
          "Suppliers & inventory",
          "Payroll",
          "Staff directory",
          "Attendance",
          "Staff scheduling",
          "Equipment management",
          "Quality management",
          "Incident reporting",
          "Clinical research",
        ],
      },
      {
        title: "Other capabilities",
        status: "platform",
        items: ["Teleconsultation", "Home care", "Messaging & alerts", "Management dashboards"],
      },
    ],
    contribution: {
      role: "Frontend development & backend integration",
      points: [
        "Developed frontend interfaces with React.js.",
        "Integrated the frontend with Spring Boot backend functionality.",
        "Connected user interfaces to application data through APIs.",
        "Helped improve application workflows.",
        "Worked collaboratively within the development team.",
      ],
    },
    technologies: ["React.js", "Spring Boot", "PostgreSQL", "REST APIs"],
    technologiesNote: "Technologies listed are the ones I worked with on the project.",
    links: [{ label: "Official website", href: "https://medi360-hms.com/fr/quote", kind: "website" }],
    imagesNote: "Official Medi360 promotional material.",
    images: [
      {
        src: "/images/projects/medi360/medi360-operations-overview.webp",
        alt: "Medi360 promotional graphic showing a hospital overview dashboard with bed occupancy, appointments, revenue and department performance",
        caption: "Hospital operations overview: bed board, billing & claims, financial reports, staff scheduling",
        width: 1079,
        height: 946,
        kind: "promotional",
      },
      {
        src: "/images/projects/medi360/medi360-multi-device.webp",
        alt: "Medi360 dashboard, appointments list and patient profile shown on laptop, tablet and phone",
        caption: "Dashboard, appointments and patient profile across laptop, tablet and phone",
        width: 580,
        height: 377,
        kind: "promotional",
      },
      {
        src: "/images/projects/medi360/medi360-maternity-telemedicine.webp",
        alt: "Medi360 promotional graphic for maternity management, telemedicine and home care",
        caption: "Maternity management, telemedicine and home care",
        width: 1079,
        height: 799,
        kind: "promotional",
      },
    ],
    accent: "accent2",
  },

  // ------------------------------------------------------------------ hiSchool
  {
    slug: "hischool",
    name: "hiSchool",
    subtitle: "AI Document Assistant for Schools",
    category: "Education Technology · Web & Mobile Development",
    status: "Live",
    statusNote: "Android app on Google Play · web console",
    teamContext: "Web administration console and Android mobile app",
    summary:
      "hiSchool is a document assistant for schools. The administration uploads its documents (regulations, academic calendars, course material) into secure spaces, and students and staff ask questions in a chat that answers from those documents and cites its sources.",
    problem:
      "School information is scattered across long PDF documents: regulations, calendars, notices. Students struggle to find a precise answer, and the administration answers the same questions again and again. hiSchool centralizes each school's documents and lets everyone ask questions in plain language, with every answer linked to the document and page it comes from.",
    featuresNote: "Identified from the live web console and the Android app.",
    featureGroups: [
      {
        title: "Ask your documents",
        status: "implemented",
        items: [
          "Chat assistant that answers from the school's own documents (RAG)",
          "Every answer cites its source: document and page",
          "Answer quality tracking: sourced, partially sourced, insufficient evidence",
          "Suggested questions and conversation history",
        ],
      },
      {
        title: "Document spaces",
        status: "implemented",
        items: [
          "Upload as many PDFs and images as needed",
          "Access levels per space: private, whole school, targeted groups, public share",
          "Document processing pipeline and search lab",
          "Main language set per space",
        ],
      },
      {
        title: "Multi-school administration",
        status: "implemented",
        items: [
          "Schools, users, roles & permissions, assignments",
          "Invitations, bulk user import and export",
          "Institutional Google sign-in",
          "Email management",
        ],
      },
      {
        title: "Mobile app",
        status: "implemented",
        items: [
          "Home, library, chats and profile",
          "Offline access to synchronized spaces",
          "Saved answers",
          "AR mode: procedure cards overlaid on the camera view",
        ],
      },
      {
        title: "Governance & monitoring",
        status: "implemented",
        items: [
          "Dashboard: questions per day, active users, documents, accounts",
          "Answer review from user feedback (incorrect answer, wrong citation, unauthorized content)",
          "Audit trail",
        ],
      },
      {
        title: "Experience",
        status: "implemented",
        items: ["French and English interface", "Light and dark themes", "Responsive web console"],
      },
    ],
    contribution: {
      // TODO(confirm): your exact role and whether you worked in a team.
      role: "Full-stack development: web console, mobile app & API",
      points: [
        "Built the Angular administration console: schools, users, document spaces, governance.",
        "Built the React Native mobile app: chat, library, offline spaces and AR mode.",
        "Developed the Node.js / Express API connecting both apps to the document assistant.",
        "Published the Android app on Google Play.",
      ],
    },
    technologies: ["React Native", "Angular", "Node.js", "Express.js", "MySQL", "RAG"],
    technologiesNote: "Mobile app with React Native, web console with Angular, API with Node.js / Express and a MySQL database.",
    links: [
      { label: "Open web console", href: "https://emakotech.cloud/", kind: "live" },
      {
        label: "Get it on Google Play",
        href: "https://play.google.com/store/apps/details?id=com.saintjean.hischool",
        kind: "live",
      },
    ],
    imagesNote: "Screenshots from the web console and the Android app. Personal details are blurred.",
    images: [
      {
        src: "/images/projects/hischool/hischool-dashboard.webp",
        alt: "hiSchool administration dashboard with questions asked, daily active users, available documents, accounts and answer quality",
        caption: "Platform dashboard: questions, active users, documents and answer quality",
        width: 1920,
        height: 889,
      },
      {
        src: "/images/projects/hischool/hischool-sign-in.webp",
        alt: "hiSchool sign-in page: 'Your school documents, answered by AI', with an example question about exam dates answered with a cited source",
        caption: "Sign-in: school documents answered by AI, with cited sources",
        width: 1920,
        height: 700,
      },
      {
        src: "/images/projects/hischool/hischool-document-spaces.webp",
        alt: "hiSchool document spaces page with the form to create a space: name, school, main language and access level",
        caption: "Document spaces with access levels",
        width: 1898,
        height: 899,
      },
      {
        src: "/images/projects/hischool/hischool-answer-review-dark.webp",
        alt: "hiSchool answer review page in dark theme, listing user feedback types such as incorrect answer and wrong citation",
        caption: "Answer review from user feedback (dark theme)",
        width: 1920,
        height: 884,
      },
      {
        src: "/images/projects/hischool/hischool-ar-cards.webp",
        alt: "hiSchool augmented-reality cards page with a fire extinguisher procedure card",
        caption: "AR cards: procedures overlaid on the camera view in the mobile app",
        width: 1920,
        height: 895,
      },
      {
        src: "/images/projects/hischool/hischool-mobile-home.webp",
        alt: "hiSchool mobile home screen with a question box, shortcuts to library, search, offline and AR mode",
        caption: "Mobile home: ask a question, library, offline and AR mode",
        width: 720,
        height: 1600,
      },
      {
        src: "/images/projects/hischool/hischool-mobile-ask.webp",
        alt: "hiSchool mobile new conversation screen with suggested questions; answers always cite their sources",
        caption: "New conversation with suggested questions",
        width: 720,
        height: 1600,
      },
      {
        src: "/images/projects/hischool/hischool-mobile-chats.webp",
        alt: "hiSchool mobile chats screen listing recent conversations",
        caption: "Conversation history",
        width: 720,
        height: 1600,
      },
      {
        src: "/images/projects/hischool/hischool-mobile-library.webp",
        alt: "hiSchool mobile library of document spaces published by the school, with offline filter",
        caption: "Library of the school's document spaces",
        width: 720,
        height: 1600,
      },
      {
        src: "/images/projects/hischool/hischool-mobile-profile-dark.webp",
        alt: "hiSchool mobile profile in dark theme with appearance, language and offline storage settings",
        caption: "Profile: theme, language and offline storage",
        width: 720,
        height: 1600,
      },
    ],
    accent: "accent",
  },

  // ------------------------------------------------------------------ Immuhub
  {
    slug: "immuhub",
    name: "Immuhub",
    subtitle: "Immunization Database System",
    category: "Healthcare · Collaborative Full-Stack Development",
    status: "Live",
    teamContext: "Collaborative project with multiple contributors",
    summary:
      "Immuhub is an immunization database application developed to support the management and organization of immunization-related information.",
    problem:
      "Knowing who is due for which dose, keeping vaccine stock under control and reporting coverage all depend on reliable, shared records. Immuhub keeps patient immunization records in one place, with role-based access for health staff, administrators, parents and patients.",
    featuresNote:
      "Identified from the live application and its screenshots. They describe the whole application built by the team; my contribution is listed separately.",
    featureGroups: [
      {
        title: "Access & accounts",
        status: "implemented",
        items: [
          "Sign-in, forgotten-password and password-change flows",
          "Role-based access: Super Admin, Admin, Healthcare Worker, Parent/Guardian, Patient",
          "User administration and password-reset requests",
        ],
      },
      {
        title: "Patients & immunization records",
        status: "implemented",
        items: [
          "Patient registry with search",
          "Patient registration with guardian details and informed consent",
          "Patient profile with immunization history",
          "Upcoming due dates",
        ],
      },
      {
        title: "Dashboards & reporting",
        status: "implemented",
        items: [
          "Role-specific dashboards (doses administered, coverage rate, overdue doses, stock alerts)",
          "Coverage and operational reports, exportable as PDF or CSV",
          "Data exports",
          "Audit log",
        ],
      },
      {
        title: "Vaccines & sites",
        status: "implemented",
        items: [
          "Vaccine catalogue administration",
          "Health site administration",
          "Vaccine inventory with low-stock and near-expiry alerts",
          "Adverse-event reporting queue",
        ],
      },
      {
        title: "Data quality",
        status: "implemented",
        items: [
          "Data-quality checks (incomplete records, inconsistent dates, invalid dose intervals)",
          "Duplicate patient review",
          "Offline data synchronization",
          "Automated dose reminders",
        ],
      },
      {
        title: "Self-service portals",
        status: "implemented",
        items: ["Parent portal for children's records", "Read-only patient record: history and upcoming doses"],
      },
    ],
    contribution: {
      role: "Collaborative frontend & backend development",
      points: [
        "Worked on assigned development issues.",
        "Reviewed feedback and implemented improvements.",
        "Contributed changes through pull requests.",
        "Collaborated with other contributors.",
        "Helped resolve application issues.",
        "Improved frontend and backend functionality.",
      ],
    },
    technologies: ["React Native", "Spring Boot", "PostgreSQL", "REST API", "Vercel"],
    technologiesNote: "Frontend in React Native, Spring Boot API with a PostgreSQL database, deployed on Vercel.",
    links: [{ label: "Open live application", href: "https://immunization-database.vercel.app/", kind: "live" }],
    imagesNote: "Screenshots from the application (Super Admin view).",
    images: [
      {
        src: "/images/projects/immuhub/immuhub-dashboard.webp",
        alt: "Immuhub executive immunization dashboard with registered children, doses administered, upcoming and overdue doses, and a doses-over-time chart",
        caption: "Executive immunization dashboard",
        width: 1440,
        height: 900,
      },
      {
        src: "/images/projects/immuhub/immuhub-patient-registration.webp",
        alt: "Immuhub patient registration form with patient details, parent or guardian, and informed consent sections",
        caption: "Patient registration with guardian and consent details",
        width: 1440,
        height: 900,
      },
      {
        src: "/images/projects/immuhub/immuhub-vaccine-catalog.webp",
        alt: "Immuhub vaccine catalog listing vaccines with target diseases, recommended age, number of doses and minimum interval",
        caption: "Vaccine catalog: target diseases, schedule and dose intervals",
        width: 1440,
        height: 900,
      },
      {
        src: "/images/projects/immuhub/immuhub-inventory.webp",
        alt: "Immuhub vaccine inventory with low-stock and near-expiry alerts per clinic site",
        caption: "Vaccine inventory with low-stock and near-expiry alerts",
        width: 1440,
        height: 900,
      },
      {
        src: "/images/projects/immuhub/immuhub-adverse-events.webp",
        alt: "Immuhub adverse event review queue with reports by status and severity",
        caption: "Adverse event review queue",
        width: 1440,
        height: 900,
      },
      {
        src: "/images/projects/immuhub/immuhub-data-quality.webp",
        alt: "Immuhub data quality page with checks for incomplete records, inconsistent dates, invalid dose intervals and possible duplicates",
        caption: "Automated data-quality checks",
        width: 1440,
        height: 900,
      },
      {
        src: "/images/projects/immuhub/immuhub-offline-sync.webp",
        alt: "Immuhub offline sync page showing doses waiting on the device and records flagged for review",
        caption: "Offline synchronization with conflict review",
        width: 1440,
        height: 900,
      },
      {
        src: "/images/projects/immuhub/immuhub-reports.webp",
        alt: "Immuhub reports page to generate coverage reports by site and date range, exportable as PDF or CSV",
        caption: "Coverage and operational reports (PDF / CSV)",
        width: 1440,
        height: 900,
      },
      {
        src: "/images/projects/immuhub/immuhub-login.webp",
        alt: "Immuhub login page",
        caption: "Sign-in",
        width: 1440,
        height: 900,
      },
    ],
    accent: "accent",
  },

  // ------------------------------------------------------------------ Immo
  {
    slug: "immo",
    name: "Immo",
    subtitle: "Property Management Platform",
    category: "Property Management · SaaS · Full-Stack Development",
    status: "Under development",
    statusNote: "Frontend and backend in development",
    teamContext: "Personal project, designed alongside GamaEdu",
    summary:
      "Immo is a property management application designed to help landlords manage their rental properties, tenants, contracts, billing, and rental operations from a centralized digital platform.",
    problem:
      "Managing rental properties by hand means calculating water and electricity consumption every month, preparing bills and receipts one by one, chasing renters about due dates, and keeping contracts, meter readings and expense proofs organized. Immo provides one reliable source of information that automates billing calculations, documents and payment follow-up, while keeping a traceable history of every financial record.",
    featuresNote:
      "Immo is under development. \"Interface built\" areas are visible in the current build. \"In development\" areas come from the v1.0 requirements specification (functional and technical) and are being implemented across the NestJS backend and the interface. \"Planned\" areas are scheduled after the first release.",
    featureGroups: [
      {
        title: "Current interface",
        status: "interface",
        items: [
          "Portfolio dashboard: occupancy, tenants, outstanding rent and utility balances",
          "Properties, units / rooms and tenants",
          "Contracts, rent management, payments and receipts",
          "Water and electricity bills from meter readings",
          "Expenses, reminders, reports and documents",
          "Staff & permissions",
        ],
      },
      {
        title: "Utility billing engine",
        status: "specified",
        items: [
          "Separate water and electricity modules sharing one calculation service",
          "Previous approved meter index retrieved automatically; readings validated",
          "Consumption × unit price, proportional VAT allocation and transport fee",
          "Server-side decimal arithmetic; calculation snapshots so rate changes never alter past bills",
          "Duplicate-bill prevention; individual and batch bill generation",
        ],
      },
      {
        title: "Payments & receipts",
        status: "specified",
        items: [
          "Monthly rent charges generated from active contracts",
          "Full, partial, advance and multi-period payment allocation",
          "Rent, water and electricity balances tracked separately; deposits kept apart from income",
          "Receipts issued only after a validated payment, with unique numbers (RENT-, WATER-, ELEC-)",
          "Finalized records are reversed with a reason, never silently edited or deleted",
        ],
      },
      {
        title: "Automatic reminder engine",
        status: "specified",
        items: [
          "Scheduler + queue worker for rent, water, electricity and contract-expiry reminders",
          "Configurable schedule (e.g. 7 and 3 days before, due date, 3 and 7 days overdue)",
          "Channel adapters: in-app, email, SMS, WhatsApp Business",
          "Idempotent jobs, retries and delivery logs; no duplicate messages",
          "Paid charges stop reminders; partial payments remind only the remaining balance",
        ],
      },
      {
        title: "Contracts & documents",
        status: "specified",
        items: [
          "Contracts from templates, with lifecycle statuses and signed-copy archive",
          "Renewals and amendments create new versions; the signed original is preserved",
          "PDF bills, receipts, contracts and reports; batch ZIP downloads",
          "SHA-256 file hashes and QR verification codes",
          "Private storage, expiring/revocable share links and WhatsApp sharing",
        ],
      },
      {
        title: "Security, reporting & architecture",
        status: "specified",
        items: [
          "Roles: landlord/admin, accountant, property manager, bill collector, custom staff",
          "Granular permissions (view, create, issue, cancel, approve, export, share) and full audit trail",
          "Dashboard and reports (income, arrears, expenses, cash flow) with PDF/Excel export",
          "Modular-monolith REST API with an organization-scoped data model, ready for multi-landlord SaaS",
          "Scheduled backups with restore tests",
        ],
      },
      {
        title: "After the first release",
        status: "planned",
        items: [
          "Renter self-service portal",
          "Online payments and mobile-money / bank reconciliation",
          "Electronic signatures",
          "SaaS onboarding and subscription plans",
          "Maintenance requests and inspections",
        ],
      },
    ],
    contribution: {
      role: "Product design, requirements & full-stack development",
      points: [
        "Defined the requirements specification (v1.0): modules, user roles, billing formulas, reminder engine, data model and REST API.",
        "Designed and built the interface: dashboard, properties, tenants, contracts, billing and reports.",
        "Modelled properties, units, renters, contracts, meter readings, bills, payments, receipts and expenses.",
      ],
    },
    technologies: ["Next.js", "React", "TypeScript", "NestJS", "PostgreSQL", "Prisma", "Redis + BullMQ", "Docker"],
    technologiesNote:
      "Frontend in Next.js / React with TypeScript; backend API in NestJS with PostgreSQL (Prisma), Redis + BullMQ job queues, containerized with Docker.",
    links: [],
    imagesNote: "Screenshots from the current build, using demo data.",
    images: [
      {
        src: "/images/projects/immo/immo-dashboard.webp",
        alt: "Immo portfolio overview dashboard with totals for properties, occupied and vacant units, tenants, and outstanding rent, water and electricity balances",
        caption: "Portfolio overview: occupancy, tenants and outstanding balances",
        width: 1920,
        height: 895,
      },
      {
        src: "/images/projects/immo/immo-properties.webp",
        alt: "Immo properties page listing buildings with units, occupancy and expected monthly rent",
        caption: "Properties with units, occupancy and expected rent",
        width: 1919,
        height: 893,
      },
      {
        src: "/images/projects/immo/immo-water-bills.webp",
        alt: "Immo water bills page with meter readings, consumption, totals, balances, due dates and payment status per tenant",
        caption: "Water bills calculated from meter readings, per unit",
        width: 1881,
        height: 886,
      },
      {
        src: "/images/projects/immo/immo-reports.webp",
        alt: "Immo reports page with income received, expenses, net result, rent collection rate and charts",
        caption: "Reports: income, expenses and rent collection rate",
        width: 1920,
        height: 888,
      },
    ],
    accent: "accent",
  },

  // ------------------------------------------------------------------ GamaEdu
  {
    slug: "gamaedu",
    name: "GamaEdu",
    subtitle: "Digital Management Platform",
    category: "Education Technology · Full-Stack Web Development",
    status: "Live",
    statusNote: "In use at GamaEdu Tutoring Center",
    teamContext: "Built for my own organization",
    summary:
      "A digital management platform developed to run GamaEdu Tutoring Center: students take exams in the app and get them marked automatically, courses and learning resources are shared in one place, and the office manages classes, attendance, timetables and tuition.",
    problem:
      "As the founder of GamaEdu, I needed one place to organize students, tutors, attendance, timetables, coursework, exams and tuition. I built a single workspace where students, tutors and the office each get the tools they need, on desktop and phone.",
    featuresNote: "Functional areas of the platform as used at the center.",
    featureGroups: [
      {
        title: "Exams & automatic marking",
        status: "implemented",
        items: [
          "Students take MCQ exams directly in the app",
          "Automatic marking, with results sent to students",
          "Drafts, published exams and monthly assessments",
          "Submissions and marks tracked per exam",
        ],
      },
      {
        title: "Courses & shared resources",
        status: "implemented",
        items: [
          "Courses organized by chapters (syllabus), released to class sessions",
          "Notes and resources shared in the app: images, PDF and Excel (students can view them but never download)",
          "Interactive HTML lessons with built-in revision tests",
          "Tutors can be allowed to contribute material per subject",
          "Notes can be turned into assignments",
        ],
      },
      {
        title: "Academics",
        status: "implemented",
        items: [
          "Classes per academic year (Ordinary and Advanced Level, Arts and Science)",
          "Subjects with monthly fees, theory and practicals",
          "Rooms with seating capacity",
          "Exams & results per student",
        ],
      },
      {
        title: "People",
        status: "implemented",
        items: [
          "Student management",
          "Tutor management",
          "User accounts with roles (founder, administrators, tutors, students)",
          "User import & export",
        ],
      },
      {
        title: "Organization",
        status: "implemented",
        items: [
          "Weekly timetable scheduling by class",
          "Attendance tracking with absence justification",
          "Messages & notifications",
        ],
      },
      {
        title: "Administration & finance",
        status: "implemented",
        items: [
          "Tuition payments, deadlines & waivers",
          "Payroll for staff and tutors",
          "Analytics: revenue, active students and tutors, average exam score, students by class",
        ],
      },
      {
        title: "Access",
        status: "implemented",
        items: ["Installable on desktop and phone", "WhatsApp updates for parents"],
      },
    ],
    contribution: {
      role: "Founder: needs analysis, design & full-stack development",
      points: [
        "Identified the operational needs of the tutoring center.",
        "Designed role-specific workspaces for students, tutors and administrators.",
        "Built online exams with automatic marking and the course and resource sharing system.",
        "Developed the platform and put it into daily use at the center.",
      ],
    },
    technologies: ["React.js", "PostgreSQL", "Recharts"],
    technologiesNote: "React.js frontend with a PostgreSQL database.",
    links: [
      { label: "Visit platform", href: "https://gamaedu.medi360-hms.com/", kind: "live" },
      { label: "GamaEdu on LinkedIn", href: "https://www.linkedin.com/company/gamaedu-tutoring-center/", kind: "website" },
      { label: "GamaEdu on Facebook", href: "https://www.facebook.com/profile.php?id=61594461024088", kind: "website" },
    ],
    imagesNote: "Screenshots from the live platform. Names of students and tutors are blurred for privacy.",
    images: [
      {
        src: "/images/projects/gamaedu/gamaedu-sign-in.webp",
        alt: "GamaEdu sign-in page with username and login code fields and the tutoring center's learner, tutor and subject counts",
        caption: "Sign-in: one workspace for students, tutors and the office",
        width: 1919,
        height: 974,
      },
      {
        src: "/images/projects/gamaedu/gamaedu-student-dashboard.webp",
        alt: "GamaEdu student dashboard with courses, assignments, attendance and balance due",
        caption: "Student dashboard: courses, assignments, attendance and payments",
        width: 1920,
        height: 974,
      },
      {
        src: "/images/projects/gamaedu/gamaedu-mobile-exams.webp",
        alt: "GamaEdu mobile exams page listing published MCQ exams with submissions, marks and results sent",
        caption: "Online MCQ exams: marked automatically, results sent to students",
        width: 720,
        height: 1600,
      },
      {
        src: "/images/projects/gamaedu/gamaedu-mobile-interactive-lesson.webp",
        alt: "GamaEdu interactive Geography revision lesson opened in the app, with parts and a 10-question MCQ test",
        caption: "Interactive lesson with built-in revision test",
        width: 720,
        height: 1600,
      },
      {
        src: "/images/projects/gamaedu/gamaedu-mobile-course-chapters.webp",
        alt: "GamaEdu Geography course with syllabus chapters released to a session and notes shared as view-only files",
        caption: "Course chapters and shared notes (view-only)",
        width: 720,
        height: 1600,
      },
      {
        src: "/images/projects/gamaedu/gamaedu-mobile-subjects.webp",
        alt: "GamaEdu subjects list with class level, monthly fee and theory or practicals",
        caption: "Subjects with monthly fees, theory and practicals",
        width: 720,
        height: 1600,
      },
      {
        src: "/images/projects/gamaedu/gamaedu-mobile-classes.webp",
        alt: "GamaEdu classes for the 2025/2026 academic year with number of subjects and students",
        caption: "Classes per academic year",
        width: 720,
        height: 1600,
      },
      {
        src: "/images/projects/gamaedu/gamaedu-mobile-admin-dashboard.webp",
        alt: "GamaEdu mobile administrator dashboard showing revenue, total users, students and tutors",
        caption: "Founder dashboard on mobile",
        width: 720,
        height: 1466,
      },
      {
        src: "/images/projects/gamaedu/gamaedu-mobile-users.webp",
        alt: "GamaEdu mobile users page with filters, import, export and add-user actions",
        caption: "User management: students, tutors and staff",
        width: 720,
        height: 1466,
      },
      {
        src: "/images/projects/gamaedu/gamaedu-mobile-timetable.webp",
        alt: "GamaEdu mobile weekly timetable with a scheduled economics session",
        caption: "Weekly timetable scheduling",
        width: 720,
        height: 1466,
      },
      {
        src: "/images/projects/gamaedu/gamaedu-mobile-payments.webp",
        alt: "GamaEdu mobile payments page with collected, outstanding, past-deadline and waived totals",
        caption: "Tuition payments and deadlines",
        width: 720,
        height: 1466,
      },
      {
        src: "/images/projects/gamaedu/gamaedu-mobile-courses.webp",
        alt: "GamaEdu mobile courses list with ICT, Geography and History courses and chapters",
        caption: "Courses organized by chapters",
        width: 720,
        height: 1466,
      },
      {
        src: "/images/projects/gamaedu/gamaedu-mobile-navigation.webp",
        alt: "GamaEdu mobile navigation menu with dashboard, messages, courses, exams, timetable, attendance, subjects, classes, users and admins",
        caption: "Navigation across learning, academics, people and finance",
        width: 720,
        height: 1350,
      },
    ],
    accent: "accent2",
  },
];

/**
 * Smaller projects from GitLab / GitHub.
 * Empty on purpose: add a repository only after checking it is yours to share
 * and contains no secrets, credentials or client-owned code.
 */
export const otherProjects: OtherProject[] = [];
