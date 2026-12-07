import { Ph } from "@/components/rf/Rf";
import { valueWays } from "@/data/missions";

// « Quatre façons de créer de la valeur » (plaquette V5, p. 15) : page À propos.
// ⚠️ Photos : emplacements vides (les visuels de la plaquette ne sont pas dans le projet).
export default function ValueWays() {
  return (
    <section className="valueWays g" data-navbar-theme="light">
      <p className="blockSplit__tagline valueWays__tagline">Investisseurs et propriétaires</p>
      <h2 className="valueWays__title font-L">Quatre façons de créer de la valeur</h2>
      <p className="valueWays__intro">
        Face à l’obsolescence, aux exigences ESG et à des utilisateurs plus sélectifs, un actif garde sa valeur s’il sait se
        renouveler.
      </p>
      <ul className="valueWays__list">
        {valueWays.map((w) => (
          <li key={w.title} className="valueWays__item">
            <span className="valueWays__img" data-imageanimate>
              <Ph slot={`Photo ${w.title}`} sizes="(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw" />
            </span>
            <h3 className="valueWays__name">{w.title}</h3>
            <p className="valueWays__text">{w.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
