"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef, useState } from "react";
import LangToggle from "@/components/i18n/LangToggle";
import T from "@/components/i18n/T";
import { useT } from "@/lib/i18n/useT";

interface MenuLink {
  /** Clé de traduction (locales/commun.yml). */
  label: string;
  href: string;
  image: string;
}

// Contenu du panneau (d'après la référence « site 2 ») : missions en grand à gauche, autres pages (« Studio ») à droite ; réseaux et coordonnées en bas. Chaque lien a sa photo, affichée au survol dans le panneau photo.
const missionLinks: MenuLink[] = [
  { label: "menu.conseil", href: "/nos-missions/conseil", image: "/images/missions-conseil.webp" },
  { label: "menu.moe", href: "/nos-missions/maitrise-oeuvre", image: "/images/missions-conception.webp" },
  { label: "menu.cg", href: "/nos-missions/contractant-general", image: "/images/missions-contractant.webp" },
  { label: "menu.mobilier", href: "/nos-missions/mobilier", image: "/images/missions-mobilier.webp" },
];
// Photos de survol mises à jour (déc. 2026) avec les photos du nouveau site ; avant : realisations.webp,
// tournelle.webp, a-propos.webp, cta.webp (Contact inchangé : contact.webp).
const studioLinks: MenuLink[] = [
  { label: "menu.realisations", href: "/realisations", image: "/images/realisations/oberkampf/oberkampf-03.webp" },
  { label: "menu.actualites", href: "/actualites", image: "/images/actualites/pin-tournelles.webp" },
  { label: "menu.a_propos", href: "/a-propos", image: "/images/equipe/studio-equipe.webp" },
  { label: "menu.engagement", href: "/engagement", image: "/images/engagement/header-3.webp" },
  { label: "menu.contact", href: "/contact", image: "/images/contact.webp" },
];
// Liste à plat (index des photos).
const menuLinks: MenuLink[] = [...missionLinks, ...studioLinks];

const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/joro_studio/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/joro-studio" },
  { label: "Pinterest", href: "https://fr.pinterest.com/joro_studio/" },
];

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onHero: boolean;
}

export default function FullscreenMenu({ isOpen, onClose }: Props) {
  const t = useT();
  // Enchaînement des photos (d'après « menu-split-animation.html ») : chaque survol crée une NOUVELLE
  // couche qui balaie de bas en haut (rognage 100 % → 0 en 1 s) avec un dézoom 1,1 → 1 (1,1 s). Un
  // balayage en cours n'est jamais interrompu (pas de saut) ; les couches du dessous ne sont retirées
  // qu'une fois la nouvelle entièrement dévoilée (onAnimationEnd). La 1re couche apparaît sans balayage.
  const [layers, setLayers] = useState<{ key: number; index: number; instant: boolean }[]>([
    { key: 0, index: 0, instant: true },
  ]);
  const nextKey = useRef(1);
  const current = layers[layers.length - 1].index; // photo affichée (la plus récente)

  function activate(index: number) {
    // Écran tactile (pas de souris) : photo fixe, un toucher sur un lien ne la change pas (déc. 2026).
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (index === current) return; // déjà au premier plan
    const key = nextKey.current++;
    setLayers((l) => [...l, { key, index, instant: false }]);
  }

  // Une couche est entièrement dévoilée : on retire toutes celles qu'elle recouvre.
  function layerRevealed(key: number) {
    setLayers((l) => {
      const i = l.findIndex((x) => x.key === key);
      return i > 0 ? l.slice(i) : l;
    });
  }

  // Un lien du menu : son survol affiche sa photo.
  const item = (link: MenuLink) => {
    const index = menuLinks.indexOf(link);
    return (
      <li key={link.href}>
        {/* « Contact » mène à la nouvelle page /contact (déc. 2026) ; avant : ouvrait le panneau HubSpot. */}
        <Link href={link.href} onClick={onClose} onMouseEnter={() => activate(index)} onFocus={() => activate(index)} className="joro-menu__nav-link">
          <T k={link.label} />
        </Link>
      </li>
    );
  };

  return (
    <>
      <div className={`joro-menu__backdrop${isOpen ? " is-visible" : ""}`} aria-hidden="true" />
      {/* Le bouton Menu est maintenant à droite de la navbar (à côté du sélecteur de
          langue) : le panneau s'ouvre donc depuis la droite — on réutilise la classe
          d'animation `.joro-contact` (balayage droite → gauche), qui n'a rien à voir
          avec le panneau de contact lui-même, seulement avec son sens d'ouverture. */}
      <div className={`joro-contact joro-menu-panel${isOpen ? " is-open" : ""}`} role="dialog" aria-modal="true" aria-label={t("menu.aria")}>
        {/* Top bar — bouton de fermeture uniquement (le sélecteur FR/EN vit dans le
            panneau de droite, cf. .joro-menu__left, pour rester sur le fond sombre
            et ne jamais chevaucher la photo à gauche). */}
        {/* Marges identiques à celles du hero et de la navbar : 16 / 32 / 40 px (seuils 835 / 1280 px), haut 24 px, contenu centré dans 1920 px. */}
        {/* Fermeture : le bouton « Menu » de la navbar reste au-dessus du panneau et devient « Fermer » (MenuButton). */}

        {/* Body — ordre inversé par rapport à avant : le panneau s'ouvrant
            désormais depuis la droite, la photo (côté de l'ouverture) passe à
            gauche et les liens de navigation à droite. */}
        <div className="joro-menu__body">
          {/* Gauche — photo qui change selon le lien survolé à droite, effet de balayage (clip-path) */}
          <div className="joro-menu__preview" aria-hidden="true">
            {/* « stack » : glisse de +5 % à 0 à l'ouverture, avec un léger retard (0,2 s). */}
            <div className="joro-menu__preview-stack">
              {layers.map((layer) => (
                <div
                  key={layer.key}
                  className={`joro-menu__preview-item${layer.instant ? "" : " is-entering"}`}
                  style={{ zIndex: layer.key + 1 }}
                  onAnimationEnd={(e) => {
                    if (e.target === e.currentTarget) layerRevealed(layer.key);
                  }}
                >
                  <div className="joro-menu__preview-zoom">
                    <Image
                      src={menuLinks[layer.index].image}
                      alt=""
                      fill
                      className="joro-menu__preview-img"
                      sizes="50vw"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Droite — FR/EN + nav + social */}
          <div className="joro-menu__left">
            {/* pt-0 sous 768px : .joro-menu__left a déjà 32px de padding-top à ce
                breakpoint (cf. globals.css) — cumulé au pt-[40px] ça décalait FR/EN
                sous la ligne du bouton Fermer au lieu de s'aligner avec lui. */}
            <div className="pt-[24px]">
              <LangToggle />
            </div>
            <nav aria-label={t("menu.aria")} className="joro-menu__grid">
              {/* Gauche : les missions, en grand. */}
              <div className="joro-menu__col">
                <span className="joro-menu__label"><T k="menu.missions" /></span>
                <ul className="joro-menu__nav joro-menu__nav--big">{missionLinks.map((l) => item(l))}</ul>
              </div>
              {/* Droite : les autres pages. */}
              <div className="joro-menu__col">
                <span className="joro-menu__label"><T k="menu.studio" /></span>
                <ul className="joro-menu__nav joro-menu__nav--small">{studioLinks.map((l) => item(l))}</ul>
              </div>
            </nav>

            {/* Bas : réseaux à gauche, coordonnées à droite. */}
            <div className="joro-menu__foot">
              <ul className="joro-menu__social">
                {socialLinks.map((social) => (
                  <li key={social.href}>
                    <a href={social.href} target="_blank" rel="noopener noreferrer" className="joro-menu__line">
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="joro-menu__contact">
                <span className="joro-menu__contactLabel">Paris</span>
                <span>15bis rue Jean-Baptiste Pigalle, 75009&nbsp;Paris</span>
                <a href="tel:+33145000009">+33 (0)1 45 00 00 09</a>
                <a href="mailto:hello@joro-studio.fr" className="joro-menu__line">
                  <T k="menu.email" />
                </a>
              </div>
            </div>
          </div>
        </div>

      </div>
    </>
  );
}
