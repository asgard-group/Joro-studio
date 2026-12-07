import { processPhases } from "@/data/missions";
import { ArrowSvg } from "@/components/rf/Rf";

// Carrousel « Notre processus » (référence « site 4 ») : en-tête, liste des phases, cartes qui défilent à
// l'horizontale (épinglé ≥ 992 px, glisser + boutons en dessous ; comportement dans RfEffects).
// Contenu : méthode de la plaquette V5, p. 13. Visuels : tracés de la référence.
export const processArts = [
  <svg key="a" viewBox="0 0 300 300" aria-hidden="true">
    {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
      <rect key={i} x={20 + 13 * i} y={20 + 13 * i} width={260 - 26 * i} height={260 - 26 * i} transform={`rotate(${7 * i} 150 150)`} />
    ))}
  </svg>,
  <svg key="b" viewBox="0 0 300 300" aria-hidden="true">
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
      const y = 50 + 28 * i;
      const a = 6 + 4 * i;
      return <path key={i} d={`M20 ${y} Q52 ${y - a} 85 ${y} Q117 ${y + a} 150 ${y} Q182 ${y - a} 215 ${y} Q247 ${y + a} 280 ${y}`} />;
    })}
  </svg>,
  <svg key="c" viewBox="0 0 300 300" aria-hidden="true">
    {[40, 84, 128, 172, 216, 260].flatMap((y) => [40, 84, 128, 172, 216, 260].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="3" />))}
    <path d="M40 40 L84 84 L128 84 L172 128 L216 172 L172 172 L216 216 L260 260" />
    <circle cx="260" cy="260" r="9" />
  </svg>,
  <svg key="d" viewBox="0 0 300 300" aria-hidden="true">
    <path d="M150.0 25.0 L285.0 265.0 L15.0 265.0 Z" />
    <path d="M217.5 145.0 L150.0 265.0 L82.5 145.0 Z" />
    <path d="M183.8 205.0 L116.2 205.0 L150.0 145.0 Z" />
    <path d="M150.0 205.0 L133.1 175.0 L166.9 175.0 Z" />
    <path d="M141.6 190.0 L150.0 175.0 L158.4 190.0 Z" />
  </svg>,
];

export default function ProcessSlider() {
  return (
    <section className="processSlider g" data-navbar-theme="light">
      <div className="processSlider__header">
        <p className="processSlider__tagline font-S">Méthode</p>
        <span className="processSlider__text font-M">De l’audit à la mise en exploitation : étudier avant de concevoir.</span>
        <h2 className="processSlider__title font-3XL">Notre processus</h2>
        <div className="processSlider__buttons">
          <button type="button" className="buttonCircle" data-dir="-1" aria-label="Phase précédente">
            <span style={{ display: "flex", transform: "rotate(180deg)" }}>{ArrowSvg}</span>
            <i />
          </button>
          <button type="button" className="buttonCircle" data-dir="1" aria-label="Phase suivante">
            {ArrowSvg}
            <i />
          </button>
        </div>
      </div>
      <div className="processSlider__main">
        <div className="processSlider__listWrapper">
          <p className="processSlider__listLabel font-S">Phases</p>
          <ul className="processSlider__list">
            {processPhases.map((p) => (
              <li key={p.n}>
                <span className="font-S">{p.n}</span>
                <span>{p.title}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="processSlider__nav" aria-label="Phases du processus" role="region">
        <div className="processSlider__track">
          {processPhases.map((p, i) => (
            <article key={p.n} className="cardItem">
              <div className={`cardItem__headerWrapper${i % 2 ? " cardItem__headerWrapper--dark" : ""}`}>
                <div className="cardItem__header">
                  <span className="cardItem__number font-3XL">{p.n}</span>
                  <span className="cardItem__excerpt">
                    {p.deliverable.split("\n").map((line, j) => (
                      <span key={j}>
                        {j > 0 && <br />}
                        {line}
                      </span>
                    ))}
                  </span>
                </div>
                <div className="cardItem__art">{processArts[i % processArts.length]}</div>
              </div>
              <div className="cardItem__content">
                <h3 className="cardItem__title font-L" style={{ margin: 0, fontWeight: 400 }}>
                  {p.title}
                </h3>
                <p className="cardItem__text">{p.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
