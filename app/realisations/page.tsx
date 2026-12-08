import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { realisationsProjects, usages } from "@/data/realisationsProjects";
import { Filters, Ph, ProjectLayouts, ScrollDown, slug } from "@/components/rf/Rf";
import RfEffects from "@/components/rf/RfEffects";
import T from "@/components/i18n/T";

export const metadata: Metadata = buildMetadata({
  title: "Nos réalisations",
  description: "Les réalisations de JÖRO Studio : bureaux, lieux événementiels, habitat et espaces hybrides à Paris.",
  alternates: { canonical: "/realisations" },
});

// Page Réalisations — mise en page « portfolio » de la référence : en-tête image, filtre par typologie d'actif, compositions.
export default function RealisationsPage() {
  const counts = new Map<string, number>();
  realisationsProjects.forEach((p) => p.tagLeft && counts.set(p.tagLeft, (counts.get(p.tagLeft) ?? 0) + 1));
  // Filtres renommés comme sur l'accueil (déc. 2026), même ordre ; avant : libellés des fiches (Tiers-Lieux, Lieu
  // Événementiel, Habitat, Espaces de Travail). Clés inchangées (liens /realisations?filtre=…). Usage sans projet
  // (Hôtellerie) non affiché ici.
  const filters = usages
    .filter((u) => u.tag && counts.has(u.tag))
    .map((u) => ({ key: slug(u.tag!), label: <T k={`realisations.usages.${slug(u.label)}`} fallback={u.label} />, count: counts.get(u.tag!) }));

  return (
    <main className="rf">
      <RfEffects />
      <header className="headerPortfolio g" data-header data-navbar-theme="dark">
        <div className="headerPortfolio__image">
          {/* Test (8 déc. 2026, choisie par l'utilisatrice) : 8 Rougemont, canapé et tables basses.
              Essais précédents : rougemont-13.webp (table et fauteuil au soleil), oberkampf-bureaux.webp ;
              d'origine : /images/realisations.webp (main qui dessine). */}
          <Ph src="/images/realisations/rougemont/rougemont-12.webp" position="50% 70%" priority /> {/* photo remontée (cadrage plus bas sur les tables basses), 8 déc. 2026 */}
        </div>
        <div className="headerPortfolio__content">
          <span className="headerPortfolio__left font-S"><T k="realisations.header.left" /></span>
          <span className="headerPortfolio__right font-S"><T k="realisations.header.right" /></span>
          <div className="headerPortfolio__title">
            <h1 className="font-3XL"><T k="realisations.header.title" /></h1>
          </div>
          <div className="headerPortfolio__button">
            <ScrollDown />
          </div>
        </div>
      </header>
      {/* collection--static : projets sans animation d'apparition (déc. 2026), voir rf.css et RfEffects. */}
      <section className="collection collection--static g" data-filter-scope data-navbar-theme="light" style={{ paddingBottom: 100 }}>
        <div className="filterApi">
          {/* En-tête comme Actualités (déc. 2026). Titre repris de la plaquette (p. 14) ; libellé « Nos projets » À FAIRE VALIDER.
              Avant : « Bureaux, événementiel, hôtellerie, résidentiel ou lieux hybrides. » */}
          <div className="filterApi__header">
            <div className="filterApi__tagline font-XS"><T k="realisations.liste.tagline" /></div>
            <h2 className="filterApi__intro font-L"><T k="realisations.liste.intro" /></h2>
          </div>
          <Filters items={filters} />
        </div>
        <ProjectLayouts projects={realisationsProjects} />
      </section>
    </main>
  );
}
