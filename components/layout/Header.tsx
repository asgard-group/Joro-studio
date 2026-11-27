"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { headerStrings } from "@/lib/strings";
import FullscreenMenu from "@/components/layout/FullscreenMenu";
import MiniNavbar from "@/components/layout/MiniNavbar";
import ContactPanel from "@/components/layout/ContactPanel";
import { useContactPanel } from "@/components/providers/ContactPanelProvider";
import { useIsDesktop } from "@/hooks/useIsDesktop";

const iconFilter = (dark: boolean) =>
  dark
    ? "brightness(0) invert(1) sepia(1) saturate(0) brightness(0.953)"
    : "brightness(0) invert(1) sepia(1) hue-rotate(155deg) saturate(400%) brightness(0.14)";

interface NavContentProps {
  dark: boolean;
}

// Liens de la navbar du hero (d'après la maquette « nouvelle mise en page du header »).
const navLinks = [
  { label: "Accueil", href: "/" },
  { label: "Approche", href: "/notre-approche" },
  { label: "Studio", href: "/a-propos" },
  { label: "Réalisation", href: "/realisations" },
];

// Style des libellés : majuscules, graisse légère, trait fin sous le texte au survol uniquement.
const linkClass =
  "relative mb-[-4px] cursor-pointer whitespace-nowrap border-0 bg-transparent p-0 py-[4px] text-[13px] min-[1280px]:text-[15px] font-[350] uppercase leading-none tracking-[0.02em] shadow-[inset_0_-1px_0_transparent] transition-shadow duration-300 hover:shadow-[inset_0_-1px_0_currentColor]";
const linkFont = '"GeneralSansHero", var(--font-general-sans), system-ui, sans-serif';

function NavContent({ dark }: NavContentProps) {
  const { open: openContact } = useContactPanel();
  const color = dark ? "#F3F2ED" : "#1C2626";
  // 3 zones : logo à gauche, liens répartis au centre, « Nous contacter ↗ » à droite ; alignés sur le bas du logo.
  return (
    <div className="grid grid-cols-[1fr_auto_1fr] items-end pt-[24px] pb-[24px] px-[16px] min-[835px]:px-[32px]" style={{ color }}>
      <Link href="/" aria-label={headerStrings.logoAriaLabel} className="justify-self-start">
        {/* Logo recadré : la baseline « conseil · architecture · travaux » (sous y=227 sur 330) est masquée. */}
        <div className="relative aspect-[1395/227] w-[150px] overflow-hidden min-[835px]:w-[185px]">
          <Image
            src="/images/logos/joro-studio-conseil-architecture-travaux.webp"
            alt={headerStrings.logoAlt}
            fill
            priority
            sizes="260px"
            className="object-cover object-top"
            style={{ filter: iconFilter(dark) }}
          />
        </div>
      </Link>

      <nav aria-label="Navigation principale" className="flex items-end gap-[clamp(16px,calc((100vw-1000px)*0.32+16px),190px)]">
        {navLinks.map((link) => (
          <Link key={link.href} href={link.href} className={linkClass} style={{ color, fontFamily: linkFont }}>
            {link.label}
          </Link>
        ))}
      </nav>

      <button
        type="button"
        onClick={() => openContact()}
        className={`${linkClass} flex items-center gap-[8px] justify-self-end`}
        style={{ color, fontFamily: linkFont }}
      >
        {headerStrings.contactNav}
        <svg aria-hidden="true" width="10" height="10" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.4">
          <path d="M3 11 11 3M4 3h7v7" />
        </svg>
      </button>
    </div>
  );
}

export default function Header() {
  const [isDark, setIsDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const { isOpen: contactOpen, close: closeContact } = useContactPanel();
  const [onHero, setOnHero] = useState(true);
  const [scrolledPastHeader, setScrolledPastHeader] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  // En dessous de 835px (mobile + tablette, spec du 2026-09-29), la navbar
  // principale (logo complet + nav + Contact) est masquée : la MiniNavbar en
  // tient lieu en permanence, plutôt que de n'apparaître qu'au scroll.
  const isDesktopNav = useIsDesktop(835);

  useEffect(() => {
    let ticking = false;

    const update = () => {
      const currentY = window.scrollY;
      setOnHero(currentY < 10);
      // Révélée bien après la navbar principale (pas dès qu'elle disparaît) pour éviter un enchaînement trop rapide.
      const revealThreshold = (headerRef.current?.offsetHeight ?? 0) + window.innerHeight * 0.6;
      setScrolledPastHeader(currentY >= revealThreshold);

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
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen, contactOpen]);

  return (
    <>
      {/* Navbar principale — ancrée en haut de la section du header, défile normalement avec la page.
          Masquée en dessous de 835px : la MiniNavbar en tient lieu (voir ci-dessous). */}
      <header ref={headerRef} className="hidden min-[835px]:block absolute inset-x-0 top-0 z-navbar">
        <NavContent dark={isDark} />
      </header>

      {/* Navbar compacte — prend le relais une fois la navbar principale sortie de l'écran
          (desktop) ; permanente en dessous de 835px, où elle fait office de navbar principale
          (monogramme + menu seulement, pas de lien Contact ici, cf. MiniNavbar.tsx). */}
      <MiniNavbar
        visible={!isDesktopNav || scrolledPastHeader}
        dark={isDark}
        onOpenMenu={() => setMenuOpen(true)}
      />

      {/* Full-screen split menu */}
      <FullscreenMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} onHero={onHero} />

      {/* Panneau de contact — même mécanique que le menu, toujours ouvert depuis la
          droite (bouton Contact désormais ancré à droite partout : navbar principale,
          MiniNavbar, Footer, CTA). */}
      <ContactPanel isOpen={contactOpen} onClose={closeContact} />
    </>
  );
}
