import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { buildMetadata } from "@/lib/metadata";
import { ButtonArrow, Ph, ScrollDown } from "@/components/rf/Rf";
import RfEffects from "@/components/rf/RfEffects";
import T from "@/components/i18n/T";

// Contenu : plaquette Jöro Studio V5, p. 18 et 19 (« La performance durable, dès l'amont », engagements).
export const metadata: Metadata = buildMetadata({
  title: "Engagement",
  description: "La performance durable dès l’amont : rénover pour consommer moins, conformité, certifications et matériaux concrets.",
  alternates: { canonical: "/engagement" },
});

// Bandeau défilant : les 10 cadres d'origine (formats inchangés). Photos fournies (déc. 2026) dans les cadres 1 et 4 ;
// les autres restent à fournir (libellés d'origine).
const slides: { ar: string; slot: string; src?: string; alt?: string; position?: string }[] = [
  { ar: "473/631", slot: "Photo Jöro House", src: "/images/engagement/evenement-3.webp", alt: "Prise de parole au micro devant un kakémono 1% for the Planet", position: "30% 50%" },
  { ar: "1", slot: "Photo 27 Lucien Sampaix", src: "/images/engagement/evenement-6.webp", alt: "Prise de parole au micro devant un public assis, à côté d’un kakémono 1% for the Planet" },
  { ar: "1", slot: "Photo 30 Marceau", src: "/images/engagement/evenement-8.webp", alt: "Présentation au micro devant une salle comble, à côté d’un kakémono 1% for the Planet" },
  { ar: "1", slot: "Photo chantier", src: "/images/engagement/evenement-4.webp", alt: "Conférence devant un public, à côté d’un kakémono 1% for the Planet" },
  { ar: "473/631", slot: "Photo matériaux" },
  { ar: "1", slot: "Photo atelier" },
  { ar: "3/2", slot: "Photo mobilier" },
  { ar: "1", slot: "Photo équipe" },
  { ar: "473/631", slot: "Photo détail" },
  { ar: "1", slot: "Photo projet" },
];

export default function EngagementPage() {
  return (
    <main className="rf" data-navbar-theme="light">
      <RfEffects />
      <header className="headerGeneral g" data-header>
        <div className="headerGeneral__content">
          <div className="headerGeneral__highlight">
            <Ph src="/images/engagement/visuel-header.webp" alt="Échanges entre participants devant un kakémono 1% for the Planet" sizes="(min-width: 992px) 30vw, 60vw" priority />
            <span className="font-S"><T k="engagement.header.surtitre" /></span>
          </div>
          <div className="headerGeneral__title">
            <h1 className="font-3XL"><T k="engagement.header.titre" /></h1>
          </div>
          <div className="headerGeneral__button">
            <ScrollDown />
          </div>
        </div>
        <div className="headerGeneral__image">
          <Ph src="/images/engagement/header-3.webp" alt="Prise de parole au micro devant une salle comble, à côté d’un kakémono 1% for the Planet" sizes="(min-width: 992px) 50vw, 100vw" priority />
        </div>
      </header>

      <section className="introDouble g">
        <div className="introDouble__header font-S">
          <span className="introDouble__tab"><T k="engagement.intro.onglet" /></span>
        </div>
        <div className="introDouble__wrap">
          {/* Titre allongé sur 3 lignes (déc. 2026), phrases de la plaquette V5 (p. 5 et p. 19) — À FAIRE VALIDER.
              Avant : « Rénover pour consommer moins. Repenser sans effacer : parquets, bétons cirés et bois sont conservés. » */}
          <h2 className="introDouble__intro font-L">
            <T k="engagement.intro.titre" />
          </h2>
          {/* Texte composé des sept engagements de la plaquette V5 (p. 18), sans ajout. */}
          <p className="introDouble__main">
            <T k="engagement.intro.texte" />
            {/* Ajout déc. 2026 : les trois points de la plaquette V5 (p. 19), reformulés en phrase — À FAIRE VALIDER. */}
            {" "}<T k="engagement.intro.texte_perf" />
          </p>
        </div>
      </section>

      <div className="imageSlider">
        <div className="imageSlider__track">
          {slides.map((sl, i) => (
            <figure key={i} className="imageSlider__slide" style={{ "--ar": sl.ar, margin: 0 } as CSSProperties} data-imageanimate>
              {sl.src ? <Ph src={sl.src} alt={sl.alt} sizes="(min-width: 992px) 50vw, 90vw" position={sl.position} /> : <Ph slot={sl.slot} />}
            </figure>
          ))}
        </div>
      </div>

      <div className="imageFull" data-imageanimate>
        <Ph src="/images/engagement/pleine-largeur-2.webp" alt="Table ronde JÖRO × Cœur de Forêt devant le public, à côté d’un kakémono 1% for the Planet" />
      </div>

      <section className="generalCta g">
        <p className="generalCta__text font-L"><T k="engagement.cta" /></p>
        <div className="generalCta__button">
          <ButtonArrow href="/contact">Contact</ButtonArrow>
        </div>
      </section>
    </main>
  );
}
