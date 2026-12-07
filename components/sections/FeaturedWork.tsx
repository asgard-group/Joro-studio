"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { makeSticky, observeImageAnimate } from "@/lib/reveal";
import PhotoPlaceholder from "@/components/ui/PhotoPlaceholder";
import { realisationsProjects, usages, type RealisationProject } from "@/data/realisationsProjects";
import { slug } from "@/components/rf/Rf";

// Filtres par usage (déc. 2026, d'après la référence) : chaque filtre renvoie vers /realisations?filtre=…, page déjà
// filtrée. Liste et correspondance dans data/realisationsProjects.ts (usages).

// Section Projets d'après la référence « homepage » : en-tête (titre, lien « Tous les projets » à droite ; filtre
// par typologie retiré de l'accueil, déc. 2026) puis deux compositions asymétriques (1 grand + 2 petits, puis 2 petits + 1 grand) ; les
// grands visuels gardent des angles droits. Les photos apparaissent par un rognage qui s'ouvre avec un dézoom
// (CSS, déclenché par lot), et les petites cartes restent collées en bas d'écran pendant que la grande défile (remis en déc. 2026).

const ARROW = (
  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1">
    <path d="M1 6h10M7 2l4 4-4 4" />
  </svg>
);

// overlay : grande photo pleine largeur, légende dans un encart sombre flouté posé sur la photo avec une flèche
// ronde (comme .layoutFive de « Projets à la une ») ; sur mobile, légende sous la photo.
function Card({ project, large, overlay }: { project: RealisationProject; large?: boolean; overlay?: boolean }) {
  // Légende (déc. 2026) : nom seul en noir (précision « Bureaux, Events… » retirée), puis « lieu · typologie » en gris dessous.
  const caption = [project.location, project.tagLeft].filter(Boolean).join(" · ");
  return (
    <Link href="/realisations" className={`bp__card${overlay ? " bp__card--overlay" : ""}`} data-large={large ? "" : undefined}>
      <span className="bp__wrap" data-imageanimate>
        <span className="bp__img">
          {project.image ? (
            <Image src={project.image} alt={project.title} fill className="object-cover" style={project.imagePosition ? { objectPosition: project.imagePosition } : undefined} sizes="(min-width: 1280px) 50vw, 100vw" />
          ) : (
            <PhotoPlaceholder slot={`Photo ${project.title}`} className="absolute inset-0 h-full w-full" />
          )}
        </span>
      </span>
      <span className="bp__text">
        {overlay && (
          <span className="bp__arrow intro-link__a" aria-hidden="true">
            {ARROW}
            {ARROW}
          </span>
        )}
        <span className="bp__title">{project.title}</span>
        {caption && <span className="bp__loc">{caption}</span>}
      </span>
    </Link>
  );
}

export default function FeaturedWork() {
  const projects = realisationsProjects;
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const stopImages = observeImageAnimate(el);
    const sticky = makeSticky(el, ".bp__small", ".bp__slot");
    return () => {
      stopImages();
      sticky.cleanup();
    };
  }, []);

  // Disposition reprise de « Projets à la une » (pages missions, .blockProjects) : 1 grand + 2 petits, 1 pleine
  // largeur, puis 2 petits + 1 grand (7 projets). Textes des cartes inchangés (.bp__text).
  // Ancienne version (paires carré / rectangle, .bp__pair) : voir l'historique git.
  const [p0, p1, p2, p3, p4, p5, p6] = projects;

  return (
    <section ref={ref} data-navbar-theme="light" className="bp" id="nos-realisations">
      <div className="bp__header">
        <div className="bp__headerTitle">
          <p className="secLabel">Réalisations</p>
          <h2 className="secTitle">Sélection de nos projets</h2>
        </div>
        <Link href="/realisations" className="intro-link bp__all">
          <span className="intro-link__t">Tous les projets</span>
          <span className="intro-link__a" aria-hidden="true">
            <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1">
              <path d="M1 6h10M7 2l4 4-4 4" />
            </svg>
            <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1">
              <path d="M1 6h10M7 2l4 4-4 4" />
            </svg>
          </span>
        </Link>
        <nav className="bp__filter" aria-label="Réalisations par usage">
          {/* Libellé comme « See our focus cases » de la référence : la sélection affichée = les projets phares. */}
          <span className="bp__filterTitle">Nos projets phares</span>
          <div className="bp__filterItems">
            {usages.map((u) => {
              const count = u.tag ? realisationsProjects.filter((p) => p.tagLeft === u.tag).length : 0;
              return count && u.tag ? (
                <Link key={u.label} href={`/realisations?filtre=${slug(u.tag)}`} className="bp__filterItem">
                  {u.label}
                  <sup>{count}</sup>
                </Link>
              ) : (
                <span key={u.label} className="bp__filterItem is-empty" aria-disabled="true">
                  {u.label}
                  <sup>0</sup>
                </span>
              );
            })}
          </div>
        </nav>
      </div>

      <div className="bp__layout">
        <div className="bp__slot bp__slot--large">
          <Card project={p0} large />
        </div>
        <div className="bp__small">
          <div className="bp__slot">
            <Card project={p1} />
          </div>
          <div className="bp__slot">
            <Card project={p2} />
          </div>
        </div>
      </div>
      <div className="bp__layout">
        <div className="bp__slot bp__slot--full">
          <Card project={p3} large overlay />
        </div>
      </div>
      <div className="bp__layout">
        <div className="bp__small">
          <div className="bp__slot">
            <Card project={p4} />
          </div>
          <div className="bp__slot">
            <Card project={p5} />
          </div>
        </div>
        <div className="bp__slot bp__slot--large">
          <Card project={p6} large />
        </div>
      </div>
    </section>
  );
}
