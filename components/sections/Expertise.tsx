import Image from "next/image";
import { Container, Eyebrow, sectionTitle } from "@/components/ui/Section";
import PhotoPlaceholder from "@/components/ui/PhotoPlaceholder";

// Contenu : plaquette Jöro Studio V2, pages 13 et 14.
const domains = [
  { title: "Bureaux", text: "Du plateau à l’immeuble entier. Bureaux opérés : une expertise nourrie par l’exploitation." },
  { title: "Événementiel", text: "Réunions, déjeuners de travail, cocktails. Référence : Jöro House, 200 m², 70 personnes debout." },
  { title: "Hospitality", text: "Hôtellerie, appart-hôtels, lieux de vie." },
  { title: "Résidentiel haut de gamme", text: "78 Taitbout : 174 m² de bureaux transformés en quatre appartements." },
  { title: "Mixed-use", text: "Des immeubles qui vivent à différents moments de la journée, s’adressent à des publics différents et gardent une identité cohérente." },
];

export default function Expertise() {
  return (
    <section id="par-actif" data-navbar-theme="light" className="relative overflow-hidden bg-cream-100 py-[80px] min-[1280px]:py-[140px]">
      <Image
        src="/images/logos/monograme.svg"
        alt=""
        aria-hidden="true"
        width={44}
        height={28}
        unoptimized
        className="pointer-events-none absolute -left-[6%] -top-[6%] h-auto w-[min(40vw,560px)] opacity-[0.05]"
      />
      <Container className="relative">
        <Eyebrow>Domaines d&rsquo;expertise</Eyebrow>
        <h2 className={`${sectionTitle} mt-[20px] max-w-[14em]`}>Un même savoir-faire, tous les usages</h2>
        <ul className="m-0 mt-[48px] grid list-none grid-cols-2 gap-x-[16px] gap-y-[32px] p-0 min-[835px]:mt-[72px] min-[1100px]:grid-cols-5 min-[1100px]:gap-x-[20px]">
          {domains.map((d) => (
            <li key={d.title}>
              <PhotoPlaceholder slot={`Photo ${d.title}`} className="aspect-[4/5] w-full" />
              <h3 className="m-0 mt-[16px] text-[16px] font-semibold leading-[1.2]">{d.title}</h3>
              <p className="mt-[8px] text-[14px] leading-[1.5] text-charcoal/75">{d.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
