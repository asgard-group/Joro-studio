import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import type { RealisationProject } from "@/data/realisationsProjects";
import T from "@/components/i18n/T";

// Briques communes des pages intérieures (classes de la référence « site 2 », styles dans app/rf.css).

/** Emplacement d'image : vraie photo si `src`, sinon bloc gris avec le nom du visuel attendu. */
export function Ph({ src, alt = "", slot, sizes = "100vw", priority, position, zoom }: { src?: string; alt?: string; slot?: string; sizes?: string; priority?: boolean; position?: string; zoom?: number }) {
  const style = position || zoom ? { objectPosition: position, ...(zoom ? { scale: String(zoom), transformOrigin: position ?? "50% 50%" } : {}) } : undefined;
  return (
    <span className="ph" role={src ? undefined : "img"} aria-label={src ? undefined : `Visuel à venir${slot ? ` : ${slot}` : ""}`}>
      {src ? <Image src={src} alt={alt} fill sizes={sizes} priority={priority} style={style} /> : slot ? <em aria-hidden="true">[{slot}]</em> : null}
    </span>
  );
}

export const ArrowSvg = (
  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
    <path d="M1 6h10M7 2l4 4-4 4" />
  </svg>
);

const arrows = (
  <span className="a" aria-hidden="true">
    {ArrowSvg}
    {ArrowSvg}
  </span>
);

export function ButtonArrow({ href, children, external }: { href: string; children: ReactNode; external?: boolean }) {
  const inner = (
    <>
      <span className="t">{children}</span>
      {arrows}
    </>
  );
  return external ? (
    <a className="buttonArrow" href={href} target="_blank" rel="noopener noreferrer">
      {inner}
    </a>
  ) : (
    <Link className="buttonArrow" href={href}>
      {inner}
    </Link>
  );
}

/** Bouton rond « descendre » : fait défiler jusqu'à la fin de l'en-tête (cf. RfEffects). */
export function ScrollDown() {
  return (
    <button type="button" className="buttonCircle" data-scrollto aria-label="Descendre">
      <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="0.7" style={{ transform: "rotate(90deg)" }} aria-hidden="true">
        <path d="M1 6h10M7 2l4 4-4 4" />
      </svg>
      <i />
    </button>
  );
}

export const slug = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-");

// Légende des cartes : typologie et surface traduites (locales/realisations.yml, projets.<id>.*), lieu tel quel.
const caption = (p: RealisationProject) =>
  [
    p.tagLeft && <T key="t" k={`projets.${p.id}.tagLeft`} fallback={p.tagLeft} />,
    p.location,
    p.surface && <T key="s" k={`projets.${p.id}.surface`} fallback={p.surface} />,
  ]
    .filter(Boolean)
    .flatMap((x, i) => (i ? [" · ", x] : [x]));

export function ImageCard({ project, large, href }: { project: RealisationProject; large?: boolean; href?: string }) {
  const inner = (
    <>
      <span className="imageCard__wrap" data-imageanimate>
        <Ph src={project.image} position={project.imagePosition} alt={project.title} slot={project.image ? undefined : `Photo ${project.title}`} sizes="(min-width: 992px) 50vw, 100vw" />
      </span>
      <span className="imageCard__text">
        <span className="imageCard__title">{project.title}</span>
        <span className="imageCard__location font-XS">{caption(project)}</span>
      </span>
    </>
  );
  const props = { className: "imageCard", "data-large": large ? "" : undefined, "data-cat": project.tagLeft ? slug(project.tagLeft) : "" };
  return href ? (
    <Link href={href} {...props}>
      {inner}
    </Link>
  ) : (
    <div {...props}>{inner}</div>
  );
}

export function LayoutFive({ project, href, highlight = true }: { project: RealisationProject; href?: string; highlight?: boolean }) {
  const inner = (
    <>
      {/* Pas d'animation d'apparition sur les grandes photos pleine largeur (demande déc. 2026). */}
      <span className="layoutFive__image">
        <Ph src={project.image} position={project.imagePosition} zoom={project.imageZoom} alt={project.title} slot={project.image ? undefined : `Photo ${project.title}`} />
      </span>
      <span className="layoutFive__content">
        <span className="buttonArrow buttonArrow--border">{arrows}</span>
        <span className="layoutFive__title">{project.title}</span>
        <span className="layoutFive__location font-XS">{caption(project)}</span>
      </span>
    </>
  );
  const props = { className: `layoutFive${highlight ? " layoutFive--highlight" : ""}`, "data-arrow-hover": "", "data-cat": project.tagLeft ? slug(project.tagLeft) : "" };
  return href ? (
    <Link href={href} {...props}>
      {inner}
    </Link>
  ) : (
    <div {...props}>{inner}</div>
  );
}

/** Compositions de la référence, dans l'ordre : 1 grand + 2 petits, 1 pleine largeur, 2 petits + 1 grand, puis on recommence. */
export function ProjectLayouts({ projects, href }: { projects: RealisationProject[]; href?: string }) {
  // Sans `href` commun, chaque carte mène à la fiche du projet (/realisations/[id]).
  const to = (p: RealisationProject) => href ?? `/realisations/${p.id}`;
  const out: ReactNode[] = [];
  let i = 0;
  let step = 0;
  while (i < projects.length) {
    const kind = step % 3;
    if (kind === 1) {
      out.push(<LayoutFive key={i} project={projects[i]} href={to(projects[i])} />);
      i += 1;
    } else {
      const group = projects.slice(i, i + 3);
      const large = kind === 0 ? group[0] : group[group.length - 1];
      const small = group.filter((p) => p !== large);
      const largeEl = <ImageCard key={large.id} project={large} large href={to(large)} />;
      const smallEl = small.length ? (
        <div key="s" className="blockProjects__small">
          {small.map((p) => (
            <ImageCard key={p.id} project={p} href={to(p)} />
          ))}
        </div>
      ) : null;
      out.push(
        <div key={i} className={`blockProjects__layout blockProjects__layout--${kind === 0 ? "one" : "two"}`}>
          {kind === 0 ? [largeEl, smallEl] : [smallEl, largeEl]}
        </div>,
      );
      i += group.length;
    }
    step += 1;
  }
  return <>{out}</>;
}

export function Filters({ items, all = true }: { items: { key: string; label: ReactNode; count?: number }[]; all?: boolean }) {
  return (
    <div className="filterApi__filters">
      {all && (
        <button type="button" className="filterApi__item" aria-pressed="true" data-filter="all">
          <T k="rf.filtres.tout" />
        </button>
      )}
      {items.map((f) => (
        <button key={f.key} type="button" className="filterApi__item" aria-pressed="false" data-filter={f.key}>
          {f.label}
          {f.count !== undefined && <sup>{f.count}</sup>}
        </button>
      ))}
    </div>
  );
}
