"use client";

import { useState } from "react";
import Image from "next/image";

// UI du site appliquée (libellé .secLabel, lien .intro-link, légende en encart sombre flouté comme la grande carte
// de « Réalisations »). Test (déc. 2026) d'après une référence fournie (bloc « Recognised on two world stages ») : carte en deux moitiés.
// À gauche, sur fond clair bordé d'un filet : libellé en capitales précédé d'un point, citation en grand, signature,
// présentation du groupe, puis lien en capitales souligné en bas. À droite, photo pleine hauteur avec dégradé sombre
// en bas : les deux portraits en vignettes cliquables (à la place des logos de prix de la référence), nom en capitales
// et fonction. Un clic sur une vignette change la citation, la grande photo et la légende.
// Textes repris de AboutQuote.tsx (version précédente, gardée telle quelle). ⚠️ Citations PROVISOIRES, à faire valider.
const people = [
  {
    name: "Romain Ruby",
    role: "Fondateur & DG — Asgard Group & Jöro",
    photo: "/images/equipe/photo-1.webp",
    quote: "Nous valorisons votre actif comme le nôtre. Chaque lieu est pensé pour ceux qui le vivront. Cette conviction guide chacune de nos décisions.",
  },
  {
    name: "Clotilde Canon",
    role: "Directrice générale — Jöro Studio",
    photo: "/images/equipe/photo-6.webp",
    quote: "Un seul interlocuteur, de la première esquisse à l’exploitation : c’est ainsi que l’on tient coûts, délais et qualité.",
  },
];

export default function AboutSplit() {
  const [active, setActive] = useState(0);
  const m = people[active];

  return (
    <section data-navbar-theme="light" className="asp">
      <div className="asp__card">
        <div className="asp__left">
          {/* div et non p : sur mobile, une règle globale force tous les p à 14 px. */}
          <div className="secLabel">Un studio du groupe Asgard</div>
          <div key={m.name} className="team-quote" aria-live="polite">
            <blockquote className="asp__quote">«&nbsp;{m.quote}&nbsp;»</blockquote>
            <div className="asp__by">
              <span className="font-semibold">{m.name}</span>, {m.role}
            </div>
          </div>
          <div className="asp__text">
            <div>
              JÖRO STUDIO s’inscrit au sein d’ASGARD GROUP, qui intègre l’ensemble de la chaîne de valeur immobilière&nbsp;:
              ASGARD REIM pour l’investissement et l’asset management, JÖRO pour l’exploitation et ATELIER VIDAR pour la
              conception et les agencements sur mesure.
            </div>
            <div>
              Au sein du groupe, JÖRO STUDIO réunit conseil, pilotage de projets, maîtrise d’œuvre, contractant général, mobilier
              et FF&amp;E. Une expertise intégrée, un interlocuteur unique, de la première esquisse à l’exploitation.
            </div>
          </div>
          {/* Lien du site (comme « Tous les projets ») : flèche penchée dans une pastille qui s'allonge au survol. */}
          <a href="https://asgard-group.fr/" target="_blank" rel="noopener noreferrer" className="intro-link aboutQuote__link asp__link">
            <span className="intro-link__t">Découvrir ASGARD GROUP</span>
            <span className="intro-link__a" aria-hidden="true">
              <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1">
                <path d="M1 6h10M7 2l4 4-4 4" transform="rotate(-45 6 6)" />
              </svg>
              <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1">
                <path d="M1 6h10M7 2l4 4-4 4" transform="rotate(-45 6 6)" />
              </svg>
            </span>
          </a>
        </div>

        <div className="asp__right">
          <div key={m.photo} className="asp__photo team-quote">
            <Image src={m.photo} alt={m.name} fill sizes="(min-width: 992px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="asp__overlay">
            <div className="asp__thumbs">
              {people.map((p, i) => (
                <button
                  key={p.name}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-pressed={active === i}
                  aria-label={`Afficher la citation de ${p.name}`}
                  className="asp__thumb"
                >
                  <Image src={p.photo} alt="" fill sizes="96px" className="object-cover" />
                </button>
              ))}
            </div>
            <div className="bp__title asp__name">{m.name}</div>
            <div className="bp__loc asp__role">{m.role}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
