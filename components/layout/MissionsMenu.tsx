"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { missions, missionColors } from "@/data/missions";
import { gsap } from "@/lib/gsap";
import T from "@/components/i18n/T";
import { useT } from "@/lib/i18n/useT";

// Sélecteur de mission (« marketsMenu » de la référence), dans la navbar des pages missions uniquement :
// une pastille par mission, à sa couleur ; la mission courante est large et porte son nom, la pastille survolée
// s'élargit (0,5 s, power1.out) et les autres se resserrent. Il s'efface au-delà de 10 px de défilement.
// Masqué sous 768 px, comme la référence.
const ACTIVE = "130px";
const NARROW = "20px";
// Titres des missions : mêmes libellés que le menu (clés « menu » de locales/commun.yml).
const missionKey: Record<string, string> = { conseil: "menu.conseil", "maitrise-oeuvre": "menu.moe", "contractant-general": "menu.cg", mobilier: "menu.mobilier" };

export default function MissionsMenu({ dark }: { dark: boolean }) {
  const pathname = usePathname();
  const t = useT();
  const current = missions.findIndex((m) => pathname === `/nos-missions/${m.slug}`);
  const rootRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const wrap = wrapRef.current;
    if (!root || !wrap || current < 0) return;
    const items = Array.from(wrap.children) as HTMLElement[];
    const cols = (n: number) => items.map((_, i) => (i === n ? ACTIVE : NARROW)).join(" ");
    const activate = (n: number, animate = true) => {
      items.forEach((it, i) => (it.dataset.state = i === n ? "active" : "inactive"));
      if (animate) gsap.to(wrap, { gridTemplateColumns: cols(n), duration: 0.5, ease: "power1.out", overwrite: true });
      else gsap.set(wrap, { gridTemplateColumns: cols(n) });
    };
    activate(current, false);
    // Élargissement au survol : souris uniquement, ≥ 768 px (déc. 2026 ; avant : toute largeur ≥ 768 px, tactile
    // compris, où un toucher élargissait la colonne avant d'ouvrir la page).
    const canHover = () => window.innerWidth >= 768 && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const enters = items.map((it, i) => {
      const fn = () => canHover() && activate(i);
      it.addEventListener("mouseenter", fn);
      return fn;
    });
    const leave = () => canHover() && activate(current);
    wrap.addEventListener("mouseleave", leave);

    // Visible en haut de page seulement.
    let hidden: boolean | null = null;
    const onScroll = () => {
      const h = window.scrollY > 10;
      if (h === hidden) return;
      hidden = h;
      gsap.to(root, { autoAlpha: h ? 0 : 1, duration: 0.2 });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      items.forEach((it, i) => it.removeEventListener("mouseenter", enters[i]));
      wrap.removeEventListener("mouseleave", leave);
      window.removeEventListener("scroll", onScroll);
    };
  }, [current]);

  if (current < 0) return null;

  return (
    <div ref={rootRef} className="missionsMenu" style={{ color: dark ? "#fff" : "#1C2626" }}>
      <span className="missionsMenu__text"><T k="missions_menu.changer" /></span>
      <div ref={wrapRef} className="missionsMenu__wrapper">
        {missions.map((m, i) => (
          <Link
            key={m.slug}
            href={`/nos-missions/${m.slug}`}
            className="missionsMenu__item"
            data-state={i === current ? "active" : "inactive"}
            aria-current={i === current ? "page" : undefined}
            aria-label={t(missionKey[m.slug] ?? m.slug, m.homeTitle)}
            style={{ background: missionColors[i].bg, color: missionColors[i].fg }}
          >
            <span><T k={missionKey[m.slug] ?? m.slug} fallback={m.homeTitle} /></span>
          </Link>
        ))}
      </div>
    </div>
  );
}
