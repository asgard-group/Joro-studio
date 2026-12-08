"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import Image from "next/image";
import { processPhases } from "@/data/missions";
import T from "@/components/i18n/T";
import { tr } from "@/lib/i18n/dict";

// Photo qui suit la souris au survol de chaque carte (déc. 2026, choisie parmi 3 démos ; souris uniquement, rien sur
// écran tactile). Une photo par phase — choix À FAIRE VALIDER.
const PHASE_PHOTOS = [
  "/images/missions-conception.webp", // 01 Audit : visite de chantier, plans au mur
  "/images/realisations/27-lucien-sampaix.webp", // 02 Programme : espace de travail
  "/images/missions-contractant.webp", // 03 Faisabilité : plans et échantillons
  "/images/realisations/54-taitbout.webp", // 04 Réalisation : projet livré
];

// « Notre processus » (page Conseil, déc. 2026) — cartes empilées d'après la référence
// « section-process-cartes-empilees.html » : cartes collantes qui s'empilent en laissant voir un bandeau de 60 px de la
// précédente (le bas de la carte recouverte est rogné). En-tête, numéro, libellé, filet et description au style du site
// (déc. 2026) ; titres en majuscules grasses de la référence. Contenu : processPhases (plaquette V5, p. 13), sans ajout.
// Version précédente (liste façon « Dernières actualités ») : components/rf/ProcessList.tsx.

export default function ProcessStack() {
  const rootRef = useRef<HTMLElement>(null);

  // Photo qui suit la souris au survol d'une carte.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const float = root.querySelector<HTMLElement>(".pst__float")!;
    const imgs = Array.from(float.querySelectorAll<HTMLElement>(".pst__floatImg"));
    const cards = Array.from(root.querySelectorAll<HTMLElement>(".pst__card"));
    const move = (e: MouseEvent) => {
      float.style.transform = `translate(${e.clientX + 24}px, ${e.clientY - 120}px)`;
    };
    const offs = cards.map((card, i) => {
      const enter = () => {
        imgs.forEach((im, k) => (im.style.opacity = k === i ? "1" : "0"));
        float.style.opacity = "1";
      };
      const leave = () => (float.style.opacity = "0");
      card.addEventListener("mouseenter", enter);
      card.addEventListener("mouseleave", leave);
      return () => {
        card.removeEventListener("mouseenter", enter);
        card.removeEventListener("mouseleave", leave);
      };
    });
    window.addEventListener("mousemove", move);
    return () => {
      offs.forEach((f) => f());
      window.removeEventListener("mousemove", move);
    };
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    // Pile : chaque carte recouverte est rognée par le bas, en gardant toujours le bandeau de --step.
    const stack = root.querySelector<HTMLElement>(".pst__stack")!;
    const cards = Array.from(root.querySelectorAll<HTMLElement>(".pst__card"));
    let raf = 0;
    const update = () => {
      raf = 0;
      const cs = getComputedStyle(stack);
      const step = parseFloat(cs.getPropertyValue("--step")) || 60;
      const stickyTop = parseFloat(getComputedStyle(root).getPropertyValue("--sticky-top")) || 82;
      cards.forEach((card, i) => {
        // Ligne de progression, une ligne après l'autre (déc. 2026).
        const h = card.offsetHeight;
        const stuck = stickyTop + i * step;
        const next = cards[i + 1];
        // Remplissage avancé d'une étape (déc. 2026) : la ligne se remplit pendant que la carte monte vers sa place
        // (sur ses h − step derniers pixels) et est pleine quand elle se colle ; la carte suivante démarre alors.
        const p = (stuck + h - step - card.getBoundingClientRect().top) / Math.max(h - step, 1);
        card.style.setProperty("--p", Math.min(Math.max(p, 0), 1).toFixed(4));
        if (!next) return;
        const covered = card.getBoundingClientRect().bottom - next.getBoundingClientRect().top;
        const cut = Math.min(Math.max(covered, 0), h - step);
        card.style.clipPath = `inset(0 0 ${((cut / h) * 100).toFixed(3)}% 0)`;
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={rootRef} className="pst nw--process" data-navbar-theme="light">
      {/* En-tête au style du site (comme « Projets à la une »), déc. 2026 ; avant : phrase révélée mot par mot. */}
      {/* Titre allongé (déc. 2026), d'après la méthode de la plaquette V5 p. 13 (« De l'audit à la mise en exploitation ») et
          les livrables de chaque phase — À FAIRE VALIDER. Avant : « Notre processus ». */}
      <h2 className="pst__intro font-L">
        <T k="missions.page.processTitle" />
      </h2>

      <div className="pst__stack" style={{ "--n": processPhases.length } as CSSProperties}>
        {processPhases.map((p, i) => (
          <div key={p.n} className="pst__wrap" style={{ "--i": i } as CSSProperties}>
            <article className="pst__card">
              <div className="pst__left">
                <div className="pst__head">
                  <span className="pst__num">{p.n}</span>
                  <h3 className="pst__title"><T k={`missions.processPhases.${i}.title`} fallback={p.title} /></h3>
                </div>
                <div className="pst__body">
                  <div className="pst__tag"><T k="missions.page.livrableTag" /></div>
                  {/* Les deux langues rendues, la langue inactive masquée en CSS (comme <T>), pour garder les retours « \n ». */}
                  <p className="pst__list">
                    {(["fr", "en"] as const).map((lang) => (
                      <span key={lang} data-l={lang} lang={lang}>
                        {tr(`missions.processPhases.${i}.deliverable`, lang, p.deliverable).split("\n").map((line, k) => (
                          <span key={k}>
                            {k > 0 && <br />}
                            {line}
                          </span>
                        ))}
                      </span>
                    ))}
                  </p>
                </div>
              </div>
              <p className="pst__desc"><T k={`missions.processPhases.${i}.text`} fallback={p.text} /></p>
            </article>
          </div>
        ))}
      </div>
      <div className="pst__float" aria-hidden="true">
        {PHASE_PHOTOS.map((src) => (
          <span key={src} className="pst__floatImg">
            <Image src={src} alt="" fill sizes="240px" className="object-cover" />
          </span>
        ))}
      </div>
    </section>
  );
}
