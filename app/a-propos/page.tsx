import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { Filters, Ph, ScrollDown } from "@/components/rf/Rf";
import RfEffects from "@/components/rf/RfEffects";
import ScrollCards from "@/components/rf/ScrollCards";
import EightSteps from "@/components/rf/EightSteps";
import { valueWays } from "@/data/missions";
import T from "@/components/i18n/T";
import { tr } from "@/lib/i18n/dict";

export const metadata: Metadata = buildMetadata({
  title: "À propos",
  description: "L’histoire de JÖRO Studio et son équipe.",
  alternates: { canonical: "/a-propos" },
});

// Contenu : plaquette Jöro Studio V5 (p. 4 et 27). Groupes du filtre de l'équipe déduits des fonctions.
// `photo` : portrait dans /public/images/equipe/ (à associer à chaque membre ; sans photo → bloc gris).
// `id` : clé de traduction de la fonction (locales/pages.yml, apropos.equipe.roles).
const team: { id: string; name: string; role: string; cat: string; photo?: string }[] = [
  { id: "romain-ruby", name: "Romain Ruby", role: "Fondateur et directeur général Asgard Group et Jöro", cat: "direction", photo: "/images/equipe/photo-1.webp" },
  { id: "clotilde-canon", name: "Clotilde Canon", role: "Directrice générale Jöro Studio", cat: "direction", photo: "/images/equipe/photo-6.webp" },
  { id: "andre-zina", name: "André Zina", role: "Référent technique AMO grands projets", cat: "technique", photo: "/images/equipe/photo-5.webp" },
  { id: "benjamin-boubrit", name: "Benjamin Boubrit", role: "Responsable travaux", cat: "technique", photo: "/images/equipe/photo-7.webp" },
  { id: "imane-graffion", name: "Imane Graffion", role: "Responsable des achats", cat: "technique", photo: "/images/equipe/photo-8.webp" },
  { id: "leslie-triquet", name: "Leslie Triquet", role: "Chef de projet, architecte d’intérieur, directrice artistique", cat: "architecture", photo: "/images/equipe/photo-2.webp" },
  { id: "lucile-raousset", name: "Lucile Raousset", role: "Chef de projet, architecte d’intérieur", cat: "architecture", photo: "/images/equipe/photo-9.webp" },
  { id: "eric-rabiller", name: "Éric Rabiller", role: "Architecte d’intérieur", cat: "architecture", photo: "/images/equipe/photo-3.webp" },
  { id: "margerie-regnier", name: "Margerie Regnier", role: "Architecte d’intérieur", cat: "architecture", photo: "/images/equipe/photo-4.webp" },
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
            <span className="font-S"><T k="apropos.header.surtitre" /></span>
          </div>
          <div className="headerGeneral__intro font-B"><T k="apropos.header.intro" /></div>
          <div className="headerGeneral__title">
            <h1 className="font-3XL"><T k="apropos.header.titre" /></h1>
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
          <span className="introDouble__tab"><T k="apropos.intro.onglet" /></span>
        </div>
        <div className="introDouble__wrap">
          {/* ≥ 1440 px : coupures fixes pour reproduire le découpage de la référence (4 lignes, fins irrégulières). */}
          <h2 className="introDouble__intro introDouble__intro--fixed font-L">
            <T k="apropos.intro.titre" />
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
              <T k="apropos.texte.p1" />
            </p>
          <p>
              <T k="apropos.texte.p2" />
            </p>
        </div>
      </div>

      {/* ESSAI (déc. 2026) : « Quatre façons de créer de la valeur » avec l'UI du carrousel des pages missions
          (ScrollCards, cartes qui défilent à l'horizontale). Ancienne version : <ValueWays /> (4 colonnes avec photos). */}
      {/* i18n (déc. 2026) : versions anglaises passées via les props *En (locales/pages.yml apropos.valeur.*,
          locales/missions.yml missions.valueWays.*) ; ScrollCards affiche les deux langues. */}
      <ScrollCards
        id="valeur"
        eyebrow="Investisseurs et propriétaires"
        title={"Quatre façons de créer\nde la valeur"}
        intro="Face à l’obsolescence, aux exigences ESG et à des utilisateurs plus sélectifs, un actif garde sa valeur s’il sait se renouveler."
        // Pictos sur mesure mis de côté (déc. 2026) : components/rf/valueArts.tsx. Pour les remettre :
        // items={valueWays.map((w, i) => ({ text: `${w.title} : ${w.text}`, icon: valueArts[i] }))}
        items={valueWays.map((w, i) => ({
          text: `${w.title} : ${w.text}`,
          textEn: `${tr(`missions.valueWays.${i}.title`, "en")}: ${tr(`missions.valueWays.${i}.text`, "en")}`,
        }))}
        eyebrowEn={tr("apropos.valeur.eyebrow", "en")}
        titleEn={tr("apropos.valeur.titre", "en")}
        introEn={tr("apropos.valeur.intro", "en")}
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
            <div className="filterApi__tagline font-XS"><T k="apropos.equipe.tagline" /></div>
            <h2 className="filterApi__intro font-L"><T k="apropos.equipe.titre" /></h2>
          </div>
          {/* i18n : libellés bilingues (apropos.equipe.filtres.*). */}
          <Filters
            items={[
              { key: "direction", label: <T k="apropos.equipe.filtres.direction" /> },
              { key: "architecture", label: <T k="apropos.equipe.filtres.architecture" /> },
              { key: "technique", label: <T k="apropos.equipe.filtres.technique" /> },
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
              <span className="memberCard__department font-XS"><T k={`apropos.equipe.roles.${m.id}`} fallback={m.role} /></span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
