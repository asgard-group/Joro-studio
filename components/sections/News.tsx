"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { actualites } from "@/data/actualites";
import { initHoverThumb } from "@/lib/hoverThumb";

// Actualités d'après la référence « homepage » : liste de lignes (titre, extrait, date, flèche ronde), avec une
// vignette qui suit le curseur au survol (ordinateur). Liens internes (pages d'article) ou externes (LinkedIn).
const ARROW = (
  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1">
    <path d="M1 6h10M7 2l4 4-4 4" />
  </svg>
);

export default function News() {
  const sectionRef = useRef<HTMLElement>(null);
  const hoverRef = useRef<HTMLDivElement>(null);

  // Vignette qui suit le curseur au survol (lib/hoverThumb.ts).
  useEffect(() => initHoverThumb(sectionRef.current, hoverRef.current), []);

  return (
    <section ref={sectionRef} data-navbar-theme="light" className="nw" id="actualites">
      <p className="secLabel nw__label">Journal</p>
      <h2 className="secTitle nw__title">Dernières actualités</h2>
      <div ref={hoverRef} className="nw__hover" aria-hidden="true" />
      <ul className="nw__list">
        {actualites.map((a) => {
          const inner = (
            <>
              <h3 className="nw__itemTitle">{a.title}</h3>
              <p className="nw__excerpt">{a.excerpt}</p>
              <span className="nw__date">{a.date}</span>
              <span className="nw__btn intro-link__a" aria-hidden="true">
                {ARROW}
                {ARROW}
              </span>
            </>
          );
          return (
            <li key={a.slug} className="nw__item" data-image={a.image}>
              {a.external ? (
                <a href={a.href} target="_blank" rel="noopener noreferrer" className="nw__link">
                  {inner}
                  <span className="sr-only"> (nouvel onglet)</span>
                </a>
              ) : (
                <Link href={a.href} className="nw__link">
                  {inner}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
      <Link href="/actualites" className="intro-link nw__all">
        <span className="intro-link__t">Toutes les actualités</span>
        <span className="intro-link__a" aria-hidden="true">
          {ARROW}
          {ARROW}
        </span>
      </Link>
    </section>
  );
}
