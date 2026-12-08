import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { homeHeroStrings } from "@/lib/strings";
import Hero, { type HeroCard } from "@/components/sections/Hero";
import Intro from "@/components/sections/Intro";
import { missions, missionColors } from "@/data/missions";
import LogoCards from "@/components/sections/LogoCards";
import FeaturedWork from "@/components/sections/FeaturedWork";
import AboutAccordion from "@/components/sections/AboutAccordion";
import News from "@/components/sections/News";
import T from "@/components/i18n/T";

export const metadata: Metadata = buildMetadata({
  title: "JÖRO Studio — Conseil, Architecture & Travaux",
  description:
    "JÖRO Studio conçoit et réalise des espaces hybrides haut de gamme : bureaux, hôtellerie, résidentiel. Design contemporain et engagement écologique depuis 2022.",
  alternates: { canonical: "/" },
});

// Une carte par mission, dans l'ordre d'affichage.
const heroCards: HeroCard[] = missions.map((m, i) => ({
  title: m.homeTitle,
  tags: m.homeTags.split(" • "),
  href: `/nos-missions/${m.slug}`,
  ...missionColors[i],
  slot: `Photo ${m.homeTitle}`,
  image: m.image,
  i18n: `missions.${m.slug}`,
}));

export default function HomePage() {
  return (
    <>
      {/* Hero + missions : hero épinglé, cartes des missions en défilement horizontal (cf. Hero.tsx) */}
      <Hero
        headingLines={homeHeroStrings.headingLines}
        headingKeys={["accueil.hero.titre_1", "accueil.hero.titre_2"]}
        image="/images/hero.webp"
        video="/videos/hero-web.webm"
        detailOne={<T k="accueil.hero.detail_un" fallback={homeHeroStrings.detailOne} />}
        detailTwo={<T k="accueil.hero.detail_deux" fallback={homeHeroStrings.detailTwo} />}
        scrollLabel={<T k="accueil.hero.defiler" fallback={homeHeroStrings.scroll} />}
        cards={heroCards}
      />

      {/* Intro : grande phrase, tagline, paragraphe, lien (d'après la référence) */}
      <Intro />

      {/* Réassurance : bandeaux de logos (remplacent les témoignages tant qu'il n'y a pas de verbatims validés), juste après les chiffres
          de « Qui sommes-nous » pour les appuyer (déc. 2026 ; avant : en fin de page, après les actualités) */}
      <div id="ils-nous-font-confiance">
        {/* Carrousel des missions, 3 cartes (déc. 2026). Ancienne version : <LogoBands /> (fond charbon, bandeaux). */}
        <LogoCards />
      </div>

      <FeaturedWork />

      {/* « Le groupe Asgard » (déc. 2026) : grands noms centrés, photo au survol. Anciennes versions supprimées. */}
      {/* « Le groupe Asgard » (déc. 2026) d'après « our-services.html », animation « fondu », noms cliquables. Version précédente : <AboutEcosystem /> (gardée). */}
      {/* TEST (déc. 2026) : défilement horizontal d'après « section-services.html », version claire. Version gardée en mémoire : <AboutScroll /> (fichier gardé). */}
      {/* COMPARAISON (déc. 2026) : accordéon remis à la place de <AboutHorizontal /> (fichier gardé, à remettre ici). */}
      <AboutAccordion />

      {/* Actualités : lignes vers des pages d'article ou des liens externes (LinkedIn) */}
      <News />
    </>
  );
}
