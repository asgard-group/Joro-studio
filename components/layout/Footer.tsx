"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { missions } from "@/data/missions";
import { gsap } from "@/lib/gsap";
import { scrollToY } from "@/lib/smooth";
import T from "@/components/i18n/T";
import { useT } from "@/lib/i18n/useT";

// Pied de page d'après la référence « site 2 » (sans le bandeau photo) : bloc sombre avec le menu « Nos missions + »
// qui se déploie, le logo, les coordonnées, les réseaux et les mentions. Le monogramme JS reste
// en fond du bloc sombre. Styles : classes .ft* dans globals.css.

const socials = [
  { label: "Instagram", href: "https://www.instagram.com/joro_studio/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/joro-studio" },
  { label: "Pinterest", href: "https://fr.pinterest.com/joro_studio/" },
];

// label = clé de traduction (locales/commun.yml).
const pages = [
  { label: "menu.realisations", href: "/realisations" },
  { label: "menu.actualites", href: "/actualites" },
  { label: "menu.a_propos", href: "/a-propos" },
  { label: "menu.engagement", href: "/engagement" },
  { label: "menu.contact", href: "/contact" },
];

const legal = [
  { label: "footer.mentions", href: "/mentions-legales" },
  { label: "footer.cookies", href: "/privacy#cookies" },
  { label: "footer.confidentialite", href: "/privacy" },
];

// Titres des missions : mêmes libellés que le menu (clés « menu » de locales/commun.yml).
const missionKey: Record<string, string> = { conseil: "menu.conseil", "maitrise-oeuvre": "menu.moe", "contractant-general": "menu.cg", mobilier: "menu.mobilier" };

const Arrow = () => (
  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
    <path d="M1 6h10M7 2l4 4-4 4" />
  </svg>
);

function LineLink({ href, children, external }: { href: string; children: React.ReactNode; external?: boolean }) {
  const inner = (
    <>
      {children}
      <span className="l" />
    </>
  );
  return external || href.startsWith("mailto:") || href.startsWith("tel:") ? (
    <a className="ft__line" href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {inner}
    </a>
  ) : (
    <Link className="ft__line" href={href}>
      {inner}
    </Link>
  );
}

export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  const t = useT();

  useEffect(() => {
    const footer = ref.current;
    if (!footer) return;
    const fm = footer.querySelector<HTMLElement>("[data-footer-menu]");
    const plus = fm?.querySelector("svg");
    const items = Array.from(footer.querySelectorAll<HTMLElement>(".ft__domItem"));
    let tl: gsap.core.Timeline | null = null;


    // « Nos missions + » : le plus pivote au survol, un clic déploie les liens des missions (≥ 768 px).
    const setup = () => {
      if (!fm || !plus) return;
      tl?.kill();
      gsap.set(plus, { clearProps: "rotate" });
      fm.dataset.footerMenu = "close";
      if (window.innerWidth < 768) {
        gsap.set(items, { clearProps: "all" });
        tl = null;
        return;
      }
      gsap.set(items, { width: 0, opacity: 0, marginLeft: "-20px" });
      tl = gsap
        .timeline({ paused: true })
        .to(items, { marginLeft: "0px", duration: 0.3 })
        .to(items, { width: "auto", opacity: 1, stagger: 0.1, duration: 0.3 }, "-=0.3");
    };
    const enter = () => tl && fm?.dataset.footerMenu !== "open" && gsap.to(plus!, { rotate: 90, duration: 0.3, ease: "power1.inOut" });
    const leave = () => tl && fm?.dataset.footerMenu !== "open" && gsap.to(plus!, { rotate: 0, duration: 0.3, ease: "power1.inOut" });
    const toggle = () => {
      if (!tl || !fm || !plus) return;
      if (fm.dataset.footerMenu === "open") {
        fm.dataset.footerMenu = "close";
        fm.setAttribute("aria-expanded", "false");
        gsap.to(plus, { rotate: 90, duration: 0.1, ease: "power1.inOut", onComplete: () => { gsap.set(plus, { clearProps: "rotate" }); } });
        tl.timeScale(1.5).reverse();
      } else {
        fm.dataset.footerMenu = "open";
        fm.setAttribute("aria-expanded", "true");
        gsap.to(plus, { rotate: 135, duration: 0.2, ease: "power1.inOut" });
        tl.timeScale(1).play();
      }
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggle();
      }
    };
    setup();
    window.addEventListener("resize", setup);
    fm?.addEventListener("mouseenter", enter);
    fm?.addEventListener("mouseleave", leave);
    fm?.addEventListener("click", toggle);
    fm?.addEventListener("keydown", key);

    return () => {
      window.removeEventListener("resize", setup);
      fm?.removeEventListener("mouseenter", enter);
      fm?.removeEventListener("mouseleave", leave);
      fm?.removeEventListener("click", toggle);
      fm?.removeEventListener("keydown", key);
      tl?.kill();
    };
  }, []);

  return (
    <footer ref={ref} className="ft" data-navbar-theme="dark">
      {/* Bloc sombre. */}
      <div className="ft__bottom ft__g">
        {/* Monogramme JS en fond. */}
        <Image
          src="/images/logos/monograme.svg"
          alt=""
          aria-hidden="true"
          width={44}
          height={28}
          unoptimized
          className="ft__mono"
          style={{ filter: "brightness(0) invert(1)" }}
        />
        <div className="ft__b1">
          <ul className="ft__menu">
            <li className="first" data-footer-menu="close" role="button" tabIndex={0} aria-expanded="false">
              <T k="menu.missions" />
              <svg viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
                <path d="M13 0v26M0 13h26" />
              </svg>
            </li>
            {missions.map((m) => (
              <li key={m.slug} className="ft__domItem">
                <Link href={`/nos-missions/${m.slug}`}><T k={missionKey[m.slug] ?? m.slug} fallback={m.homeTitle} /></Link>
              </li>
            ))}
            {pages.map((p) => (
              <li key={p.href} className="ft__page">
                <Link href={p.href}><T k={p.label} /></Link>
              </li>
            ))}
          </ul>
          <Link href="/" className="ft__logo" aria-label={t("header.logo_aria")}>
            {/* Logo recadré (comme dans la navbar) : la baseline « conseil · architecture · travaux » (sous y=227 sur 330) est masquée. */}
            <span className="relative block aspect-[1395/227] w-full overflow-hidden">
              <Image
                src="/images/logos/joro-studio-conseil-architecture-travaux.webp"
                alt="JÖRO Studio"
                fill
                unoptimized
                className="object-cover object-top"
                style={{ filter: "brightness(0) invert(1) sepia(1) saturate(0) brightness(0.98)" }}
              />
            </span>
          </Link>
        </div>
        <div className="ft__b2">
          <div className="ft__contact">
            <span className="ft__label"><T k="footer.localisation" /></span>
            <span>
              {/* Rue sur une seule ligne (pas de retour avant « Pigalle ») quand la place le permet ; retour autorisé sur
                  petit écran, sinon le texte passe sous la colonne Contact (déc. 2026, avant : nowrap partout). */}
              <span className="ft__street">15bis rue Jean-Baptiste Pigalle</span>
              <br />
              75009 Paris
            </span>
            <a href="tel:+33145000009">+33 (0)1 45 00 00 09</a>
            {/* Mobile : libellé « E-mail » comme pour le contact direct (l'adresse passait sur deux lignes) ; adresse
                complète dès 768 px (déc. 2026). */}
            <LineLink href="mailto:hello@joro-studio.fr">
              <span className="md:hidden"><T k="menu.email" /></span>
              <span className="hidden md:inline">hello@joro-studio.fr</span>
            </LineLink>
          </div>
          {/* Contact direct (plaquette V5, p. 28). */}
          <div className="ft__contact ft__contact--two">
            <span className="ft__label"><T k="menu.contact" /></span>
            {/* Le nom, qui servait d'intitulé, passe sur la ligne de la fonction. */}
            <span><T k="footer.clotilde" /></span>
            <a href="tel:+33652169730">+33 6 52 16 97 30</a>
            <LineLink href="mailto:clotilde.canon@joro-studio.fr"><T k="menu.email" /></LineLink>
          </div>
          <div className="ft__social">
            {socials.map((s) => (
              <LineLink key={s.href} href={s.href} external>
                {s.label}
              </LineLink>
            ))}
          </div>
          {/* Mobile : monogramme à droite des réseaux, posé sur la ligne de séparation (déc. 2026) ; le monogramme de
              fond (.ft__mono) est masqué sous 768 px. */}
          <Image
            src="/images/logos/monograme.svg"
            alt=""
            aria-hidden="true"
            width={44}
            height={28}
            unoptimized
            className="ft__monoMobile"
            style={{ filter: "brightness(0) invert(1)" }}
          />
          {/* Mobile : « Retour en haut » sous les coordonnées, comme la référence. */}
          <a
            className="ft__toTop ft__toTop--mobile"
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              scrollToY(0);
            }}
          >
            <T k="footer.haut" /> <Arrow />
          </a>
        </div>
        <div className="ft__b3">
          <span className="muted">© {new Date().getFullYear()} JÖRO Studio. <T k="footer.droits" /></span>
          <a
            className="ft__toTop ft__toTop--desk"
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              scrollToY(0);
            }}
          >
            <T k="footer.haut" /> <Arrow />
          </a>
          <span className="ft__legal">
            {legal.map((l) => (
              <Link key={l.href} href={l.href} className="muted">
                <T k={l.label} />
              </Link>
            ))}
          </span>
        </div>
      </div>
    </footer>
  );
}
