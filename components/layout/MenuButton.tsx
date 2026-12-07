"use client";

import { useEffect, useRef } from "react";

// Bouton « Menu » / « Fermer » d'après la référence fournie (menu-button-lpas.html) : pastille sombre translucide
// avec deux traits ; menu ouvert, il passe en clair (fond blanc, texte noir) et les traits se changent en croix.
// Animation reprise de la référence : ouverture 0,45 s (ease-out), fermeture 0,30 s (ease-in).
// p = 0 → deux traits, p = 1 → croix.
const OPEN = { dur: 450, ease: (t: number) => 1 - Math.pow(1 - t, 3) };
const CLOSE = { dur: 300, ease: (t: number) => 1 - Math.cos((t * Math.PI) / 2) };

export default function MenuButton({ open, onClick }: { open: boolean; onClick: () => void }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const p = useRef(0);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const one = svg.querySelector<SVGPathElement>(".ml1")!;
    const two = svg.querySelector<SVGPathElement>(".ml2")!;
    const three = svg.querySelector<SVGPathElement>(".ml3")!;
    const group = svg.querySelector<SVGGElement>(".mlg")!;
    const render = (v: number) => {
      one.setAttribute("d", `M4 11H${(25 - 14 * v).toFixed(2)}`);
      three.setAttribute("d", `M${(4 + 14 * v).toFixed(2)} 11H25`);
      three.style.opacity = String(v);
      two.setAttribute("transform", `translate(0 ${4 * v}) rotate(${-45 * v} 4 18)`);
      group.setAttribute("transform", `translate(0 ${-4 * v}) rotate(${45 * v} 4 11)`);
    };
    const target = open ? 1 : 0;
    const cfg = open ? OPEN : CLOSE;
    const from = p.current;
    if (from === target) {
      render(target);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(Math.max((now - start) / cfg.dur, 0), 1);
      p.current = from + (target - from) * cfg.ease(t);
      render(p.current);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [open]);

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
      aria-expanded={open}
      className="buttonMenu"
    >
      {/* Les deux libellés occupent la même case (largeur du plus long) : le bouton garde sa taille, rien ne saute. */}
      <span className="buttonMenu__text">
        <span className="buttonMenu__label" aria-hidden={open}>
          Menu
        </span>
        <span className="buttonMenu__label" aria-hidden={!open}>
          Fermer
        </span>
      </span>
      <svg ref={svgRef} viewBox="0 0 29 29" fill="none" aria-hidden="true">
        <path className="ml2" d="M4 18H25" stroke="currentColor" strokeLinecap="round" />
        <g className="mlg" stroke="currentColor" strokeLinecap="round">
          <path className="ml1" d="M4 11H25" />
          <path className="ml3" d="M4 11H25" style={{ opacity: 0 }} />
        </g>
      </svg>
    </button>
  );
}
