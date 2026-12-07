import { Container } from "@/components/ui/Section";

// Bandeau de chiffres clés sous le hero. Valeurs « [xx] » = chiffres à fournir (cf. retours, bloc 12).
const stats = [
  { value: "42", label: "projets réalisés" },
  { value: "[xx] m²", label: "transformés" },
  { value: "4 métiers", label: "un interlocuteur unique" },
  { value: "1% for the Planet", label: "membre depuis septembre 2022" },
];

export default function StatsBand() {
  return (
    <section data-navbar-theme="dark" aria-label="Chiffres clés" className="relative z-[1] bg-charcoal text-cream">
      <Container className="py-[40px] min-[835px]:py-[56px]">
        <dl className="m-0 grid grid-cols-2 gap-x-[24px] gap-y-[32px] min-[940px]:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col gap-[8px]">
              <dd className="order-1 m-0 text-[14px] leading-[1.3] text-cream/70 min-[940px]:text-[16px]">{s.label}</dd>
              <dt className="order-0 text-[length:clamp(26px,2.6vw,48px)] font-medium leading-none tracking-[-0.02em]">{s.value}</dt>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
