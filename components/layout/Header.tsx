"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { headerStrings } from "@/lib/strings";
import { useT } from "@/lib/i18n/useT";
import FullscreenMenu from "@/components/layout/FullscreenMenu";
import MissionsMenu from "@/components/layout/MissionsMenu";
import ContactPanel from "@/components/layout/ContactPanel";
import MenuButton from "@/components/layout/MenuButton";
import { useContactPanel } from "@/components/providers/ContactPanelProvider";
import { lockScroll } from "@/lib/smooth";

const iconFilter = (dark: boolean) =>
  dark
    ? "brightness(0) invert(1) sepia(1) saturate(0) brightness(0.953)"
    : "brightness(0) invert(1) sepia(1) hue-rotate(155deg) saturate(400%) brightness(0.14)";

interface NavContentProps {
  dark: boolean;
  menuOpen: boolean;
  onToggleMenu: () => void;
}

// Navbar du hero (d'après la référence) : logo à gauche, bouton « Menu » à droite (pastille sombre translucide
// avec libellé et deux traits). Les liens vivent dans le menu plein écran.
function NavContent({ dark, menuOpen, onToggleMenu }: NavContentProps) {
  const color = dark ? "#F3F2ED" : "#1C2626";
  const isProject = /^\/realisations\/[^/]+/.test(usePathname() ?? "");
  const t = useT();
  return (
    // pointer-events : la barre (pleine largeur) laisse passer les clics entre ses éléments — sinon elle
    // recouvrait le bouton Fr/En du menu ouvert (déc. 2026) ; seuls le logo et les boutons restent cliquables.
    <div className="pointer-events-none flex items-center justify-between pt-[24px] pb-[24px] px-[16px] min-[835px]:px-[32px] [&>*]:pointer-events-auto" style={{ color }}>
      <Link href="/" aria-label={t("header.logo_aria", headerStrings.logoAriaLabel)} className="joro-nav__hide joro-nav__logo justify-self-start" tabIndex={menuOpen ? -1 : undefined}>
        {/* Logo recadré : la baseline « conseil · architecture · travaux » (sous y=227 sur 330) est masquée. */}
        <div className="relative hidden aspect-[1395/227] w-[150px] overflow-hidden md:block min-[835px]:w-[185px]">
          <Image
            src="/images/logos/joro-studio-conseil-architecture-travaux.webp"
            alt={t("header.logo_alt", headerStrings.logoAlt)}
            fill
            priority
            sizes="260px"
            className="object-cover object-top"
            style={{ filter: iconFilter(dark) }}
          />
        </div>
        {/* Mobile (< 768 px, déc. 2026) : monogramme « JS. » à la place du logo, même hauteur que le bouton Menu (34 px). */}
        <Image
          src="/images/logos/monograme.svg"
          alt={t("header.logo_alt", headerStrings.logoAlt)}
          width={177}
          height={113}
          priority
          className="block h-[34px] w-auto md:hidden"
          style={{ filter: iconFilter(dark) }}
        />
      </Link>

      <div className="flex items-center">
      <div className="joro-nav__hide">
        <MissionsMenu dark={dark} />
      </div>
      {/* « Prendre RDV » + carré du menu (déc. 2026). Fiches projet : le carré devient la croix qui ferme le projet
          et ramène aux réalisations. */}
      <MenuButton open={menuOpen} onClick={onToggleMenu} closeHref={isProject ? "/realisations" : undefined} light={!dark} />
      </div>
    </div>
  );
}

export default function Header() {
  const [isDark, setIsDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const { isOpen: contactOpen, close: closeContact } = useContactPanel();
  const [onHero, setOnHero] = useState(true);
  // Logo masqué quand on descend, réaffiché dès qu'on remonte (ou en haut de page).
  const [logoHidden, setLogoHidden] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  useEffect(() => {
    let ticking = false;
    let lastY = window.scrollY;

    const update = () => {
      const currentY = window.scrollY;
      setOnHero(currentY < 10);
      const dy = currentY - lastY;
      if (currentY < 80) setLogoHidden(false);
      else if (dy > 4) setLogoHidden(true);
      else if (dy < -4) setLogoHidden(false);
      if (Math.abs(dy) > 4 || currentY < 80) lastY = currentY;

      // Pendant le loader d'entrée, la page est décalée / réduite : on garde le thème sombre (le hero
      // est une photo sombre) ; il est recalculé à la fin du loader (événement scroll).
      if (!document.documentElement.classList.contains("loader-active")) {
        const midNavbar = 40;
        const sections = document.querySelectorAll("[data-navbar-theme]");
        let theme = "light";
        sections.forEach((section) => {
          const rect = section.getBoundingClientRect();
          if (rect.top <= midNavbar && rect.bottom >= midNavbar) {
            theme = section.getAttribute("data-navbar-theme") ?? "light";
          }
        });
        setIsDark(theme === "dark");
      }
    };

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        update();
        ticking = false;
      });
    };

    update();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen || contactOpen ? "hidden" : "";
    lockScroll(menuOpen || contactOpen);
    return () => { document.body.style.overflow = ""; lockScroll(false); };
  }, [menuOpen, contactOpen]);

  return (
    <>
      {/* Navbar unique (logo + bouton Menu) — fixée en haut de l’écran : elle ne disparaît jamais. */}
      <header ref={headerRef} className={`pointer-events-none fixed inset-x-0 top-0 z-navbar${menuOpen && !contactOpen ? " joro-nav--menu" : ""}${logoHidden && !menuOpen ? " joro-nav--logoOff" : ""}`}>
        <NavContent dark={isDark} menuOpen={menuOpen} onToggleMenu={() => setMenuOpen((o) => !o)} />
      </header>

      {/* Full-screen split menu */}
      <FullscreenMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} onHero={onHero} />

      {/* Panneau de contact — même mécanique que le menu, toujours ouvert depuis la
          droite (bouton Contact désormais ancré à droite partout : navbar principale,
          MiniNavbar, Footer, CTA). */}
      <ContactPanel isOpen={contactOpen} onClose={closeContact} />
    </>
  );
}
