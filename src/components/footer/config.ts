import type { L } from "@/lib/i18n";

// Extra links shown on the right of the footer.
const footer: { title: L; href: string }[] = [
  { title: { en: "Projects", fr: "Projets" }, href: "/#projects" },
  { title: { en: "Contact", fr: "Contact" }, href: "/#contact" },
];

export { footer };
