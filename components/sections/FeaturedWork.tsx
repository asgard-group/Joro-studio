"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { realisationsProjects, type RealisationProject } from "@/data/realisationsProjects";

// Page d'accueil : 4 projets accrocheurs (sélection à confirmer) ; tous les projets sont sur /realisations.
const FEATURED_IDS = ["joro-house", "tournelles", "taitbout", "oberkampf-2"];
const featuredProjects = FEATURED_IDS.map((id) => realisationsProjects.find((p) => p.id === id)).filter(
  (p): p is RealisationProject => Boolean(p),
);

// Projet : titre centré, cadre photo (720 px minimum, puis 50 % de l'écran : pas de plafond) qui grandit de 35 % à 100 % de sa taille pendant que l'image
// dézoome de 1,5 à 1 (progression 0 quand le haut du projet entre en bas de l'écran, 1 quand il atteint
// le haut de l'écran), puis catégorie / mention. Mise en page et animation d'après la maquette
// « Atelier Vauclair — Projets ».
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

function ProjectItem({ project }: { project: RealisationProject }) {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start start"] });
  const t = useTransform(scrollYProgress, (v) => easeOutCubic(Math.min(1, Math.max(0, v))));
  const outer = useTransform(t, (v) => 0.35 + 0.65 * v);
  const inner = useTransform(t, (v) => 1 + 0.5 * (1 - v));

  return (
    <div ref={ref}>
      <div className="flex items-baseline justify-center px-[4vw] work-title font-medium leading-none tracking-[-0.035em]">
        <h3 className="mx-[0.12em] text-center max-[700px]:whitespace-normal min-[701px]:whitespace-nowrap" style={{ color: project.accentColor }}>
          {project.title}
        </h3>
      </div>
      <div className="relative mx-auto mt-[24px] min-[701px]:mt-[40px] w-[min(92vw,max(720px,50vw))]">
        <motion.div
          className="relative aspect-[16/10] w-full overflow-hidden"
          style={{ scale: reduced ? 1 : outer, transformOrigin: "center top" }}
        >
          <motion.div className="absolute inset-0" style={{ scale: reduced ? 1 : inner }}>
            <Image src={project.image} alt={project.title} fill className="object-cover" sizes="(min-width: 1440px) 50vw, (min-width: 780px) 720px, 92vw" />
          </motion.div>
        </motion.div>
        {/* Ligne sous la photo : mention à gauche, bouton « + » (déroule la description) à droite. */}
        <div className="mt-[18px] flex items-center justify-between gap-[20px] text-[15px]">
          <span className="text-charcoal">
            {[project.tagLeft, project.tagRight, project.surface, project.location].filter(Boolean).join(" · ")}
          </span>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls={`desc-${project.id}`}
            className="flex items-center gap-[7px] text-[12px] font-medium uppercase leading-none text-charcoal"
          >
            <span className="relative block h-[12px] w-[12px]" aria-hidden="true">
              <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-current" />
              <span className={`absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-current transition-transform duration-300 ${open ? "scale-y-0" : ""}`} />
            </span>
            {open ? "Réduire" : "Voir le projet"}
          </button>
        </div>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id={`desc-${project.id}`}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: reduced ? 0 : 0.4, ease: [0.76, 0, 0.24, 1] }}
              className="overflow-hidden"
            >
              {/* Retrait de la 1re ligne (9 % de la largeur). */}
              <div className="pt-[16px] text-[16px] leading-[1.5] text-charcoal [text-indent:9%]">{project.description}</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function FeaturedWork() {
  return (
    <div className="relative bg-[#F3F2ED]">
      {/* Intro : même mise en page que la section « À propos » (classes .intro*), sans les chiffres. */}
      <section data-navbar-theme="light" className="intro intro--compact">
        <div className="intro__inner">
          <div className="intro__label">
            <span className="intro__dot" aria-hidden="true" />
            Réalisation
          </div>
          <p className="intro__text">
            Bureaux, événementiel, hôtellerie, résidentiel haut de gamme et <strong>lieux hybrides :</strong> chaque
            réalisation reflète un même savoir-faire, adapté à tous les usages.
          </p>
        </div>
      </section>

      {/* Réalisations : liste verticale, animation au défilement dans ProjectItem. */}
      <section data-navbar-theme="light" className="relative z-[1] pb-[20vh] [--pt:60px] min-[835px]:[--pt:80px] min-[1280px]:[--pt:100px]">
        <div className="flex flex-col gap-[18vh] pt-[var(--pt)]">
          {featuredProjects.map((project) => (
            <ProjectItem key={project.id} project={project} />
          ))}
        </div>
      </section>
    </div>
  );
}
