"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { gsap } from "@/lib/gsap";
import T from "@/components/i18n/T";
import { useT } from "@/lib/i18n/useT";

// Intro « À propos » (essai maquette déc. 2026) : libellé + filet, grande phrase, puis grille de chiffres en damier,
// case texte sombre avec « En savoir plus » et photo.
// Animation : le titre monte en se défloutant, puis les cases apparaissent en fondu et les chiffres défilent.
const TEXT =
  "Du conseil à la réalisation, jusqu’au mobilier, notre approche garantit une continuité entre les ambitions du projet et sa réalité.";

// ⚠️ Chiffres et libellés PROVISOIRES (maquette) : à confirmer et sourcer avant mise en ligne.
// - 35 370 m² : confirmé par la plaquette (p. 5, déc. 2026).
// - « 100 m² » et « 5 000 m² » : valeurs d’exemple, NON vérifiées — à remplacer par le plus petit et le plus grand projet réels.
// - 3,2 M€ : chiffre d’affaires HT 2026 (donné par l’équipe, déc. 2026).
const STATS = [
  { key: "a", value: 42, decimals: 0, unit: "+", label: "Projets réalisés : bureaux, hôtellerie, résidentiel et lieux hybrides." },
  { key: "b", value: 3.2, decimals: 1, unit: "M€", label: "Chiffre d’affaires hors taxes 2026,\nquatre ans après la création du studio." },
  { key: "c", value: 35370, decimals: 0, unit: "m²", label: "Mètres carrés transformés, du bureau\nde 100 m² au plateau de 5 000 m²." },
];

const fmt = (v: number, d: number) =>
  v.toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d }).replace(/ /g, " ");

const ARROW = (
  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1">
    <path d="M1 6h10M7 2l4 4-4 4" />
  </svg>
);

export default function Intro() {
  const ref = useRef<HTMLElement>(null);
  const t = useT();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      const t = el.querySelector(".bi__title");
      const rest = el.querySelectorAll(".bi__label, .bi__cell");
      gsap.set(t, { y: 50, opacity: 0, filter: "blur(10px)" });
      gsap.set(rest, { opacity: 0 });
      const tl = gsap
        .timeline({ scrollTrigger: { trigger: el, start: "top 75%" } })
        .to(t, { y: 0, opacity: 1, duration: 1, filter: "blur(0px)", ease: "power2.out" })
        .to(rest, { opacity: 1, duration: 1, stagger: 0.08, ease: "power2.out" }, "-=0.5");
      // Chiffres qui défilent de 0 à leur valeur.
      el.querySelectorAll<HTMLElement>("[data-count]").forEach((n) => {
        const target = Number(n.dataset.count);
        const d = Number(n.dataset.decimals);
        const o = { v: 0 };
        n.textContent = fmt(0, d);
        tl.to(o, { v: target, duration: 1.6, ease: "power2.out", onUpdate: () => { n.textContent = fmt(o.v, d); } }, "<");
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} data-navbar-theme="light" className="bi">
      <p className="bi__label"><T k="accueil.intro.label" /></p>
      {/* 3 lignes imposées sur ordinateur (maquette) ; retour à la ligne libre en dessous de 992 px. */}
      <h2 className="bi__title">
        <T k="accueil.intro.titre" />
      </h2>
      <div className="bi__grid">
        {STATS.map((s) => (
          <div key={s.key} className={`bi__cell bi__stat bi__stat--${s.key}`}>
            <p className="bi__statLabel">
              {/* « \n » dans un libellé = retour à la ligne voulu (dans locales/accueil.yml : <br>). */}
              <T k={`accueil.intro.stat_${s.key}`} fallback={s.label.replace(/\n/g, "<br>")} />
            </p>
            {/* <div> et non <p> : la règle globale « p, li { font-size: 14px } » sur mobile écrasait la taille. */}
            <div className="bi__statValue">
              <span data-count={s.value} data-decimals={s.decimals}>
                {fmt(s.value, s.decimals)}
              </span>
              <span className="bi__statUnit">{s.unit}</span>
            </div>
          </div>
        ))}
        <div className="bi__cell bi__dark">
          <p className="bi__text"><T k="accueil.intro.texte" fallback={TEXT} /></p>
          <Link href="/a-propos" className="intro-link">
            <span className="intro-link__t"><T k="accueil.intro.en_savoir_plus" /></span>
            <span className="intro-link__a" aria-hidden="true">
              {ARROW}
              {ARROW}
            </span>
          </Link>
        </div>
        <figure className="bi__cell bi__photo">
          <Image
            src="/images/actualites/pin-30-marceau.webp"
            alt={t("accueil.intro.photo_alt", "Salle de réunion aménagée par JÖRO STUDIO")}
            fill
            sizes="(min-width: 992px) 25vw, 100vw"
            style={{ objectFit: "cover" }}
          />
        </figure>
      </div>
    </section>
  );
}
