import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { Container } from "@/components/ui/Section";
import PhotoPlaceholder from "@/components/ui/PhotoPlaceholder";

export const metadata: Metadata = buildMetadata({
  title: "Notre approche",
  description: "De l’audit à la mise en exploitation : la méthode de JÖRO Studio, étape par étape, avec ses livrables.",
  alternates: { canonical: "/notre-approche" },
});

// Contenu : plaquette Jöro Studio V2, page 11.
const phases = [
  { phase: "Phase 1", title: "Audit technique", text: "État des lieux, structure, CVC, accessibilité, incendie. Rapport et restitution.", deliverable: "Rapport d’audit" },
  { phase: "Phase 2", title: "Programme", text: "Besoins, usages, effectifs, typologies d’espaces.", deliverable: "Programme fonctionnel" },
  { phase: "Phase 3", title: "Faisabilité", text: "Plans, vues 3D, étude capacitaire, budget travaux par ratios.", deliverable: "Dossier de faisabilité" },
  { phase: "Puis", title: "Conception, travaux, réception, mise en exploitation", text: "", deliverable: "Dossier des ouvrages exécutés" },
];

export default function ApprochePage() {
  return (
    <main data-navbar-theme="light" className="bg-cream pb-[100px] pt-[140px] min-[1280px]:pb-[160px] min-[1280px]:pt-[200px]">
      <Container>
        <h1 className="m-0 max-w-[14em] text-[length:clamp(36px,5vw,96px)] font-medium leading-[1.05] tracking-[-0.02em]">De l&rsquo;audit à la mise en exploitation</h1>
        <ol className="m-0 mt-[56px] grid list-none gap-[32px] p-0 min-[700px]:grid-cols-2 min-[1100px]:grid-cols-4">
          {phases.map((p) => (
            <li key={p.title} className="border-t border-charcoal pt-[20px]">
              <div className="text-[12px] font-semibold uppercase text-charcoal/50">{p.phase}</div>
              <h2 className="m-0 mt-[8px] text-[18px] font-semibold uppercase leading-[1.25]">{p.title}</h2>
              {p.text && <p className="mt-[12px] text-[15px] leading-[1.5] text-charcoal/80">{p.text}</p>}
              <div className="mt-[16px] bg-charcoal p-[16px] text-cream">
                <div className="text-[11px] uppercase text-cream/60">Livrable</div>
                <div className="mt-[4px] text-[15px] font-semibold uppercase">{p.deliverable}</div>
              </div>
              <PhotoPlaceholder slot={`Photo ${p.phase}`} className="mt-[16px] aspect-square w-full" />
            </li>
          ))}
        </ol>
      </Container>
    </main>
  );
}
