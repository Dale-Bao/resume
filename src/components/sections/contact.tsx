"use client";
import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import ContactReveal from "../contact-reveal";
import { useLang } from "@/lib/i18n";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";

const ContactSection = () => {
  const { lang, t } = useLang();

  return (
    <SectionWrapper id="contact" className="min-h-screen max-w-7xl mx-auto ">
      <SectionHeader id='contact' className="relative mb-14" title={
        lang === "fr" ? (
          <>
            TRAVAILLONS <br />
            ENSEMBLE
          </>
        ) : (
          <>
            LET&apos;S WORK <br />
            TOGETHER
          </>
        )} />
      <div className="grid grid-cols-1 md:grid-cols-2 z-[9999] mx-4">
        <Card className="min-w-7xl bg-white/70 dark:bg-black/70 backdrop-blur-sm rounded-xl mt-10 md:mt-20">
          <CardHeader>
            <CardTitle className="text-4xl">
              {t({ en: "Get in touch", fr: "Me contacter" })}
            </CardTitle>
            <CardDescription>
              {t({
                en: "Looking for a 3 to 6 month internship from January 2027. Click below to see my e-mail address — I will get back to you quickly.",
                fr: "Je recherche un stage de 3 à 6 mois à partir de janvier 2027. Cliquez ci-dessous pour afficher mon adresse e-mail, je vous répondrai rapidement.",
              })}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {/* reveals the e-mail address on click */}
            <ContactReveal variant="default" large />
          </CardContent>
        </Card>
      </div>
    </SectionWrapper>
  );
};
export default ContactSection;
