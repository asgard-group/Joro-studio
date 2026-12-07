"use client";

import { useState } from "react";
import Image from "next/image";

// Test (déc. 2026) d'après la maquette « À propos - version corrigée » (Apropos.dc.html), sans le libellé
// « À propos » ni son filet (retirés) : citation de Romain Ruby en italique, signature, puis 3 colonnes : les deux portraits, la présentation
// d'Asgard Group, le rôle de Jöro Studio + lien « Découvrir ASGARD GROUP » avec flèche dans une pastille.
// Textes repris de la maquette (identiques à TeamIntro.tsx). ⚠️ Citation PROVISOIRE (formulations de la plaquette,
// p. 4 et p. 18), à faire valider par Romain Ruby. Portraits : ceux de la page À propos.
// Version précédente (portraits cliquables qui changent la citation) : TeamIntro.tsx, gardé tel quel.
// Portraits cliquables (comme TeamIntro.tsx) : un clic affiche la citation de la personne ; noir et blanc, couleur au
// survol et pour la personne active (.team-portrait), fondu au changement (.team-quote).
// ⚠️ Citation de Clotilde Canon reprise de TeamIntro.tsx, PROVISOIRE elle aussi (à faire valider).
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

export default function AboutQuote() {
  const [active, setActive] = useState(0);
  const m = people[active];
  // Grille, responsive et tailles de texte repris de l'intro de la page Engagement (.introDouble, app/rf.css) :
  // citation en font-XL (32 → 50 px, agrandie) sur 1/-5 puis 1/-6 colonnes, texte en 16 px sur 2 colonnes (≥ 768 px) calé sur
  // 5/-1 (≥ 992 px) puis 7/-3 (≥ 1280 px) ; les portraits occupent l'espace libre à gauche du texte.
  return (
    <section data-navbar-theme="light" className="rf aboutQ bg-[#F3F2ED] text-[#111111]">
      <div className="introDouble g">
        <div className="introDouble__wrap">
          {/* key : bloc remonté à chaque changement de personne, ce qui relance le fondu. */}
          <div key={m.name} className="introDouble__intro team-quote" aria-live="polite">
            <blockquote className="font-XL m-0 italic">« {m.quote} »</blockquote>
            <div className="font-B aboutQ__by">
              <span className="font-semibold">{m.name}</span>, {m.role}
            </div>
          </div>

          <div className="aboutQ__photos">
            {people.map((p, i) => (
              <button
                key={p.name}
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={active === i}
                aria-label={`Afficher la citation de ${p.name}`}
                className="team-portrait relative aspect-[5/7] min-w-0 flex-1 cursor-pointer overflow-hidden border-0 bg-transparent p-0"
              >
                <Image src={p.photo} alt={p.name} fill sizes="(min-width: 1280px) 20vw, 50vw" className="object-cover" />
              </button>
            ))}
          </div>

          <div className="introDouble__main aboutQ__main">
            <p>
              JÖRO STUDIO s’inscrit au sein d’ASGARD GROUP, qui intègre l’ensemble de la chaîne de valeur immobilière : ASGARD
              REIM pour l’investissement et l’asset management, JÖRO pour l’exploitation et ATELIER VIDAR pour la conception et
              les agencements sur mesure.
            </p>
            <p>
              Au sein du groupe, JÖRO STUDIO réunit conseil, pilotage de projets, maîtrise d’œuvre, contractant général, mobilier
              et FF&amp;E. Une expertise intégrée, un interlocuteur unique, de la première esquisse à l’exploitation.
            </p>
            {/* Lien repris de « Tous les projets » (Réalisations) : texte + flèche dans une pastille qui s'allonge au survol ; flèche penchée ↗ (lien externe). */}
            <a href="https://asgard-group.fr/" target="_blank" rel="noopener noreferrer" className="intro-link aboutQuote__link">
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
        </div>
      </div>
    </section>
  );
}
