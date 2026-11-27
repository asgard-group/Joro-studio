import { Container, Eyebrow, sectionTitle } from "@/components/ui/Section";

// Remplace les témoignages (Lorem ipsum) : deux bandeaux de logos monochromes, même taille.
// Les blocs « Logo » sont des emplacements : à remplacer par les vrais logos (avec accord écrit de chaque client).
const bands = [
  { label: "Investisseurs et propriétaires", count: 6 },
  { label: "Entreprises utilisatrices", count: 6 },
];

export default function LogoBands() {
  return (
    <section data-navbar-theme="light" className="bg-cream py-[80px] min-[1280px]:py-[140px]">
      <Container>
        <Eyebrow>Ils nous font confiance</Eyebrow>
        <h2 className={`${sectionTitle} mt-[20px] max-w-[14em]`}>Investisseurs, propriétaires et utilisateurs</h2>
        <div className="mt-[48px] flex flex-col gap-[40px] min-[835px]:mt-[72px]">
          {bands.map((b) => (
            <div key={b.label}>
              <h3 className="m-0 text-[12px] font-medium uppercase leading-none tracking-[0.12em] text-charcoal/70">{b.label}</h3>
              <ul className="m-0 mt-[16px] grid list-none grid-cols-2 gap-[12px] p-0 min-[600px]:grid-cols-3 min-[1100px]:grid-cols-6">
                {Array.from({ length: b.count }, (_, i) => (
                  <li
                    key={i}
                    data-slot="Logo"
                    className="flex aspect-[5/2] items-center justify-center border border-dashed border-charcoal/30 text-[13px] text-charcoal/50"
                  >
                    [Logo]
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-[32px] text-[13px] text-charcoal/60">Logos publiés avec l&rsquo;accord écrit de chaque client · à jour au [date]</p>
      </Container>
    </section>
  );
}
