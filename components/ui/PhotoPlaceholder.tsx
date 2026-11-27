// Bloc gris en attendant la vraie photo / le vrai pictogramme / le vrai logo.
// `slot` : nom du visuel attendu (affiché dans le bloc, pour savoir quoi y déposer).
export default function PhotoPlaceholder({
  slot,
  className = "",
  tone = "light",
}: {
  slot: string;
  className?: string;
  tone?: "light" | "dark";
}) {
  return (
    <div
      role="img"
      aria-label={`Visuel à venir : ${slot}`}
      data-slot={slot}
      className={`flex items-end p-[12px] text-[12px] leading-none ${
        tone === "dark" ? "bg-cream/[0.12] text-cream/60" : "bg-[#D4D2CB] text-charcoal/55"
      } ${className}`}
    >
      [{slot}]
    </div>
  );
}
