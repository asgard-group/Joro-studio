import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { Container } from "@/components/ui/Section";
import PhotoPlaceholder from "@/components/ui/PhotoPlaceholder";

export const metadata: Metadata = buildMetadata({
  title: "À propos",
  description: "L’histoire de JÖRO Studio, son équipe et ses engagements.",
  alternates: { canonical: "/a-propos" },
});

// Contenu : plaquette Jöro Studio V2, pages 4, 15 et 27.
const team = [
  { name: "Romain Ruby", role: "Fondateur et directeur général Asgard Group et Jöro" },
  { name: "Clothilde Canon", role: "Directrice générale Jöro Studio" },
  { name: "Benjamin Boubrit", role: "Responsable travaux" },
  { name: "Leslie Triquet", role: "Architecte d’intérieur" },
  { name: "Éric Rabiller", role: "Architecte d’intérieur" },
  { name: "Lucile Raousset", role: "Architecte d’intérieur" },
];

const commitments = [
  { title: "L’usage d’abord", text: "Chaque décision de conception part de ceux qui vivront les lieux." },
  { title: "La maîtrise coûts, délais, qualité", text: "Chaque projet a un directeur de projet identifié, et ses délais, son budget et sa marge sont suivis chaque semaine." },
  { title: "La transparence", text: "Travaux supplémentaires présentés avant intervention et validés par écrit." },
  { title: "Un interlocuteur unique", text: "De la première esquisse à la remise des clés, puis à l’exploitation." },
  { title: "L’exigence environnementale", text: "Intégrée dès la conception, pas ajoutée à la fin." },
  { title: "Le livre ouvert", text: "" },
  { title: "Le savoir-faire artisanal", text: "Artisans et partenaires locaux, mobilier made in France ou Europe, agencements sur-mesure." },
];

export default function AProposPage() {
  return (
    <main data-navbar-theme="light" className="bg-cream pb-[100px] pt-[140px] min-[1280px]:pb-[160px] min-[1280px]:pt-[200px]">
      <Container>
        <h1 className="m-0 max-w-[14em] text-[length:clamp(36px,5vw,96px)] font-medium leading-[1.05] tracking-[-0.02em]">Jöro Studio, concevoir des lieux centrés sur les usages</h1>
        <div className="mt-[40px] grid gap-[32px] min-[835px]:grid-cols-[2fr_1fr]">
          <div className="max-w-[640px] text-[17px] leading-[1.6]">
            <p className="m-0">Créé en 2022, Jöro Studio accompagne investisseurs, propriétaires et utilisateurs dans la transformation de leurs actifs immobiliers.</p>
            <p className="mt-[16px]">Élégance, performance et respect de l&rsquo;environnement ne s&rsquo;opposent pas. Chaque projet part des usages de ceux qui l&rsquo;occuperont.</p>
          </div>
          <aside className="bg-taupe/40 p-[24px]">
            <h2 className="m-0 text-[14px] font-semibold uppercase">Pourquoi « Jöro » ?</h2>
            <p className="mt-[12px] text-[15px] leading-[1.55]">Jöro [Yoro] vient de Jörð, personnification de la Terre dans la mythologie nordique. Un ancrage pour travailler, se réunir, séjourner, sans jamais prendre le pas sur la planète qui nous accueille.</p>
          </aside>
        </div>

        <section id="equipe" className="mt-[100px] scroll-mt-[100px]" aria-labelledby="equipe-title">
          <h2 id="equipe-title" className="m-0 max-w-[14em] text-[length:clamp(30px,3.6vw,68px)] font-medium leading-[1.08] tracking-[-0.02em]">Une équipe dédiée à votre projet</h2>
          <p className="mt-[16px] max-w-[640px] text-[16px] leading-[1.6] text-charcoal/80">Une équipe Jöro disponible et dédiée à votre projet, avec un duo d&rsquo;architectes et un responsable travaux.</p>
          <ul className="m-0 mt-[40px] grid list-none grid-cols-2 gap-x-[16px] gap-y-[40px] p-0 min-[835px]:grid-cols-3 min-[1280px]:grid-cols-4">
            {team.map((m) => (
              <li key={m.name}>
                <PhotoPlaceholder slot={`Portrait ${m.name}`} className="aspect-[4/5] w-full" />
                <h3 className="m-0 mt-[16px] text-[16px] font-semibold uppercase leading-[1.2]">{m.name}</h3>
                <p className="mt-[6px] text-[14px] leading-[1.45] text-charcoal/75">{m.role}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="engagements" className="mt-[100px] scroll-mt-[100px]" aria-labelledby="engagements-title">
          <h2 id="engagements-title" className="m-0 text-[length:clamp(30px,3.6vw,68px)] font-medium leading-[1.08] tracking-[-0.02em]">Nos engagements</h2>
          <ul className="m-0 mt-[40px] grid list-none gap-[32px] p-0 min-[700px]:grid-cols-2 min-[1100px]:grid-cols-4">
            {commitments.map((c) => (
              <li key={c.title} className="border-t border-charcoal pt-[20px]">
                <PhotoPlaceholder slot="Picto" className="h-[56px] w-[56px] rounded-full" />
                <h3 className="m-0 mt-[16px] text-[17px] font-semibold leading-[1.25]">{c.title}</h3>
                {c.text && <p className="mt-[8px] text-[15px] leading-[1.5] text-charcoal/80">{c.text}</p>}
              </li>
            ))}
          </ul>
        </section>
      </Container>
    </main>
  );
}
