"use client";

import { useState } from "react";
import Image from "next/image";

export const items = [
  {
    name: "Jöro Studio",
    text: "Conseil, pilotage de projets, maîtrise d’œuvre, contractant général, mobilier et FF&E.",
    // Photo retenue le 7 déc. 2026 (choix des matériaux à table : plan, échantillons de bois, nuanciers). Autre photo
    // fournie le même jour, gardée : joro-studio.webp (vue de dessus, mains). Avant :
    // /images/equipe/equipe-tournelles-pose.webp (l'équipe aux Tournelles, position "50% 75%").
    image: "/images/groupe/joro-studio-2.webp",
    alt: "Choix des matériaux à table : plan, échantillons de bois et nuanciers de tissus",
  },
  {
    name: "Asgard REIM",
    text: "Investissement, acquisition, cession. Asset et property management.",
    image: "/images/realisations/54-taitbout-facade.webp",
    alt: "Façade d’immeuble parisien",
  },
  {
    name: "Jöro",
    text: "Exploitation : plateforme de services immobiliers.",
    image: "/images/realisations/joro-house-facade.webp",
    alt: "Façade de la Jöro House",
  },
  {
    name: "Atelier Vidar",
    text: "Conception et agencements sur-mesure.",
    // Photo retenue (7 déc. 2026) : découpe sur la scie à panneaux, t-shirt « atelier vidar ». Autres photos fournies le
    // même jour, gardées : atelier-vidar.webp (SketchUp, cadrer avec position "100% 50%") et atelier-vidar-2.webp (de dos,
    // casque). Avant : /images/missions-mobilier.webp.
    image: "/images/groupe/atelier-vidar-3.webp",
    alt: "Découpe d’un panneau sur la scie à panneaux de l’Atelier Vidar",
    position: "100% 50%", // cadrée à droite : le logo du t-shirt, déjà au bord de la photo, n'est pas coupé davantage
  },
];

// Section « Le groupe Asgard » de l'accueil (déc. 2026), version retenue (ancienne « démo 2 ») : libellé centré, noms des
// entités en très grand, centrés ; au survol (ou clic), le nom passe en charbon, une petite photo apparaît à droite et
// le texte de l'entité s'affiche sous la liste. Textes : plaquette V5 p. 4, sans « AMO ».
// Photos À FAIRE VALIDER (aucune photo propre à Asgard REIM, Jöro ou Atelier Vidar dans le projet).
// Écartés et supprimés (déc. 2026) : liste à gauche + photo à droite, photo plein cadre, photo à gauche, gros numéros,
// ainsi que les anciennes versions de la section (AboutAccordion, AboutSplit, AboutQuote, TeamIntro). Titre « Conseil 360° : valoriser votre actif comme les nôtres » et numéros 01–04 retirés.

export default function AboutEcosystem() {
  const [a, setA] = useState(0);
  return (
    <section data-navbar-theme="light" className="ecoD ecoD2">
      <div className="ecoD__inner">
        <div className="ecoD2__stage">
          {/* Titre « Conseil 360° : valoriser votre actif comme les nôtres » retiré (déc. 2026) ; libellé centré au-dessus des noms. */}
          <h2 className="secLabel ecoD2__label">Le groupe Asgard</h2>
          <ul className="ecoD2__list">
            {items.map((it, i) => (
              <li key={it.name} className="ecoD2__item" data-on={i === a ? "" : undefined}>
                <button
                  type="button"
                  className="ecoD2__row"
                  aria-pressed={i === a}
                  onMouseEnter={() => setA(i)}
                  onFocus={() => setA(i)}
                  onClick={() => setA(i)}
                >
                  <span className="ecoD2__name">{it.name}</span>
                </button>
                {/* Petite photo à côté du nom actif. */}
                <span className="ecoD2__thumb" aria-hidden="true">
                  <Image src={it.image} alt="" fill sizes="240px" loading="eager" className="object-cover" style={it.position ? { objectPosition: it.position } : undefined} />
                </span>
              </li>
            ))}
          </ul>
          <p className="ecoD2__text" aria-live="polite">
            {items[a].text}
          </p>
        </div>
      </div>
    </section>
  );
}
