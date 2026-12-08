"use client";

import { useEffect, useState } from "react";
import { tr, type Lang } from "@/lib/i18n/dict";

export const LANG_KEY = "joro-lang";

const read = (): Lang => (typeof document !== "undefined" && document.documentElement.dataset.lang === "en" ? "en" : "fr");

/** Langue courante (suit le bouton Fr / En). */
export function useLang(): Lang {
  const [lang, setLang] = useState<Lang>("fr");
  useEffect(() => {
    setLang(read());
    const mo = new MutationObserver(() => setLang(read()));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-lang"] });
    return () => mo.disconnect();
  }, []);
  return lang;
}

/** Traduction pour les attributs (alt, placeholder, aria-label…) dans les composants client. */
export function useT() {
  const lang = useLang();
  return (key: string, fallback?: string) => tr(key, lang, fallback);
}

/** Change la langue du site et la mémorise dans le navigateur. */
export function setLang(lang: Lang) {
  const html = document.documentElement;
  html.dataset.lang = lang;
  html.lang = lang;
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch {}
}
