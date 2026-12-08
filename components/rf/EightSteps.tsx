"use client";

import { useEffect, useRef } from "react";
import T from "@/components/i18n/T";

// « Huit étapes, un seul interlocuteur » (page À propos, déc. 2026) : schéma de la plaquette (p. 16), animé d'après la
// référence « our-process.html » : section épinglée pendant le scroll, les traits se tracent un par un et un « + »
// tourne au bout de chaque trait ; numéro, puis intitulé apparaissent avec le trait. Pas d'animation sur le titre.
// Version retenue (déc. 2026, démo « A + 1 ») : gros numéros gris, intitulés dessous, et cote d'architecte sous 03 à 05
// (le périmètre de JÖRO Studio) avec l'étiquette « [ JÖRO STUDIO ] ». Écartés : bande grise (avant : logo dessous,
// comme la plaquette), escalier, photo qui suit la souris (voir l'historique de la conversation).
// Textes repris mot pour mot de la plaquette. Ordinateur (≥ 1280 px, souris ; en dessous, liste statique) uniquement ; sinon état final statique.

const STEPS = [
  "Sourcing",
  "Conseil à l’acquisition ou à la prise à bail de vos locaux",
  "Conception architecturale",
  "Suivi des travaux",
  "Aménagements",
  "Conformité",
  "Gestion des locaux",
  "Suivi financier et administratif",
];
const STUDIO = [2, 3, 4]; // 03, 04, 05

const Plus = ({ className }: { className: string }) => (
  <svg className={className} viewBox="0 0 12 12" fill="none" aria-hidden="true">
    <line x1="6" y1="0" x2="6" y2="12" stroke="currentColor" />
    <line x1="12" y1="6" x2="0" y2="6" stroke="currentColor" />
  </svg>
);

export default function EightSteps() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const mql = window.matchMedia("(min-width: 1280px) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const steps = Array.from(root.querySelectorAll<HTMLElement>(".es__step"));
    let raf = 0;

    const update = () => {
      raf = 0;
      if (!mql.matches) {
        root.classList.remove("is-anim");
        return;
      }
      root.classList.add("is-anim");
      const vh = window.innerHeight;
      const r = root.getBoundingClientRect();
      // Départ : haut de la section à 65 % de l'écran ; fin : bas de la zone épinglée.
      const start = vh * 0.65;
      const end = -(root.offsetHeight - vh);
      const p = Math.min(Math.max((start - r.top) / (start - end), 0), 1);
      // Une étape après l'autre, la dernière finit à 90 % du parcours (petit temps d'arrêt à la fin).
      const n = steps.length;
      steps.forEach((s, i) => {
        const v = Math.min(Math.max((p / 0.9) * n - i, 0), 1);
        s.style.setProperty("--v", v.toFixed(4));
      });
      root.style.setProperty("--tag", Math.min(Math.max(((p / 0.9) * n - 4.5) * 2, 0), 1).toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    mql.addEventListener("change", onScroll);
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      mql.removeEventListener("change", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={rootRef} className="es" data-navbar-theme="light">
      <div className="es__pin">
        <div className="es__head">
          {/* En-tête au style des carrousels (« Investisseurs et propriétaires / Quatre façons… », .scs__*), déc. 2026.
              Libellé « Nos services » (déc. 2026 ; avant « Le groupe Asgard »).
              Titre : phrase de la plaquette « De la recherche de locaux à leur gestion au quotidien » (déc. 2026 ;
              avant : « Huit étapes, un seul interlocuteur », avec cette phrase dessous). */}
          <span className="scs__eyebrow"><T k="missions.eightSteps.eyebrow" /></span>
          <h2 className="scs__title es__title">
            <T k="missions.eightSteps.title" />
          </h2>
        </div>
        <ol className="es__grid">
          {STEPS.map((t, i) => (
            <li key={t} className={`es__step${STUDIO.includes(i) ? " es__step--studio" : ""}`}>
              <span className="es__num">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="es__name"><T k={`missions.eightSteps.steps.${i}`} fallback={t} /></h3>
              <span className="es__line" aria-hidden="true">
                <span className="es__bar" />
                <Plus className="es__plus" />
                <Plus className="es__follow" />
              </span>
            </li>
          ))}
          <li className="es__foot">
            <span className="es__cote" aria-hidden="true" />
            <span className="es__tag">[ JÖRO STUDIO ]</span>
          </li>
        </ol>
      </div>
    </section>
  );
}
