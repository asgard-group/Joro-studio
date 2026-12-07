"use client";

import { useEffect, useRef } from "react";
import { processPhases } from "@/data/missions";
import { processArts } from "@/components/rf/ProcessSlider";

// ESSAI (déc. 2026) — mise en page « Services » fournie en référence, appliquée au carrousel « Notre processus » :
// section épinglée (sticky) dont les cartes défilent à l'horizontale avec le scroll vertical.
// Contenu : méthode de la plaquette V5, p. 13. Pictos : tracés déjà utilisés par ProcessSlider.
// Pour revenir à l'ancienne version : remettre <ProcessSlider /> dans app/nos-missions/[slug]/page.tsx.
export default function ProcessScroll() {
  const sectionRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const rail = railRef.current;
    if (!section || !rail) return;
    let max = 0;
    let raf = 0;

    // Comme la référence : course du rail = largeur du rail − largeur d'écran + 80 px ;
    // la section dure un écran + 0,845 × cette course.
    const measure = () => {
      max = Math.max(0, rail.scrollWidth - window.innerWidth + 80);
      section.style.height = `${window.innerHeight + max * 0.845}px`;
    };
    const update = () => {
      const top = section.getBoundingClientRect().top + window.scrollY;
      const range = Math.max(1, section.offsetHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, (window.scrollY - top) / range));
      rail.style.transform = `translateX(${-max * p}px)`;
    };
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        update();
        raf = 0;
      });
    };
    const onResize = () => {
      measure();
      update();
    };
    measure();
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    // Apparition en fondu + légère montée, carte par carte.
    const items = section.querySelectorAll<HTMLElement>(".ps__item");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15 }
    );
    items.forEach((el, i) => {
      el.style.transitionDelay = `${i * 0.08}s`;
      io.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  const intro = "De l’audit à la mise en exploitation : étudier avant de concevoir.";

  return (
    <section ref={sectionRef} className="ps" data-navbar-theme="light">
      <div className="ps__sticky">
        <div className="ps__head">
          <div className="ps__headTitle">
            <span className="ps__eyebrow">Méthode</span>
            <h2 className="ps__title">
              Notre <br />
              processus
            </h2>
          </div>
          <p className="ps__intro ps__intro--mobile">{intro}</p>
        </div>

        <div className="ps__stage">
          <div ref={railRef} className="ps__rail">
            <p className="ps__intro ps__intro--desktop">{intro}</p>
            <div className="ps__track">
              {processPhases.map((p, i) => (
                <article key={p.n} className="ps__item">
                  <div className="ps__card">
                    <div className="ps__cardTop">
                      <div>
                        <span className="ps__label">
                          {p.n} · {p.label}
                        </span>
                        <h3 className="ps__cardTitle">{p.title}</h3>
                      </div>
                      <div className="ps__icon">{processArts[i % processArts.length]}</div>
                    </div>
                    <p className="ps__text">{p.text}</p>
                    <p className="ps__deliverable">Livrable : {p.deliverable}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
