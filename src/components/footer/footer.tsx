"use client";
import React, { Suspense } from "react";
import Link from "next/link";
import { footer } from "./config";
import { Button } from "../ui/button";
import SocialMediaButtons from "../social/social-media-icons";
import { config } from "@/data/config";
import { useLang } from "@/lib/i18n";

function CopyrightYear() {
  const year = new Date().getFullYear();
  return <>{year}</>;
}

function Footer() {
  const { t } = useLang();
  return (
    <footer className="flex w-full shrink-0 flex-col items-center gap-2 border-t border-border px-4 py-6 sm:flex-row md:px-6 sm:justify-between">
      <div className="flex flex-col items-center gap-1 sm:items-start">
        <p className="text-xs text-gray-500 dark:text-gray-400">
          ©{" "}
          <Suspense fallback={null}>
            <CopyrightYear />
          </Suspense>{" "}
          {t(config.name)}. {t({ en: "All rights reserved.", fr: "Tous droits réservés." })}
        </p>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          {t({ en: "Built on the open-source template", fr: "Réalisé à partir du modèle open source" })}{" "}
          <a
            href={config.template.url}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 hover:text-foreground"
          >
            {config.template.name}
          </a>{" "}
          {t({ en: "by", fr: "de" })} {config.template.author}
        </p>
      </div>
      <SocialMediaButtons />
      <nav className="flex gap-4 sm:gap-6 z-10">
        {footer.map((link, index) => {
          const { title, href } = link;

          return (
            <Link
              className="text-xs underline-offset-4 hover:underline"
              href={href}
              key={`l_${index}`}
            >
              <Button variant={"link"}>{t(title)}</Button>
            </Link>
          );
        })}
      </nav>
    </footer>
  );
}

export default Footer;
