"use client";

import { useState } from "react";
import Image from "next/image";

// Section « Équipe » (d'après la maquette de référence) : citation en grand, signature, portraits de la direction
// à gauche, présentation du studio et du groupe à droite.
// Portraits : en noir et blanc, en couleur au survol (comme la page À propos) ; un clic sur un portrait affiche
// la citation de cette personne en haut.
// ⚠️ CITATIONS PROVISOIRES (déc. 2026) : rédigées à partir de formulations de la plaquette (p. 4 « Nous valorisons
// votre actif comme le nôtre » ; p. 18 « ceux qui vivront les lieux », « un interlocuteur unique, de la première
// esquisse à l’exploitation », « maîtrise des coûts, des délais et de la qualité »). Elles n’ont PAS été prononcées
// telles quelles : à faire valider par chaque personne avant mise en ligne.
// Paragraphes de droite : plaquette p. 4 (Conseil 360°). Noms, rôles et portraits : page À propos.
const members = [
  {
    name: "Romain Ruby",
    role: "fondateur et directeur général Asgard Group et Jöro",
    photo: "/images/equipe/photo-1.webp",
    // 3 lignes imposées à partir de 835 px.
    quote: ["Nous valorisons votre actif comme", "le nôtre : chaque lieu se pense pour ceux", "qui le vivront."],
  },
  {
    name: "Clotilde Canon",
    role: "directrice générale Jöro Studio",
    photo: "/images/equipe/photo-6.webp",
    quote: ["Un seul interlocuteur, de la première", "esquisse à l’exploitation : c’est ainsi que", "l’on tient coûts, délais et qualité."],
  },
];

export default function TeamIntro() {
  const [active, setActive] = useState(0);
  const m = members[active];

  return (
    <section data-navbar-theme="light" className="bg-[#F3F2ED] text-charcoal">
      <div className="mx-auto flex min-h-[100svh] max-w-[1920px] flex-col justify-between gap-[80px] min-[1280px]:gap-[120px] px-[16px] py-[80px] min-[835px]:px-[32px] min-[992px]:py-[120px] min-[1280px]:px-[48px]">
        {/* key = personne active : le bloc est remonté à chaque changement, ce qui relance le fondu. */}
        <div key={m.name} className="team-quote" aria-live="polite">
          {/* Citation entièrement en italique, sur 3 lignes imposées à partir de 835 px (retour libre sur mobile). */}
          <blockquote className="m-0 max-w-[1250px] text-[clamp(30px,3.4vw,48px)] font-normal italic leading-[1.15] tracking-[-0.02em]">
            &ldquo;
            {m.quote.map((line, i) => (
              <span key={i}>
                {i > 0 && (
                  <>
                    <br className="hidden min-[835px]:inline" />{" "}
                  </>
                )}
                {line}
              </span>
            ))}
            &rdquo;
          </blockquote>
          <p className="mt-[32px] text-[16px] min-[1280px]:text-[18px]">
            — <strong className="font-semibold">{m.name}</strong>, {m.role}
          </p>
        </div>

        <div className="flex flex-col gap-[48px] min-[1280px]:flex-row min-[1280px]:items-end min-[1280px]:justify-between">
          <div className="flex gap-[20px]">
            {members.map((p, i) => (
              <button
                key={p.name}
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={active === i}
                aria-label={`Afficher la citation de ${p.name}`}
                className="team-portrait relative aspect-[5/7] w-[calc(50%-8px)] max-w-[260px] cursor-pointer overflow-hidden border-0 bg-transparent p-0 min-[1280px]:w-[16vw] min-[1280px]:max-w-[320px]"
              >
                <Image src={p.photo} alt={p.name} fill sizes="(min-width: 1280px) 16vw, 50vw" className="object-cover" />
              </button>
            ))}
          </div>

          {/* Texte : plaquette p. 4, reformulé (déc. 2026). */}
          <div className="flex flex-col gap-[20px] text-[14px] leading-[1.3] min-[1280px]:max-w-[480px] min-[1280px]:text-[15px]">
            <p>
              JÖRO STUDIO fait partie d’ASGARD GROUP, qui réunit en interne toute la chaîne de valeur immobilière :
              ASGARD REIM pour l’investissement et l’asset management, JÖRO pour l’exploitation, ATELIER VIDAR pour la
              conception et les agencements sur mesure.
            </p>
            <p>
              Au sein du groupe, JÖRO STUDIO assure conseil, pilotage de projets, maîtrise d’œuvre, contractant général,
              mobilier et FF&amp;E, avec un interlocuteur unique de la première esquisse à l’exploitation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
