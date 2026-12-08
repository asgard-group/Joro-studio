"use client";

import { cloneElement, useEffect, useRef, type ReactElement, type ReactNode } from "react";
import { processArts } from "@/components/rf/ProcessSlider";
import { valueArts } from "@/components/rf/valueArts";
import { dome } from "@/components/rf/missionArts";

// Jeu de 8 pictos des cartes (déc. 2026) : les 4 pictos d'origine (carrousel « Notre processus ») + grille au point
// entouré, strates sur un axe, orbites (components/rf/valueArts.tsx) et dôme (components/rf/missionArts.tsx). Ils se suivent dans cet ordre, en
// boucle : une page de 7 cartes au plus n'a donc jamais deux fois le même. L'éventail (valueArts[1]) est en réserve.
const cardArts = [
  // data-fit : part du cadre occupée par le dessin (voir « Taille visuelle » plus bas). Les carrés remplissent leur
  // contour sur toute la surface, ils paraissent plus grands à taille égale : on les réduit un peu.
  cloneElement(processArts[0] as ReactElement, { "data-fit": 0.76 }), // carrés en spirale
  dome, // dôme (remplace l'éventail)
  processArts[2], // grille et parcours
  // Strates : l'axe en pointillés allonge le dessin sans peser, on le laisse déborder un peu plus.
  cloneElement(valueArts[2] as ReactElement, { "data-fit": 0.86 }), // strates sur un axe
  processArts[1], // vagues
  cloneElement(valueArts[0] as ReactElement, { "data-fit": 0.72 }), // grille au point entouré (surface pleine)
  processArts[3], // triangles imbriqués
  valueArts[3], // orbites
];

// ESSAI (déc. 2026) — mise en page « Services » fournie en référence (Section Services - Design Meets Purpose) :
// section épinglée (sticky) dont les cartes défilent à l'horizontale avec le scroll vertical.
// Fond noir comme la référence ; polices du site. Pages missions : blocs « missions » et « livrables ».
// Pictos : tracés déjà utilisés par le carrousel « Notre processus » (ProcessSlider).
// Pour revenir à l'ancienne version : remettre la section .blockSplit dans app/nos-missions/[slug]/page.tsx.
type Props = {
  id?: string;
  eyebrow: string;
  /** « \n » = retour à la ligne voulu. */
  title: string;
  intro?: string;
  /** text : « Intitulé : Description » (même format que data/missions.ts) ; tag : petite mention au-dessus du titre ;
      list : éléments « Intitulé : Description » affichés en liste dans la carte (carte « Livrables »). */
  /** icon : picto propre à la carte (sinon pictos du carrousel « Notre processus », dans l'ordre). */
  /** art : rang d'un picto du jeu de 8 imposé à la carte ; il est alors retiré du jeu pour les autres cartes (pas de doublon). */
  /** media : contenu affiché à la place du picto, en haut de la carte (ex. grille de logos clients, accueil). */
  items: { text: string; textEn?: string; tag?: string; list?: string[]; icon?: ReactNode; art?: number; media?: ReactNode }[];
  /** Rang du premier picto dans le jeu de 8 (pour varier d'une section à l'autre). */
  iconOffset?: number;
  /** Mise en page des cartes : « default » = intitulé à gauche et picto à droite en haut, texte en bas (pages missions) ;
      « stack » = picto en haut à gauche, intitulé et texte gris clair regroupés en bas (page À propos, retenue en
      déc. 2026 d'après la réf. « Our values » de Kanmon et une maquette fournie). */
  layout?: "default" | "stack";
  /** Version anglaise (site bilingue, déc. 2026) de eyebrow / title / intro ; items[].textEn pour les cartes.
      Les deux langues sont rendues, la langue inactive est masquée en CSS (comme <T>, voir components/i18n/T.tsx).
      En anglais, l'intitulé peut être séparé par « : » (« Title: Description ») au lieu de « : ». */
  eyebrowEn?: string;
  titleEn?: string;
  introEn?: string;
};

// Texte bilingue : rend `render(fr)` et `render(en)` dans des <span data-l> (langue inactive masquée en CSS,
// globals.css), ou seulement le français s'il n'y a pas d'anglais. Permet de garder les découpages (« \n », « : »).
function bi(fr: string, en: string | undefined, render: (s: string) => ReactNode = (s) => s): ReactNode {
  if (en === undefined || en === fr) return render(fr);
  return (
    <>
      <span data-l="fr" lang="fr">
        {render(fr)}
      </span>
      <span data-l="en" lang="en">
        {render(en)}
      </span>
    </>
  );
}

// « Intitulé : Description » → [intitulé, description] (en anglais : « Title: Description »).
function splitCard(t: string): [string, string] {
  let k = t.indexOf(" : ");
  let w = 3;
  if (k < 0) {
    k = t.indexOf(": ");
    w = 2;
  }
  return k < 0 ? [t, ""] : [t.slice(0, k), t.charAt(k + w).toUpperCase() + t.slice(k + w + 1)];
}

export default function ScrollCards({ id, eyebrow, title, intro, items, iconOffset = 0, layout = "default", eyebrowEn, titleEn, introEn }: Props) {
  // Pictos restants pour les cartes sans picto imposé (« art ») : on retire ceux déjà imposés, pour éviter les doublons.
  const pool = cardArts.filter((_, n) => !items.some((it) => it.art === n));
  const artFor = (i: number, art?: number) => (art !== undefined ? cardArts[art] : pool[(i + iconOffset) % pool.length]);
  const sectionRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const rail = railRef.current;
    if (!section || !rail) return;
    let max = 0;
    let raf = 0;

    // Comme la référence : course du rail = largeur du rail − largeur d'écran + 80 px ;
    // la section dure un écran + 0,845 × cette course. Sans débordement, la section reste statique.
    // Ordinateur (≥ 1024 px, déc. 2026) : sur les écrans hauts, les cartes (taille fixe, calées en bas) laissaient un
    // grand vide sous le titre. On les agrandit un peu (zoom ≤ 1,25, à partir de 1600 px), puis on remonte le reste de l'espace : les cartes
    // se placent à GAP px sous le titre, le fond beige et le texte d'intro suivent (--scs-lift, rf.css).
    const GAP = 80;
    const fit = () => {
      const track = rail.querySelector<HTMLElement>(".scs__track");
      const card = rail.querySelector<HTMLElement>(".scs__card");
      track?.style.removeProperty("zoom");
      section.style.removeProperty("--scs-lift");
      if (!track || !card || !window.matchMedia("(min-width: 1024px)").matches) return;
      const stage = rail.parentElement!;
      const padBottom = parseFloat(getComputedStyle(stage).paddingBottom) || 0;
      const avail = stage.clientHeight - padBottom - GAP; // hauteur possible des cartes
      const h = card.offsetHeight;
      if (!h || avail <= h) return;
      // Zoom réservé aux écrans de plus de 14 pouces (≥ 1600 px) : sur portable, seule la remontée s'applique.
      const k = window.matchMedia("(min-width: 1600px)").matches ? Math.min(1.25, avail / h) : 1;
      if (k > 1.02) track.style.zoom = k.toFixed(3);
      // Écart réel titre → cartes (haut de la piste : les cartes elles-mêmes peuvent être en cours d'apparition).
      const head = section.querySelector<HTMLElement>(".scs__head");
      if (!head) return;
      const lift = Math.round(track.getBoundingClientRect().top - head.getBoundingClientRect().bottom - GAP);
      if (lift > 0) section.style.setProperty("--scs-lift", `${lift}px`);
    };
    const measure = () => {
      fit();
      rail.style.transform = "";
      // Course mesurée dans la zone visible (le bloc sombre est décalé de la gauche) : la dernière carte s'arrête
      // à 40 px du bord droit.
      const stage = rail.parentElement!;
      const padLeft = parseFloat(getComputedStyle(stage).paddingLeft) || 0;
      const padRight = parseFloat(getComputedStyle(rail).paddingRight) || 0;
      max = Math.max(0, rail.scrollWidth - padRight + padLeft - stage.clientWidth + 40);
      const scrolls = rail.scrollWidth + padLeft > stage.clientWidth;
      section.classList.toggle("scs--static", !scrolls);
      section.style.height = scrolls ? `${window.innerHeight + max * 0.845}px` : "";
      if (!scrolls) max = 0;
    };
    const update = () => {
      if (!max) return;
      const top = section.getBoundingClientRect().top + window.scrollY;
      const range = Math.max(1, section.offsetHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, (window.scrollY - top) / range));
      const x = max * p;
      rail.style.transform = `translateX(${-x}px)`;
      // Le texte d'intro reste en place (compense le défilement du rail) et s'efface sur place : opacité qui baisse
      // et flou qui augmente, avant que la première carte ne l'atteigne (≈ 100 px de course).
      const intro = rail.querySelector<HTMLElement>(".scs__intro--desktop");
      if (intro && intro.offsetWidth) {
        const k = Math.min(1, x / 100);
        intro.style.transform = `translateX(${x}px)`;
        intro.style.opacity = String(1 - k);
        intro.style.filter = k > 0 ? `blur(${(k * 12).toFixed(1)}px)` : "";
      }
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
    window.addEventListener("load", onResize);

    // Apparition marquée (fondu + montée + flou qui se dissipe), carte par carte. Le décalage ne s'applique
    // qu'aux cartes qui entrent ensemble, pour que les suivantes n'attendent pas.
    const cards = section.querySelectorAll<HTMLElement>(".scs__item");

    // Taille visuelle : les dessins n'occupent pas tous la même part de leur viewBox (de 65 % à 90 %). On recadre
    // chaque picto sur son dessin pour que sa plus grande dimension prenne la même part du cadre (78 % par défaut,
    // data-fit pour ajuster), et on compense l'épaisseur du trait pour qu'elle reste identique partout.
    section.querySelectorAll<SVGSVGElement>(".scs__icon svg").forEach((svg) => {
      const b = svg.getBBox();
      if (!b.width || !b.height) return;
      const fit = parseFloat(svg.dataset.fit || "") || 0.78;
      const side = Math.max(b.width, b.height) / fit;
      // Mise en page « stack » : dessin calé en haut à gauche du cadre (aligné sur le texte) au lieu d'être centré.
      const corner = svg.closest(".scs__card--stack") !== null;
      const x = corner ? b.x - side * 0.01 : b.x + b.width / 2 - side / 2;
      const y = corner ? b.y - side * 0.01 : b.y + b.height / 2 - side / 2;
      svg.setAttribute("viewBox", `${x.toFixed(1)} ${y.toFixed(1)} ${side.toFixed(1)} ${side.toFixed(1)}`);
      svg.style.strokeWidth = String(+((1.2 * side) / 300).toFixed(3));
    });

    // Pictos animés (référence « Icon Design | Blacksof ») : quand la carte apparaît, chaque trait se dessine à tour
    // de rôle, les traits en pointillés apparaissent en fondu, et le point plein arrive en dernier.
    // Accéléré (déc. 2026) : départ 0,1 s, décalage total ≤ 0,6 s. Avant : départ 0,35 s, pas ≤ 0,18 s, total ≤ 1,2 s,
    // point plein 0,45 s après le dernier trait.
    cards.forEach((card) => {
      const shapes = card.querySelectorAll<SVGGeometryElement>(
        ".scs__icon svg path, .scs__icon svg circle, .scs__icon svg ellipse, .scs__icon svg rect",
      );
      const lines: SVGGeometryElement[] = [];
      const dots: SVGGeometryElement[] = [];
      shapes.forEach((el) => (el.getAttribute("fill") === "currentColor" ? dots : lines).push(el));
      const step = Math.min(0.08, 0.6 / Math.max(1, lines.length));
      lines.forEach((el, i) => {
        el.style.setProperty("--d", `${0.1 + i * step}s`);
        if (el.getAttribute("stroke-dasharray")) el.classList.add("scs-fade");
        else {
          el.setAttribute("pathLength", "1");
          el.classList.add("scs-draw");
        }
      });
      const end = 0.1 + lines.length * step + 0.25;
      dots.forEach((el) => {
        el.style.setProperty("--d", `${end}s`);
        el.classList.add("scs-dot");
      });
    });

    const io = new IntersectionObserver(
      (entries) => {
        let n = 0;
        entries.forEach((e) => {
          if (e.isIntersecting) {
            (e.target as HTMLElement).style.transitionDelay = `${n++ * 0.12}s`;
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15 },
    );
    cards.forEach((el) => io.observe(el));

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("load", onResize);
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  const titleLines = (s: string) =>
    s.split("\n").map((line, j) => (
      <span key={j}>
        {/* Espace + retour à la ligne : le retour est masqué sur mobile (rf.css), l'espace sépare alors les mots. */}
        {j > 0 && (
          <>
            {" "}
            <br />
          </>
        )}
        {line}
      </span>
    ));

  return (
    <section ref={sectionRef} id={id} className="scs" data-navbar-theme="light" style={{ scrollMarginTop: 100 }}>
      <div className="scs__sticky">
        <div className="scs__head">
          <span className="scs__eyebrow">{bi(eyebrow, eyebrowEn)}</span>
          <h2 className="scs__title">{bi(title, titleEn, titleLines)}</h2>
          {intro && <p className="scs__intro scs__intro--mobile">{bi(intro, introEn)}</p>}
        </div>

        <div className="scs__stage">
          <div ref={railRef} className="scs__rail">
            {intro && <p className="scs__intro scs__intro--desktop">{bi(intro, introEn)}</p>}
            <ul className="scs__track">
              {items.map(({ text: t, textEn, tag, list, icon, art, media }, i) => {
                const [nameFr, text] = splitCard(t);
                const en = textEn !== undefined ? splitCard(textEn) : undefined;
                const name = bi(nameFr, en?.[0]);
                const desc = bi(text, en?.[1]);
                return (
                  // Clé stable (index) : avec une clé = texte, le passage en anglais (LogoCards traduit via useT) recréait
                  // les cartes sans la classe « in » de l'apparition, et elles restaient invisibles (corrigé le 8 déc. 2026).
                  <li key={i} className="scs__item">
                    <div className={`scs__card${layout === "default" ? "" : ` scs__card--${layout}`}`}>
                      {layout === "stack" && !list ? (
                        <>
                          {media ? (
                            <div className="scs__media">{media}</div>
                          ) : (
                            <span className="scs__icon" aria-hidden="true">
                              {icon ?? artFor(i, art)}
                            </span>
                          )}
                          <div className="scs__bottom">
                            {tag && <span className="scs__tag">{tag}</span>}
                            <h3 className="scs__cardTitle">{name}</h3>
                            {text && <p className="scs__text">{desc}</p>}
                          </div>
                        </>
                      ) : (
                      <>
                      <div className="scs__cardTop">
                        <div>
                          {tag && <span className="scs__tag">{tag}</span>}
                          <h3 className="scs__cardTitle">{name}</h3>
                        </div>
                        <span className="scs__icon" aria-hidden="true">
                          {icon ?? artFor(i, art)}
                        </span>
                      </div>
                      {text && <p className="scs__text">{desc}</p>}
                      {list && (
                        <ul className="scs__list">
                          {list.map((l) => {
                            const j = l.indexOf(" : ");
                            return (
                              <li key={l}>
                                <strong>{j < 0 ? l : l.slice(0, j)}</strong>
                                {j >= 0 && <span>{l.charAt(j + 3).toUpperCase() + l.slice(j + 4)}</span>}
                              </li>
                            );
                          })}
                        </ul>
                      )}
                      </>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
