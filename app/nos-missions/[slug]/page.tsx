import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/metadata";
import { missions, missionColors } from "@/data/missions";
import { realisationsProjects } from "@/data/realisationsProjects";
import { ButtonArrow, ImageCard, LayoutFive, Ph, ScrollDown } from "@/components/rf/Rf";
import RfEffects from "@/components/rf/RfEffects";
import ScrollCards from "@/components/rf/ScrollCards";
import ProcessList from "@/components/rf/ProcessList";

// Page mission — mise en page « domaine » de la référence : en-tête coloré + image, double intro,
// missions et livrables en cartes défilantes (essai), Méthode (Conseil uniquement), puis projets.
export function generateStaticParams() {
  return missions.map((m) => ({ slug: m.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const m = missions.find((x) => x.slug === params.slug);
  if (!m) return {};
  return buildMetadata({ title: m.title, description: m.lead, alternates: { canonical: `/nos-missions/${m.slug}` } });
}

// Pictos imposés à certaines cartes (rang dans le jeu de 8 de ScrollCards : 3 = strates, 4 = vagues).
// Contractant général : « Pilotage » et « Livraison clés en main » inversés à la demande (déc. 2026).
const cardArtOverrides: Record<string, number> = {
  "contractant-general:Pilotage": 4,
  "contractant-general:Livraison clés en main": 3,
};

export default function MissionPage({ params }: { params: { slug: string } }) {
  const i = missions.findIndex((x) => x.slug === params.slug);
  if (i < 0) notFound();
  const m = missions[i];
  const c = missionColors[i];
  const dark = c.fg !== "#1C1A18";

  return (
    <main className="rf missionPage">
      <RfEffects />
      <header
        className="headerMarkets g"
        data-header
        data-navbar-theme={dark ? "dark" : "light"}
        style={{ "--m": c.bg, "--mc": c.fg, "--mx": c.bg } as CSSProperties}
      >
        <div className="headerMarkets__content">
          <span className="headerMarkets__label font-S">{m.n} · Nos missions</span>
          <span className="headerMarkets__subtitle font-S">{m.sigles}</span>
          <div className="headerMarkets__title">
            <h1 className="font-3XL">{m.homeTitle}</h1>
          </div>
          <div className="headerMarkets__button">
            <ScrollDown />
          </div>
        </div>
        <div className="headerMarkets__image">
          <Ph src={m.image} slot={`Photo ${m.homeTitle}`} priority sizes="100vw" />
          <div className="headerMarkets__overlay" />
        </div>
      </header>

      <section className="introDouble g" data-navbar-theme="light">
        <div className="introDouble__header font-S">
          <span className="introDouble__tab">{m.intro.label}</span>
        </div>
        <div className="introDouble__wrap">
          <h2 className="introDouble__intro font-L">{m.intro.lead}</h2>
          <p className="introDouble__main">{m.homeText}</p>
        </div>
      </section>

      {/* ESSAI (déc. 2026) : designs inversés. Ancienne version : <ProcessSlider /> (Conseil uniquement) pour la Méthode,
          puis une section .blockSplit (titre à gauche, liste à droite) pour « missions » et « livrables ».
          - Méthode (Conseil uniquement) : mise en page .blockSplit.
          - Missions et livrables : cartes qui défilent à l'horizontale (ScrollCards, référence « Services »). */}
      {/* Missions et livrables fusionnés dans une seule section : une carte par mission, puis une carte « Livrables ». */}
      <ScrollCards
        id="detail"
        eyebrow={m.detail.missionsTagline}
        title={m.detail.missionsTitle}
        intro={m.detail.intro}
        items={[
          // Pictos sur mesure mis de côté (déc. 2026) : components/rf/missionArts.tsx. Pour les remettre, importer
          // { livrablesArt, missionArts } et ajouter icon: missionArts[`${m.slug}:${text.split(" : ")[0]}`] aux
          // cartes, et icon: livrablesArt à la carte « Livrables ».
          ...m.bullets.map((text) => ({ text, art: cardArtOverrides[`${m.slug}:${text.split(" : ")[0]}`] })),
          // Carte « Livrables » : picto « grille et parcours » (rang 2 du jeu de 8), retiré des autres cartes.
          { text: `Livrables : ${m.deliverablesText}`, art: 2 },
        ]}
        // Même mise en page que les cartes de la page À propos : picto en haut à gauche, intitulé et texte en bas.
        layout="stack"
      />

      {/* ESSAI (déc. 2026) : Méthode avec la mise en page « Dernières actualités » de l'accueil (classes .nw, News.tsx) :
          titre, puis une ligne par phase (intitulé, description, livrable à droite).
          Ancienne version : section .blockSplit (tagline « Méthode · De l’audit à la mise en exploitation », titre
          « Notre processus », liste n° · titre / texte / livrable en gris). */}
      {m.slug === "conseil" && <ProcessList />}

      <section className="blockProjects g" data-navbar-theme="light">
        <div className="blockProjects__header blockProjects__header--simple" style={{ display: "flex" }}>
          <h2 className="font-L">Projets à la une</h2>
          <ButtonArrow href="/realisations">Toutes les réalisations</ButtonArrow>
        </div>
        {/* Comme la référence : 7 projets (1 grand + 2 petits, 1 pleine largeur, 2 petits + 1 grand) et bloc de fin
            « Parlons de votre actif » (lien Contact) en bas à gauche. */}
        {(() => {
          const [p0, p1, p2, p3, p4, p5, p6] = realisationsProjects;
          return (
            <>
              <div className="blockProjects__layout blockProjects__layout--one">
                <ImageCard project={p0} large href="/realisations" />
                <div className="blockProjects__small">
                  <ImageCard project={p1} href="/realisations" />
                  <ImageCard project={p2} href="/realisations" />
                </div>
              </div>
              <LayoutFive project={p3} href="/realisations" highlight={false} />
              <div className="blockProjects__layout blockProjects__layout--three">
                <div className="blockProjects__small">
                  <ImageCard project={p4} href="/realisations" />
                  <ImageCard project={p5} href="/realisations" />
                </div>
                <ImageCard project={p6} large href="/realisations" />
                <div className="blockProjects__closing">
                  <span className="font-L">
                    Parlons de
                    <br />
                    votre actif
                  </span>
                  <ButtonArrow href="/contact">Contact</ButtonArrow>
                </div>
              </div>
            </>
          );
        })()}
      </section>
    </main>
  );
}
