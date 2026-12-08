import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { Filters, Ph, ScrollDown } from "@/components/rf/Rf";
import RfEffects from "@/components/rf/RfEffects";
import ScrollCards from "@/components/rf/ScrollCards";
import EightSteps from "@/components/rf/EightSteps";
import { valueWays } from "@/data/missions";

export const metadata: Metadata = buildMetadata({
  title: "À propos",
  description: "L’histoire de JÖRO Studio et son équipe.",
  alternates: { canonical: "/a-propos" },
});

// Contenu : plaquette Jöro Studio V5 (p. 4 et 27). Groupes du filtre de l'équipe déduits des fonctions.
// `photo` : portrait dans /public/images/equipe/ (à associer à chaque membre ; sans photo → bloc gris).
const team: { name: string; role: string; cat: string; photo?: string }[] = [
  { name: "Romain Ruby", role: "Fondateur et directeur général Asgard Group et Jöro", cat: "direction", photo: "/images/equipe/photo-1.webp" },
  { name: "Clotilde Canon", role: "Directrice générale Jöro Studio", cat: "direction", photo: "/images/equipe/photo-6.webp" },
  { name: "André Zina", role: "Référent technique AMO grands projets", cat: "technique", photo: "/images/equipe/photo-5.webp" },
  { name: "Benjamin Boubrit", role: "Responsable travaux", cat: "technique", photo: "/images/equipe/photo-7.webp" },
  { name: "Imane Graffion", role: "Responsable des achats", cat: "technique", photo: "/images/equipe/photo-8.webp" },
  { name: "Leslie Triquet", role: "Chef de projet, architecte d’intérieur, directrice artistique", cat: "architecture", photo: "/images/equipe/photo-2.webp" },
  { name: "Lucile Raousset", role: "Chef de projet, architecte d’intérieur", cat: "architecture", photo: "/images/equipe/photo-9.webp" },
  { name: "Éric Rabiller", role: "Architecte d’intérieur", cat: "architecture", photo: "/images/equipe/photo-3.webp" },
  { name: "Margerie Regnier", role: "Architecte d’intérieur", cat: "architecture", photo: "/images/equipe/photo-4.webp" },
];


// Page À propos — mise en page de la référence : en-tête, intro, deux visuels, texte, équipe filtrable.
export default function AProposPage() {
  return (
    <main className="rf" data-navbar-theme="light">
      <RfEffects />
      <header className="headerGeneral g" data-header>
        <div className="headerGeneral__content">
          <div className="headerGeneral__highlight">
            {/* Photo verticale dans un cadre horizontal : cadrage sur les deux personnes au comptoir. */}
            <Ph src="/images/equipe/studio-bar.webp" alt="Deux membres de l’équipe au comptoir, sous une verrière" sizes="(min-width: 768px) 25vw, 60vw" position="center 58%" />
            <span className="font-S">Conseil · Architecture · Travaux</span>
          </div>
          <div className="headerGeneral__intro font-B">Élégance, performance et respect de l’environnement ne s’opposent pas. Chaque projet part des usages de ceux qui l’occuperont.</div>
          <div className="headerGeneral__title">
            <h1 className="font-3XL">À propos</h1>
          </div>
          <div className="headerGeneral__button">
            <ScrollDown />
          </div>
        </div>
        <div className="headerGeneral__image">
          <Ph src="/images/equipe/a-propos-header.webp" alt="Pièce aux poutres apparentes avec table ovale, banquette et bibliothèque" priority sizes="(min-width: 992px) 45vw, 100vw" />
        </div>
      </header>

      <section className="introDouble g">
        <div className="introDouble__header font-S">
          <span className="introDouble__tab">À propos de nous</span>
        </div>
        <div className="introDouble__wrap">
          {/* ≥ 1440 px : coupures fixes pour reproduire le découpage de la référence (4 lignes, fins irrégulières). */}
          <h2 className="introDouble__intro introDouble__intro--fixed font-L">
            JÖRO STUDIO est un studio de conception pluridisciplinaire <br className="rf-br" />
            spécialisé dans la transformation des espaces et des actifs <br className="rf-br" />
            immobiliers, avec une approche globale, de la stratégie <br className="rf-br" />
            à la réalisation.
          </h2>
        </div>
      </section>

      <div className="mediaDouble g">
        <figure className="mediaDouble__small" style={{ margin: 0 }} data-imageanimate>
          <Ph src="/images/equipe/studio-chantier.webp" alt="Deux compagnons montant un échafaudage sur un chantier" sizes="(min-width: 768px) 35vw, 100vw" />
        </figure>
        <figure className="mediaDouble__big" style={{ marginInline: 0, marginBottom: 0 }} data-imageanimate>
          {/* Cadrage bas : l’équipe occupe la moitié inférieure de la photo, sous la verrière. */}
          <Ph src="/images/equipe/studio-equipe.webp" alt="L’équipe réunie sur un chantier sous une verrière" sizes="(min-width: 768px) 60vw, 100vw" position="center 80%" />
        </figure>
      </div>

      <div className="blockWysiwyg g">
        <div className="blockWysiwyg__content">
          {/* Adapté du texte LPAS fourni, avec uniquement des éléments de la plaquette V5 (p. 3, 4, 14, 18) et de l’accueil. */}
          <p>
              Installé à Paris, au sein du groupe ASGARD, JÖRO STUDIO travaille aux côtés d’investisseurs, de propriétaires et
              d’utilisateurs sur des projets de bureaux, d’événementiel, d’hôtellerie, de résidentiel haut de gamme et de lieux
              hybrides — des lieux pensés pour être exploités, qui partent des usages de ceux qui les occuperont.
            </p>
          <p>
              Notre approche intégrée réunit conseil, conception et travaux, jusqu’au mobilier, avec un interlocuteur unique de la
              première esquisse à l’exploitation.
            </p>
        </div>
      </div>

      {/* ESSAI (déc. 2026) : « Quatre façons de créer de la valeur » avec l'UI du carrousel des pages missions
          (ScrollCards, cartes qui défilent à l'horizontale). Ancienne version : <ValueWays /> (4 colonnes avec photos). */}
      <ScrollCards
        id="valeur"
        eyebrow="Investisseurs et propriétaires"
        title={"Quatre façons de créer\nde la valeur"}
        intro="Face à l’obsolescence, aux exigences ESG et à des utilisateurs plus sélectifs, un actif garde sa valeur s’il sait se renouveler."
        // Pictos sur mesure mis de côté (déc. 2026) : components/rf/valueArts.tsx. Pour les remettre :
        // items={valueWays.map((w, i) => ({ text: `${w.title} : ${w.text}`, icon: valueArts[i] }))}
        items={valueWays.map((w) => ({ text: `${w.title} : ${w.text}` }))}
        // Démarre au 5e picto du jeu de 8 : les 4 qui ne sont pas les premiers sur les pages missions.
        iconOffset={4}
        // Picto en haut à gauche, intitulé et texte en bas (version retenue en déc. 2026 parmi 3 essais).
        layout="stack"
      />

      {/* « Huit étapes, un seul interlocuteur » (plaquette p. 16), animé au scroll (déc. 2026). */}
      <EightSteps />

      <section className="team g" id="equipe" data-filter-scope style={{ scrollMarginTop: 100 }}>
        <div className="filterApi">
          <div className="filterApi__header">
            <div className="filterApi__tagline font-XS">Notre équipe</div>
            <h2 className="filterApi__intro font-L">Une équipe d’experts au service de votre projet.</h2>
          </div>
          <Filters
            items={[
              { key: "direction", label: "Direction" },
              { key: "architecture", label: "Architecture" },
              { key: "technique", label: "Technique, travaux et achats" },
            ]}
          />
        </div>
        <div className="teamGrid">
          {team.map((m) => (
            <div key={m.name} className="memberCard" data-cat={m.cat}>
              <span className="memberCard__image">
                <Ph
                  src={m.photo}
                  alt={m.photo ? m.name : undefined}
                  slot={`Portrait ${m.name}`}
                  sizes="(min-width: 992px) 25vw, (min-width: 768px) 33vw, 50vw"
                />
              </span>
              <h3 className="memberCard__name">{m.name}</h3>
              <span className="memberCard__department font-XS">{m.role}</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
