"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useTransform } from "framer-motion";
import { missions } from "@/data/missions";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import T from "@/components/i18n/T";

// Bloc de fin de l'accueil : bandeau photo plein écran avec deux menus (d'après le bandeau « Our Focus / Explore our »
// de la référence), avec le traitement des textes du menu ouvert : petits labels au-dessus des listes, liens en grand
// corps ; au survol d'un lien, les autres s'estompent. Contenu calé en bas, sur un dégradé sombre.
// Comme dans le menu ouvert, chaque lien a sa photo : au survol, une nouvelle couche balaie de bas en haut avec un
// dézoom 1,1 → 1 (mêmes animations que le menu) ; les couches recouvertes sont retirées une fois le balayage terminé.

interface Item {
  /** Clé de traduction (locales/commun.yml) ; `fallback` : texte affiché si la clé manque. */
  label: string;
  fallback?: string;
  href: string;
  image: string;
}

// Photo de départ sur tous les écrans (table, magazine et verre), déc. 2026 ; avant : Jöro House avec souris.
const DEFAULT_IMAGE = "/images/missions-conseil.webp";
// Mobile : photo de fond fixe (table, magazine et verre), demandée en déc. 2026.
const MOBILE_IMAGE = "/images/missions-conseil.webp";

// Mêmes photos que dans le menu ouvert.
const missionImages: Record<string, string> = {
  conseil: "/images/missions-conseil.webp",
  "maitrise-oeuvre": "/images/missions-conception.webp",
  "contractant-general": "/images/missions-contractant.webp",
  mobilier: "/images/missions-mobilier.webp",
};
// Titres des missions : mêmes libellés que le menu (clés « menu » de locales/commun.yml).
const missionKey: Record<string, string> = { conseil: "menu.conseil", "maitrise-oeuvre": "menu.moe", "contractant-general": "menu.cg", mobilier: "menu.mobilier" };
const missionItems: Item[] = missions.map((m) => ({
  label: missionKey[m.slug] ?? m.slug,
  fallback: m.homeTitle,
  href: `/nos-missions/${m.slug}`,
  image: missionImages[m.slug] ?? DEFAULT_IMAGE,
}));
// Photos de survol mises à jour (déc. 2026), comme le menu plein écran ; avant : realisations.webp,
// tournelle.webp, a-propos.webp, cta.webp (Contact inchangé).
const studioItems: Item[] = [
  { label: "menu.realisations", href: "/realisations", image: "/images/realisations/oberkampf/oberkampf-03.webp" },
  { label: "menu.actualites", href: "/actualites", image: "/images/actualites/pin-tournelles.webp" },
  { label: "menu.a_propos", href: "/a-propos", image: "/images/equipe/studio-equipe.webp" },
  { label: "menu.engagement", href: "/engagement", image: "/images/engagement/header-3.webp" },
];
const CONTACT_IMAGE = "/images/contact.webp";

// Fiches projet : bandeau remplacé par le bloc « Projet suivant » (cf. app/realisations/[slug]/page.tsx).
// Test fait ici, hors du composant qui utilise useScroll (sinon framer-motion signale une ref non hydratée).
export default function CTA() {
  const pathname = usePathname();
  if (/^\/realisations\/[^/]+/.test(pathname ?? "")) return null;
  // key = page : le bloc repart de la photo de départ à chaque changement de page (sinon la dernière photo survolée
  // restait affichée sur la page suivante), déc. 2026.
  return <CTABlock key={pathname} />;
}

function CTABlock() {
  const sectionRef = useRef<HTMLElement>(null);
  const isDesktop = useIsDesktop();
  // Appareil avec survol (souris) : seul cas où la photo change au survol des liens.
  const [canHover, setCanHover] = useState(false);
  useEffect(() => {
    const mql = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setCanHover(mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, []);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const rawY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const y = isDesktop ? rawY : "0%";

  // Couches de photos (même principe que FullscreenMenu) : la plus récente est au-dessus.
  const [layers, setLayers] = useState<{ key: number; src: string; instant: boolean }[]>([{ key: 0, src: DEFAULT_IMAGE, instant: true }]);
  const nextKey = useRef(1);
  const current = layers[layers.length - 1].src;
  const show = (src: string) => {
    // Écrans tactiles (mobile et tablette, pas de survol) : photo de fond fixe (MOBILE_IMAGE) ; un toucher sur un
    // lien ne la change plus (déc. 2026 ; d'abord limité aux écrans < 768 px).
    if (!canHover) return;
    if (src === current) return;
    const key = nextKey.current++;
    setLayers((l) => [...l, { key, src, instant: false }]);
  };
  const revealed = (key: number) =>
    setLayers((l) => {
      const i = l.findIndex((x) => x.key === key);
      return i > 0 ? l.slice(i) : l;
    });

  const link = (it: Item) => (
    <li key={it.href}>
      {/* Survol écouté sur le lien lui-même (pas sur la ligne entière). */}
      <Link href={it.href} onMouseEnter={() => show(it.image)} onFocus={() => show(it.image)}>
        <T k={it.label} fallback={it.fallback} />
      </Link>
    </li>
  );


  return (
    <section ref={sectionRef} data-navbar-theme="dark" className="cta2">
      <motion.div className="absolute inset-x-0" style={{ top: isDesktop ? "-15%" : "0%", height: isDesktop ? "130%" : "100%", y }}>
        {layers.map((layer) => (
          <div
            key={layer.key}
            className={`cta2__layer${layer.instant ? "" : " is-entering"}`}
            style={{ zIndex: layer.key + 1 }}
            onAnimationEnd={(e) => {
              // Fin du dézoom (balayage retiré en déc. 2026 ; avant : e.target === e.currentTarget).
              if (e.animationName === "cta2Zoom") revealed(layer.key);
            }}
          >
            <div className="cta2__zoom">
              {layer.instant ? (
                <>
                  {/* Photo de départ : Jöro House avec souris ; sur écran tactile (mobile, tablette), photo fixe
                      MOBILE_IMAGE (déc. 2026). Bascule en CSS : .cta2__img--hover / --touch (globals.css). */}
                  <Image src={layer.src} alt="" fill className="cta2__img--hover object-cover" sizes="100vw" />
                  <Image src={MOBILE_IMAGE} alt="" fill className="cta2__img--touch object-cover" sizes="100vw" />
                </>
              ) : (
                <Image src={layer.src} alt="" fill className="object-cover" sizes="100vw" />
              )}
            </div>
          </div>
        ))}
      </motion.div>
      <div className="cta2__veil" aria-hidden="true" />

      <div className="cta2__grid">
        <div className="cta2__group">
          <p className="cta2__label"><T k="menu.missions" /></p>
          <ul className="cta2__list cta2__list--big">{missionItems.map(link)}</ul>
        </div>
        <div className="cta2__group">
          <p className="cta2__label"><T k="menu.studio" /></p>
          <ul className="cta2__list">
            {studioItems.map(link)}
            <li>
              <Link href="/contact" onMouseEnter={() => show(CONTACT_IMAGE)} onFocus={() => show(CONTACT_IMAGE)}>
                <T k="menu.contact" />
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
