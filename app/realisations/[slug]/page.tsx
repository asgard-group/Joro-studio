import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/metadata";
import { realisationsProjects, type RealisationProject } from "@/data/realisationsProjects";
import { ArrowSvg, Ph } from "@/components/rf/Rf";
import RfEffects from "@/components/rf/RfEffects";
import ProjectTabs from "@/components/rf/ProjectTabs";
import T from "@/components/i18n/T";
import { tr } from "@/lib/i18n/dict";

// Fiche projet (modèle « projet-2.html », déc. 2026) : structure complète du modèle pour chaque projet.

const find = (id: string) => realisationsProjects.find((p) => p.id === id);

export function generateStaticParams() {
  return realisationsProjects.map((p) => ({ slug: p.id }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = find(params.slug);
  if (!p) return {};
  return buildMetadata({
    title: p.title,
    description: p.description ?? `${p.title}${p.location ? `, ${p.location}` : ""} — une réalisation JÖRO Studio.`,
    alternates: { canonical: `/realisations/${p.id}` },
  });
}

// ⚠ TEXTES PROVISOIRES (demande déc. 2026 : « invente des textes ») — rédigés pour la maquette, à remplacer
// par les vrais textes validés. Les photos manquantes sont des carrés gris.
// Textes bilingues dans locales/realisations.yml (realisations.fiche.provisoire.*) ; marqueurs {title} et {location}
// remplacés ici. Avant : gabarits écrits directement dans ce fichier.
const P = "realisations.fiche.provisoire";

/** Texte bilingue avec marqueurs {nom} remplacés (même rendu que <T>, qui ne gère pas les variables). */
function Tv({ k, vars }: { k: string; vars: Record<string, string> }) {
  const fill = (s: string) => s.replace(/\{(\w+)\}/g, (_, n: string) => vars[n] ?? "");
  return (
    <>
      <span data-l="fr" lang="fr">{fill(tr(k, "fr"))}</span>
      <span data-l="en" lang="en">{fill(tr(k, "en"))}</span>
    </>
  );
}

const draft = (p: RealisationProject) => ({
  excerpt: <T k={`${P}.excerpt`} />,
  intro: p.description ? (
    <T k={`projets.${p.id}.description`} fallback={p.description} />
  ) : (
    <Tv k={`${P}.intro`} vars={{ location: p.location ?? "Paris", title: p.title }} />
  ),
  main: <T k={`${P}.main`} />,
  lead: <T k={`${P}.lead`} />,
  quote: <T k={`${P}.quote`} />,
});

// Champs du projet traduits (projets.<id>.<champ>) ; sans valeur, rien n'est affiché.
const field = (p: RealisationProject, f: "tagLeft" | "tagRight" | "surface" | "mission") =>
  p[f] ? <T k={`projets.${p.id}.${f}`} fallback={p[f]} /> : null;

const D = "realisations.fiche.details";
const detailsOf = (p: RealisationProject) => [
  { id: "client", k: <T k={`${D}.client`} />, v: <T k={`${D}.client_vide`} /> },
  { id: "surface", k: <T k={`${D}.surface`} />, v: field(p, "surface") ?? <T k={`${D}.surface_vide`} /> },
  { id: "lieu", k: <T k={`${D}.lieu`} />, v: p.location ?? "Paris" },
  { id: "mission", k: <T k={`${D}.mission`} />, v: field(p, "mission") ?? <T k={`${D}.a_completer`} /> },
  {
    id: "programme",
    k: <T k={`${D}.programme`} />,
    v:
      p.tagLeft || p.tagRight ? (
        <>
          {field(p, "tagLeft")}
          {p.tagLeft && p.tagRight ? " — " : null}
          {field(p, "tagRight")}
        </>
      ) : (
        <T k={`${D}.a_completer`} />
      ),
  },
];

function Details({ p, section }: { p: RealisationProject; section?: boolean }) {
  return (
    <>
      {section && <span className="projectDetails__line" />}
      <h2 className="projectDetails__title font-M"><T k={`${D}.titre`} /></h2>
      <div className="projectDetails__wrap">
        {detailsOf(p).map((d) => (
          <div className="projectDetails__item" key={d.id}>
            <span className="projectDetails__k">{d.k}</span>
            <span className="projectDetails__v">{d.v}</span>
          </div>
        ))}
      </div>
    </>
  );
}

const style = (v: Record<string, string>) => v as React.CSSProperties;

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const p = find(params.slug);
  if (!p) notFound();
  // Projet suivant dans la liste (le dernier renvoie au premier).
  const next = realisationsProjects[(realisationsProjects.indexOf(p) + 1) % realisationsProjects.length];
  const t = draft(p);
  // Photos du modèle, remplies dans l'ordre avec les photos supplémentaires du projet ; sinon carré gris.
  const g = p.gallery ?? [];
  // Galerie masquée (projet sans photos pour l'instant, ex. 30 Londres) : ni photos, ni phrase d'accroche, ni citation.
  const showGallery = !p.hideGallery;
  const img = (i: number, sizes = "(min-width: 992px) 60vw, 100vw") => <Ph src={g[i]} alt={g[i] ? p.title : ""} sizes={sizes} position={g[i] ? p.galleryPositions?.[g[i]] : undefined} />;

  return (
    <main className="rf projectPage">
      <RfEffects />
      <header className="headerProject g" data-header data-navbar-theme="dark">
        <div className="headerProject__image">
          <Ph src={p.image} position={p.imagePosition} alt={p.title} priority />
        </div>
        <div className="headerProject__overlay" />
        <div className="headerProject__content">
          <nav className="headerProject__crumb font-S" aria-label="Fil d’Ariane">
            <Link href="/realisations"><T k="realisations.fiche.fil" /></Link>
            <i />
            <span>{p.title}</span>
          </nav>
          <div className="headerProject__head">
            <div className="headerProject__back">
              <Link className="buttonArrow" href="/realisations">
                <span className="t"><T k="realisations.fiche.voir_tout" /></span>
                <span className="a" aria-hidden="true">
                  {ArrowSvg}
                  {ArrowSvg}
                </span>
              </Link>
            </div>
            <span className="headerProject__excerpt font-M">{t.excerpt}</span>
          </div>
          <div className="headerProject__location font-S">{p.location ?? "Paris"}</div>
          <div className="headerProject__market font-S">{field(p, "tagLeft") ?? field(p, "mission")}</div>
          <div className="headerProject__title">
            <h1 className="font-3XL">{p.title}</h1>
          </div>
        </div>
      </header>

      <ProjectTabs
        intro={
          <>
            <h2 className="introDouble__intro font-L">{t.intro}</h2>
            <div className="introDouble__main">{t.main}</div>
          </>
        }
        details={<Details p={p} />}
      />

      <div data-navbar-theme="light">
        {showGallery && (
          <>
          <section className="mediaSplit g" style={style({ "--ar-small": "395/480" })}>
            <figure className="mediaSplit__big" data-imageanimate>{img(0)}</figure>
            <figure className="mediaSplit__small" data-imageanimate>{img(1, "(min-width: 992px) 30vw, 70vw")}</figure>
          </section>
          <div className="imageFull" style={style({ "--ar": "1440/809" })}>{img(2, "100vw")}</div>
          <div className="mediaDouble mediaDouble--quote g" style={style({ "--ar-big": "732/1098", "--ar-small": "530/420", "--off": "260px" })}>
            <figure className="mediaDouble__small" style={{ margin: 0 }} data-imageanimate>{img(3, "(min-width: 992px) 40vw, 100vw")}</figure>
            <figure className="mediaDouble__big" style={{ marginInline: 0, marginBottom: 0 }} data-imageanimate>{img(4)}</figure>
          </div>
          <div className="imageFull" style={style({ "--ar": "1440/1002" })}>{img(5, "100vw")}</div>
          </>
        )}
        {showGallery && (
          <div className="blockWysiwyg blockWysiwyg--lead g">
            <div className="blockWysiwyg__content">
              <h3>{t.lead}</h3>
            </div>
          </div>
        )}
        {showGallery && (
          <>
          <section className="mediaSplit g" style={style({ "--ar-small": "395/351" })}>
            <figure className="mediaSplit__big" data-imageanimate>{img(6)}</figure>
            <figure className="mediaSplit__small" data-imageanimate>{img(7, "(min-width: 992px) 30vw, 70vw")}</figure>
          </section>
          <div className="mediaDouble mediaDouble--quote g" style={style({ "--ar-big": "732/627", "--ar-small": "530/353", "--off": "226px" })}>
            <figure className="mediaDouble__small" style={{ margin: 0 }} data-imageanimate>{img(8, "(min-width: 992px) 40vw, 100vw")}</figure>
            <figure className="mediaDouble__big" style={{ marginInline: 0, marginBottom: 0 }} data-imageanimate>{img(9)}</figure>
            <blockquote className="mediaDouble__quote font-M" style={{ marginInline: 0 }}>{t.quote}</blockquote>
          </div>
          <div className="imageFull" style={style({ "--ar": "1440/960" })}>{img(10, "100vw")}</div>
          </>
        )}
        <section className="projectDetailsSection g">
          <div className="projectDetails projectDetails--section">
            <Details p={p} section />
          </div>
        </section>
      </div>

      {/* Bloc « Projet suivant » (modèle « site 3 / projet-2.html »), à la place du bandeau de fin du site ; sans le coin coupé. */}
      <section className="projectNext g" data-navbar-theme="dark">
        <div className="projectNext__bg" aria-hidden="true">
          <Ph src={p.image} position={p.imagePosition} />
        </div>
        <div className="footer__projectsButton">
          <Link className="buttonArrow onDark" href="/realisations">
            <span className="t"><T k="realisations.fiche.voir_tout" /></span>
            <span className="a" aria-hidden="true">
              {ArrowSvg}
              {ArrowSvg}
            </span>
          </Link>
        </div>
        <Link className="footerProject" href={`/realisations/${next.id}`}>
          <div className="footerProject__tagline font-S"><T k="realisations.fiche.suivant" />{next.tagLeft ? <> — {field(next, "tagLeft")}</> : null}</div>
          <div className="footerProject__button">
            <span className="buttonCircle">
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
                <path d="M10 3v14M3 10h14" />
              </svg>
              <i />
            </span>
          </div>
          <div className="footerProject__title font-L">
            <h2>{next.title}</h2>
          </div>
          <div className="footerProject__excerpt">{next.location}
            {next.location && next.surface ? " · " : null}
            {field(next, "surface")}</div>
          <div className="footerProject__image">
            <Ph src={next.image} position={next.imagePosition} alt={next.title} sizes="300px" />
          </div>
        </Link>
      </section>
    </main>
  );
}
