import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { ArrowSvg, Filters, Ph, ScrollDown } from "@/components/rf/Rf";
import { socialPosts, type Network } from "@/data/reseaux";
import RfEffects from "@/components/rf/RfEffects";

export const metadata: Metadata = buildMetadata({
  title: "Actualités",
  description: "Les actualités de JÖRO Studio sur LinkedIn, Instagram et Pinterest : projets, chantiers et inspirations.",
  alternates: { canonical: "/actualites" },
});

// Formats des vignettes : la première en rectangle horizontal (327/184), toutes les autres carrées.
const ratio = (i: number) => (i === 0 ? "327/184" : "1");

const NAMES: Record<Network, string> = { instagram: "Instagram", linkedin: "LinkedIn", pinterest: "Pinterest" };

// Pictos des réseaux (traits fins, couleur du texte).
const ICONS: Record<Network, JSX.Element> = {
  instagram: (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
      <rect x="1.5" y="1.5" width="13" height="13" rx="3.5" />
      <circle cx="8" cy="8" r="3" />
      <circle cx="12" cy="4" r=".6" fill="currentColor" stroke="none" />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M3.6 5.6h-2.3V14h2.3V5.6ZM2.45 1.9a1.33 1.33 0 1 0 0 2.66 1.33 1.33 0 0 0 0-2.66ZM14.7 9.2c0-2.3-1.2-3.8-3.3-3.8-1.1 0-1.8.6-2.1 1.1v-.9H7V14h2.3V9.6c0-1.1.4-1.9 1.4-1.9.9 0 1.4.7 1.4 1.9V14h2.3V9.2Z" />
    </svg>
  ),
  pinterest: (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
      <circle cx="8" cy="8" r="6.5" />
      <path d="M7.2 5.8c.3-.8 1.1-1.3 2-1.2 1.2.1 2 1.1 1.8 2.4-.2 1.4-1.1 2.3-2.2 2.2-.6 0-1-.4-1-.4L6.9 13" />
    </svg>
  ),
};

const fmt = (d: string) => new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(d));

export default function ActualitesPage() {
  const n = (k: Network) => socialPosts.filter((p) => p.network === k).length;
  return (
    <main className="rf">
      <RfEffects />
      <header className="headerPortfolio g" data-header data-navbar-theme="dark">
        <div className="headerPortfolio__image">
          <Ph slot="Photo actualités" />
        </div>
        <div className="headerPortfolio__content">
          <span className="headerPortfolio__left font-S">Restez informé</span>
          <span className="headerPortfolio__right font-S">Inspiration et savoir-faire</span>
          <div className="headerPortfolio__title">
            <h1 className="font-3XL">
              Dernières
              <br />
              actualités
            </h1>
          </div>
          <div className="headerPortfolio__button">
            <ScrollDown />
          </div>
        </div>
      </header>
      <section className="collection g" data-filter-scope data-navbar-theme="light" style={{ paddingBottom: 100 }}>
        <div className="filterApi">
          <div className="filterApi__header">
            <div className="filterApi__tagline font-XS">Journal</div>
            <h2 className="filterApi__intro font-L">Suivez tout ce qui se passe au studio.</h2>
          </div>
          <Filters
            items={[
              { key: "instagram", label: "Instagram", count: n("instagram") },
              { key: "linkedin", label: "LinkedIn", count: n("linkedin") },
              { key: "pinterest", label: "Pinterest", count: n("pinterest") },
            ]}
          />
        </div>
        <div className="postGrid">
          {socialPosts.map((p, i) => (
            <a key={p.href} className="postCard" data-cat={p.network} href={p.href} target="_blank" rel="noopener noreferrer">
              <span className="postCard__image" style={{ ["--ar" as string]: ratio(i) }}>
                <Ph src={p.image} slot={NAMES[p.network]} />
              </span>
              <span className="postCard__label">
                {ICONS[p.network]}
                {ArrowSvg}
              </span>
              <span className="postCard__text">
                <span className="font-XS">{p.date ? fmt(p.date) : "Tableau"}</span>
                <span className="postCard__title">
                  {NAMES[p.network]} : {p.date ? fmt(p.date) : p.board}
                </span>
              </span>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
