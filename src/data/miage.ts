import type { L } from "@/lib/i18n";

// M1 MIAGE programme, Université Grenoble Alpes (UFR IM²AG).
// Source: Règlement des études + MCCC 2025-2026; S8 = classic track (with internship).

export type Course = { name: L; ects?: number; parts?: L[] };

export type Semester = { title: L; status: L; courses: Course[] };

export type Programme = {
  intro: L;
  roles: L[];
  semesters: Semester[];
  internship: L;
  skills: { area: L; items: L[] }[];
};

export const M1_MIAGE: Programme = {
  intro: {
    en: "MIAGE trains business IT engineers: a major in computer science, a solid grounding in management and strong professional practice (projects, industry talks, internship).",
    fr: "La MIAGE forme au métier d'ingénieur en informatique de gestion : une majeure en informatique, une bonne base en gestion/management et une forte professionnalisation (projets, conférences, stage).",
  },
  roles: [
    {
      en: "Business IT software engineer",
      fr: "Ingénieur études et développement en informatique de gestion",
    },
    {
      en: "Business intelligence developer / consultant",
      fr: "Développeur ou consultant en informatique décisionnelle",
    },
    {
      en: "Web & mobile development engineer",
      fr: "Ingénieur en développement web mobile",
    },
  ],
  semesters: [
    {
      title: { en: "Semester 7", fr: "Semestre 7" },
      status: { en: "In progress", fr: "En cours" },
      courses: [
        { name: { en: "Management control", fr: "Contrôle de gestion" }, ects: 3 },
        { name: { en: "Design patterns & components", fr: "Patrons et composants" }, ects: 3 },
        {
          name: {
            en: "Development processes & formal specification",
            fr: "Processus de développement et spécification formelle",
          },
          ects: 3,
        },
        {
          name: { en: "Systems & cloud", fr: "Système et cloud" },
          ects: 6,
          parts: [
            {
              en: "Operating systems & concurrent programming",
              fr: "Systèmes d'exploitation et programmation concurrente",
            },
            { en: "Cloud computing", fr: "Cloud computing" },
          ],
        },
        {
          name: {
            en: "Human–computer interaction engineering",
            fr: "Ingénierie des interfaces humain-machine (IHM)",
          },
          ects: 3,
        },
        { name: { en: "Advanced databases", fr: "Bases de données avancées" }, ects: 3 },
        {
          name: {
            en: "Functional analysis for process modelling",
            fr: "Analyse fonctionnelle pour la modélisation de processus",
          },
          ects: 3,
        },
        { name: { en: "Agile development processes", fr: "Processus de développement agiles" }, ects: 3 },
      ],
    },
    {
      title: { en: "Semester 8", fr: "Semestre 8" },
      status: { en: "Upcoming", fr: "À venir" },
      courses: [
        { name: { en: "Professional English", fr: "Anglais" }, ects: 3 },
        {
          name: { en: "Financial calculations & statistics", fr: "Calculs financiers et statistiques" },
          ects: 3,
        },
        { name: { en: "Financial management", fr: "Gestion financière" }, ects: 3 },
        { name: { en: "Mobile development project", fr: "Projet de développement mobile" }, ects: 3 },
        { name: { en: "Production management", fr: "Gestion de production" }, ects: 3 },
        {
          name: {
            en: "Requirements modelling & UML project",
            fr: "Projet modélisation des exigences et UML",
          },
          ects: 3,
        },
        {
          name: {
            en: "Professional development (internship report & defence)",
            fr: "Développement professionnel (rapport et soutenance de stage)",
          },
          ects: 6,
        },
        { name: { en: "Technology watch & innovation", fr: "Veille et innovation" }, ects: 3 },
        {
          name: { en: "Law", fr: "Droit" },
          ects: 3,
          parts: [
            { en: "Digital law", fr: "Droit du numérique" },
            { en: "Labour law", fr: "Droit du travail" },
          ],
        },
        {
          name: {
            en: "Data management capstone project",
            fr: "Projet intégrateur en gestion de données",
          },
          ects: 3,
        },
      ],
    },
  ],
  internship: {
    en: "Internship: 12 weeks to 6 months, from March to August (part-time until June, then full-time).",
    fr: "Stage : de 12 semaines à 6 mois, de mars à août (deux semaines sur quatre jusqu'en juin, puis à plein temps).",
  },
  skills: [
    {
      area: { en: "Software engineering", fr: "Génie logiciel" },
      items: [
        { en: "Design patterns and component-based design", fr: "Patrons de conception et conception par composants" },
        { en: "Formal specification and development processes", fr: "Spécification formelle et processus de développement" },
        { en: "Requirements modelling with UML", fr: "Modélisation des exigences avec UML" },
        { en: "Agile methods", fr: "Méthodes agiles" },
      ],
    },
    {
      area: { en: "Systems & data", fr: "Systèmes et données" },
      items: [
        { en: "Operating systems and concurrent programming", fr: "Systèmes d'exploitation et programmation concurrente" },
        { en: "Cloud computing", fr: "Cloud computing" },
        { en: "Advanced databases and data integration", fr: "Bases de données avancées et intégration de données" },
      ],
    },
    {
      area: { en: "Product & user experience", fr: "Produit et expérience utilisateur" },
      items: [
        { en: "Human–computer interface design", fr: "Conception d'interfaces humain-machine" },
        { en: "Mobile application development", fr: "Développement d'applications mobiles" },
      ],
    },
    {
      area: { en: "Business & management", fr: "Gestion d'entreprise" },
      items: [
        { en: "Business process modelling", fr: "Modélisation des processus métier" },
        { en: "Management control and financial management", fr: "Contrôle de gestion et gestion financière" },
        { en: "Financial calculations, statistics and production management", fr: "Calculs financiers, statistiques et gestion de production" },
      ],
    },
    {
      area: { en: "Professional practice", fr: "Pratique professionnelle" },
      items: [
        { en: "Technology watch and innovation", fr: "Veille technologique et innovation" },
        { en: "Digital law and labour law", fr: "Droit du numérique et droit du travail" },
        { en: "Professional English", fr: "Anglais professionnel" },
      ],
    },
  ],
};
