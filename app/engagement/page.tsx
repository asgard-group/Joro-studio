import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { buildMetadata } from "@/lib/metadata";
import { ButtonArrow, Ph, ScrollDown } from "@/components/rf/Rf";
import RfEffects from "@/components/rf/RfEffects";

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
            <span className="font-S">Tenir ce qui a été promis.</span>
          </div>
          <div className="headerGeneral__title">
            <h1 className="font-3XL">Engagement</h1>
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
          <span className="introDouble__tab">La performance durable, dès l’amont</span>
        </div>
        <div className="introDouble__wrap">
          {/* Titre allongé sur 3 lignes (déc. 2026), phrases de la plaquette V5 (p. 5 et p. 19) — À FAIRE VALIDER.
              Avant : « Rénover pour consommer moins. Repenser sans effacer : parquets, bétons cirés et bois sont conservés. » */}
          <h2 className="introDouble__intro font-L">
            Rénover pour consommer moins. Repenser sans effacer : parquets, bétons cirés et bois sont conservés, car élégance
            et performance ne s’opposent pas.
          </h2>
          {/* Texte composé des sept engagements de la plaquette V5 (p. 18), sans ajout. */}
          <p className="introDouble__main">
            L’usage d’abord : chaque décision de conception part de ceux qui vivront les lieux. L’exigence environnementale est
            intégrée dès la conception, pas ajoutée à la fin. Nous tenons les coûts, les délais et la qualité : un directeur de
            projet identifié et un suivi chaque semaine. La transparence guide chaque étape : les travaux supplémentaires sont
            validés par écrit avant toute intervention, et nous travaillons à livre ouvert, avec une maîtrise totale du budget et
            de la gestion des achats. Un interlocuteur unique vous accompagne de la première esquisse à l’exploitation. Enfin,
            nous défendons le savoir-faire artisanal : des artisans locaux, un mobilier made in France ou Europe, du sur-mesure.
            {/* Ajout déc. 2026 : les trois points de la plaquette V5 (p. 19), reformulés en phrase — À FAIRE VALIDER. */}
            {" "}Pour une performance durable, nous sécurisons la conformité (décret tertiaire, taxonomie européenne), visons la
            bonne certification (BREEAM, HQE, WELL) et choisissons concret : matériaux biosourcés, réemploi, circuit court.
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
        <p className="generalCta__text font-L">Parlons de votre actif</p>
        <div className="generalCta__button">
          <ButtonArrow href="/contact">Contact</ButtonArrow>
        </div>
      </section>
    </main>
  );
}
