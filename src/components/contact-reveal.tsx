"use client";

import React from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Copy, Mail } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { getEmail, mailtoHref } from "@/data/config";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/**
 * "Contact me" button that reveals the e-mail address on click.
 * The address is not in the server HTML: it is assembled only after the click.
 */
export default function ContactReveal({
  variant = "outline",
  className,
  large = false,
}: {
  variant?: "outline" | "default";
  className?: string;
  /** Bigger address box + labelled buttons (contact section). */
  large?: boolean;
}) {
  const { lang, t } = useLang();
  const [email, setEmail] = React.useState<string | null>(null);
  const [copied, setCopied] = React.useState(false);

  const copy = async () => {
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable: the address is still on screen */
    }
  };

  const copyLabel = copied
    ? t({ en: "Copied!", fr: "Copié !" })
    : t({ en: "Copy address", fr: "Copier l'adresse" });

  return (
    <div className={cn("flex flex-col gap-3", className)}>
      {!email && (
        <Button
          variant={variant}
          className={cn("w-full", large && "h-11 text-base")}
          onClick={() => setEmail(getEmail())}

        >
          <Mail className="size-4 mr-2" />
          {t({ en: "Contact me", fr: "Me contacter" })}
        </Button>
      )}

      <AnimatePresence>
        {email && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="flex flex-col gap-3"
            aria-live="polite"
          >
            <div className="flex items-stretch gap-2">
              {/* styled <a>: mailto opens the visitor's mail app */}
              <a
                href={mailtoHref(lang)}
                className={cn(
                  "flex flex-1 items-center gap-3 rounded-lg border border-border bg-background/60 px-4 font-mono break-all",
                  "hover:border-primary/40 transition-colors cursor-can-hover",
                  large ? "py-3 text-sm md:text-base" : "py-2 text-sm"
                )}
              >
                <Mail className="size-4 shrink-0" />
                {email}
              </a>
              {!large && (
                <Button
                  variant="outline"
                  size="icon"
                  className="h-auto shrink-0"
                  onClick={copy}
                  aria-label={copyLabel}
                  title={copyLabel}
                >
                  {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
                </Button>
              )}
            </div>
            {large && (
              <div className="flex flex-col sm:flex-row gap-3">
                <a href={mailtoHref(lang)} className={cn(buttonVariants(), "flex-1")}>
                  <Mail className="size-4 mr-2" />
                  {t({ en: "Send me an e-mail", fr: "M'envoyer un e-mail" })}
                </a>
                <Button variant="outline" className="flex-1" onClick={copy}>
                  {copied ? <Check className="size-4 mr-2" /> : <Copy className="size-4 mr-2" />}
                  {copyLabel}
                </Button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
