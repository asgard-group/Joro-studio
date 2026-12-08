"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import PhotoPlaceholder from "@/components/ui/PhotoPlaceholder";
import { gsap, DESKTOP, MOBILE } from "@/lib/gsap";
import { scrollToY } from "@/lib/smooth";
import { tr } from "@/lib/i18n/dict";
import { useLang } from "@/lib/i18n/useT";

// Hero d'après la référence « homepage » : un écran plein cadre (vidéo, 3 petits textes, grand titre) qui reste
// épinglé pendant que les cartes des missions défilent à l'horizontale (ordinateur). Sur mobile / tactile, le hero
// reste collé en haut et les cartes passent par-dessus, à la verticale.

export interface HeroCard {
  title: string;
  /** Une ligne par tag (affichée en bas à droite de la carte). */
  tags: string[];
  href: string;
  /** Couleur de fond du panneau de texte et couleur du texte. */
  bg: string;
  fg: string;
  /** Nom du visuel attendu (bloc gris en attendant la photo). */
  slot: string;
  image?: string;
  /** Préfixe des clés de traduction (ex. « missions.conseil ») : titre = `${i18n}.homeTitle`, tags = `${i18n}.homeTags`. */
  i18n?: string;
}

interface HeroProps {
  /** Lignes du titre (h1) : chaque ligne se révèle l'une après l'autre. */
  headingLines: readonly string[];
  /** Clés de traduction des lignes du titre (même ordre) ; le texte est choisi selon la langue puis découpé ici. */
  headingKeys?: readonly string[];
  image?: string;
  video?: string;
  detailOne: ReactNode;
  detailTwo: ReactNode;
  scrollLabel: ReactNode;
  cards: readonly HeroCard[];
}


export default function Hero({ headingLines: frLines, headingKeys, image, video, detailOne, detailTwo, scrollLabel, cards: frCards }: HeroProps) {
  // Bilingue : textes découpés plus bas (« | », « * », tags) → chaîne choisie selon la langue, puis découpée.
  const lang = useLang();
  const headingLines = headingKeys ? frLines.map((l, i) => (headingKeys[i] ? tr(headingKeys[i], lang, l) : l)) : frLines;
  const cards = frCards.map((c) =>
    c.i18n
      ? { ...c, title: tr(`${c.i18n}.homeTitle`, lang, c.title), tags: tr(`${c.i18n}.homeTags`, lang, c.tags.join(" • ")).split(" • ") }
      : c,
  );
  const [videoReady, setVideoReady] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const catsRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  // La vidéo peut être prête avant l'hydratation (l'événement canplay est alors déjà passé).
  useEffect(() => {
    if (videoRef.current && videoRef.current.readyState >= 3) setVideoReady(true);
  }, []);

  // Animations (d'après le main.js de la référence, GSAP + ScrollTrigger) :
  // - pas d'animation d'apparition : le hero (textes compris) apparaît d'un bloc, en fondu à la fin du loader
  //   (Loader.tsx ; déc. 2026, retrait de l'intro « textes qui montent / titre qui se défloute ») ;
  // - ordinateur : hero épinglé sur 3 largeurs d'écran, les cartes défilent à l'horizontale, voile noir 0 → 0,6,
  //   le hero s'efface à 90 % ; chaque carte : bloc couleur qui part de mi-hauteur, image qui dézoome de 1,3 à 1,
  //   textes qui entrent (et ressortent deux fois plus vite) ;
  // - mobile / tactile : chaque carte s'anime en entrant dans l'écran.
  useEffect(() => {
    const hero = pinRef.current?.querySelector<HTMLElement>(".hm-hero");
    const cats = catsRef.current;
    const overlay = overlayRef.current;
    if (!hero || !cats || !overlay) return;
    const main = hero.querySelector<HTMLElement>(".hm-main")!;
    const cardEls = Array.from(cats.querySelectorAll<HTMLElement>(".hm-card:not(.hm-card--last)"));

    const ctx = gsap.context(() => {
      gsap.set(overlay, { opacity: 1, backgroundColor: "rgba(0,0,0,0)" });
    }, pinRef);

    const mm = gsap.matchMedia();
    mm.add(DESKTOP, () => {
      const panels = Array.from(cats.children) as HTMLElement[];
      // Point d'arrêt de la référence (homepage.html) : course = début des cartes + n cartes − (fenêtre − 330 px).
      // Le défilement s'arrête quand le bord droit de la dernière carte est à 330 px du bord droit de l'écran.
      const END_GAP = 330;
      const step = () => (cardEls[0]?.offsetWidth ?? 0) - 2; // cartes superposées de 2 px (margin-right: -2px)
      const travel = () => Math.max(0, cats.offsetLeft + cardEls.length * step() - (document.documentElement.clientWidth - END_GAP));
      const mainOpacity = gsap.quickTo(main, "opacity", { duration: 0.3, ease: "power1.out" });
      let faded = false;
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          pin: true,
          scrub: 0.5,
          invalidateOnRefresh: true,
          end: () => "+=" + hero.offsetWidth * 3,
          onUpdate: (st) => {
            const f = st.progress > 0.9;
            if (f !== faded) {
              mainOpacity(f ? 0 : 1);
              faded = f;
            }
          },
        },
      });
      tl.to(panels, { x: () => -travel(), ease: "none", duration: 2 }).to(overlay, { backgroundColor: "rgba(0,0,0,0.6)" }, "<");

      cardEls.forEach((card, i) => {
        const q = (sel: string) => Array.from(card.querySelectorAll<HTMLElement>(sel));
        const el = { title: q(".hm-card__title"), sub: q(".hm-card__tags"), count: q(".hm-card__count"), img: q(".hm-card__image > *"), button: q(".hm-card__plus") };
        const text = gsap.timeline({ paused: true });
        text
          .from(el.title, { filter: "blur(10px)", opacity: 0, y: 10, duration: 0.5 })
          .from(el.count, { opacity: 0, y: 10, duration: 0.5 })
          .from(el.sub, { opacity: 0, y: 10, duration: 0.5 }, "-=0.5")
          .to(el.button, { opacity: 1, duration: 0.5 });
        let shown = false;
        const inner = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            containerAnimation: tl,
            start: "10% 90%",
            // Les dernières cartes s'arrêtent avant d'atteindre 250 % : leur animation se termine au point d'arrêt.
            end: () => {
              const w = card.offsetWidth || 1;
              const reach = 100 + ((END_GAP + (cardEls.length - 1 - i) * step()) / w) * 100;
              return `${Math.min(250, Math.floor(reach))}% right`;
            },
            scrub: 1,
            refreshPriority: -1,
            invalidateOnRefresh: true,
            onUpdate: (st) => {
              const p = st.progress > 0.2;
              if (p !== shown) {
                if (p) text.timeScale(1).play();
                else text.timeScale(2).reverse();
                shown = p;
              }
            },
          },
        });
        // Hauteurs recalculées à chaque rafraîchissement (redimensionnement de la fenêtre) : avant (déc. 2026), elles
        // étaient figées en px au chargement, et les cartes ne remplissaient plus l'écran si la fenêtre grandissait
        // ensuite (bande crème visible sur grand écran). 285 px = bloc couleur (globals.css, .hm-card).
        const half = () => `${card.offsetHeight / 2}px ${card.offsetHeight / 2}px`;
        const rows = () => `${Math.max(0, card.offsetHeight - 285)}px 285px`;
        if (i === 0) inner.fromTo(card, { filter: "brightness(0.5)" }, { filter: "brightness(1)", duration: 0.6, ease: "power2.out" }, "<");
        inner
          .fromTo(card, { gridTemplateRows: half }, { gridTemplateRows: rows, duration: 1 }, "<")
          .fromTo(el.img, { scale: 1.3 }, { scale: 1, duration: 2 }, "-=1");
      });
    });

    mm.add(MOBILE, () => {
      cardEls.forEach((card) => {
        const q = (sel: string) => Array.from(card.querySelectorAll<HTMLElement>(sel));
        const el = { title: q(".hm-card__title"), sub: q(".hm-card__tags"), count: q(".hm-card__count"), box: q(".hm-card__image"), img: q(".hm-card__image > *") };
        gsap.set(el.img, { scale: 1.2 });
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: "15% 80%",
            end: "15% 80%",
            toggleActions: "play none reverse none",
            onEnter: () => gsap.to(overlay, { backgroundColor: "rgba(0,0,0,0.3)", duration: 1 }),
            onLeaveBack: () => {
              tl.timeScale(2).reverse();
              gsap.to(overlay, { backgroundColor: "rgba(0,0,0,0)", duration: 1 });
            },
          },
        });
        tl.from(el.title, { opacity: 0, y: 10, duration: 0.5 })
          .from(el.count, { opacity: 0, y: 10, duration: 0.5 })
          .from(el.sub, { opacity: 0, y: 10, duration: 0.5 }, "-=0.5")
          .from(el.box, { xPercent: 120, duration: 1 }, "-=1.5")
          .to(el.img, { scale: 1, duration: 1 }, "-=1");
      });
    });

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, [cards.length]);

  // « Faire défiler » : avance d'une carte (ou de 60 % d'écran sur mobile).
  const onScrollHint = (e: React.MouseEvent) => {
    e.preventDefault();
    const card = catsRef.current?.querySelector<HTMLElement>(".hm-card");
    scrollToY(window.scrollY + (window.innerWidth < 768 ? window.innerHeight * 0.6 : card?.offsetWidth ?? window.innerHeight));
  };

  return (
    <div ref={pinRef} className="hm-pin">
      <section data-navbar-theme="dark" className="hm-hero hero-ready">
        <div className="hm-main">
          <div className="hm-bg" aria-hidden="true">
            {/* Photo en repli : visible tant que la vidéo n'est pas prête (ou si la lecture automatique est bloquée). */}
            {image && <Image src={image} alt="" fill priority className="object-cover object-left min-[835px]:object-[100%_60%]" sizes="100vw" />}
            {video && (
              <video
                ref={videoRef}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                onCanPlay={() => setVideoReady(true)}
                className="absolute inset-0 h-full w-full object-cover"
                // Provisoire (en attendant le rush d'origine) : zoom de 18 % ancré en bas à gauche pour sortir du cadre
                // le logo JÖRO incrusté en haut à droite de la vidéo. Retirer `transform`/`transformOrigin` ensuite.
                style={{ opacity: videoReady ? 1 : 0, transition: "opacity 0.8s ease", transform: "scale(1.18)", transformOrigin: "0% 100%" }}
              >
                <source src={video} type={video.endsWith(".webm") ? "video/webm" : "video/mp4"} />
              </video>
            )}
            <div className="absolute inset-0 bg-gradient-to-b from-[rgba(10,14,12,0.25)] via-[rgba(10,14,12,0.2)] to-[rgba(10,14,12,0.7)]" />
          </div>
          <div ref={overlayRef} className="hm-overlay" aria-hidden="true" />

          <span className="hm-detail hm-detail--one">{detailOne}</span>
          <span className="hm-detail hm-detail--two">{detailTwo}</span>
          <a className="hm-detail hm-detail--three" href="#nos-missions" onClick={onScrollHint}>
            <span>{scrollLabel}</span>
            {/* Flèche ronde de la référence : au survol, le rond s'allonge en pastille, la flèche sort à droite
                et une seconde arrive par la gauche. */}
            <span className="hm-arrow" aria-hidden="true">
              <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1">
                <path d="M1 6h10M7 2l4 4-4 4" />
              </svg>
              <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1">
                <path d="M1 6h10M7 2l4 4-4 4" />
              </svg>
            </span>
          </a>

          <h1 className="hero-heading hm-title" aria-label={headingLines.join(" ").replace(/\*/g, "").replace(/\|/g, " ")}>
            {headingLines.map((line, li) => (
              <span key={li} className="hero-line" aria-hidden="true">
                <span className="hero-line-inner">
                  {/* « | » : retour à la ligne sur mobile uniquement (titre sur 4 lignes). */}
                  {line.split("|").map((seg, j) => (
                    <span key={j}>
                      {j > 0 && (
                        <>
                          {" "}
                          <br className="hm-br" />
                        </>
                      )}
                      {seg.split("*").map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))}
                    </span>
                  ))}
                </span>
              </span>
            ))}
          </h1>
        </div>

        <div className="hm-anchor" id="nos-missions" aria-hidden="true" />

        <div ref={catsRef} className="hm-cats">
          {cards.map((c, i) => (
            <article key={c.href} className="hm-card">
              <Link href={c.href} className="hm-card__image" aria-label={c.title.replace("|", " ")}>
                {c.image ? (
                  <span className="absolute inset-0 block h-full w-full">
                    <Image src={c.image} alt="" fill className="object-cover" sizes="(min-width: 768px) 50vw, 100vw" />
                  </span>
                ) : (
                  <PhotoPlaceholder slot={c.slot} tone="light" className="absolute inset-0 h-full w-full" />
                )}
              </Link>
              <div className="hm-card__wrap" style={{ background: c.bg, color: c.fg }}>
                <div className="hm-card__content">
                  <Link href={c.href} className="hm-card__plus" aria-label={`${tr("accueil.hero.ouvrir", lang)} ${c.title.replace("|", " ")}`}>
                    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
                      <path d="M10 3v14M3 10h14" />
                    </svg>
                    <i />
                  </Link>
                  {/* « | » dans le titre : retour à la ligne forcé (ex. « Pilotage / de projet »). */}
                  <h2 className="hm-card__title">
                    {c.title.split("|").map((part, j) => (
                      <span key={j}>
                        {j > 0 && <br />}
                        {part}
                      </span>
                    ))}
                  </h2>
                  <span className="hm-card__tags">
                    {c.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </span>
                  <span className="hm-card__count">
                    {i + 1} / {cards.length}
                  </span>
                </div>
              </div>
            </article>
          ))}
          {/* Fin des cartes : espace crème vide, dans la continuité de la section suivante (choix déc. 2026). */}
          <div className="hm-card hm-card--last" aria-hidden="true" />
        </div>
      </section>
    </div>
  );
}
