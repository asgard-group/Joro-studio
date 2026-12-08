"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { items } from "./AboutEcosystem";
import { scrollToY } from "@/lib/smooth";

// TEST (déc. 2026) : section « Le groupe Asgard » d'après la référence « section-services.html », en version claire.
// Section épinglée : les noms des 4 entités défilent à l'horizontale au rythme du scroll et passent dans une colonne
// (deux filets verticaux) où ils sont nets, estompés ailleurs ; sous les noms, une fenêtre photo dans cette colonne fait
// glisser les photos (léger parallaxe) ; le texte de l'entité s'affiche à gauche, nom et numéro en bas à droite.
// Léger « cran » : le nom ralentit quand il est dans la colonne. Inertie propre à la section, comme la référence.
// Textes et photos repris de AboutEcosystem.tsx. Version précédente gardée : AboutScroll.tsx (voir la mémoire).
// Libellé « Le groupe Asgard » en haut à gauche : ajouté (absent de la référence), À FAIRE VALIDER.

// Pas d'entrée ni de sortie (déc. 2026) : Jöro Studio est déjà en place au début, Atelier Vidar reste en place à la
// fin ; LEAD = courte pause sur Atelier Vidar avant que la section ne parte, en « noms ».
const LEAD = 0.4;
const PER_STEP = 70; // hauteur de scroll par nom (vh)
const SMOOTH = 9; // inertie : plus petit = plus mou
const PARALLAX = 0.35; // décalage interne de la photo

const N = items.length;
const SPAN = N - 1 + LEAD;
const pad = (n: number) => String(n).padStart(2, "0");

export default function AboutHorizontal() {
  const root = useRef<HTMLElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const nameRef = useRef<HTMLSpanElement>(null);
  const thumbRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const $$ = (s: string) => Array.from(el.querySelectorAll<HTMLElement>(s));
    const layers = $$(".ahz__titles").map((l) => Array.from(l.children) as HTMLElement[]);
    const slides = $$(".ahz__slide");
    const imgs = $$(".ahz__img");
    const vLines = $$(".ahz__line--v");
    const desc = descRef.current!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let pitch = 0;
    let left = 0;
    let width = 0;
    let lineStart = 0; // départ des traits verticaux (px depuis le haut), juste au-dessus des noms
    let current: number | null = null;
    let active = -1;
    let last = 0;
    let raf = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
    // Convertit une variable CSS (largeur) en px.
    const px = (v: string) => {
      const probe = document.createElement("div");
      probe.style.cssText = `position:absolute;visibility:hidden;width:var(${v})`;
      el.appendChild(probe);
      const w = probe.getBoundingClientRect().width;
      probe.remove();
      return w;
    };
    const measure = () => {
      pitch = px("--pitch");
      left = px("--col-left");
      width = px("--col-width");
    };
    // Mesuré à chaque image (la page peut être masquée par le chargement au montage) : offsetTop ignore les transform.
    const measureLine = () => {
      const t = layers[0][0];
      lineStart = Math.max(0, (t.parentElement?.offsetTop ?? 0) + t.offsetTop - window.innerHeight * 0.03);
    };
    const target = () => {
      const r = el.getBoundingClientRect();
      const p = clamp(-r.top / (r.height - window.innerHeight), 0, 1);
      return p * SPAN;
    };
    // Léger « cran » : le nom ralentit quand il est dans la colonne.
    const ease = (u: number) => {
      if (u <= 0 || u >= N - 1) return u;
      const k = Math.floor(u);
      const f = u - k;
      return k + f * 0.35 + f * f * (3 - 2 * f) * 0.65;
    };
    const render = (u: number) => {
      const inside = clamp(u, 0, N - 1);
      layers.forEach((list) =>
        list.forEach((t, i) => {
          // Les noms s'arrêtent sur Atelier Vidar (déc. 2026).
          t.style.transform = `translate3d(${left + (i - inside) * pitch}px,0,0)`;
        }),
      );
      // Traits verticaux dessinés au scroll (déc. 2026) : ils partent juste au-dessus des noms et montent jusqu'en
      // haut de la section ; ils redescendent quand on remonte.
      // Départ dès que la section entre dans l'écran (haut à 80 % de la hauteur), arrivée en haut quand la section se bloque sur Jöro Studio (déc. 2026).
      measureLine();
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const startAt = vh * 0.8;
      const g = clamp((startAt - r.top) / startAt, 0, 1);
      // Montée lente au début (le trait reste court quand la section entre), plus rapide jusqu'au blocage (déc. 2026).
      const top = lineStart * (1 - g * g);
      vLines.forEach((l) => {
        l.style.clipPath = `inset(${top}px 0 0 0)`;
      });
      // Pas d'animation de fermeture (retirée, déc. 2026) : la section s'arrête sur Atelier Vidar, en place, puis
      // Actualités monte normalement.
      slides.forEach((s, i) => {
        const d = clamp(i - inside, -1, 1);
        s.style.transform = `translate3d(${d * width}px,0,0)`;
        imgs[i].style.transform = `translate3d(${-d * width * PARALLAX}px,0,0)`;
      });
      // Curseur du slider : suit la position continue (0 → N - 1).
      if (thumbRef.current) thumbRef.current.style.transform = `translate3d(${inside * 100}%,0,0)`;
      const idx = Math.round(inside);
      desc.classList.toggle("is-out", idx !== active);
      if (idx !== active) {
        active = idx;
        clearTimeout(timer);
        timer = setTimeout(() => {
          desc.textContent = items[idx].text;
          if (nameRef.current) nameRef.current.textContent = items[idx].name;
          desc.classList.remove("is-out");
        }, 180);
      }
    };
    const tick = (t: number) => {
      const dt = Math.min((t - last) / 1000, 0.05);
      last = t;
      const goal = target();
      current = current === null || reduced ? goal : current + (goal - current) * (1 - Math.exp(-SMOOTH * dt));
      render(ease(current));
      raf = requestAnimationFrame(tick);
    };

    measure();
    window.addEventListener("resize", measure);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("resize", measure);
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, []);

  // Clic sur le slider : défilement jusqu'à la position où l'entité i est dans la colonne.
  const goTo = (i: number) => {
    const el = root.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const p = i / SPAN;
    scrollToY(top + p * (el.offsetHeight - window.innerHeight));
  };

  const titles = items.map((it) => (
    <h3 key={it.name} className="ahz__title">
      {it.name}
    </h3>
  ));

  return (
    <section ref={root} className="ahz" data-navbar-theme="light" aria-label="Le groupe Asgard" style={{ height: `${SPAN * PER_STEP + 100}vh` }}>
      <div className="ahz__view">
        <i className="ahz__line ahz__line--h" />
        <i className="ahz__line ahz__line--v" />
        <i className="ahz__line ahz__line--v ahz__line--v2" />
        {/* Titre ajouté (déc. 2026) : « Un seul interlocuteur », repris de l'ancienne section AboutSplit, À FAIRE VALIDER. */}
        <div className="ahz__label">
          <div className="secLabel">Le groupe Asgard</div>
          <h2 className="secTitle">Un seul interlocuteur</h2>
        </div>
        <div className="ahz__titles ahz__titles--dim" aria-hidden="true">
          {titles}
        </div>
        <div className="ahz__titles ahz__titles--lit">{titles}</div>
        <div className="ahz__media">
          {items.map((it) => (
            <div key={it.name} className="ahz__slide">
              <div className="ahz__img">
                <Image src={it.image} alt={it.alt} fill sizes="(max-width: 760px) 76vw, 25vw" loading="eager" className="object-cover" style={it.position ? { objectPosition: it.position } : undefined} />
              </div>
            </div>
          ))}
        </div>
        <p ref={descRef} className="ahz__desc is-out" aria-live="polite" />
        {/* Slider à la place des numéros « 01  04 » (déc. 2026) : curseur qui suit le défilement ; un clic sur une
            portion de la barre amène à l'entité correspondante. */}
        <div className="ahz__count">
          <span ref={nameRef} className="ahz__name" />
          <span className="ahz__track">
            <span ref={thumbRef} className="ahz__thumb" aria-hidden="true" />
            {items.map((it, i) => (
              <button key={it.name} type="button" className="ahz__seg" aria-label={`${pad(i + 1)} — ${it.name}`} onClick={() => goTo(i)} />
            ))}
          </span>
        </div>
      </div>
    </section>
  );
}
