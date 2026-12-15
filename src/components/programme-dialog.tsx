"use client";

import React from "react";
import { BookOpen, Briefcase, Sparkles } from "lucide-react";
import {
  ResponsiveDialog,
  ResponsiveDialogContent,
  ResponsiveDialogDescription,
  ResponsiveDialogTitle,
  ResponsiveDialogTrigger,
} from "@/components/ui/responsive-dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { Programme } from "@/data/miage";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const Heading = ({ icon: Icon, children }: { icon: typeof BookOpen; children: React.ReactNode }) => (
  <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-4">
    <Icon className="size-4" />
    {children}
  </h3>
);

/** Wraps a card: clicking it opens the course list and skills of the programme. */
export function ProgrammeDialog({
  title,
  subtitle,
  programme,
  children,
}: {
  title: string;
  subtitle: string;
  programme: Programme;
  children: React.ReactNode;
}) {
  const { t } = useLang();

  return (
    <ResponsiveDialog>
      <ResponsiveDialogTrigger className="block w-full text-left rounded-xl cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        {children}
      </ResponsiveDialogTrigger>

      <ResponsiveDialogContent className="md:max-w-3xl md:h-[85vh] md:!flex md:flex-col md:overflow-hidden md:p-0 md:gap-0">
        <div className="shrink-0 border-b border-border px-6 md:px-8 py-5">
          <ResponsiveDialogTitle className="font-display text-xl md:text-2xl font-bold tracking-tight">
            {title}
          </ResponsiveDialogTitle>
          <ResponsiveDialogDescription className="mt-1 text-sm text-muted-foreground">
            {subtitle}
          </ResponsiveDialogDescription>
        </div>

        <ScrollArea className="flex-1" type="always" data-lenis-prevent>
          <div className="px-6 md:px-8 py-6 space-y-10">
            <section>
              <p className="text-base leading-relaxed text-muted-foreground">{t(programme.intro)}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {programme.roles.map((role) => (
                  <li
                    key={role.en}
                    className="rounded-full border border-border bg-secondary/30 px-3 py-1 text-xs"
                  >
                    {t(role)}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <Heading icon={BookOpen}>{t({ en: "Courses", fr: "Enseignements" })}</Heading>
              <div className="grid gap-6 md:grid-cols-2">
                {programme.semesters.map((sem) => (
                  <div key={sem.title.en} className="rounded-xl border border-border p-4">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="font-semibold">{t(sem.title)}</span>
                      <span
                        className={cn(
                          "rounded-full px-2.5 py-0.5 text-[11px] font-medium",
                          sem.status.en === "In progress"
                            ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                            : "bg-secondary text-muted-foreground"
                        )}
                      >
                        {t(sem.status)}
                      </span>
                    </div>
                    <ul className="space-y-2 text-sm">
                      {sem.courses.map((course) => (
                        <li key={course.name.en}>
                          <div className="flex items-baseline justify-between gap-3">
                            <span>{t(course.name)}</span>
                            {course.ects && (
                              <span className="shrink-0 font-mono text-xs text-muted-foreground">
                                {course.ects} ECTS
                              </span>
                            )}
                          </div>
                          {course.parts && (
                            <ul className="mt-1 ml-3 space-y-0.5 text-xs text-muted-foreground">
                              {course.parts.map((part) => (
                                <li key={part.en}>– {t(part)}</li>
                              ))}
                            </ul>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <p className="mt-4 flex items-start gap-2 text-sm text-muted-foreground">
                <Briefcase className="mt-0.5 size-4 shrink-0" />
                {t(programme.internship)}
              </p>
            </section>

            <section>
              <Heading icon={Sparkles}>{t({ en: "Skills developed", fr: "Compétences acquises" })}</Heading>
              <div className="grid gap-4 sm:grid-cols-2">
                {programme.skills.map((group) => (
                  <div key={group.area.en} className="rounded-xl bg-secondary/30 p-4">
                    <div className="mb-2 font-medium">{t(group.area)}</div>
                    <ul className="list-disc ml-4 space-y-1 text-sm text-muted-foreground">
                      {group.items.map((item) => (
                        <li key={item.en}>{t(item)}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </ScrollArea>
      </ResponsiveDialogContent>
    </ResponsiveDialog>
  );
}
