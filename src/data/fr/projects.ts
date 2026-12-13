import type { OtherProject, Project } from "@/types";
import { otherProjects as enOther, projects as en } from "../projects";

/**
 * French text for src/data/projects.ts, matched by slug.
 * Structure (status, links, technologies, image files) comes from the English file:
 * feature groups, links and images are translated in the same order.
 */
type ProjectText = Pick<Project, "subtitle" | "category" | "summary" | "problem"> &
  Partial<Pick<Project, "statusNote" | "teamContext" | "featuresNote" | "technologiesNote" | "imagesNote">> & {
    featureGroups: { title: string; items: string[] }[];
    contribution: Project["contribution"];
    links?: string[];
    images: { alt: string; caption: string }[];
  };

const text: Record<string, ProjectText> = {
  medi360: {
    subtitle: "Système de gestion hospitalière",
    category: "Santé · Développement web full-stack",
    statusNote: "Produit commercial",
    teamContext: "Projet d'équipe · Emako Tech",
    summary:
      "Medi360 est un système complet de gestion hospitalière qui centralise et coordonne les activités d'un hôpital sur une plateforme numérique connectée.",
    problem:
      "Beaucoup d'hôpitaux fonctionnent encore avec des dossiers papier et des outils isolés : les dossiers patients se perdent, des prestations ne sont pas facturées et les services ne voient pas le travail des autres. Medi360 réunit tous les services autour du même dossier patient, sur ordinateur, tablette et téléphone, en français et en anglais.",
    featuresNote:
      "Ces fonctionnalités sont celles de la plateforme telles que décrites sur le site officiel de Medi360. Elles décrivent l'ensemble du produit réalisé par l'équipe, et non des modules que j'ai développés seule. Ma contribution est détaillée séparément.",
    featureGroups: [
      {
        title: "Administration des patients et accueil",
        items: [
          "Dossiers patients",
          "Gestion des rendez-vous",
          "Gestion des urgences",
          "Admissions",
          "Gestion des visiteurs",
          "Consentements et documents",
          "Consultations et hospitalisations",
        ],
      },
      {
        title: "Diagnostic et médicaments",
        items: ["Laboratoire", "Radiologie", "Banque de sang", "Pharmacie", "Alertes de sécurité"],
      },
      {
        title: "Soins cliniques",
        items: [
          "Dossiers de soins infirmiers",
          "Plans de soins",
          "Gestion des lits et chambres",
          "Bloc opératoire",
          "Stérilisation",
          "Soins intensifs",
          "Soins des plaies",
          "Nutrition",
          "Kinésithérapie",
          "Contrôle des infections",
        ],
      },
      {
        title: "Services spécialisés",
        items: ["Maternité", "Pédiatrie", "Vaccination", "Santé mentale", "Ophtalmologie", "Soins dentaires"],
      },
      {
        title: "Administration",
        items: [
          "Facturation et assurances",
          "Comptabilité",
          "Fournisseurs et stocks",
          "Paie",
          "Annuaire du personnel",
          "Présences",
          "Planning du personnel",
          "Gestion des équipements",
          "Gestion de la qualité",
          "Déclaration d'incidents",
          "Recherche clinique",
        ],
      },
      {
        title: "Autres fonctionnalités",
        items: ["Téléconsultation", "Soins à domicile", "Messagerie et alertes", "Tableaux de bord de pilotage"],
      },
    ],
    contribution: {
      role: "Développement frontend et intégration backend",
      points: [
        "Développement d'interfaces frontend avec React.js.",
        "Intégration du frontend aux fonctionnalités backend Spring Boot.",
        "Connexion des interfaces aux données de l'application via des API.",
        "Amélioration des parcours de l'application.",
        "Travail collaboratif au sein de l'équipe de développement.",
      ],
    },
    technologiesNote: "Les technologies indiquées sont celles avec lesquelles j'ai travaillé sur le projet.",
    links: ["Site officiel"],
    imagesNote: "Visuels promotionnels officiels de Medi360.",
    images: [
      {
        alt: "Visuel promotionnel Medi360 montrant un tableau de bord hospitalier : occupation des lits, rendez-vous, revenus et performance des services",
        caption: "Vue d'ensemble de l'hôpital : lits, facturation, rapports financiers, planning du personnel",
      },
      {
        alt: "Tableau de bord, liste des rendez-vous et profil patient Medi360 sur ordinateur, tablette et téléphone",
        caption: "Tableau de bord, rendez-vous et profil patient sur ordinateur, tablette et téléphone",
      },
      {
        alt: "Visuel promotionnel Medi360 pour la maternité, la télémédecine et les soins à domicile",
        caption: "Maternité, télémédecine et soins à domicile",
      },
    ],
  },

  hischool: {
    subtitle: "Assistant documentaire IA pour les écoles",
    category: "Technologies éducatives · Développement web et mobile",
    statusNote: "Application Android sur Google Play · console web",
    teamContext: "Console d'administration web et application mobile Android",
    summary:
      "hiSchool est un assistant documentaire pour les écoles. L'administration dépose ses documents (règlements, calendriers académiques, supports de cours) dans des espaces sécurisés, et les élèves et le personnel posent leurs questions dans un chat qui répond à partir de ces documents en citant ses sources.",
    problem:
      "Les informations d'une école sont dispersées dans de longs documents PDF : règlements, calendriers, notes de service. Les élèves peinent à trouver une réponse précise et l'administration répond sans cesse aux mêmes questions. hiSchool centralise les documents de chaque école et permet à chacun de poser ses questions en langage naturel, chaque réponse étant reliée au document et à la page d'où elle provient.",
    featuresNote: "Identifiées à partir de la console web en ligne et de l'application Android.",
    featureGroups: [
      {
        title: "Interroger ses documents",
        items: [
          "Assistant conversationnel qui répond à partir des documents de l'école (RAG)",
          "Chaque réponse cite sa source : document et page",
          "Suivi de la qualité des réponses : sourcée, partiellement sourcée, preuves insuffisantes",
          "Questions suggérées et historique des conversations",
        ],
      },
      {
        title: "Espaces documentaires",
        items: [
          "Import d'autant de PDF et d'images que nécessaire",
          "Niveaux d'accès par espace : privé, toute l'école, groupes ciblés, partage public",
          "Chaîne de traitement des documents et laboratoire de recherche",
          "Langue principale définie par espace",
        ],
      },
      {
        title: "Administration multi-écoles",
        items: [
          "Écoles, utilisateurs, rôles et permissions, affectations",
          "Invitations, import et export d'utilisateurs en masse",
          "Connexion avec le compte Google institutionnel",
          "Gestion des e-mails",
        ],
      },
      {
        title: "Application mobile",
        items: [
          "Accueil, bibliothèque, conversations et profil",
          "Consultation hors ligne des espaces synchronisés",
          "Réponses enregistrées",
          "Mode RA : fiches de procédure superposées à la vue caméra",
        ],
      },
      {
        title: "Gouvernance et suivi",
        items: [
          "Tableau de bord : questions par jour, utilisateurs actifs, documents, comptes",
          "Revue des réponses signalées (réponse incorrecte, mauvaise citation, contenu non autorisé)",
          "Journal d'audit",
        ],
      },
      {
        title: "Expérience",
        items: ["Interface en français et en anglais", "Thèmes clair et sombre", "Console web responsive"],
      },
    ],
    contribution: {
      role: "Développement full-stack : console web, application mobile et API",
      points: [
        "Réalisation de la console d'administration Angular : écoles, utilisateurs, espaces documentaires, gouvernance.",
        "Réalisation de l'application mobile React Native : chat, bibliothèque, espaces hors ligne et mode RA.",
        "Développement de l'API Node.js / Express qui relie les deux applications à l'assistant documentaire.",
        "Publication de l'application Android sur Google Play.",
      ],
    },
    technologiesNote:
      "Application mobile en React Native, console web en Angular, API en Node.js / Express avec une base de données MySQL.",
    links: ["Ouvrir la console web", "Disponible sur Google Play"],
    imagesNote: "Captures de la console web et de l'application Android. Les informations personnelles sont floutées.",
    images: [
      {
        alt: "Tableau de bord d'administration hiSchool : questions posées, utilisateurs actifs, documents disponibles, comptes et qualité des réponses",
        caption: "Tableau de bord : questions, utilisateurs actifs, documents et qualité des réponses",
      },
      {
        alt: "Page de connexion hiSchool : « Vos documents scolaires, répondus par l'IA », avec une question sur les dates d'examen et sa réponse sourcée",
        caption: "Connexion : les documents de l'école, répondus par l'IA avec sources",
      },
      {
        alt: "Page des espaces documentaires hiSchool avec le formulaire de création : nom, école, langue principale et confidentialité",
        caption: "Espaces documentaires et niveaux d'accès",
      },
      {
        alt: "Page de revue des réponses hiSchool en thème sombre, avec les types de signalement : réponse incorrecte, mauvaise citation",
        caption: "Revue des réponses signalées (thème sombre)",
      },
      {
        alt: "Page des fiches de réalité augmentée hiSchool avec une fiche de procédure pour un extincteur",
        caption: "Fiches RA : procédures superposées à la caméra dans l'application mobile",
      },
      {
        alt: "Accueil de l'application mobile hiSchool avec une zone de question et des raccourcis : bibliothèque, recherche, hors ligne, mode RA",
        caption: "Accueil mobile : question, bibliothèque, hors ligne et mode RA",
      },
      {
        alt: "Nouvelle conversation dans l'application mobile hiSchool avec des questions suggérées ; les réponses citent toujours leurs sources",
        caption: "Nouvelle conversation avec questions suggérées",
      },
      {
        alt: "Liste des conversations récentes dans l'application mobile hiSchool",
        caption: "Historique des conversations",
      },
      {
        alt: "Bibliothèque mobile hiSchool des espaces documentaires publiés par l'école, avec filtre hors ligne",
        caption: "Bibliothèque des espaces documentaires de l'école",
      },
      {
        alt: "Profil de l'application mobile hiSchool en thème sombre : apparence, langue et stockage hors ligne",
        caption: "Profil : thème, langue et stockage hors ligne",
      },
    ],
  },

  immuhub: {
    subtitle: "Système de gestion des données de vaccination",
    category: "Santé · Développement full-stack collaboratif",
    teamContext: "Projet collaboratif avec plusieurs contributeurs",
    summary:
      "Immuhub est une application de base de données de vaccination développée pour faciliter la gestion et l'organisation des informations liées à la vaccination.",
    problem:
      "Savoir qui doit recevoir quelle dose, maîtriser les stocks de vaccins et rendre compte de la couverture vaccinale dépendent de dossiers fiables et partagés. Immuhub centralise les dossiers de vaccination des patients, avec un accès par rôle pour le personnel de santé, les administrateurs, les parents et les patients.",
    featuresNote:
      "Identifiées à partir de l'application en ligne et de ses captures. Elles décrivent l'ensemble de l'application réalisée par l'équipe ; ma contribution est détaillée séparément.",
    featureGroups: [
      {
        title: "Accès et comptes",
        items: [
          "Connexion, mot de passe oublié et changement de mot de passe",
          "Accès par rôle : Super Admin, Admin, agent de santé, parent/tuteur, patient",
          "Administration des utilisateurs et demandes de réinitialisation",
        ],
      },
      {
        title: "Patients et dossiers de vaccination",
        items: [
          "Registre des patients avec recherche",
          "Enregistrement des patients avec tuteur et consentement éclairé",
          "Profil patient avec historique de vaccination",
          "Prochaines échéances",
        ],
      },
      {
        title: "Tableaux de bord et rapports",
        items: [
          "Tableaux de bord par rôle (doses administrées, taux de couverture, doses en retard, alertes de stock)",
          "Rapports de couverture et d'activité, exportables en PDF ou CSV",
          "Exports de données",
          "Journal d'audit",
        ],
      },
      {
        title: "Vaccins et sites",
        items: [
          "Administration du catalogue de vaccins",
          "Administration des sites de santé",
          "Stocks de vaccins avec alertes de rupture et de péremption",
          "File de déclaration des effets indésirables",
        ],
      },
      {
        title: "Qualité des données",
        items: [
          "Contrôles qualité (dossiers incomplets, dates incohérentes, intervalles de doses invalides)",
          "Revue des doublons de patients",
          "Synchronisation des données hors ligne",
          "Rappels automatiques de doses",
        ],
      },
      {
        title: "Portails en libre-service",
        items: [
          "Portail parent pour les dossiers des enfants",
          "Dossier patient en lecture seule : historique et prochaines doses",
        ],
      },
    ],
    contribution: {
      role: "Développement frontend et backend collaboratif",
      points: [
        "Traitement des tickets de développement attribués.",
        "Analyse des retours et mise en œuvre des améliorations.",
        "Contributions via des pull requests.",
        "Collaboration avec les autres contributeurs.",
        "Résolution de problèmes de l'application.",
        "Amélioration des fonctionnalités frontend et backend.",
      ],
    },
    technologiesNote:
      "Frontend en React Native, API Spring Boot avec une base de données PostgreSQL, déployé sur Vercel.",
    links: ["Ouvrir l'application"],
    imagesNote: "Captures de l'application (vue Super Admin).",
    images: [
      {
        alt: "Tableau de bord Immuhub : enfants enregistrés, doses administrées, doses à venir et en retard, et graphique des doses",
        caption: "Tableau de bord de vaccination",
      },
      {
        alt: "Formulaire d'enregistrement d'un patient Immuhub : informations du patient, parent ou tuteur, consentement éclairé",
        caption: "Enregistrement d'un patient avec tuteur et consentement",
      },
      {
        alt: "Catalogue de vaccins Immuhub : maladies ciblées, âge recommandé, nombre de doses et intervalle minimal",
        caption: "Catalogue de vaccins : maladies ciblées, calendrier et intervalles",
      },
      {
        alt: "Stocks de vaccins Immuhub avec alertes de rupture et de péremption par site",
        caption: "Stocks de vaccins avec alertes de rupture et de péremption",
      },
      {
        alt: "File de revue des effets indésirables Immuhub, par statut et gravité",
        caption: "File de revue des effets indésirables",
      },
      {
        alt: "Page qualité des données Immuhub : dossiers incomplets, dates incohérentes, intervalles invalides et doublons possibles",
        caption: "Contrôles automatiques de la qualité des données",
      },
      {
        alt: "Page de synchronisation hors ligne Immuhub : doses en attente sur l'appareil et dossiers à vérifier",
        caption: "Synchronisation hors ligne avec revue des conflits",
      },
      {
        alt: "Page des rapports Immuhub pour générer des rapports de couverture par site et période, en PDF ou CSV",
        caption: "Rapports de couverture et d'activité (PDF / CSV)",
      },
      { alt: "Page de connexion Immuhub", caption: "Connexion" },
    ],
  },

  immo: {
    subtitle: "Plateforme de gestion locative",
    category: "Gestion immobilière · SaaS · Développement full-stack",
    statusNote: "Frontend et backend en développement",
    teamContext: "Projet personnel, conçu en parallèle de GamaEdu",
    summary:
      "Immo est une application de gestion locative qui aide les propriétaires à gérer leurs biens, leurs locataires, leurs contrats, la facturation et l'ensemble de leurs opérations locatives depuis une plateforme centralisée.",
    problem:
      "Gérer des biens en location à la main, c'est calculer chaque mois les consommations d'eau et d'électricité, préparer les factures et les reçus un par un, relancer les locataires à chaque échéance et garder contrats, relevés de compteurs et justificatifs de dépenses en ordre. Immo offre une source d'information unique et fiable qui automatise les calculs de facturation, les documents et le suivi des paiements, tout en conservant l'historique traçable de chaque opération financière.",
    featuresNote:
      "Immo est en développement. Les éléments « Interface réalisée » sont visibles dans la version actuelle. Les éléments « En développement » sont issus du cahier des charges v1.0 (fonctionnel et technique) et sont en cours d'implémentation, dans le backend NestJS et dans l'interface. Les éléments « Prévu » viendront après la première version.",
    featureGroups: [
      {
        title: "Interface actuelle",
        items: [
          "Tableau de bord du parc : occupation, locataires, impayés de loyer et de charges",
          "Biens, logements / chambres et locataires",
          "Contrats, gestion des loyers, paiements et reçus",
          "Factures d'eau et d'électricité à partir des relevés de compteurs",
          "Dépenses, rappels, rapports et documents",
          "Personnel et permissions",
        ],
      },
      {
        title: "Moteur de facturation eau / électricité",
        items: [
          "Modules eau et électricité séparés, partageant un même service de calcul",
          "Index précédent validé récupéré automatiquement ; relevés contrôlés",
          "Consommation × prix unitaire, répartition proportionnelle de la TVA et frais de transport",
          "Calculs décimaux côté serveur ; instantanés de calcul pour que les changements de tarif n'altèrent jamais les anciennes factures",
          "Prévention des doublons ; génération de factures individuelle ou groupée",
        ],
      },
      {
        title: "Paiements et reçus",
        items: [
          "Échéances de loyer mensuelles générées à partir des contrats actifs",
          "Paiements complets, partiels, anticipés et sur plusieurs périodes",
          "Soldes loyer, eau et électricité suivis séparément ; cautions distinctes des revenus",
          "Reçus émis uniquement après validation du paiement, avec numéros uniques (RENT-, WATER-, ELEC-)",
          "Les opérations finalisées sont annulées avec un motif, jamais modifiées ni supprimées en silence",
        ],
      },
      {
        title: "Moteur de rappels automatiques",
        items: [
          "Planificateur et file de traitement pour les rappels de loyer, d'eau, d'électricité et d'échéance de contrat",
          "Calendrier configurable (ex. 7 et 3 jours avant, jour J, 3 et 7 jours de retard)",
          "Canaux : in-app, e-mail, SMS, WhatsApp Business",
          "Tâches idempotentes, nouvelles tentatives et journaux d'envoi ; aucun message en double",
          "Les échéances payées stoppent les rappels ; un paiement partiel ne rappelle que le reste dû",
        ],
      },
      {
        title: "Contrats et documents",
        items: [
          "Contrats à partir de modèles, avec statuts de cycle de vie et archive des copies signées",
          "Renouvellements et avenants créent une nouvelle version ; l'original signé est conservé",
          "Factures, reçus, contrats et rapports en PDF ; téléchargements groupés en ZIP",
          "Empreintes SHA-256 et codes QR de vérification",
          "Stockage privé, liens de partage expirables / révocables et partage WhatsApp",
        ],
      },
      {
        title: "Sécurité, rapports et architecture",
        items: [
          "Rôles : propriétaire/admin, comptable, gestionnaire, agent de recouvrement, personnel personnalisé",
          "Permissions fines (consulter, créer, émettre, annuler, approuver, exporter, partager) et piste d'audit complète",
          "Tableau de bord et rapports (revenus, impayés, dépenses, trésorerie) avec export PDF/Excel",
          "API REST en monolithe modulaire, avec un modèle de données par organisation, prêt pour un SaaS multi-propriétaires",
          "Sauvegardes planifiées avec tests de restauration",
        ],
      },
      {
        title: "Après la première version",
        items: [
          "Portail en libre-service pour les locataires",
          "Paiements en ligne et rapprochement mobile money / bancaire",
          "Signature électronique",
          "Inscription SaaS et abonnements",
          "Demandes de maintenance et inspections",
        ],
      },
    ],
    contribution: {
      role: "Conception produit, cahier des charges et développement full-stack",
      points: [
        "Rédaction du cahier des charges (v1.0) : modules, rôles, formules de facturation, moteur de rappels, modèle de données et API REST.",
        "Conception et réalisation de l'interface : tableau de bord, biens, locataires, contrats, facturation et rapports.",
        "Modélisation des biens, logements, locataires, contrats, relevés, factures, paiements, reçus et dépenses.",
      ],
    },
    technologiesNote:
      "Frontend en Next.js / React avec TypeScript ; API backend en NestJS avec PostgreSQL (Prisma), files de tâches Redis + BullMQ, conteneurisé avec Docker.",
    imagesNote: "Captures de la version actuelle, avec des données de démonstration.",
    images: [
      {
        alt: "Tableau de bord Immo : nombre de biens, logements occupés et vacants, locataires, et impayés de loyer, d'eau et d'électricité",
        caption: "Vue d'ensemble du parc : occupation, locataires et impayés",
      },
      {
        alt: "Page des biens Immo listant les bâtiments avec logements, occupation et loyer mensuel attendu",
        caption: "Biens avec logements, occupation et loyer attendu",
      },
      {
        alt: "Factures d'eau Immo : relevés, consommation, montants, soldes, échéances et statut de paiement par locataire",
        caption: "Factures d'eau calculées à partir des relevés, par logement",
      },
      {
        alt: "Rapports Immo : revenus encaissés, dépenses, résultat net, taux de recouvrement des loyers et graphiques",
        caption: "Rapports : revenus, dépenses et taux de recouvrement",
      },
    ],
  },

  gamaedu: {
    subtitle: "Plateforme de gestion numérique",
    category: "Technologies éducatives · Développement web full-stack",
    statusNote: "Utilisée au GamaEdu Tutoring Center",
    teamContext: "Conçue pour ma propre structure",
    summary:
      "Une plateforme de gestion numérique qui fait fonctionner le GamaEdu Tutoring Center : les élèves passent leurs examens dans l'application, corrigés automatiquement, les cours et ressources sont partagés au même endroit, et l'administration gère classes, présences, emplois du temps et frais de scolarité.",
    problem:
      "En tant que fondatrice de GamaEdu, j'avais besoin d'un seul endroit pour organiser les élèves, les tuteurs, les présences, les emplois du temps, les cours, les examens et les frais de scolarité. J'ai construit un espace unique où élèves, tuteurs et administration disposent chacun des outils dont ils ont besoin, sur ordinateur et sur téléphone.",
    featuresNote: "Domaines fonctionnels de la plateforme, tels qu'utilisés au centre.",
    featureGroups: [
      {
        title: "Examens et correction automatique",
        items: [
          "Les élèves passent des examens QCM directement dans l'application",
          "Correction automatique, avec envoi des résultats aux élèves",
          "Brouillons, examens publiés et évaluations mensuelles",
          "Suivi des copies rendues et des notes par examen",
        ],
      },
      {
        title: "Cours et ressources partagées",
        items: [
          "Cours organisés par chapitres (programme), ouverts aux sessions de classe",
          "Notes et ressources partagées dans l'application : images, PDF et Excel (consultables mais jamais téléchargeables par les élèves)",
          "Leçons interactives en HTML avec tests de révision intégrés",
          "Les tuteurs peuvent être autorisés à contribuer par matière",
          "Les notes peuvent être transformées en devoirs",
        ],
      },
      {
        title: "Pédagogie",
        items: [
          "Classes par année académique (Ordinary et Advanced Level, Arts et Sciences)",
          "Matières avec frais mensuels, théorie et travaux pratiques",
          "Salles avec capacité d'accueil",
          "Examens et résultats par élève",
        ],
      },
      {
        title: "Personnes",
        items: [
          "Gestion des élèves",
          "Gestion des tuteurs",
          "Comptes utilisateurs avec rôles (fondatrice, administrateurs, tuteurs, élèves)",
          "Import et export d'utilisateurs",
        ],
      },
      {
        title: "Organisation",
        items: [
          "Emploi du temps hebdomadaire par classe",
          "Suivi des présences avec justification des absences",
          "Messages et notifications",
        ],
      },
      {
        title: "Administration et finances",
        items: [
          "Frais de scolarité, échéances et exonérations",
          "Paie du personnel et des tuteurs",
          "Statistiques : revenus, élèves et tuteurs actifs, moyenne aux examens, élèves par classe",
        ],
      },
      {
        title: "Accès",
        items: ["Installable sur ordinateur et téléphone", "Informations aux parents via WhatsApp"],
      },
    ],
    contribution: {
      role: "Fondatrice : analyse des besoins, conception et développement full-stack",
      points: [
        "Identification des besoins opérationnels du centre.",
        "Conception d'espaces de travail adaptés aux élèves, tuteurs et administrateurs.",
        "Réalisation des examens en ligne à correction automatique et du partage des cours et ressources.",
        "Développement de la plateforme et mise en service quotidienne au centre.",
      ],
    },
    technologiesNote: "Frontend React.js avec une base de données PostgreSQL.",
    links: ["Voir la plateforme", "GamaEdu sur LinkedIn", "GamaEdu sur Facebook"],
    imagesNote: "Captures de la plateforme en ligne. Les noms des élèves et des tuteurs sont floutés.",
    images: [
      {
        alt: "Page de connexion GamaEdu avec identifiant et code d'accès, et le nombre d'élèves, de tuteurs et de matières du centre",
        caption: "Connexion : un espace unique pour élèves, tuteurs et administration",
      },
      {
        alt: "Tableau de bord élève GamaEdu : cours, devoirs, présences et solde à payer",
        caption: "Tableau de bord élève : cours, devoirs, présences et paiements",
      },
      {
        alt: "Page des examens GamaEdu sur mobile : examens QCM publiés, copies rendues, notes et résultats envoyés",
        caption: "Examens QCM en ligne : corrigés automatiquement, résultats envoyés aux élèves",
      },
      {
        alt: "Leçon interactive de géographie GamaEdu ouverte dans l'application, avec plusieurs parties et un test QCM de 10 questions",
        caption: "Leçon interactive avec test de révision intégré",
      },
      {
        alt: "Cours de géographie GamaEdu : chapitres du programme ouverts à une session et notes partagées en lecture seule",
        caption: "Chapitres de cours et notes partagées (lecture seule)",
      },
      {
        alt: "Liste des matières GamaEdu avec niveau, frais mensuels, théorie ou travaux pratiques",
        caption: "Matières avec frais mensuels, théorie et travaux pratiques",
      },
      {
        alt: "Classes GamaEdu de l'année académique 2025/2026 avec nombre de matières et d'élèves",
        caption: "Classes par année académique",
      },
      {
        alt: "Tableau de bord administrateur GamaEdu sur mobile : revenus, utilisateurs, élèves et tuteurs",
        caption: "Tableau de bord de la fondatrice sur mobile",
      },
      {
        alt: "Page des utilisateurs GamaEdu sur mobile avec filtres, import, export et ajout",
        caption: "Gestion des utilisateurs : élèves, tuteurs et personnel",
      },
      {
        alt: "Emploi du temps hebdomadaire GamaEdu sur mobile avec une séance d'économie programmée",
        caption: "Emploi du temps hebdomadaire",
      },
      {
        alt: "Page des paiements GamaEdu sur mobile : encaissé, restant dû, échéances dépassées et exonérations",
        caption: "Frais de scolarité et échéances",
      },
      {
        alt: "Liste des cours GamaEdu sur mobile : TIC, géographie et histoire, avec leurs chapitres",
        caption: "Cours organisés par chapitres",
      },
      {
        alt: "Menu de navigation mobile GamaEdu : tableau de bord, messages, cours, examens, emploi du temps, présences, matières, classes, utilisateurs",
        caption: "Navigation : apprentissage, pédagogie, personnes et finances",
      },
    ],
  },
};

export const projects: Project[] = en.map((project) => {
  const t = text[project.slug];
  if (!t) return project;
  return {
    ...project,
    subtitle: t.subtitle,
    category: t.category,
    statusNote: t.statusNote ?? project.statusNote,
    teamContext: t.teamContext ?? project.teamContext,
    summary: t.summary,
    problem: t.problem,
    featuresNote: t.featuresNote ?? project.featuresNote,
    technologiesNote: t.technologiesNote ?? project.technologiesNote,
    imagesNote: t.imagesNote ?? project.imagesNote,
    contribution: t.contribution,
    featureGroups: project.featureGroups.map((group, i) => ({ ...group, ...t.featureGroups[i] })),
    links: project.links.map((link, i) => ({ ...link, label: t.links?.[i] ?? link.label })),
    images: project.images.map((image, i) => ({ ...image, ...t.images[i] })),
  };
});

export const otherProjects: OtherProject[] = enOther;
