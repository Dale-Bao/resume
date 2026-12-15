"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export const LANGS = ["en", "fr"] as const;
export type Lang = (typeof LANGS)[number];

/** A piece of text in every supported language. */
export type L = Record<Lang, string>;

const STORAGE_KEY = "portfolio:lang";
const DEFAULT_LANG: Lang = "en";

type LangContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  /** Pick the current language's text. */
  t: (text: L) => string;
};

const LangContext = createContext<LangContextValue>({
  lang: DEFAULT_LANG,
  setLang: () => {},
  toggleLang: () => {},
  t: (text) => text[DEFAULT_LANG],
});

const isLang = (value: unknown): value is Lang => LANGS.includes(value as Lang);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // Server HTML is always English; the stored / browser choice is applied after mount.
  const [lang, setLangState] = useState<Lang>(DEFAULT_LANG);

  useEffect(() => {
    let initial: Lang = DEFAULT_LANG;
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (isLang(stored)) initial = stored;
      else if (navigator.language?.toLowerCase().startsWith("fr")) initial = "fr";
    } catch {
      /* private mode */
    }
    if (initial !== DEFAULT_LANG) setLangState(initial);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* private mode */
    }
  }, []);

  const value = useMemo<LangContextValue>(() => ({
    lang,
    setLang,
    toggleLang: () => setLang(lang === "en" ? "fr" : "en"),
    t: (text: L) => text[lang],
  }), [lang, setLang]);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
