// Section « À propos » + chiffres clés, d'après la maquette Figma (frame 1920w, 1920 × 1138, fond #F3F2ED).
// Mise en page fidèle à la maquette à 1920px et mise à l'échelle proportionnelle de 1280 à 1920px
// (variable --s, cf. globals.css, classes .intro*). Sous 1280px : empilé.
export default function IntroMetrics() {
  return (
    <section data-navbar-theme="light" className="intro">
      <div className="intro__inner">
        <div className="intro__label">
          <span className="intro__dot" aria-hidden="true" />
          À propos
        </div>

        <p className="intro__text">
          Créé en 2022, nous accompagnons <strong>investisseurs et propriétaires</strong> dans la transformation de leurs
          actifs immobiliers. Chaque projet part des usages de ceux qui l&rsquo;occuperont.
        </p>

        <dl className="intro__metrics">
          <div className="intro__metric intro__metric--1">
            <dt className="intro__num">42+</dt>
            <dd className="intro__cap">projets réalisés</dd>
          </div>
          <div className="intro__metric intro__metric--2">
            <dt className="intro__num">
              35k <span className="intro__num-sm intro__num-sm--a">m²</span>
            </dt>
            <dd className="intro__cap">transformé</dd>
          </div>
          <div className="intro__metric intro__metric--3">
            <dt className="intro__num">
              4 <span className="intro__num-sm intro__num-sm--b">métiers</span>
            </dt>
            <dd className="intro__cap">un seul interlocuteur</dd>
          </div>
          <div className="intro__metric intro__metric--4">
            <dt className="intro__num intro__num--planet">
              <span>1%</span>
              <span className="intro__planet">
                for the
                <br />
                planet.
              </span>
            </dt>
            <dd className="intro__cap">membre depuis 4 ans</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
