import { config, socialLinks } from "@/data/config";
import { EDUCATION, EXPERIENCE, formatMonth } from "@/data/constants";
import projects from "@/data/projects";

// generated once at build time (needed for the static GitHub Pages export)
export const dynamic = "force-static";

export function GET() {
  const projectLines = projects.map((p) => {
    const source = p.github ? ` (source: ${p.github})` : "";
    return `- ${p.title}: ${p.category.en}${p.period ? `, ${p.period.en}` : ""}${source}`;
  });

  const experience = EXPERIENCE.flatMap((e) => [
    `### ${e.title.en}, ${e.company} (${e.location.en})`,
    e.periods.map((p) => `${formatMonth(p.start, "en")} - ${formatMonth(p.end, "en")}`).join(", "),
    "",
    ...e.description.map((d) => `- ${d.en}`),
    "",
  ]);

  const education = EDUCATION.map(
    (e) => `- ${e.degree.en}, ${e.school.en} (${formatMonth(e.start, "en")} - ${formatMonth(e.end, "en")})`
  );

  const body = [
    `# ${config.author} (${config.name.fr} in French)`,
    "",
    `> ${config.tagline.en}. ${config.subtitle.en}`,
    "",
    `Site: ${config.site} (English / Français)`,
    "",
    "## Projects",
    "",
    ...projectLines,
    "",
    "## Experience",
    "",
    ...experience,
    "## Education",
    "",
    ...education,
    "",
    "## Contact",
    "",
    `- Email: shown on request at ${config.site}/#contact`,
    ...socialLinks().map(([name, href]) => `- ${name === "github" ? "GitHub" : "LinkedIn"}: ${href}`),
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
