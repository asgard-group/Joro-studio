// Pictos des « Quatre façons de créer de la valeur » (page À propos), style filaire de la référence fournie
// (traits fins, points pleins, pointillés), viewBox 300 × 300.
export const valueArts = [
  // Décider : une grille d'options, une seule retenue (point plein entouré).
  <svg key="decider" viewBox="0 0 300 300" aria-hidden="true">
    {[60, 105, 150, 195, 240].flatMap((y) =>
      [60, 105, 150, 195, 240].filter((x) => !(x === 195 && y === 105)).map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="8" />),
    )}
    <circle cx="195" cy="105" r="10" fill="currentColor" />
    <circle cx="195" cy="105" r="24" />
    <circle cx="195" cy="105" r="38" strokeDasharray="3 6" />
  </svg>,
  // Transformer : un éventail qui se déploie, des pointillés (l'existant) au trait plein (le transformé).
  <svg key="transformer" viewBox="0 0 300 300" aria-hidden="true">
    <path d="M60 250 L250 250 M60 250 L243.5 200.8 M60 250 L224.5 155 M60 250 L194.4 115.6" strokeDasharray="4 7" />
    <path d="M60 250 L155 85.5 M60 250 L109.2 66.5 M60 250 L60 60" />
    <path d="M250 250 A190 190 0 0 0 60 60" />
    <circle cx="60" cy="60" r="10" fill="currentColor" />
    <circle cx="60" cy="250" r="5" />
  </svg>,
  // Attendre : strates de temps sur un axe en pointillés, un point en suspens.
  <svg key="attendre" viewBox="0 0 300 300" aria-hidden="true">
    <path d="M150 30 V275" strokeDasharray="3 7" />
    <ellipse cx="150" cy="70" rx="90" ry="16" />
    <ellipse cx="150" cy="160" rx="115" ry="22" />
    <ellipse cx="150" cy="240" rx="65" ry="12" />
    <path d="M60 70 Q150 150 150 160 Q150 150 240 70" strokeDasharray="2 5" />
    <circle cx="150" cy="115" r="11" fill="currentColor" />
  </svg>,
  // Déléguer : l'actif (point plein) reste au centre, les orbites (JÖRO) tournent autour.
  <svg key="deleguer" viewBox="0 0 300 300" aria-hidden="true">
    {[0, 60, 120].map((a) => (
      <ellipse key={a} cx="150" cy="150" rx="115" ry="38" transform={`rotate(${a} 150 150)`} />
    ))}
    <circle cx="150" cy="150" r="16" fill="currentColor" />
    <circle cx="265" cy="150" r="8" />
    <circle cx="93" cy="250" r="8" />
    <circle cx="93" cy="50" r="8" />
  </svg>,
];
