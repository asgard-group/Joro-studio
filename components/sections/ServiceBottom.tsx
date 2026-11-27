"use client";

// Bande « mission » en bas de chaque écran (maquette Figma, 1920 px) : filet fin, grand titre numéroté et
// tags à gauche, texte à droite. Les unités suivent la largeur de l\u2019écran (voir .mission-band dans globals.css).

interface Props {
  title: string;
  tags: string;
  description: string;
  /** Classe d\u2019empilement du conteneur. */
  zClass?: string;
}

export default function ServiceBottom({ title, tags, description, zClass = "z-10" }: Props) {
  return (
    <div className={`absolute inset-0 ${zClass} pointer-events-none`}>
      <div className="mission-band">
        <div className="mission-band__left">
          <h2 className="mission-band__title">{title}</h2>
          <div className="mission-band__tags">{tags}</div>
        </div>
        {/* div et non p : la règle globale `p { font-size: 14px !important }` sous 768px. */}
        <div className="mission-band__text">{description}</div>
      </div>
    </div>
  );
}
