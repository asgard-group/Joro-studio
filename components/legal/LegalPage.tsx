"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import T from "@/components/i18n/T";
import { tr, type Lang } from "@/lib/i18n/dict";
import { useLang } from "@/lib/i18n/useT";

// Pages légales (Mentions légales, Confidentialité, Cookies) — mise en page d'après la maquette « page-legal.html »
// (déc. 2026), en mode sombre sur le charbon du site : grand titre, onglets entre les 3 pages, introduction, sections
// numérotées dont le numéro et le titre apparaissent lettre par lettre au défilement, barre de progression en bas.
// Non repris de la maquette : écran d'entrée « ENTRER », police Instrument Serif (police du site gardée),
// défilement fluide Lenis.

export type LegalTab = "mentions" | "confidentialite" | "cookies";

const tabs: { id: LegalTab; label: string; href: string }[] = [
  { id: "mentions", label: "footer.mentions", href: "/mentions-legales" },
  { id: "confidentialite", label: "footer.confidentialite", href: "/privacy" },
  { id: "cookies", label: "footer.cookies", href: "/privacy#cookies" },
];

// Texte découpé en lettres masquées (les deux langues ; la langue inactive est masquée en CSS comme <T>).
function Split({ k, text }: { k?: string; text?: string }) {
  const render = (s: string, lang?: Lang) => (
    <span data-l={lang} lang={lang}>
      <span className="sr-only">{s}</span>
      {s.split(" ").map((w, i) => (
        <span key={i}>
          {i > 0 && " "}
          <span className="lg__w" aria-hidden="true">
            {Array.from(w).map((c, j) => (
              <span key={j} className="lg__c">
                {c}
              </span>
            ))}
          </span>
        </span>
      ))}
    </span>
  );
  if (text !== undefined) return render(text);
  const fr = tr(k!, "fr");
  const en = tr(k!, "en");
  if (fr === en) return render(fr);
  return (
    <>
      {render(fr, "fr")}
      {render(en, "en")}
    </>
  );
}

export function LegalSection({ id, index, title, children }: { id?: string; index: number; title: string; children: ReactNode }) {
  return (
    <section id={id} className="lg__section" data-lg-section>
      <span className="lg__num">
        <Split text={String(index).padStart(2, "0")} />
      </span>
      <h2 className="lg__h2">
        <Split k={title} />
      </h2>
      <div className="lg__body">{children}</div>
    </section>
  );
}

export default function LegalPage({ title, intro, active, children }: { title: string; intro: string; active: LegalTab; children: ReactNode }) {
  const barRef = useRef<HTMLElement>(null);
  const mainRef = useRef<HTMLElement>(null);
  // Onglet « Cookies » : même page que Confidentialité (#cookies). Onglet actif selon l'ancre, et défilement jusqu'à la
  // section à l'arrivée (le site remet la page en haut au chargement).
  const [hash, setHash] = useState("");
  useEffect(() => {
    const sync = () => setHash(window.location.hash);
    sync();
    const target = window.location.hash ? document.querySelector(window.location.hash) : null;
    const t = target ? window.setTimeout(() => target.scrollIntoView({ behavior: "smooth", block: "start" }), 400) : 0;
    window.addEventListener("hashchange", sync);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("hashchange", sync);
    };
  }, []);
  // Titre de l'onglet du navigateur traduit (déc. 2026) : la balise <title> est générée en français côté serveur ; en
  // anglais on la remplace par le titre traduit de la page, et on remet l'original en revenant au français.
  // (Pas de remise à l'original au démontage : Next pose lui-même le titre de la page suivante.)
  const lang = useLang();
  const frTitle = useRef("");
  useEffect(() => {
    if (!frTitle.current) frTitle.current = document.title;
    document.title = lang === "en" ? `${tr(title, "en")} | JÖRO Studio` : frTitle.current;
  }, [lang, title]);

  const current: LegalTab = active === "confidentialite" && hash === "#cookies" ? "cookies" : active;

  // Barre de progression et apparition des lettres, pilotées par le défilement (comme la maquette : l'animation d'une
  // section va de son entrée en bas d'écran jusqu'à 68 % de la hauteur, avec un léger décalage entre les lettres).
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = mainRef.current;
    const sections: HTMLElement[] = root ? Array.from(root.querySelectorAll<HTMLElement>("[data-lg-section]")) : [];
    const groups = sections.map((el) => ({ el, chars: Array.from(el.querySelectorAll<HTMLElement>(".lg__c")) }));
    const clamp = (v: number) => Math.min(1, Math.max(0, v));
    let raf = 0;
    const frame = () => {
      const h = innerHeight;
      const max = document.documentElement.scrollHeight - h;
      if (barRef.current) barRef.current.style.transform = `scaleX(${max > 0 ? clamp(scrollY / max) : 0})`;
      for (const g of groups) {
        let p = reduce ? 1 : clamp((h - g.el.getBoundingClientRect().top) / (h * 0.32));
        if (scrollY >= max - 2) p = 1;
        // Les deux langues sont découpées : on anime chaque langue indépendamment (index propre à chaque version).
        const visible = g.chars.filter((c) => c.offsetParent !== null);
        const n = visible.length;
        visible.forEach((c, i) => {
          const local = clamp(p * (1 + (n - 1) * 0.04) - i * 0.04);
          c.style.transform = `translateY(${(1 - local) * 120}%)`;
        });
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <main ref={mainRef} className="lg" data-navbar-theme="dark">
      <div className="lg__hero">
        <h1 className="lg__h1">
          <T k={title} />
        </h1>
        <nav className="lg__tabs" aria-label={tr("mentions.onglets_aria", lang)}>
          {tabs.map((t) => (
            <Link key={t.id} href={t.href} aria-current={t.id === current ? "page" : undefined}
              onClick={() => setHash(t.href.includes("#") ? "#" + t.href.split("#")[1] : "")}>
              <T k={t.label} />
            </Link>
          ))}
        </nav>
      </div>
      {/* Desktop : titre et onglets fixes à gauche, texte qui défile à droite (comme la référence). */}
      <div className="lg__content">
        <div className="lg__lead">
          <p>
            <T k={intro} />
          </p>
        </div>
        {children}
      </div>
      <div className="lg__bar" aria-hidden="true">
        <i ref={barRef} />
      </div>
    </main>
  );
}
