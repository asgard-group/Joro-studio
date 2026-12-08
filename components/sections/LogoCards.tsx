"use client";

import ScrollCards from "@/components/rf/ScrollCards";
import { useT } from "@/lib/i18n/useT";
import { logos, LogoImg } from "@/components/sections/LogoBands";

// Logos clients (accueil, déc. 2026) : bloc et animations du carrousel des pages missions (ScrollCards, cartes
// « stack » : apparition en fondu, défilement horizontal au scroll, texte d'intro qui s'efface), avec 3 cartes, une par
// famille de clients ; en haut de chaque carte, une grille de logos blancs à la place du picto.
// Ancienne version (fond charbon, bandeaux de logos) : <LogoBands /> (components/sections/LogoBands.tsx).
//
// Ordre des logos fourni par Jöro (déc. 2026, ses 3 captures à la suite), réparti en 5 / 5 / 4 dans les cartes.
// Familles (Investisseurs…) non affichées : répartition par famille à confirmer.
const order = [
  "main-capital-partners", "financiere-saint-james", "flashoffice", "groupe-terrot", "holding-financiere-jl",
  "groupe-ocp", "kerria", "amiga", "black-swan", "addhoc-conseil",
  "taster", "haiku", "dataventure", "lempire",
];
const families: { key: string; name: string; files: string[] }[] = [
  { key: "investisseurs", name: "Investisseurs", files: order.slice(0, 5) },
  { key: "proprietaires", name: "Propriétaires", files: order.slice(5, 10) },
  { key: "utilisateurs", name: "Utilisateurs", files: order.slice(10) },
];

// Nombre de lignes de la plus grande grille (2 logos par ligne) : toutes les zones de logos prennent cette hauteur.
const rows = Math.max(...families.map((f) => Math.ceil(f.files.length / 2)));

// Bilingue : composant client (useT) car ScrollCards attend des chaînes (titre découpé sur « \n »).
export default function LogoCards() {
  const t = useT();
  return (
    <div className="rf logoCards">
      <ScrollCards
        id="ils-nous-font-confiance-cartes"
        eyebrow={t("accueil.confiance.surtitre", "Ils nous font confiance")}
        title={t("accueil.confiance.titre", "Investisseurs, propriétaires\net utilisateurs")}
        // Texte de la plaquette (p. 4), mot pour mot (déc. 2026). Avant : « Bureaux, événementiel, hôtellerie, résidentiel ou
        // lieux hybrides : ils nous confient leurs projets, du conseil en amont jusqu’à la livraison. »
        intro={t("accueil.confiance.intro", "Investisseurs, foncières, propriétaires, marchands de biens, preneurs : un conseil approfondi, puis une exécution clé en main pour optimiser la valeur de sortie ou exploiter vos lieux.")}
        layout="stack"
        items={families.map((f) => ({
          text: t(`accueil.confiance.${f.key}`, f.name),
          media: (
            // Grille à 2 colonnes séparées par des filets ; cases vides ajoutées pour compléter la dernière ligne.
            // Zone de la hauteur de la plus grande grille (grille plus courte calée en haut, alignée sur les autres) ;
            // une grille d'une seule ligne reste seule, centrée dans la carte.
            <div className="logoCards__zone" style={{ "--rows": f.files.length > 2 ? rows : 1 } as React.CSSProperties}>
            <ul className="logoCards__grid">
              {[...f.files, ...(f.files.length % 2 ? [""] : [])].map((file, i) => {
                const logo = logos.find((l) => l.file === file);
                return (
                  <li key={file || `vide-${i}`} style={{ "--i": i } as React.CSSProperties}>
                    {logo && (
                      // Même poids visuel pour tous : largeur ∝ √(largeur / hauteur), soit une surface identique.
                      <span className="logoCards__logo" style={{ "--r": Math.sqrt(logo.w / logo.h).toFixed(3) } as React.CSSProperties}>
                        <LogoImg logo={logo} />
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
            </div>
          ),
        }))}
      />
    </div>
  );
}
