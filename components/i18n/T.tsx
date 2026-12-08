import { dict, tr } from "@/lib/i18n/dict";

// Texte bilingue : rend les deux langues, la langue inactive est masquée en CSS (html[data-lang], voir globals.css).
// Fonctionne dans les composants serveur comme client, sans clignotement : la langue est posée avant l'affichage
// par le script de <head> (app/layout.tsx). Pour un attribut (alt, placeholder, aria-label…), utiliser useT().
const hasHtml = (s: string) => /<[a-z][^>]*>|&[a-z]+;/i.test(s);

export default function T({ k, fallback }: { k: string; fallback?: string }) {
  const fr = tr(k, "fr", fallback);
  const en = dict[k] ? tr(k, "en") : fr;
  if (fr === en && !hasHtml(fr)) return <>{fr}</>;
  const span = (lang: "fr" | "en", text: string) =>
    hasHtml(text) ? (
      <span data-l={lang} lang={lang} dangerouslySetInnerHTML={{ __html: text }} />
    ) : (
      <span data-l={lang} lang={lang}>
        {text}
      </span>
    );
  return (
    <>
      {span("fr", fr)}
      {span("en", en)}
    </>
  );
}
