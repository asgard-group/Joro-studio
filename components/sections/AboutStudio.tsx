import Link from "next/link";
import { aboutStudioStrings } from "@/lib/strings";
import RevealText from "@/components/ui/RevealText";
import PhotoPlaceholder from "@/components/ui/PhotoPlaceholder";

// Chiffres clés (plaquette p.4) : « [xxx] » = à fournir.
const keyFigures = [
  { value: "42", label: "projets réalisés" },
  { value: "[xxx]", label: "m² transformés" },
  { value: "[xxx]", label: "postes aménagés" },
  { value: "[xxx]", label: "clients récurrents" },
];

// Section "Notre studio" — statique (aucune animation). Mise en page 100 %
// fluide : toutes les valeurs sont dans globals.css (.studio, variable --s).
export default function AboutStudio() {
  return (
    <section data-navbar-theme="light" className="studio">
      <div className="studio__inner">
        {/* Cercles décoratifs — derrière le contenu, non cliquables, coupés par
            le overflow:hidden de la section. */}
        {/* eslint-disable-next-line @next/next/no-img-element -- SVG décoratif positionné en absolu, next/image n'apporte rien ici */}
        <img src="/images/logos/svg.svg" alt="" aria-hidden="true" className="studio__ring" />

        <RevealText as="h2" className="studio__title">{aboutStudioStrings.title}</RevealText>
        {/* div (et non p) : la règle globale `p { font-size: 14px !important }`
            sous 768px écraserait la taille de maquette. */}
        <RevealText as="div" className="studio__text" delay={0.15} step={0.07}>{aboutStudioStrings.text}</RevealText>
        {/* Photo de l'équipe : bloc gris en attendant la photo (retour Julia : « photo forte »). */}
        <PhotoPlaceholder slot="Photo équipe Jöro Studio" className="studio__image" />
        <div className="studio__more">
          <dl className="studio__figures">
            {keyFigures.map((f) => (
              <div key={f.label}>
                <dt>{f.value}</dt>
                <dd>{f.label}</dd>
              </div>
            ))}
          </dl>
          <Link href="/a-propos#equipe" className="studio__link">
            {aboutStudioStrings.teamLink}
            <span aria-hidden="true"> →</span>
          </Link>
        </div>
        <div className="studio__label">
          <span className="studio__dot" aria-hidden="true" />
          {aboutStudioStrings.label}
        </div>
      </div>
    </section>
  );
}
