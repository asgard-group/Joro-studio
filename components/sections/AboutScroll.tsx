"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { scrollToY } from "@/lib/smooth";
import { items } from "./AboutEcosystem";

// Section « Le groupe Asgard » (accueil, déc. 2026) d'après la référence « our-services.html » : les noms des 4
// entités en très grand au centre, épinglés pendant le défilement ; les cartes (photo + texte) passent une à une, à
// gauche puis à droite ; le nom de l'entité dont la carte arrive au milieu de l'écran s'allume, et la photo dézoome.
// Les noms sont cliquables (déc. 2026) : défilement rapide jusqu'à la carte associée.
// Ordinateur (≥ 1200 px) uniquement ; en dessous, grille simple sans effet épinglé (comme la référence).
// Pas de bouton « Voir les projets… » : pas de page par entité. Textes et photos repris de AboutEcosystem.tsx
// (photos À FAIRE VALIDER).
// Animation retenue (déc. 2026) : « fondu », le nom actif passe du gris au charbon. Écartées : « rideau » (la référence,
// le nom se dévoile par le bas puis sort par le haut) et « glisse » (la liste défile pour garder le nom au centre).

export default function AboutScroll() {
  const root = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(0);
  const [active, setActive] = useState<boolean[]>(() => items.map(() => false));

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const cards = Array.from(el.querySelectorAll<HTMLElement>(".svc__item"));
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      let cur = 0;
      const act = cards.map((c, i) => {
        const r = c.getBoundingClientRect();
        // Le nom change quand la carte suivante atteint le milieu de l'écran.
        if (r.top <= vh * 0.5 + 1) cur = i;
        // La photo dézoome quand la carte est dans la zone visible.
        return r.top < vh * 0.75 && r.bottom > vh * 0.25;
      });
      setCurrent(cur);
      setActive((prev) => (prev.every((v, i) => v === act[i]) ? prev : act));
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

  // Clic sur un nom (déc. 2026) : défilement rapide jusqu'à la carte de l'entité, arrêt avec la carte (photo + texte)
  // centrée verticalement dans l'écran (arrêt demandé d'après des captures, déc. 2026). À cette position, le haut du
  // bloc est au-dessus du milieu de l'écran et le bloc suivant en dessous : le bon nom s'allume.
  const goTo = (i: number) => {
    const card = root.current?.querySelectorAll<HTMLElement>(".svc__card")[i];
    if (!card) return;
    const r = card.getBoundingClientRect();
    scrollToY(window.scrollY + r.top + r.height / 2 - window.innerHeight / 2);
  };

  return (
    <section ref={root} className="svc" data-navbar-theme="light" aria-label="Le groupe Asgard">
      <div className="svc__pin">
        <div className="svc__center">
          <div className="secLabel svc__eyebrow">Le groupe Asgard</div>
          <div className="svc__list">
            {items.map((it, i) => (
              <button
                key={it.name}
                type="button"
                className={`svc__row${i === current ? " is-current" : ""}${i < current ? " is-passed" : ""}`}
                aria-current={i === current ? "true" : undefined}
                onClick={() => goTo(i)}
              >
                <span className="svc__title svc__title--ghost" aria-hidden="true">
                  {it.name}
                </span>
                <span className="svc__title svc__title--on">{it.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {items.map((it, i) => (
        <article key={it.name} className={`svc__item ${i % 2 ? "is-right" : "is-left"}`}>
          <div className={`svc__card${active[i] ? " is-active" : ""}`}>
            <div className="svc__media">
              <div className="svc__zoom">
                <Image src={it.image} alt={it.alt} fill sizes="(min-width: 1200px) 25vw, (min-width: 768px) 50vw, 100vw" className="object-cover" style={it.position ? { objectPosition: it.position } : undefined} />
              </div>
            </div>
            <h3 className="svc__cardTitle">{it.name}</h3>
            <p className="svc__desc">{it.text}</p>
          </div>
        </article>
      ))}
      <div className="svc__spacer" />
    </section>
  );
}
