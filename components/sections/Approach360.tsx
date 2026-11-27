import Image from "next/image";
import { Container, Eyebrow, sectionTitle } from "@/components/ui/Section";
import PhotoPlaceholder from "@/components/ui/PhotoPlaceholder";

// Contenu : plaquette Jöro Studio V2, page 5.
const entities = [
  { entity: "JÖRO STUDIO", text: "Conseil, conception et travaux, jusqu’au ff&e et au mobilier" },
  { entity: "JÖRO", text: "Contract de management : bureaux opérés, événementiel, hospitality" },
  { entity: "ASGARD GROUP", text: "Vision asset, property management" },
  { entity: "ASGARD GROUP", text: "Vision financière : acquisition, cession, financement" },
];

export default function Approach360() {
  return (
    <section data-navbar-theme="dark" className="relative overflow-hidden bg-charcoal py-[80px] text-cream min-[1280px]:py-[140px]">
      <Image src="/images/cta.webp" alt="" fill sizes="100vw" className="object-cover opacity-60" aria-hidden="true" />
      <Container className="relative">
        <Eyebrow dark>Approche 360° avec Asgard Group</Eyebrow>
        <h2 className={`${sectionTitle} mt-[20px] max-w-[16em]`}>Une seule vision, du business plan à l&rsquo;exploitation</h2>
        <p className="mt-[24px] max-w-[760px] text-[15px] leading-[1.6] text-cream/75 min-[1280px]:text-[17px]">
          Un actif se valorise quand ses dimensions financière, technique et opérationnelle sont pensées ensemble. Au sein du groupe Asgard, chaque métier garde son périmètre : JÖRO Studio apporte l&rsquo;expertise technique, architecturale et de travaux, et s&rsquo;articule avec Asgard Group et Jöro pour un accompagnement 360°.
        </p>
        <ul className="m-0 mt-[48px] grid list-none grid-cols-1 gap-[32px] p-0 min-[600px]:grid-cols-2 min-[1100px]:mt-[72px] min-[1100px]:grid-cols-4 min-[1100px]:gap-[24px]">
          {entities.map((e, i) => (
            <li key={i} className="border-t border-cream/30 pt-[24px]">
              <PhotoPlaceholder slot="Picto" tone="dark" className="h-[72px] w-[72px] rounded-full" />
              <div className="mt-[24px] text-[16px] font-semibold uppercase tracking-[0.04em]">{e.entity}</div>
              <p className="mt-[8px] text-[15px] leading-[1.5] text-cream/75">{e.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
