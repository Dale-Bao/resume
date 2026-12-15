import type { L, Lang } from "@/lib/i18n";

const config = {
  title: "Dale BAO | Java Back-end Engineer",
  description: {
    long: "Dale (Théo) BAO — Master MIAGE student at Université Grenoble Alpes and back-end engineer with 7 years of experience in Java, Spring Boot and distributed systems for banking and finance. Looking for a 3–6 month internship from January 2027.",
    short:
      "Portfolio of Dale BAO, Java / Spring Boot back-end engineer and Master MIAGE student, looking for an internship from January 2027.",
  },
  keywords: [
    "Dale BAO",
    "Théo BAO",
    "Yungao BAO",
    "portfolio",
    "Java",
    "Kotlin",
    "Spring Boot",
    "back-end developer",
    "full-stack developer",
    "Domain-Driven Design",
    "MIAGE",
    "Université Grenoble Alpes",
    "stage développeur",
    "internship",
    "Kafka",
    "Redis",
  ],
  // English name; used where the language can't switch (metadata, llms.txt)
  author: "Dale BAO",
  // Name shown on the page, per language
  name: {
    en: "Dale BAO",
    fr: "Théo BAO",
  } satisfies L,
  // hero line; reused as Person.description + llms.txt summary
  tagline: {
    en: "Java Back-end Engineer · Master MIAGE student",
    fr: "Ingénieur back-end Java · Étudiant en Master MIAGE",
  } satisfies L,
  subtitle: {
    en: "7 years of development experience — looking for a 3 to 6 month internship from January 2027.",
    fr: "7 ans d'expérience en développement — à la recherche d'un stage de 3 à 6 mois à partir de janvier 2027.",
  } satisfies L,
  // Public URL (GitHub Pages). Change it if you move to your own domain.
  // set by the deploy workflow; root user site by default
  site: process.env.NEXT_PUBLIC_SITE_URL || "https://dale-bao.github.io",

  // Contact address, stored in two parts so the full address never appears in the
  // page HTML; it is assembled in the browser only after "Contact me" is clicked.
  emailParts: ["baoyungao319", "gmail.com"] as const,

  // Open-source template this site is built on (MIT licence) — credited in the footer.
  template: {
    name: "3d-portfolio",
    author: "Naresh Khatri",
    url: "https://github.com/Naresh-Khatri/3d-portfolio",
  },

  // Résumé PDF served from /public. Leave null to hide the Résumé button and page.
  // Use a copy WITHOUT your phone number if you add one.
  resumePdf: null as string | null,

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  // Empty string = the icon is hidden. Fill in your profile URLs.
  social: {
    linkedin: "", // e.g. https://www.linkedin.com/in/<your-id>/
    github: "https://github.com/Dale-Bao",
  },
};

/** Full contact address; call only in response to a click. */
export const getEmail = () => config.emailParts.join("@");

/** mailto: link with a pre-filled subject in the visitor's language. */
export const mailtoHref = (lang: Lang) => {
  const subject = lang === "fr" ? "Contact depuis votre portfolio" : "Contact from your portfolio";
  return `mailto:${getEmail()}?subject=${encodeURIComponent(subject)}`;
};

/** Social links that are actually set. */
export const socialLinks = () =>
  (Object.entries(config.social) as [keyof typeof config.social, string][])
    .filter(([, href]) => href);

export { config };
