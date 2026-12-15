import { EXPERIENCE, formatMonth, SkillNames, SKILLS } from "@/data/constants";
import { useLang } from "@/lib/i18n";
import { SectionHeader } from "./section-header";
import { Badge } from "../ui/badge";
import { cn } from "@/lib/utils";
import SectionWrapper from "../ui/section-wrapper";
import { motion } from "motion/react";
import { usePreloader } from "../preloader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChevronDown, FolderGit2 } from "lucide-react";
import type { ExperienceProject } from "@/data/constants";

const ExperienceSection = () => {
  const { t } = useLang();
  return (
    <SectionWrapper
      id="experience"
      className="flex flex-col items-center justify-center min-h-[120vh] py-20"
    >
      <div className="w-full max-w-4xl px-4 md:px-8 mx-auto">
        <SectionHeader
          id="experience"
          title={t({ en: "Experience", fr: "Expérience" })}
          desc={t({
            en: "7 years building banking, finance and marketing systems.",
            fr: "7 ans de conception de systèmes bancaires, financiers et marketing.",
          })}
          className="mb-12 md:mb-20 mt-0"
        />

        <div className="flex flex-col gap-8 md:gap-12 relative">
          {/* Connector Line - simplified to a subtle border */}
          <div className="absolute left-8 md:left-1/2 top-4 bottom-4 w-px bg-border hidden md:block -translate-x-1/2" />

          {EXPERIENCE.map((exp, index) => (
            <div key={exp.id} className="relative">
              <ExperienceCard experience={exp} index={index} />
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

const ExperienceCard = ({
  experience,
  index,
}: {
  experience: (typeof EXPERIENCE)[0];
  index: number;
}) => {
  const { isLoading } = usePreloader();
  const { lang, t } = useLang();
  return (
    // under preloader: no hidden start style so server html shows the text; remount -> reveal as before
    <motion.div
      key={isLoading ? "static" : "reveal"}
      initial={isLoading ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay: index * 0.1,
        ease: "easeOut",
      }}
      viewport={{ once: true, margin: "-50px" }}
    >
      <Card
        className={cn(
          "group bg-card text-card-foreground border-border",
          "hover:border-primary/20 transition-colors duration-300",
          "shadow-sm hover:shadow-md"
        )}
      >
        <CardHeader className="pb-3">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div className="space-y-1">
              <CardTitle className="text-xl font-bold tracking-tight">
                {t(experience.title)}
              </CardTitle>
              <div className="text-base font-medium text-muted-foreground">
                {experience.company} · {t(experience.location)}
              </div>
              {experience.note && (
                <div className="text-sm italic text-muted-foreground/80">
                  {t(experience.note)}
                </div>
              )}
            </div>
            <ol className="relative flex flex-col gap-2.5 md:items-end">
              {experience.periods.length > 1 && (
                <span className="absolute left-[3.5px] md:left-auto md:right-[3.5px] top-2 bottom-2 w-px bg-border" />
              )}
              {experience.periods.map((p, i) => {
                const active = p.end === "present";
                return (
                  <li
                    key={i}
                    className={cn(
                      "relative flex items-center gap-2.5 md:flex-row-reverse font-mono text-xs",
                      active ? "text-foreground" : "text-muted-foreground"
                    )}
                  >
                    <span className="relative flex size-2 shrink-0">
                      {active && (
                        <span className="absolute inset-0 rounded-full bg-emerald-500/60 motion-safe:animate-ping" />
                      )}
                      <span
                        className={cn(
                          "relative size-2 rounded-full",
                          active
                            ? "bg-emerald-500"
                            : "border border-muted-foreground/50 bg-card"
                        )}
                      />
                    </span>
                    {formatMonth(p.start, lang)} - {formatMonth(p.end, lang)}
                  </li>
                );
              })}
            </ol>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <ul className="list-disc list-outside ml-4 space-y-2 text-base text-muted-foreground leading-relaxed">
            {experience.description.map((point, i) => (
              <li key={i}>{t(point)}</li>
            ))}
          </ul>

          {experience.projects && experience.projects.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                <FolderGit2 className="size-4" />
                {t({ en: "Key projects", fr: "Projets clés" })}
              </div>
              {experience.projects.map((project) => (
                <ProjectDetails key={project.name.en} project={project} />
              ))}
            </div>
          )}

          <div className="flex flex-wrap gap-2">
            {experience.skills.map((skillName) => {
              const skill = SKILLS[skillName as SkillNames];
              return (
                <Badge
                  key={skillName}
                  variant="outline"
                  className="gap-1.5 text-xs font-normal text-muted-foreground bg-secondary/30 border-transparent"
                >
                  {/* mono until card hover -> less noise across 10+ logos */}
                  <img
                    src={skill.icon}
                    alt=""
                    className="w-3.5 h-3.5 object-contain grayscale opacity-60 transition duration-300 group-hover:grayscale-0 group-hover:opacity-100"
                  />
                  {skill.label}
                </Badge>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

/** Collapsed: name + role; open: summary, stack, highlights. */
const ProjectDetails = ({ project }: { project: ExperienceProject }) => {
  const { t } = useLang();
  return (
    <details className="group/project rounded-lg border border-border bg-secondary/20 open:bg-secondary/30 transition-colors">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 [&::-webkit-details-marker]:hidden">
        <div className="min-w-0">
          <div className="font-medium text-foreground">{t(project.name)}</div>
          <div className="text-xs text-muted-foreground">{t(project.role)}</div>
        </div>
        <ChevronDown className="size-4 shrink-0 text-muted-foreground transition-transform group-open/project:rotate-180" />
      </summary>
      <div className="space-y-3 border-t border-border px-4 py-3 text-sm">
        <p className="text-muted-foreground leading-relaxed">{t(project.summary)}</p>
        <p className="font-mono text-xs text-muted-foreground/90">{project.stack}</p>
        <ul className="list-disc ml-4 space-y-1.5 text-muted-foreground leading-relaxed">
          {project.highlights.map((h) => (
            <li key={h.en}>{t(h)}</li>
          ))}
        </ul>
      </div>
    </details>
  );
};

export default ExperienceSection;
