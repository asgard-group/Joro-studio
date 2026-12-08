"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import T from "@/components/i18n/T";
import { useT } from "@/lib/i18n/useT";

// Bouton « Menu » / « Fermer » d'après la référence fournie (menu-button-lpas.html) : pastille sombre translucide
// avec deux traits ; menu ouvert, il passe en clair (fond blanc, texte noir) et les traits se changent en croix.
// Animation reprise de la référence : ouverture 0,45 s (ease-out), fermeture 0,30 s (ease-in).
// p = 0 → deux traits, p = 1 → croix.
const OPEN = { dur: 450, ease: (t: number) => 1 - Math.pow(1 - t, 3) };
const CLOSE = { dur: 300, ease: (t: number) => 1 - Math.cos((t * Math.PI) / 2) };

// closeHref (fiches projet, déc. 2026) : le carré du menu est remplacé par une croix fixe qui ferme le projet et ramène
// à cette page (le menu ne s'ouvre pas depuis une fiche projet).
// light : la navbar est sur un fond clair (cercle gris clair, traits foncés) ; sinon sur photo / fond sombre.
export default function MenuButton({ open, onClick, closeHref, light }: { open: boolean; onClick: () => void; closeHref?: string; light?: boolean }) {
  const t = useT();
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
      // Décalage horizontal de 3,08 (× v) : la croix pivote autour de x = 4 et finissait centrée sur x ≈ 11,4 au lieu de 14,5
      // (milieu du viewBox de 29) ; elle est maintenant centrée dans le carré (déc. 2026).
      const dx = (3.075 * v).toFixed(3);
      two.setAttribute("transform", `translate(${dx} ${4 * v}) rotate(${-45 * v} 4 18)`);
      group.setAttribute("transform", `translate(${dx} ${-4 * v}) rotate(${45 * v} 4 11)`);
    };
    const target = open || closeHref ? 1 : 0;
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
  }, [open, closeHref]);

  const icon = (
    <svg ref={svgRef} viewBox="0 0 29 29" fill="none" aria-hidden="true">
      <path className="ml2" d="M4 18H25" stroke="currentColor" strokeLinecap="round" />
      <g className="mlg" stroke="currentColor" strokeLinecap="round">
        <path className="ml1" d="M4 11H25" />
        <path className="ml3" d="M4 11H25" style={{ opacity: 0 }} />
      </g>
    </svg>
  );
  const label = open ? t("menu_bouton.fermer") : t("menu_bouton.ouvrir");

  // Deux blocs séparés (UI déc. 2026) : « Prendre RDV » (lien vers /contact ; ferme le menu s'il est ouvert) et carré
  // qui ouvre / ferme le menu (traits ↔ croix). Avant : libellé « Menu » / « Fermer » qui ouvrait le menu ; sur les fiches
  // projet, voir closeHref.
  return (
    <div className="buttonMenu" data-open={open ? "true" : "false"} data-light={light && !open ? "true" : undefined}>
      <Link href="/contact" onClick={() => open && onClick()} className="buttonMenu__text">
        <T k="menu_bouton.rdv" />
      </Link>
      {closeHref ? (
        <Link href={closeHref} className="buttonMenu__icon" aria-label={t("menu_bouton.fermer_projet")}>
          {icon}
        </Link>
      ) : (
        <button type="button" onClick={onClick} aria-label={label} aria-expanded={open} className="buttonMenu__icon">
          {icon}
        </button>
      )}
    </div>
  );
}
