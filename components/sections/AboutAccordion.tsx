"use client";

import { useState } from "react";
import Image from "next/image";
import T from "@/components/i18n/T";
import { useT } from "@/lib/i18n/useT";

// Section « Conseil 360° » (accueil, test déc. 2026) : présente la chaîne de valeur d'Asgard Group (plaquette V5, p. 4).
// Mise en page d'après la référence « Why choose us » : en-tête (libellé, titre, chapô), grande photo à gauche,
// accordéon à droite (filets gris, + qui pivote en ×, un seul panneau ouvert), UI du site.
// Textes repris mot pour mot de la plaquette p. 4 (Asgard Group : « Chaîne de valeur intégrée », au centre du schéma), sauf « AMO », retiré de la liste de JÖRO STUDIO (service supprimé du
// site en nov. 2026). Photo : l'équipe (chantier des Tournelles), 2e version au survol (aucune image propre à Asgard REIM, Jöro ou Atelier Vidar dans le projet).
// Version précédente de cet accordéon (Romain Ruby, Clotilde Canon, Asgard Group) : voir l'historique de la conversation ;
// autres versions gardées : AboutSplit.tsx, AboutQuote.tsx, TeamIntro.tsx.
export const items: { title: string; lines: string[]; extra?: string }[] = [
  {
    title: "Asgard Group",
    // Texte fourni par l'utilisatrice (reprend le chapô de la plaquette p. 4).
    lines: [
      "Société mère, ASGARD GROUP réunit en interne toute la chaîne de valeur, de l’investissement à l’exploitation.",
    ],
  },
  {
    title: "Jöro Studio",
    lines: ["Conseil, pilotage de projets, maîtrise d’œuvre, contractant général, mobilier et FF&E."],
  },
  { title: "Asgard REIM", lines: ["Investissement, acquisition, cession — Asset et property management."] },
  {
    title: "Jöro",
    lines: ["Exploitation : plateforme de services immobiliers."],
  },
  { title: "Atelier Vidar", lines: ["Conception et agencements sur-mesure."] },
];

// Clés de traduction des textes (locales/accueil.yml, accueil.groupe.*) ; les noms des sociétés ne se traduisent pas.
const ids: Record<string, string> = {
  "Asgard Group": "asgard_group",
  "Jöro Studio": "joro_studio",
  "Asgard REIM": "asgard_reim",
  "Jöro": "joro",
  "Atelier Vidar": "atelier_vidar",
};

export default function AboutAccordion() {
  const [open, setOpen] = useState(0); // Asgard Group ouvert par défaut
  const t = useT();

  return (
    <section data-navbar-theme="light" className="aac">
      <div className="aac__inner">
        {/* div et non p : sur mobile, une règle globale force tous les p à 14 px. */}
        <div className="secLabel"><T k="accueil.groupe.label" /></div>
        <h2 className="secTitle"><T k="accueil.groupe.titre" /></h2>

        <div className="aac__grid">
          {/* Photo d'équipe posée ; au survol, la version qui rit apparaît en fondu (« 26-04-Joro Asgard Tournelles1074-V1 »
              et « …1082-V1 », réduites à 2000 px en webp). */}
          <div className="aac__photo">
            <Image src="/images/equipe/equipe-tournelles-pose.webp" alt={t("accueil.groupe.photo_alt", "L’équipe JÖRO Studio sur le chantier des Tournelles")} fill sizes="(min-width: 992px) 55vw, 100vw" className="object-cover" />
            <Image src="/images/equipe/equipe-tournelles-rires.webp" alt="" aria-hidden="true" fill sizes="(min-width: 992px) 55vw, 100vw" loading="eager" className="object-cover aac__photoHover" />
          </div>

          <div>
            <div className="aac__list">
              {items.map((it, i) => {
                const isOpen = i === open;
                return (
                  <div key={it.title} className="aac__item" data-open={isOpen ? "" : undefined}>
                    <button
                      type="button"
                      className="aac__head"
                      aria-expanded={isOpen}
                      aria-controls={`aac-panel-${i}`}
                      onClick={() => setOpen(isOpen ? -1 : i)}
                    >
                      <span className="aac__title">{it.title}</span>
                      <svg className="aac__icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                        <path d="M8 1v14M1 8h14" />
                      </svg>
                    </button>
                    <div id={`aac-panel-${i}`} className="aac__panel" role="region">
                      <div className="aac__panelInner">
                        <div className="aac__body">
                          <div>
                            {it.lines.map((l, j) => (
                              <div key={l}>{ids[it.title] ? <T k={`accueil.groupe.${ids[it.title]}${j ? `_${j + 1}` : ""}`} fallback={l} /> : l}</div>
                            ))}
                          </div>
                          {it.extra && <div className="aac__extra">{it.extra}</div>}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
