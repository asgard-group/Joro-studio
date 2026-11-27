import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { homeHeroStrings } from "@/lib/strings";
import Hero from "@/components/sections/Hero";
import IntroMetrics from "@/components/sections/IntroMetrics";
import ServicesAll from "@/components/sections/ServicesAll";
import ServiceReveal from "@/components/sections/ServiceReveal";
import ServiceStage from "@/components/sections/ServiceStage";
import { missions } from "@/data/missions";
import LogoBands from "@/components/sections/LogoBands";
import CTA from "@/components/sections/CTA";
import FeaturedWork from "@/components/sections/FeaturedWork";
import TeamIntro from "@/components/sections/TeamIntro";

export const metadata: Metadata = buildMetadata({
  title: "JÖRO Studio — Conseil, Architecture & Travaux",
  description:
    "JÖRO Studio conçoit et réalise des espaces hybrides haut de gamme : bureaux, hôtellerie, résidentiel. Design contemporain et engagement écologique depuis 2022.",
  alternates: { canonical: "/" },
});

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <Hero
        headingLines={homeHeroStrings.headingLines}
        scrollHint={homeHeroStrings.scroll}
        image="/images/hero.webp"
        video="/videos/hero-web.webm"
      />

      {/* À propos + chiffres clés (maquette Figma) — remplace le bandeau de chiffres et « À qui nous nous adressons ».
          Les composants StatsBand et Audiences sont conservés dans components/sections/ mais ne sont plus affichés. */}
      <IntroMetrics />

      {/* Nos missions : mise en page d'origine (intro, puis une mission par écran, vidéo en fond) avec les 4 missions.
          La 1re (Conseil) est dans ServicesAll ; les 3 suivantes se dévoilent par le bas (ServiceStage). */}
      <div id="nos-missions">
        <ServicesAll />
      </div>
      <ServiceStage>
        <ServiceReveal
          title={`${missions[1].n}. ${missions[1].homeTitle}`}
          tags={missions[1].homeTags}
          description={missions[1].homeText}
          video="/videos/vecteezy_unrecognizable-female-carpenter-or-furniture-designer_71265347.webm"
          flipX
          overlayClass="bg-[rgba(35,6,6,0.2)] mix-blend-soft-light"
        />
        <ServiceReveal
          title={`${missions[2].n}. ${missions[2].homeTitle}`}
          tags={missions[2].homeTags}
          description={missions[2].homeText}
          video="/videos/travaux-web.webm"
          poster="/images/posters/travaux-poster.webp"
          overlayClass="bg-[rgba(28,38,38,0.2)] mix-blend-color-dodge"
        />
        <ServiceReveal
          title={`${missions[3].n}. ${missions[3].homeTitle}`}
          tags={missions[3].homeTags}
          description={missions[3].homeText}
          video="/videos/marketing-suite-web.webm"
          poster="/images/posters/marketing-suite-poster.webp"
          overlayClass="bg-[rgba(96,96,96,0.2)] mix-blend-lighten"
        />
      </ServiceStage>

      <div id="nos-realisations">
        <FeaturedWork />
      </div>

      {/* Équipe : citation + portraits (contenu à fournir) */}
      <TeamIntro />

      {/* Réassurance : bandeaux de logos (remplacent les témoignages tant qu'il n'y a pas de verbatims validés) */}
      <div id="ils-nous-font-confiance">
        <LogoBands />
      </div>

      <div id="contact">
        <CTA />
      </div>
    </>
  );
}
