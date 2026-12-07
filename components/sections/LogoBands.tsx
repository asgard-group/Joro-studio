import Image from "next/image";
import { Container } from "@/components/ui/Section";

// Remplace les témoignages (Lorem ipsum) : logos clients monochromes (noir), dans des tuiles beige (réf. thirdway.com,
// « In good company »), en 2 bandeaux rapprochés qui défilent à l'horizontale en sens opposés, fondu sur les bords.
// Version retenue en déc. 2026 parmi 4 essais (bandeaux avec intitulés, colonnes verticales, ligne discrète).
// Publication à faire valider : accord écrit de chaque client.

// Logos clients : découpés dans la planche fournie (déc. 2026) et passés en noir sur fond transparent
// (public/images/clients). À remplacer par les fichiers vectoriels des clients si possible.
export type Logo = { name: string; file: string; w: number; h: number };
export const logos: Logo[] = [
  { name: "MAIN Capital Partners", file: "main-capital-partners", w: 225, h: 101 },
  { name: "Financière Saint James", file: "financiere-saint-james", w: 250, h: 90 },
  { name: "Kerria", file: "kerria", w: 198, h: 53 },
  { name: "AddHoc Conseil", file: "addhoc-conseil", w: 220, h: 98 },
  { name: "Taster", file: "taster", w: 226, h: 39 },
  { name: "Haiku", file: "haiku", w: 180, h: 101 },
  { name: "Flashoffice", file: "flashoffice", w: 262, h: 53 },
  { name: "Groupe Terrot", file: "groupe-terrot", w: 258, h: 75 },
  { name: "Amiga", file: "amiga", w: 192, h: 112 },
  { name: "Dataventure", file: "dataventure", w: 192, h: 119 },
  { name: "lempire", file: "lempire", w: 214, h: 59 },
  { name: "Holding Financière JL", file: "holding-financiere-jl", w: 216, h: 81 },
  { name: "Groupe OCP", file: "groupe-ocp", w: 227, h: 111 },
  { name: "Black Swan Real Estate Capital", file: "black-swan", w: 257, h: 123 },
];

// 2 bandeaux : la liste coupée en deux, sans intitulé.
const half = Math.ceil(logos.length / 2);
const rows = [logos.slice(0, half), logos.slice(half)];

export const LogoImg = ({ logo }: { logo: Logo }) => (
  <Image src={`/images/clients/${logo.file}.webp`} alt={logo.name} width={logo.w} height={logo.h} className="logoImg" />
);

const Tiles = ({ items, className }: { items: Logo[]; className: string }) => (
  <>
    {/* Contenu répété 3 fois pour une boucle sans couture ; seule la 1re copie est lue par les lecteurs d'écran. */}
    {[0, 1, 2].map((copy) => (
      <ul key={copy} className={className} aria-hidden={copy > 0 || undefined}>
        {items.map((logo) => (
          <li key={logo.file} className="logoRow__tile">
            <LogoImg logo={logo} />
          </li>
        ))}
      </ul>
    ))}
  </>
);

// Fond charbon (retenu en déc. 2026 parmi 2 essais : logos ou projets en sombre) pour couper la suite de sections
// crème ; logos passés en blanc, tuiles foncées (voir .logoBands--dark). Fond différent avant et après : marges égales.
// Essais écartés en déc. 2026 : bloc clair décalé façon pages missions, colonnes verticales, 3 cartes du carrousel missions.
export default function LogoBands() {
  return (
    <section data-navbar-theme="dark" className="logoBands--dark bg-[#1C2626] py-[80px] min-[992px]:py-[120px]">
      <Container>
        {/* Libellé et titre : même style que l'intro « Qui sommes-nous » (.bi__label / .bi .bi__title), centrés, titre sur 2 lignes. */}
        <p className="logoHead m-0 mb-[12px] text-center text-[14px] leading-[1.4] text-[#595656]">Ils nous font confiance</p>
        <h2 className="logoHead m-0 text-center text-[clamp(28px,-6.2857px+4.46429vw,38px)] font-[450] leading-[1.1] text-[#111]">
          Investisseurs, propriétaires
          <br />
          et utilisateurs
        </h2>
        <div className="mt-[48px] flex flex-col gap-[16px] min-[835px]:mt-[72px]">
          {rows.map((items, i) => (
            <div key={i} className={`logoRow${i % 2 ? " logoRow--reverse" : ""}`}>
              <div className="logoRow__track">
                <Tiles items={items} className="logoRow__set" />
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
