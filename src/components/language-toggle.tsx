"use client";

import { cn } from "@/lib/utils";
import { LANGS, useLang } from "@/lib/i18n";

/** EN | FR switch shown in the header. */
export default function LanguageToggle({ className }: { className?: string }) {
  const { lang, setLang } = useLang();
  return (
    <div
      role="group"
      aria-label="Language / Langue"
      className={cn(
        "flex items-center rounded-full border border-border/60 bg-background/40 p-0.5 text-xs font-medium backdrop-blur-sm",
        className
      )}
    >
      {LANGS.map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          className={cn(
            "rounded-full px-2.5 py-1 uppercase transition-colors",
            lang === code
              ? "bg-foreground text-background"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          {code}
        </button>
      ))}
    </div>
  );
}
