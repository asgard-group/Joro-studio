"use client";

import { useEffect, useRef } from "react";
import { processPhases } from "@/data/missions";
import { initHoverThumb } from "@/lib/hoverThumb";

// ESSAI (déc. 2026) — « Notre processus » (page Conseil) avec la mise en page « Dernières actualités » de l'accueil
// (classes .nw) : une ligne par phase (intitulé, description, livrable à droite) et vignette au survol.
// ⚠️ PHOTOS PROVISOIRES : visuels déjà présents sur le site (pages missions), à remplacer par des photos propres
// à chaque phase.
const images = [
  "/images/missions-conseil.webp",
  "/images/missions-conception.webp",
  "/images/missions-execution.webp",
  "/images/missions-contractant.webp",
];

export default function ProcessList() {
  const sectionRef = useRef<HTMLElement>(null);
  const hoverRef = useRef<HTMLDivElement>(null);
  useEffect(() => initHoverThumb(sectionRef.current, hoverRef.current), []);

  return (
    <section ref={sectionRef} className="nw nw--process" data-navbar-theme="light">
      <h2 className="nw__title">Notre processus</h2>
      {/* Mention au-dessus de la colonne de droite (ordinateur) ; sur mobile, « Livrable : » devant chaque livrable. */}
      <p className="nw__colHead" aria-hidden="true">
        Livrable
      </p>
      <div ref={hoverRef} className="nw__hover" aria-hidden="true" />
      <ul className="nw__list">
        {processPhases.map((p, i) => (
          <li key={p.n} className="nw__item" data-image={images[i % images.length]}>
            <h3 className="nw__itemTitle">
              {p.label} · {p.title}
            </h3>
            <p className="nw__excerpt">{p.text}</p>
            <span className="nw__date">
              <span className="nw__datePrefix">Livrable : </span>
              {p.deliverable.replace("\n", " ")}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
