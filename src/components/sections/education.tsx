"use client";

import { motion } from "motion/react";
import { ChevronRight, GraduationCap, Languages } from "lucide-react";
import { EDUCATION, LANGUAGES, formatMonth } from "@/data/constants";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { usePreloader } from "../preloader";
import SectionWrapper from "../ui/section-wrapper";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionHeader } from "./section-header";
import { ProgrammeDialog } from "../programme-dialog";

const EducationSection = () => {
  const { lang, t } = useLang();
  const { isLoading } = usePreloader();

  return (
    <SectionWrapper
      id="education"
      className="flex flex-col items-center justify-center min-h-screen py-20"
    >
      <div className="w-full max-w-4xl px-4 md:px-8 mx-auto">
        <SectionHeader
          id="education"
          title={t({ en: "Education", fr: "Formation" })}
          desc={t({
            en: "From a computer science degree in Hangzhou to a Master's in Grenoble. Click the Master to see its courses.",
            fr: "D'une licence en informatique à Hangzhou à un Master à Grenoble. Cliquez sur le Master pour voir ses cours.",
          })}
          className="mb-12 md:mb-20 mt-0"
        />

        <ol className="relative flex flex-col gap-6 border-l border-border ml-3 md:ml-4">
          {EDUCATION.map((edu, index) => {
            const active = edu.end === "present";
            return (
              <motion.li
                key={edu.id}
                className="relative pl-8 md:pl-10"
                // under preloader: render statically so server html carries the text
                initial={isLoading ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1, ease: "easeOut" }}
                viewport={{ once: true, margin: "-50px" }}
              >
                <span
                  className={cn(
                    "absolute -left-[13px] top-5 flex size-6 items-center justify-center rounded-full border bg-card",
                    active ? "border-emerald-500 text-emerald-500" : "border-border text-muted-foreground"
                  )}
                >
                  <GraduationCap className="size-3.5" />
                </span>
                {(() => {
                const card = (
                <Card className={cn("bg-card text-card-foreground border-border shadow-sm hover:border-primary/20 transition-colors duration-300", edu.programme && "hover:border-primary/40")}>
                  <CardHeader className="pb-4">
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-2 md:gap-4">
                      <div className="space-y-1">
                        <CardTitle className="text-lg md:text-xl font-bold tracking-tight">
                          {t(edu.degree)}
                        </CardTitle>
                        <div className="text-base text-muted-foreground">
                          {t(edu.school)} · {t(edu.location)}
                        </div>
                      </div>
                      <span
                        className={cn(
                          "shrink-0 font-mono text-xs",
                          active ? "text-foreground" : "text-muted-foreground"
                        )}
                      >
                        {formatMonth(edu.start, lang)} - {formatMonth(edu.end, lang)}
                      </span>
                    </div>
                    {edu.programme && (
                      <span className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-primary">
                        {t({ en: "View courses & skills", fr: "Voir les cours et compétences" })}
                        <ChevronRight className="size-4" />
                      </span>
                    )}
                  </CardHeader>
                </Card>
                );
                return edu.programme ? (
                  <ProgrammeDialog
                    title={t({ en: "M1 MIAGE: programme", fr: "M1 MIAGE : programme" })}
                    subtitle={`${t(edu.school)} · UFR IM²AG`}
                    programme={edu.programme}
                  >
                    {card}
                  </ProgrammeDialog>
                ) : (
                  card
                );
                })()}
              </motion.li>
            );
          })}
        </ol>

        <Card className="mt-12 bg-card text-card-foreground border-border shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg font-bold">
              <Languages className="size-5" />
              {t({ en: "Languages", fr: "Langues" })}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {LANGUAGES.map((language) => (
                <li
                  key={language.name.en}
                  className="rounded-lg bg-secondary/30 px-4 py-3"
                >
                  <div className="font-medium">{t(language.name)}</div>
                  <div className="text-sm text-muted-foreground">{t(language.level)}</div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </SectionWrapper>
  );
};

export default EducationSection;
