"use client";

import { setLang, useLang } from "@/lib/i18n/useT";

// Bouton « Fr / En » du menu : la langue active est en gras, l'autre en grisé (classes d'origine du menu).
export default function LangToggle({ className = "" }: { className?: string }) {
  const lang = useLang();
  const other = lang === "fr" ? "en" : "fr";
  return (
    <button
      type="button"
      className={`joro-menu__lang ${className}`}
      onClick={() => setLang(other)}
      aria-label={lang === "fr" ? "Switch to English" : "Passer en français"}
    >
      {lang === "fr" ? (
        <>
          <strong>Fr</strong>
          <span className="joro-menu__langOff">&nbsp;/ En</span>
        </>
      ) : (
        <>
          <span className="joro-menu__langOff">Fr /&nbsp;</span>
          <strong>En</strong>
        </>
      )}
    </button>
  );
}
